import {
  Animated,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";
import { useEffect, useRef } from "react";
import { lightTheme } from "../theme/theme";

type Props = {
  visible?: boolean;
  compact?: boolean;
  imageSource?: ImageSourcePropType;
  imageWidth?: number;
  dotColor?: string;
  accessibilityLabel?: string;
};
/** Animated inline loader. Supply imageSource to use a project logo; it never assumes one. */
export function InlineLoader({
  visible = true,
  compact = false,
  imageSource,
  imageWidth = compact ? 160 : 220,
  dotColor = lightTheme.colors.primary,
  accessibilityLabel = "Cargando",
}: Props) {
  const fade = useRef(new Animated.Value(0)).current;
  const pulse = useRef([
    new Animated.Value(1),
    new Animated.Value(1),
    new Animated.Value(1),
  ]).current;
  useEffect(() => {
    if (!visible) {
      fade.setValue(0);
      return;
    }
    const dots = Animated.loop(
      Animated.stagger(
        130,
        pulse.map((value) =>
          Animated.sequence([
            Animated.timing(value, {
              toValue: 1.6,
              duration: 350,
              useNativeDriver: true,
            }),
            Animated.timing(value, {
              toValue: 1,
              duration: 350,
              useNativeDriver: true,
            }),
          ]),
        ),
      ),
    );
    Animated.timing(fade, {
      toValue: 1,
      duration: 180,
      useNativeDriver: true,
    }).start();
    dots.start();
    return () => dots.stop();
  }, [fade, pulse, visible]);
  if (!visible) return null;
  return (
    <Animated.View
      accessibilityRole="progressbar"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.wrap,
        { opacity: fade, paddingVertical: compact ? 12 : 24 },
      ]}
    >
      {imageSource ? (
        <Animated.Image
          source={imageSource}
          style={{
            width: imageWidth,
            height: imageWidth * 0.24,
            resizeMode: "contain",
          }}
        />
      ) : null}
      <View style={styles.dots}>
        {pulse.map((scale, index) => (
          <Animated.View
            key={index}
            style={[
              styles.dot,
              { backgroundColor: dotColor, transform: [{ scale }] },
            ]}
          />
        ))}
      </View>
    </Animated.View>
  );
}
const styles = StyleSheet.create({
  wrap: { alignItems: "center", justifyContent: "center" },
  dots: { flexDirection: "row", gap: 12, marginTop: 10 },
  dot: { width: 7, height: 7, borderRadius: 4 },
});
