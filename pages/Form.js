// LoginFormRN.jsx
import React, { useState } from "react";
import { View, Text, TextInput, Button, Modal, TouchableOpacity, FlatList } from "react-native";
import { Formik } from "formik";
import * as Yup from "yup";

const validationSchema = Yup.object().shape({
  username: Yup.string()
    .min(3, "Username must be at least 3 characters")
    .required("Username is required"),
  password: Yup.string()
    .min(8, "Password must be at least 8 characters")
    .required("Password is required"),
  email: Yup.string()
    .email("Invalid email address")
    .required("Email is required"),
  phone: Yup.string()
    .matches(/^[0-9]+$/, "Phone number must contain only digits")
    .required("Phone number is required"),
});

export default function Form() {
  const [modalVisible, setModalVisible] = useState(false);
  const [submittedData, setSubmittedData] = useState([]);
  const [showPass, setShowPass] = useState(false);

  return (
    <View style={{ padding: 16 }}>
      <Formik
        initialValues={{ username: "", password: "", email: "", phone: "" }}
        validationSchema={validationSchema}
        onSubmit={(values, actions) => {
          // نحول values لـ array عشان FlatList
          const dataArray = [
            { id: 1, label: "Username", value: values.username },
            { id: 2, label: "Password", value: values.password },
            { id: 3, label: "Email", value: values.email },
            { id: 4, label: "Phone", value: values.phone },
          ];
          setSubmittedData(dataArray);
          setModalVisible(true);
          actions.setSubmitting(false);
        }}
      >
        {({ handleChange, handleBlur, handleSubmit, values, errors, touched, isSubmitting }) => (
          <View>
            <Text>Username</Text>
            <TextInput
              placeholder="username"
              onChangeText={handleChange("username")}
              onBlur={handleBlur("username")}
              value={values.username}
              style={{ borderWidth: 1, padding: 8, marginBottom: 4, borderRadius: 10 }}
            />
            {touched.username && errors.username && <Text style={{ color: "red" }}>{errors.username}</Text>}

            <Text>Password</Text>
            <View style={{ flexDirection: "row", alignItems: "center" }}>
              <TextInput
                placeholder="password"
                secureTextEntry={!showPass}
                onChangeText={handleChange("password")}
                onBlur={handleBlur("password")}
                value={values.password}
                style={{ borderWidth: 1, padding: 8, flex: 1, marginBottom: 4, borderRadius: 10 }}
              />
              <TouchableOpacity onPress={() => setShowPass(v => !v)} style={{ marginLeft: 8 }}>
                <Text>{showPass ? "Hide" : "Show"}</Text>
              </TouchableOpacity>
            </View>
            {touched.password && errors.password && <Text style={{ color: "red" }}>{errors.password}</Text>}

            <Text>Email</Text>
            <TextInput
              placeholder="email"
              keyboardType="email-address"
              onChangeText={handleChange("email")}
              onBlur={handleBlur("email")}
              value={values.email}
              style={{ borderWidth: 1, padding: 8, marginBottom: 4, borderRadius: 10 }}
            />
            {touched.email && errors.email && <Text style={{ color: "red" }}>{errors.email}</Text>}

            <Text>Phone</Text>
            <TextInput
              placeholder="phone"
              keyboardType="numeric"
              onChangeText={handleChange("phone")}
              onBlur={handleBlur("phone")}
              value={values.phone}
              style={{ borderWidth: 1, padding: 8, marginBottom: 8, borderRadius: 10 }}
            />
            {touched.phone && errors.phone && <Text style={{ color: "red" }}>{errors.phone}</Text>}

            <Button title={isSubmitting ? "Loading..." : "Submit"} onPress={handleSubmit} disabled={isSubmitting} />
          </View>
        )}
      </Formik>

      <Modal visible={modalVisible} animationType="slide" transparent={false}>
        <View style={{ padding: 20 }}>
          <Text style={{ fontWeight: "bold", marginBottom: 10 }}>User Data</Text>
          <FlatList
            data={submittedData}
            renderItem={({ item }) => (
              <View style={{ flex: 1, margin: 5 }}>
                <Text style={{ fontWeight: "600" }}>{item.label}:</Text>
                <Text>{item.value}</Text>
              </View>
            )}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between" }}
            showsVerticalScrollIndicator={false}
          />
          <Button title="Close" onPress={() => setModalVisible(false)} />
        </View>
      </Modal>
    </View>
  );
}
