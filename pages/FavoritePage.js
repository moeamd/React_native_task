import React, { useEffect } from "react";
import { useSelector } from "react-redux";
import { FlatList, StyleSheet, Text, View } from "react-native";
import { MovieCard } from "../components/MovieCard";
import { useNavigation } from "expo-router";

export const FavoritePage = () => {
  const navigation = useNavigation();
  const favItems = useSelector((state) => state.favorite.items);

  useEffect(() => {
    console.log(favItems);
  }, [favItems]);

  if (favItems.length === 0) {
    return (
      <View style={styles.emptyContainer}>
        <Text style={styles.emptyText}>No favorite items</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <FlatList
        data={favItems}
        renderItem={({ item }) => (
          <MovieCard
            movie={item}
            onPress={() => navigation.navigate("movieDetails", { movie: item })}
          />
        )}
        keyExtractor={(item) => item.id.toString()}
        numColumns={2}
        columnWrapperStyle={styles.row}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#0f172a",
    paddingTop: 40,
    paddingHorizontal: 10,
  },
  row: {
    justifyContent: "space-between",
    marginBottom: 15,
  },
  listContent: {
    paddingBottom: 20,
  },
  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#0f172a",
  },
  emptyText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
