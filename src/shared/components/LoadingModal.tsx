import {
  Modal,
  StyleSheet,
  View,
  type ImageSourcePropType,
} from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { InlineLoader } from "./InlineLoader";
type Props = {
  visible: boolean;
  imageSource?: ImageSourcePropType;
  imageWidth?: number;
  dotColor?: string;
  transparent?: boolean;
};
/** Full-screen loader sharing the same visual language as InlineLoader. */
export function LoadingModal({
  visible,
  imageSource,
  imageWidth,
  dotColor,
  transparent = true,
}: Props) {
  return (
    <Modal
      visible={visible}
      transparent={transparent}
      animationType="fade"
      statusBarTranslucent
      presentationStyle="overFullScreen"
    >
      <LinearGradient
        colors={["rgba(0,0,0,0.12)", "rgba(17,24,39,0.78)"]}
        style={styles.overlay}
        accessibilityViewIsModal
      >
        <View style={styles.content}>
          <InlineLoader
            visible={visible}
            imageSource={imageSource}
            imageWidth={imageWidth}
            dotColor={dotColor}
          />
        </View>
      </LinearGradient>
    </Modal>
  );
}
const styles = StyleSheet.create({
  overlay: { flex: 1, justifyContent: "center", alignItems: "center" },
  content: { padding: 24, borderRadius: 20 },
});
