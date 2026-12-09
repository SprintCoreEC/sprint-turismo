import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Constants from "expo-constants";
import { HomeScreen } from "../../screens/HomeScreen";
import { SignInScreen } from "../../screens/SignInScreen";

export type RootStackParamList = { Home: undefined; SignIn: undefined };
const Stack = createNativeStackNavigator<RootStackParamList>();

export function RootNavigator() {
  const configuredScheme = Constants.expoConfig?.scheme;
  const prefixes = (
    Array.isArray(configuredScheme) ? configuredScheme : [configuredScheme]
  )
    .filter((scheme): scheme is string => Boolean(scheme))
    .map((scheme) => `${scheme}://`);
  return (
    <NavigationContainer
      linking={{
        prefixes,
        config: { screens: { Home: "home", SignIn: "sign-in" } },
      }}
    >
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="SignIn" component={SignInScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
