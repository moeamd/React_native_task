import React from "react";
import { Text, View, Image, StyleSheet } from "react-native";

export const MovieDetails = ({ route }) => {
  const { movie } = route.params;
  console.log(movie);

  return (
    <View style={styles.container}>
      <Image
        source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
        style={styles.poster}
      />
      <Text style={styles.title}>{movie.title}</Text>
      <Text style={styles.rating}>⭐ {movie.vote_average.toFixed(1)}</Text>
      <Text style={styles.overview}>{movie.overview}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    padding: 16,
  },
  poster: {
    width: "100%",
    height: 400,
    borderRadius: 12,
    marginBottom: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "700",
    color: "#f8fafc",
    marginBottom: 8,
  },
  rating: {
    fontSize: 16,
    color: "#94a3b8",
    marginBottom: 12,
  },
  overview: {
    fontSize: 14,
    color: "#cbd5e1",
    lineHeight: 20,
  },
});
