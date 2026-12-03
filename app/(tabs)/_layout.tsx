/**
 * Groupe d'onglets : le dossier "(tabs)" n'apparaît pas dans les URL, les
 * écrans restent "/", "/list", "/stats" et "/settings".
 *
 * Les onglets n'ont pas d'en-tête de navigation : chaque écran affiche son
 * propre titre. La barre du bas est dessinée par components/TabBar.
 */
import { Tabs } from "expo-router";
import { BlurTargetView } from "expo-blur";
import { type ComponentRef, createRef, useMemo } from "react";
import { type View } from "react-native";

import TabBar from "@/components/TabBar";

export default function TabsLayout() {
  const targets = useMemo(() => Object.fromEntries(
    ["index", "list", "stats", "settings"].map((name) => [name, createRef<ComponentRef<typeof View>>()]),
  ), []);

  return (
    <Tabs
      screenLayout={({ children, route }) => (
        <BlurTargetView ref={targets[route.name]} style={{ flex: 1 }}>
          {children}
        </BlurTargetView>
      )}
      tabBar={(props) => <TabBar {...props} blurTarget={targets[props.state.routes[props.state.index].name]} />}
      screenOptions={{ headerShown: false, tabBarStyle: { position: "absolute" } }}
    >
      <Tabs.Screen name="index" options={{ title: "Accueil" }} />
      <Tabs.Screen name="list" options={{ title: "Opérations" }} />
      <Tabs.Screen name="stats" options={{ title: "Statistiques" }} />
      <Tabs.Screen name="settings" options={{ title: "Réglages" }} />
    </Tabs>
  );
}
