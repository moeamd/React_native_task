import React from "react";
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { removeFav, addFav } from "../slices/favoriteSlice";
import Icon from "react-native-vector-icons/FontAwesome";

export const MovieCard = ({ movie, onPress }) => {
  const favItems = useSelector((state) => state.favorite.items);
  const dispatch = useDispatch();
  const isFav = favItems.some((item) => item.id === movie.id);

  const handleFav = () => {
    if (isFav) {
      dispatch(removeFav(movie));
    } else {
      dispatch(addFav(movie));
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={onPress}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: `https://image.tmdb.org/t/p/w500${movie.poster_path}` }}
          style={styles.poster}
        />
        <TouchableOpacity style={styles.favIcon} onPress={handleFav}>
          <Icon
            name={isFav ? "heart" : "heart-o"}
            color={isFav ? "red" : "white"}
            size={28}
          />
        </TouchableOpacity>
      </View>
      <View style={styles.cardContent}>
        <Text style={styles.title} numberOfLines={1}>
          {movie.title}
        </Text>
        <Text style={styles.subtitle}>⭐ {movie.vote_average.toFixed(1)}</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#1e293b",
    borderRadius: 12,
    marginBottom: 16,
    overflow: "hidden",
    flex: 0.48,
    elevation: 4,
  },
  imageContainer: {
    position: "relative",
  },
  poster: {
    width: "100%",
    height: 220,
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },
  favIcon: {
    position: "absolute",
    top: 10,
    right: 10,
    backgroundColor: "rgba(0,0,0,0.5)",
    borderRadius: 20,
    padding: 5,
  },
  cardContent: {
    padding: 8,
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#f1f5f9",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 14,
    color: "#94a3b8",
  },
});
