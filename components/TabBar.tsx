/**
 * Barre d'onglets du bas : Accueil, Opérations, [＋], Stats, Réglages.
 *
 * Le ＋ central n'est pas un onglet : il ouvre l'écran de saisie par-dessus
 * les onglets (route /add de la pile racine).
 */
import Ionicons from "@expo/vector-icons/Ionicons";
import { BlurView } from "expo-blur";
import { BottomTabBarHeightCallbackContext, type BottomTabBarProps } from "expo-router/js-tabs";
import { useRouter } from "expo-router";
import { type ComponentRef, type RefObject, useContext, useMemo } from "react";
import { Pressable, StyleSheet, Text, useColorScheme, View } from "react-native";

import { type Palette, useColors } from "@/constants/theme";

type IconName = keyof typeof Ionicons.glyphMap;

const TABS: Record<string, { label: string; icon: IconName; iconActive: IconName }> = {
  index: { label: "Accueil", icon: "home-outline", iconActive: "home" },
  list: { label: "Opérations", icon: "list-outline", iconActive: "list" },
  stats: { label: "Stats", icon: "pie-chart-outline", iconActive: "pie-chart" },
  settings: { label: "Réglages", icon: "options-outline", iconActive: "options" },
};

type Props = BottomTabBarProps & { blurTarget: RefObject<ComponentRef<typeof View> | null> };

export default function TabBar({ state, emitter, navigateToTab, insets, blurTarget }: Props) {
  const router = useRouter();
  const colors = useColors();
  const dark = useColorScheme() === "dark";
  const setBarHeight = useContext(BottomTabBarHeightCallbackContext);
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
        <Ionicons name={focused ? config.iconActive : config.icon} size={21} color={color} />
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
    <View
      pointerEvents="box-none"
      onLayout={(event) => setBarHeight?.(event.nativeEvent.layout.height)}
      style={[styles.container, { paddingBottom: Math.max(insets.bottom, 12) }]}
    >
      <View style={styles.bar}>
        <BlurView
          key={state.routes[state.index].key}
          blurTarget={blurTarget}
          blurMethod="dimezisBlurViewSdk31Plus"
          intensity={50}
          tint={dark ? "dark" : "light"}
          style={styles.glass}
          accessibilityRole="tablist"
        >
          {tab(0)}
          {tab(1)}
          <Pressable
            onPress={() => router.push("/add")}
            style={({ pressed }) => [styles.addButton, pressed && styles.pressed]}
            accessibilityRole="button"
            accessibilityLabel="Ajouter une opération"
          >
            <Ionicons name="add" size={26} color={colors.onPrimary} />
          </Pressable>
          {tab(2)}
          {tab(3)}
        </BlurView>
      </View>
    </View>
  );
}

const createStyles = (palette: Palette) =>
  StyleSheet.create({
    container: {
      position: "absolute",
      bottom: 0,
      left: 0,
      right: 0,
      paddingHorizontal: 12,
      paddingTop: 8,
    },
    bar: {
      alignSelf: "center",
      width: "100%",
      maxWidth: 480,
      borderRadius: 30,
      elevation: 5,
      shadowColor: palette.navigationShadow,
      shadowOpacity: 0.14,
      shadowRadius: 10,
      shadowOffset: { width: 0, height: 4 },
    },
    glass: {
      flexDirection: "row",
      alignItems: "center",
      minHeight: 60,
      padding: 4,
      borderRadius: 30,
      overflow: "hidden",
      backgroundColor: palette.navigationSurface,
      borderWidth: 1,
      borderColor: palette.navigationBorder,
      borderTopColor: palette.navigationHighlight,
    },
    tab: {
      flex: 1,
      minWidth: 0,
      minHeight: 50,
      alignItems: "center",
      justifyContent: "center",
      gap: 2,
      borderRadius: 25,
      paddingHorizontal: 2,
      paddingVertical: 5,
    },
    tabActive: { backgroundColor: palette.navigationSelected },
    label: { fontSize: 11, fontWeight: "500", maxWidth: "100%" },
    labelActive: { fontWeight: "600" },
    addButton: {
      width: 44,
      height: 44,
      marginHorizontal: 4,
      borderRadius: 22,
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
