import React, { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Button,
  FlatList,
  StyleSheet,
  Text,
  View,
} from "react-native";

type Employee = {
  id: number;
  employee_name: string;
  employee_age: number;
  employee_salary: number;
};

type ApiResponse = {
  status: string;
  data: Employee[];
  message: string;
};

export default function HomeScreen() {
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<boolean>(false);

  const fetchEmployees = async () => {
    setLoading(true);
    setError(false);

    try {
      const response = await fetch(
        "https://dummy.restapiexample.com/api/v1/employees",
      );
      const json: ApiResponse = await response.json();

      // FILTER: salary > 500000
      const filtered = json.data.filter(
        (emp) => Number(emp.employee_salary) > 500000,
      );

      setEmployees(filtered);
    } catch (err) {
      console.error(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // FUNCTION WARNA BERDASARKAN UMUR
  const getColor = (age: number) => {
    if (age >= 50) return "green";
    if (age >= 40) return "yellow";
    if (age >= 30) return "blue";
    if (age >= 20) return "red";
    return "white";
  };

  // LOADING STATE
  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" />
        <Text>Loading employees...</Text>
      </View>
    );
  }

  // ERROR STATE
  if (error) {
    return (
      <View style={styles.center}>
        <Text>Failed to load data</Text>
        <Button title="Reload" onPress={fetchEmployees} />
      </View>
    );
  }

  // EMPTY STATE
  if (employees.length === 0) {
    return (
      <View style={styles.center}>
        <Text>No employees found</Text>
        <Button title="Reload" onPress={fetchEmployees} />
      </View>
    );
  }

  // MAIN UI
  return (
    <View style={{ flex: 1 }}>
      <Button title="Reload" onPress={fetchEmployees} />

      <FlatList
        data={employees}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View
            style={[
              styles.card,
              { backgroundColor: getColor(Number(item.employee_age)) },
            ]}
          >
            <Text style={styles.text}>Name: {item.employee_name}</Text>
            <Text style={styles.text}>Age: {item.employee_age}</Text>
            <Text style={styles.text}>Salary: {item.employee_salary}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    padding: 15,
    margin: 10,
    borderRadius: 10,
  },
  text: {
    fontSize: 16,
    marginBottom: 5,
  },
  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});
