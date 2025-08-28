// @ts-nocheck
import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  Alert,
  TouchableOpacity,
} from "react-native";
import { FontAwesome } from "@expo/vector-icons";

const ManageUsersScreen = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  const BACKEND_URL = "http://192.168.100.7:5000"; // Your PC IP

  useEffect(() => {
    fetchUsers();
  }, []);

  // Fetch all users from backend
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await fetch(`${BACKEND_URL}/all-users`);
      const data = await response.json();
      setUsers(data);
    } catch (error) {
      console.error("Error fetching users:", error);
      Alert.alert("Error", "Failed to fetch users.");
    } finally {
      setLoading(false);
    }
  };

  // Block / unblock user
  const toggleBlockUser = async (userId, isBlocked) => {
    try {
      const response = await fetch(`${BACKEND_URL}/block-user/${userId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ block: !isBlocked }),
      });
      const result = await response.json();

      if (response.ok) {
        const updatedUsers = users.map((user) =>
          user.id === userId ? { ...user, isBlocked: !isBlocked } : user
        );
        setUsers(updatedUsers);
        Alert.alert(
          "Success",
          `User has been ${!isBlocked ? "blocked" : "unblocked"} successfully.`
        );
      } else {
        Alert.alert("Error", result.error || "Failed to update user status.");
      }
    } catch (error) {
      console.error("Error updating user:", error);
      Alert.alert("Error", "Something went wrong.");
    }
  };

  // Delete user safely
  const deleteUser = async (userId) => {
    Alert.alert(
      "Confirm Deletion",
      "Are you sure you want to delete this user?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            try {
              // If userId is missing, use email as fallback
              if (!userId) {
                Alert.alert("Error", "Cannot delete user: missing ID.");
                return;
              }

              const response = await fetch(`${BACKEND_URL}/delete-user/${userId}`, {
                method: "DELETE",
              });
              const result = await response.json();
              if (response.ok) {
                Alert.alert("Success", result.message || "User deleted successfully.");
                fetchUsers(); // Refresh list
              } else {
                Alert.alert("Error", result.error || "Failed to delete user.");
              }
            } catch (error) {
              console.error("Delete error:", error);
              Alert.alert("Error", "Something went wrong.");
            }
          },
        },
      ]
    );
  };

  if (loading) {
    return (
      <View style={styles.loader}>
        <ActivityIndicator size="large" color="#FF007F" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Manage Users</Text>
      {users.length === 0 ? (
        <Text style={styles.noUsers}>No users found.</Text>
      ) : (
        users.map((user) => (
          <View key={user.id || user.email} style={styles.userCard}>
            <FontAwesome name="user" size={24} color="#003366" />
            <View style={styles.info}>
              <Text style={styles.name}>{user.fullName || user.name || "No Name"}</Text>
              <Text style={styles.email}>{user.email}</Text>
              <Text
                style={[
                  styles.status,
                  { color: user.isBlocked ? "red" : "green" },
                ]}
              >
                Status: {user.isBlocked ? "Blocked" : "Active"}
              </Text>
            </View>

            <View style={styles.actions}>
              <TouchableOpacity
                style={[
                  styles.blockButton,
                  { backgroundColor: user.isBlocked ? "#2ecc71" : "#e74c3c" },
                ]}
                onPress={() => toggleBlockUser(user.id, user.isBlocked)}
              >
                <Text style={styles.blockButtonText}>
                  {user.isBlocked ? "Unblock" : "Block"}
                </Text>
              </TouchableOpacity>

              <TouchableOpacity
                onPress={() => deleteUser(user.id)}
                style={styles.deleteButton}
              >
                <FontAwesome name="trash" size={24} color="red" />
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#003366",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  loader: {
    flex: 1,
    backgroundColor: "#003366",
    justifyContent: "center",
    alignItems: "center",
  },
  userCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 10,
  },
  info: {
    flex: 1,
    marginLeft: 15,
  },
  name: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#003366",
  },
  email: {
    fontSize: 14,
    color: "#555",
  },
  status: {
    fontSize: 14,
    marginTop: 5,
    fontWeight: "600",
  },
  noUsers: {
    color: "#fff",
    fontSize: 16,
    textAlign: "center",
    marginTop: 50,
  },
  actions: {
    flexDirection: "row",
    alignItems: "center",
  },
  blockButton: {
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 8,
    marginRight: 10,
    justifyContent: "center",
    alignItems: "center",
  },
  blockButtonText: {
    color: "#fff",
    fontWeight: "bold",
  },
  deleteButton: {
    justifyContent: "center",
  },
});

export default ManageUsersScreen;
