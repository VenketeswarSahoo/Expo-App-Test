import { SwipeHandler } from "@/components/SwipeHandler";
import React from "react";
import { StyleSheet, Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const trips = () => {
  return (
    <SwipeHandler currentTab="trips">
      <SafeAreaView style={styles.container}>
        <Text>trips</Text>
      </SafeAreaView>
    </SwipeHandler>
  );
};

export default trips;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
