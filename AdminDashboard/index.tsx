import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from "react-native";
import { useRouter } from "expo-router";
import { FontAwesome, Ionicons } from "@expo/vector-icons";
import { getAuth, signOut } from "firebase/auth";

const AdminDashboard = () => {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const auth = getAuth();
    const user = auth.currentUser;

    if (user) {
      if (user.email === "laibamunir1823@gmail.com") {
        setIsAdmin(true);
      } else {
        Alert.alert("Access Denied", "You are not authorized to access this page.");
        router.replace("/"); // Redirect to home or login
      }
    } else {
      Alert.alert("Not Logged In", "Please login to access the admin dashboard.");
      router.replace("/"); // Redirect to login
    }

    setLoading(false);
  }, []);

  const handleLogout = async () => {
    try {
      const auth = getAuth();
      await signOut(auth);
      router.replace("/signin"); // Redirect to signin screen
    } catch (error) {
      console.error("Logout error:", error);
      Alert.alert("Error", "Failed to logout. Try again.");
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF007F" />
      </View>
    );
  }

  if (!isAdmin) return null;

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      {/* Logout button at top-right */}
      <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
        <Ionicons name="log-out-outline" size={28} color="#fff" />
        <Text style={styles.logoutText}>Logout</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Welcome, Admin!</Text>

      <View style={styles.profileCard}>
        <FontAwesome name="user-circle" size={40} color="#fff" />
        <View style={styles.profileInfo}>
          <Text style={styles.profileName}>Laiba Munir</Text>
          <Text style={styles.profileEmail}>laibamunir1823@gmail.com</Text>
        </View>
      </View>

      <View style={styles.sectionTitleContainer}>
        <Text style={styles.sectionTitle}>Dashboard</Text>
      </View>

      <View style={styles.cardContainer}>
        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/AdminDashboard/ManageUsersScreen")}
        >
          <FontAwesome name="users" size={30} color="#003366" />
          <Text style={styles.cardText}>Manage Users</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/AdminDashboard/AppAnalyticsScreen")}
        >
          <Ionicons name="stats-chart" size={30} color="#003366" />
          <Text style={styles.cardText}>App Analytics</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.card}
          onPress={() => router.push("/AdminDashboard/HandleFeedbackScreen")}
        >
          <Ionicons name="chatbubbles" size={30} color="#003366" />
          <Text style={styles.cardText}>Handle Feedback</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  scroll: {
    flex: 1,
    backgroundColor: "#003366",
  },
  container: {
    flexGrow: 1,
    padding: 20,
    backgroundColor: "#003366",
  },
  logoutButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-end",
    marginBottom: 10,
    padding: 5,
  },
  logoutText: {
    color: "#fff",
    fontWeight: "bold",
    marginLeft: 5,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 20,
    padding: 15,
    backgroundColor: "#005599",
    borderRadius: 10,
  },
  profileInfo: {
    marginLeft: 15,
  },
  profileName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },
  profileEmail: {
    fontSize: 14,
    color: "#d0d0d0",
  },
  sectionTitleContainer: {
    marginBottom: 10,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FF007F",
  },
  cardContainer: {
    flexDirection: "column",
    justifyContent: "flex-start",
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    padding: 20,
    borderRadius: 10,
    alignItems: "center",
    marginVertical: 10,
  },
  cardText: {
    marginTop: 10,
    fontSize: 14,
    fontWeight: "500",
    textAlign: "center",
    color: "#003366",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#003366",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default AdminDashboard;
