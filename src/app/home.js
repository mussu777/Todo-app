import { View, Text, StyleSheet, FlatList, Image } from "react-native";
import React from "react";
import { useSelector } from "react-redux";
import CustomHeader from "../component/CustomHeader";
import AddButton from "../component/AddButton";
import { screenHeight } from "../utils/Constants";
import TodoItem from "../component/TodoItem";

const Home = () => {
  const state = useSelector((state) => state.todo.todos);
  console.log(state);

  const renderTodoItem = ({ item }) => {
    return (
      <View>
        <TodoItem item={item} />
      </View>
    );
  };

  return (
    <View style={styles.container}>
      <CustomHeader title="Todo App" />
      <FlatList
        data={state}
        renderItem={renderTodoItem}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Image
              source={require("../assets/images/add.png")}
              style={styles.img}
            />
            <Text style={styles.emptyText}>
              Click on plus button to add your todo!
            </Text>
          </View>
        }
        initialNumToRender={10}
        windowSize={10}
        key={(item) => item?.id}
        keyExtractor={(item) => item?.id}
        showsVerticalScrollIndicator={false}
      />
      <AddButton />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "white",
  },
  emptyContainer: {
    height: screenHeight * 0.8,
    justifyContent: "center",
    alignItems: "center",
  },
  img: {
    width: 130,
    height: 130,
    resizeMode: "contain",
    margin: 15,
  },
  emptyText: {
    fontSize: 20,
    fontWeight: 500,
    color: "#888",
    width: "80%",
    textAlign: "center",
  },
});

export default Home;
