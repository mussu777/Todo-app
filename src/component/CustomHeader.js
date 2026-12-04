import {
  View,
  Text,
  SafeAreaView,
  StyleSheet,
  TouchableOpacity,
} from "react-native";
import React from "react";
import Ionicons from "@expo/vector-icons/Ionicons";
import { router } from "expo-router";

const CustomHeader = ({ title, isBackButton }) => {
  return (
    <View style={styles.container}>
      <SafeAreaView />
      <View>
        <Text style={styles.text}>{title}</Text>
        { isBackButton && (
          <TouchableOpacity style={styles.back} onPress={() => router.back()}>
            <Ionicons name="chevron-back-circle" size={33} color="white" />
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#0090B0",
    padding: 20,
  },
  text: {
    color: "white",
    fontSize: 25,
    textAlign: "center",
    fontFamily: "SpaceMono",
  },
  back: {
      position: "absolute",
      bottom: 0,
  },
});

export default CustomHeader;
