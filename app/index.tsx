import { Link } from "expo-router";
import { useEffect, useState } from "react";
import { Image, ScrollView, StyleSheet, Text, View } from "react-native";
import Header from "./components/Header";
type Pokemon = {
  name: string;
  image: string;
  imageBack: string;
  url: string;
  types: PokemonType[];
};

type PokemonType = {
  type: {
    name: string;
    url: string;
  };
};

const typesColors: Record<string, string> = {
  normal: "#A8A77A",
  fire: "#EE8130",
  water: "#6390F0",
  electric: "#F7D02C",
  grass: "#7AC74C",
  ice: "#96D9D6",
  fighting: "#C22E28",
  poison: "#A33EA1",
  ground: "#E2BF65",
  flying: "#A98FF3",
  psychic: "#F95587",
  bug: "#A6B91A",
  rock: "#B6A136",
  ghost: "#735797",
  dragon: "#6F35FC",
  steel: "#B7B7CE",
  dark: "#705746",
  fairy: "#D685AD",
};

export default function Index() {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);

  useEffect(() => {
    fetchPokemons();
  }, []);

  async function fetchPokemons() {
    try {
      const response = await fetch(
        "https://pokeapi.co/api/v2/pokemon?limit=10"
      );
      const data = await response.json();

      const detailedPokemons = await Promise.all(
        data.results.map(async (pokemon: Pokemon) => {
          const response = await fetch(pokemon.url);
          const data = await response.json();
          return {
            name: data.name,
            image: data.sprites.front_default,
            imageBack: data.sprites.back_default,
            url: pokemon.url,
            types: data.types,
          };
        })
      );

      setPokemons(detailedPokemons);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <View style={styles.fullContainer}>
      <Header />
      <ScrollView contentContainerStyle={styles.container}>
        {pokemons.map((pokemon, index) => (
          <Link
            href={{ pathname: "/details", params: { name: pokemon.name } }}
            key={pokemon.name}
            style={{
              backgroundColor: typesColors[pokemon.types[0].type.name] + 50,
              padding: 20,
              borderRadius: 20,
            }}
          >
            <View>
              <Text style={styles.name}>{pokemon.name}</Text>
              <Text style={styles.type}>{pokemon.types[0].type.name}</Text>
              <View
                style={{
                  flexDirection: "row",
                  alignContent: "center",
                  justifyContent: "center",
                }}
              >
                <Image
                  source={{ uri: pokemon.image }}
                  style={{ width: 150, height: 150 }}
                />
                <Image
                  source={{ uri: pokemon.imageBack }}
                  style={{ width: 150, height: 150 }}
                />
              </View>
            </View>
          </Link>
        ))}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  name: {
    fontSize: 28,
    fontWeight: "bold",
    textAlign: "center",
  },
  type: {
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center",
  },
  container: {
    gap: 20,
    padding: 20,
  },
  fullContainer: {
    flex: 1,
  },
});
