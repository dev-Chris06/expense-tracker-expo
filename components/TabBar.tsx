/**
 * Barre d'onglets du bas : Accueil, Opérations, [＋], Stats, Réglages.
 *
 * Le ＋ central n'est pas un onglet : il ouvre l'écran de saisie par-dessus
 * les onglets (route /add de la pile racine).
 */
import Ionicons from "@expo/vector-icons/Ionicons";
import { type BottomTabBarProps } from "expo-router/js-tabs";
import { useRouter } from "expo-router";
import { useMemo } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";

import { type Palette, useColors } from "@/constants/theme";

type IconName = keyof typeof Ionicons.glyphMap;

const TABS: Record<string, { label: string; icon: IconName; iconActive: IconName }> = {
  index: { label: "Accueil", icon: "home-outline", iconActive: "home" },
  list: { label: "Opérations", icon: "list-outline", iconActive: "list" },
  stats: { label: "Stats", icon: "pie-chart-outline", iconActive: "pie-chart" },
  settings: { label: "Réglages", icon: "options-outline", iconActive: "options" },
};

export default function TabBar({ state, emitter, navigateToTab, insets }: BottomTabBarProps) {
  const router = useRouter();
  const colors = useColors();
  const styles = useMemo(() => createStyles(colors), [colors]);

  const tab = (index: number) => {
    const route = state.routes[index];
    const config = TABS[route.name];
    if (!config) return null;
    const focused = state.index === index;
    const onPress = () => {
      const event = emitter.emit({ type: "tabPress", target: route.key, canPreventDefault: true });
      if (!focused && !event.defaultPrevented) navigateToTab(route.key);
    };
    const color = focused ? colors.primary : colors.textMuted;
    return (
      <Pressable
        key={route.key}
        onPress={onPress}
        style={({ pressed }) => [styles.tab, focused && styles.tabActive, pressed && styles.pressed]}
        accessibilityRole="tab"
        accessibilityState={{ selected: focused }}
        accessibilityLabel={config.label}
      >
        <Ionicons name={focused ? config.iconActive : config.icon} size={23} color={color} />
        {/* Texte agrandi limité ici (comme les apps Android) : sinon « Opérations » se coupe en deux. */}
        <Text
          style={[styles.label, { color }, focused && styles.labelActive]}
          numberOfLines={1}
          maxFontSizeMultiplier={1.2}
          adjustsFontSizeToFit
        >
          {config.label}
        </Text>
      </Pressable>
    );
  };

  return (
    <View style={[styles.container, { paddingBottom: Math.max(insets.bottom, 8) }]}>
      <View style={styles.bar} accessibilityRole="tablist">
        {tab(0)}
        {tab(1)}
        <Pressable
          onPress={() => router.push("/add")}
          style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
          accessibilityRole="button"
          accessibilityLabel="Ajouter une opération"
        >
          <Ionicons name="add" size={28} color={colors.onPrimary} />
        </Pressable>
        {tab(2)}
        {tab(3)}
      </View>
    </View>
  );
}

const createStyles = (palette: Palette) =>
  StyleSheet.create({
    container: {
      backgroundColor: palette.background,
      paddingHorizontal: 12,
      paddingTop: 8,
    },
    bar: {
      flexDirection: "row",
      alignItems: "center",
      alignSelf: "center",
      width: "100%",
      maxWidth: 520,
      padding: 6,
      borderRadius: 25,
      backgroundColor: palette.navigationSurface,
      borderWidth: 1,
      borderColor: palette.navigationBorder,
      borderTopColor: palette.navigationHighlight,
      elevation: 5,
      shadowColor: palette.navigationShadow,
      shadowOpacity: 0.14,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
    tab: {
      flex: 1,
      minWidth: 0,
      minHeight: 54,
      alignItems: "center",
      justifyContent: "center",
      gap: 4,
      borderRadius: 17,
      paddingHorizontal: 2,
      paddingVertical: 5,
    },
    tabActive: { backgroundColor: palette.navigationSelected },
    label: { fontSize: 11, fontWeight: "600", maxWidth: "100%" },
    labelActive: { fontWeight: "700" },
    addButton: {
      width: 48,
      height: 48,
      marginHorizontal: 6,
      borderRadius: 17,
      backgroundColor: palette.primary,
      alignItems: "center",
      justifyContent: "center",
      borderTopWidth: 1,
      borderTopColor: palette.navigationHighlight,
      elevation: 2,
      shadowColor: palette.navigationShadow,
      shadowOpacity: 0.16,
      shadowRadius: 4,
      shadowOffset: { width: 0, height: 2 },
    },
    pressed: { opacity: 0.78 },
  });
