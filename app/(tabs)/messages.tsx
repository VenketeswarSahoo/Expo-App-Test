import { SwipeHandler } from "@/components/SwipeHandler";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const messages = () => {
  return (
    <SwipeHandler currentTab="messages">
      <SafeAreaView style={styles.container}>
        <Text>messages</Text>
      </SafeAreaView>
    </SwipeHandler>
  );
};

export default messages;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
