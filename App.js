import { StatusBar } from "expo-status-bar";
import { StyleSheet, Text, View } from "react-native";
import { Home } from "./pages/Home";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { MovieDetails } from "./pages/MovieDetails";
import { createDrawerNavigator } from "@react-navigation/drawer";
import { Provider } from "react-redux";
import { store } from "./store/store";
import { FavoritePage } from "./pages/FavoritePage";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { Ionicons } from "@expo/vector-icons";
import Form from "./pages/Form";
import { Todo } from "./pages/Todo";
const Drawer = createDrawerNavigator();
const Tabs = createBottomTabNavigator();
export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        {/* <Drawer.Navigator>
          </Drawer.Navigator> */}

        <Tabs.Navigator>
          <Tabs.Screen
            name="Home"
            component={Home}
            options={{
              tabBarIcon: () => (
                <Ionicons name="home-outline" size={20} color={"blue"} />
              ),
            }}
          />
          <Tabs.Screen
            name="favoritePage"
            component={FavoritePage}
            options={{
              tabBarIcon: () => (
                <Ionicons name="heart" size={20} color={"red"} />
              ),
            }}
          />
          <Tabs.Screen
            name="movieDetails"
            component={MovieDetails}
            options={{
              tabBarButton: () => null,
              
            }}
          />
          <Tabs.Screen
            name="Form"
            component={Form}
          />
          <Tabs.Screen
            name="Todo"
            component={Todo}
          />
        </Tabs.Navigator>
      </NavigationContainer>
    </Provider>
  );
}
