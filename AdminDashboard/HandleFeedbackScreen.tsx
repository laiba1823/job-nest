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
import { collection, getDocs, deleteDoc, doc, orderBy, query } from "firebase/firestore";
import { db } from "../../firebase.config";
import { FontAwesome } from "@expo/vector-icons";

type Feedback = {
  id: string;
  email: string;
  text: string;
  createdAt: any;
};

const HandleFeedbackScreen = () => {
  const [feedbacks, setFeedbacks] = useState<Feedback[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchFeedbacks = async () => {
    try {
      const q = query(collection(db, "feedbacks"), orderBy("createdAt", "desc"));
      const snapshot = await getDocs(q);
      const list = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Feedback[];
      setFeedbacks(list);
    } catch (error) {
      console.error("Error fetching feedbacks:", error);
      Alert.alert("Error", "Could not load feedbacks.");
    } finally {
      setLoading(false);
    }
  };

  const deleteFeedback = async (id: string) => {
    try {
      await deleteDoc(doc(db, "feedbacks", id));
      setFeedbacks((prev) => prev.filter((item) => item.id !== id));
      Alert.alert("Deleted", "Feedback deleted successfully.");
    } catch (error) {
      console.error("Error deleting feedback:", error);
      Alert.alert("Error", "Failed to delete feedback.");
    }
  };

  useEffect(() => {
    fetchFeedbacks();
  }, []);

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#FF007F" />
      </View>
    );
  }

  return (
    <ScrollView style={styles.scroll} contentContainerStyle={styles.container}>
      <Text style={styles.title}>User Feedbacks</Text>
      {feedbacks.length === 0 ? (
        <Text style={styles.noFeedbackText}>No feedbacks found.</Text>
      ) : (
        feedbacks.map((feedback) => (
          <View key={feedback.id} style={styles.card}>
            <View style={styles.cardHeader}>
              <FontAwesome name="user" size={20} color="#003366" />
              <Text style={styles.email}>Email: {feedback.email}</Text>
            </View>
            <Text style={styles.message}>{feedback.text}</Text>
            <Text style={styles.timestamp}>
              {feedback.createdAt?.toDate?.().toLocaleString() || "No Date"}
            </Text>
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => deleteFeedback(feedback.id)}
            >
              <Text style={styles.deleteButtonText}>Delete</Text>
            </TouchableOpacity>
          </View>
        ))
      )}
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
  title: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 20,
  },
  noFeedbackText: {
    color: "#ccc",
    fontSize: 16,
    textAlign: "center",
    marginTop: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginBottom: 15,
  },
  cardHeader: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  email: {
    marginLeft: 10,
    fontSize: 14,
    fontWeight: "600",
    color: "#003366",
  },
  message: {
    fontSize: 16,
    color: "#333",
    marginBottom: 8,
  },
  timestamp: {
    fontSize: 12,
    color: "#888",
  },
  deleteButton: {
    marginTop: 10,
    backgroundColor: "#FF007F",
    paddingVertical: 8,
    borderRadius: 5,
    alignItems: "center",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "600",
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: "#003366",
    justifyContent: "center",
    alignItems: "center",
  },
});

export default HandleFeedbackScreen;
