// App.js
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import HomeScreen from "./src/screens/HomeScreen";
import MarsScreen from "./src/screens/MarsScreen";

const Stack = createNativeStackNavigator();

export default function App() {
  return (
      <NavigationContainer>
        <Stack.Navigator
            screenOptions={{
              headerStyle: { backgroundColor: "#000" },
              headerTintColor: "#fff"
            }}
        >
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="Marte" component={MarsScreen} />
        </Stack.Navigator>
      </NavigationContainer>
  );
}