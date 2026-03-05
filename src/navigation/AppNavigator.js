import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeScreen from "../screens/HomeScreen";
import AdaptiveDashboardScreen from "../screens/AdaptiveDashboardScreen";
const Stack = createNativeStackNavigator();
/**
 * TODO: Verifica que los names coincidan con navigation.navigate("...").
 * Home -> "Home"
 * Dashboard -> "AdaptiveDashboard"
 */
export default function AppNavigator() {
    return (
        <NavigationContainer>
            <Stack.Navigator initialRouteName="Home" screenOptions={{ headerTitleStyle: { fontWeight: "700" } }}>
                <Stack.Screen name="Home" component={HomeScreen} options={{ title: "Clase 5" }} />
                <Stack.Screen
                    name="AdaptiveDashboard"
                    component={AdaptiveDashboardScreen}
                    options={{ title: "Dashboard Adaptativo" }}
                />
            </Stack.Navigator>
        </NavigationContainer>
    );
}