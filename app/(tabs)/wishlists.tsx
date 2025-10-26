import { SwipeHandler } from "@/components/SwipeHandler";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const wishlists = () => {
  return (
    <SwipeHandler currentTab="wishlists">
      <SafeAreaView style={styles.container}>
        <Text>wishlists</Text>
      </SafeAreaView>
    </SwipeHandler>
  );
};

export default wishlists;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
