import { View, Text, Touchable, TouchableOpacity, StyleSheet } from 'react-native'
import React from 'react'
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import { router } from 'expo-router';

const AddButton = () => {
  return (
    <TouchableOpacity style={styles.container} onPress={() => router.navigate("/addtodo")}>
      <MaterialCommunityIcons name="plus" size={40} color="white" />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
    container: {
        position: 'absolute',
        bottom: 25,
        right: 25,
        backgroundColor: '#0090B0',
        padding: 15,
        justifyContent: 'center',
        alignItems: 'center',
        shadowColor: '#000',
        shadowOffset: { width: 1, height: 1 },
        borderRadius: 50,
        shadowRadius: 2,
        shadowOpacity: 0.7,
    }
})


export default AddButton