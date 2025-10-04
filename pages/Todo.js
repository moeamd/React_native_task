import React, { useState } from "react";
import { Button, TextInput, View, Text, TouchableOpacity } from "react-native";

export const Todo = () => {
  const [todos, setTodos] = useState([]);
  const [todo, setTodo] = useState("");

  const handelComplete = (Id)=> {
    const update = todos.map((item)=> {
        return item.id === Id ? {...item , complete:!item.complete} : item
    })
    setTodos(update)
  }

  return (
    <View style={{ padding: 16 }}>
      {/* Input + Button */}
      <View style={{ marginBottom: 16 }}>
        <TextInput
          placeholder="Add Todo"
          onChangeText={setTodo}
          value={todo}
          style={{
            borderWidth: 1,
            padding: 8,
            flex: 1,
            marginBottom: 8,
            borderRadius: 10,
            borderColor: "#ccc",
          }}
        />
        <Button
          title="Add Todo"
          onPress={() => {
            if (todo.trim().length > 0) {
              setTodos([
                ...todos,
                { text: todo, id: Date.now(), complete: false },
              ]);
              setTodo("");
            }
          }}
        />
      </View>

      {/* List of Todos */}
      <View>
        {todos.map((item) => (
          <TouchableOpacity
            key={item.id}
            onPress={()=> handelComplete(item.id)}
            style={{
              backgroundColor: item.complete ? "#ddd" : "#fff",
              padding: 12,
              marginBottom: 10,
              borderRadius: 12,
              flexDirection: "row",
              alignItems: "center",
              justifyContent: "space-between",
              shadowColor: "#000",
              shadowOpacity: 0.1,
              shadowOffset: { width: 0, height: 2 },
              shadowRadius: 4,
              elevation: 2, // shadow for Android
            }}
          >
            <Text style={{ fontSize: 16, color: "#333" }}>{item.text}</Text>
            <Text style={{ fontSize: 12, color: "#888" }}>
              {item.complete ? " Done" : " Not Complete"}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
};
