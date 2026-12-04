import { View, Text, StyleSheet, TextInput, Modal } from "react-native";
import React, { useState } from "react";
import MaterialCommunityIcons from "@expo/vector-icons/MaterialCommunityIcons";
import Octicons from "@expo/vector-icons/Octicons";
import { useDispatch } from "react-redux";
import { deleteTodo, updateTodo } from "../redux/reducers/todoSlice";
import CustomButton from "./CustomButton";
import Ionicons from "@expo/vector-icons/Ionicons";

const TodoItem = ({ item }) => {
  const [value, setValue] = useState(item?.title);
  const [description, setDescription] = useState(item?.description);
  const [visible, setVisible] = useState(false);

  const dispatch = useDispatch();
  const deleteHandler = async () => {
    dispatch(deleteTodo({ id: item?.id }));
  };

  const onUpdate = async () => {
    dispatch(
      updateTodo({ id: item?.id, title: value, description: description })
    );
    setVisible(false);
  };

  return (
    <>
      <View style={styles.container}>
        <View style={styles.infoContainer}>
          <Text style={styles.title}>{item?.title}</Text>
          <Text style={styles.desc}>{item?.description}</Text>
        </View>

        <View style={styles.iconContainer}>
          <MaterialCommunityIcons
            name="pencil-circle"
            size={29}
            color="#0090B0"
            onPress={() => setVisible(true)}
          />
          <Octicons
            onPress={deleteHandler}
            name="trash"
            size={27}
            color="red"
          />
        </View>
      </View>
      <Modal animationType="slide" transparent={true} visible={visible} onRequestClose={() => setVisible(false)}>
        <View style={styles.modal}>
          <View style={styles.modalContainer}>
            <Ionicons
              onPress={() => setVisible(false)}
              name="close-circle-sharp"
              style={styles.closeIcon}
              size={24}
              color="black"
            />
            <View style={styles.modalContainer}>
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
              <CustomButton title="Update" onPress={onUpdate} />
            </View>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    shadowColor: "#000",
    elevation: 10,
    shadowOffset: { width: 1, height: 1 },
    shadowRadius: 2,
    shadowOpacity: 0.2,
    backgroundColor: "#f2f2f2",
    margin: 10,
    borderRadius: 10,
    padding: 10,
  },
  infoContainer: {
    width: "70%",
  },
  iconContainer: {
    width: "25%",
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 25,
  },
  title: {
    fontSize: 16,
    fontWeight: "500",
    color: "#222",
  },
  desc: {
    fontSize: 14,
    color: "#888",
    textAlign: "left",
  },
  modal: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.2)",
    justifyContent: "center",
    alignItems: "center",
  },

  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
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
  modalContainer: {
    backgroundColor: "white",
    margin: 10,
    padding: 10,
    borderRadius: 15,
    width: "90%",
  },
  closeIcon: {
    position: "absolute",
    top: 10,
    right: 10,
  },
});

export default TodoItem;
