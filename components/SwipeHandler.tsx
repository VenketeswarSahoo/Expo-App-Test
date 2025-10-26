// components/SwipeHandler.tsx
import { useNavigation } from "expo-router";
import React from "react";
import { StyleSheet } from "react-native";
import { Gesture, GestureDetector } from "react-native-gesture-handler";
import Animated, {
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

interface SwipeHandlerProps {
  children: React.ReactNode;
  currentTab: string;
}

const tabOrder = ["index", "wishlists", "trips", "messages", "profile"];

export function SwipeHandler({ children, currentTab }: SwipeHandlerProps) {
  const navigation = useNavigation();
  const translateX = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => {
    return {
      transform: [{ translateX: translateX.value }],
    };
  });

  const navigateToTab = (targetTab: string) => {
    (navigation as any)?.jumpTo?.(targetTab);
  };

  const swipeGesture = Gesture.Pan()
    .minDistance(5)
    .activeOffsetX([-5, 5])
    .onUpdate((event) => {
      // Smooth dragging with resistance
      translateX.value = event.translationX * 0.7;
    })
    .onEnd((event) => {
      const swipeThreshold = 40;

      if (
        Math.abs(event.translationX) > swipeThreshold ||
        Math.abs(event.velocityX) > 400
      ) {
        const currentIndex = tabOrder.indexOf(currentTab);
        let targetTab: string | null = null;

        if (event.translationX < 0 && currentIndex < tabOrder.length - 1) {
          targetTab = tabOrder[currentIndex + 1];
        } else if (event.translationX > 0 && currentIndex > 0) {
          targetTab = tabOrder[currentIndex - 1];
        }

        if (targetTab) {
          // Quick smooth navigation
          runOnJS(navigateToTab)(targetTab);
        }
      }

      // Always spring back to center
      translateX.value = withSpring(0, {
        damping: 20,
        stiffness: 300,
      });
    });

  return (
    <GestureDetector gesture={swipeGesture}>
      <Animated.View style={[styles.container, animatedStyle]}>
        {children}
      </Animated.View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
