import { capitalizeFirstLetter } from "@/helper/helper";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, Image, StyleSheet, Text, View } from "react-native";
import { typesColors } from "../types/pokemon";

type pokemonAbility = {
    name: string;
    url: string;
    is_hidden: boolean;
    slot: number;
}

type pokemonType = {
    type: {
        name: string;
        url: string;
    };
    slot: number;
}

type PokemonDetails = {
    name: string;
    image: string;
    imageBack: string;
    url: string;
    types: pokemonType[];
    abilities: pokemonAbility[];
}

export default function Details() {
    const params = useLocalSearchParams()

    const [pokemonDetails, setPokemonDetails] = useState<PokemonDetails>({} as PokemonDetails);

    useEffect(() => {
        fetchPokemonsByName(params.name as string);
    }, [params.name]);

    async function fetchPokemonsByName(name: string)  {
        try {
            const response = await fetch(
                "https://pokeapi.co/api/v2/pokemon/" + name
            );
            const data = await response.json();
            const pokemmonAbilities = data.abilities.map((ability: any) => {
                return {
                    name: ability.ability.name,
                    url: ability.ability.url,
                    is_hidden: ability.is_hidden,
                    slot: ability.slot,
                }
            })
            setPokemonDetails({
                name: data.name,
                image: data.sprites.front_default,
                imageBack: data.sprites.back_default,
                url: data.url,
                types: data.types,
                abilities: pokemmonAbilities,
            })
        } catch (error) {
            console.error(error);
        }
    }
    if (!pokemonDetails.name) {
        return (
            <View style={styles.fullContainer}>
                <View style={styles.container}>
                    <ActivityIndicator size="large" />
                </View>
            </View>
        );
    }

    return (
        <View style={styles.fullContainer}>
            <View style={styles.container}>
                <View style={{backgroundColor: typesColors[pokemonDetails.types[0].type.name] + 50, padding: 20, borderRadius: 20}}>
                    <Image source={{uri: pokemonDetails.image}} style={{width: "100%", height: 200}} />
                </View>
                <Text style={styles.detailsTitleStyle}>
                    Name: <Text style={{fontWeight: "normal"}}>{capitalizeFirstLetter(pokemonDetails.name || "")}</Text>
                </Text>
                <Text style={styles.detailsTitleStyle}>
                    Types: <Text style={{fontWeight: "normal"}}>{pokemonDetails.types.map((pokemonType: pokemonType) => capitalizeFirstLetter(pokemonType.type.name)).join(", ")}</Text>
                </Text>
                <Text style={styles.detailsTitleStyle}>
                    Abilities: <Text style={{fontWeight: "normal"}}>{pokemonDetails.abilities.map((pokemonAbility: pokemonAbility) => capitalizeFirstLetter(pokemonAbility.name)).join(", ")}</Text>
                </Text>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
  container: {
    gap: 20,
    padding: 20,
    flex: 1,
  },
  detailsTitleStyle: {
    fontSize: 25,
    fontWeight: "bold",
  },
  fullContainer: {
    flex: 1,
  },
});