import { SwipeHandler } from "@/components/SwipeHandler";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const profile = () => {
  return (
    <SwipeHandler currentTab="profile">
      <SafeAreaView style={styles.container}>
        <Text>profile</Text>
      </SafeAreaView>
    </SwipeHandler>
  );
};

export default profile;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
