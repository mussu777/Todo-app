import { View, Text, StyleSheet, TextInput, Alert } from "react-native";
import React, { useState } from "react";
import CustomHeader from "../component/CustomHeader";
import CustomButton from "../component/CustomButton";
import { useDispatch } from "react-redux";
import { addTodo } from "../redux/reducers/todoSlice";
import { router } from "expo-router";

const AddTodo = () => {
    const dispatch = useDispatch();
  const [value, setValue] = useState("");
    const [description, setDescription] = useState("");
    
    const onSubmit = async () => {
        if(value.trim() === "" || description.trim() === "") {
            Alert.alert("Please fill all fields!");
            return;
        }

        dispatch(addTodo({ title: value, desc: description }));
        router.back();
    };

  return (
    <View style={styles.container}>
      <CustomHeader title="Add new todo" isBackButton={true} />
      <TextInput
        placeholder="Enter text here"
        value={value}
        onChangeText={(text) => setValue(text)}
        style={[styles.input, styles.mpadding]}
      />

      <TextInput
        placeholder="Enter todo description here"
        value={description}
        numberOfLines={4}
        multiline
        maxLength={130}
        onChangeText={(text) => setDescription(text)}
        style={[styles.input, styles.minHeight]}
      />

      <CustomButton title="Add" onPress={onSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    marginHorizontal: 17,
    marginBottom: 10,
    borderRadius: 10,
    fontSize: 17,
    textAlignVertical: "top",
  },
  mpadding: {
    marginTop: 20,
  },
  minHeight: {
    minHeight: 100,
  },
});

export default AddTodo;
