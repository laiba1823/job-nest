import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from "react-native";
import { collection, getDocs } from "firebase/firestore";
import { db } from "../../firebase.config";


const AppAnalyticsScreen = () => {
  const [activeUsers, setActiveUsers] = useState(0);
  const [usage, setUsage] = useState(0); // Based on savedJobs count
  const [growth, setGrowth] = useState(0); // Dummy/static for now
  const [avgSession, setAvgSession] = useState(5.4); // Optional/static

  const fetchAnalytics = async () => {
    try {
      // ✅ 1. Count users
      const usersSnapshot = await getDocs(collection(db, "users"));
      setActiveUsers(usersSnapshot.size);

      // ✅ 2. Count savedJobs
      const savedSnapshot = await getDocs(collection(db, "savedJobs"));
      const usageRate = Math.min(100, Math.round((savedSnapshot.size / usersSnapshot.size) * 100));
      setUsage(usageRate || 0);

      // ✅ 3. Dummy growth (you can compute with old snapshot diff if stored)
      setGrowth(10); // Or remove if you don’t track growth

      Alert.alert("Analytics Loaded", "Latest data fetched.");
    } catch (error) {
      Alert.alert("Error", "Failed to load analytics data.");
    }
  };

  useEffect(() => {
    fetchAnalytics();
  }, []);

  return (
    <ScrollView style={styles.container} contentContainerStyle={{ paddingBottom: 30 }}>
      <Text style={styles.title}>App Analytics</Text>
      <Text style={styles.subtitle}>View real usage statistics and user data.</Text>

      <View style={styles.card}>
        <Text style={styles.cardTitle}>User Engagement</Text>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Active Users:</Text>
          <Text style={styles.statValue}>{activeUsers}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Average Session (min):</Text>
          <Text style={styles.statValue}>{avgSession}</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Usage Rate:</Text>
          <View style={styles.barBackground}>
            <View style={[styles.usageBar, { width: `${usage}%` }]} />
          </View>
          <Text style={styles.statValue}>{usage}%</Text>
        </View>

        <View style={styles.statRow}>
          <Text style={styles.statLabel}>Growth:</Text>
          <Text style={[styles.statValue, growth >= 0 ? styles.positive : styles.negative]}>
            {growth >= 0 ? `+${growth}%` : `${growth}%`}
          </Text>
        </View>

        <TouchableOpacity style={styles.button} onPress={fetchAnalytics}>
          <Text style={styles.buttonText}>Refresh Data</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#003366",
    paddingHorizontal: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#fff",
    marginBottom: 5,
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#aad4ff",
    marginBottom: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#0a4d99",
    borderRadius: 12,
    padding: 20,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 5,
  },
  cardTitle: {
    fontSize: 20,
    fontWeight: "600",
    color: "#e0f0ff",
    marginBottom: 15,
  },
  statRow: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 15,
  },
  statLabel: {
    flex: 1.5,
    fontSize: 16,
    color: "#cce6ff",
  },
  statValue: {
    flex: 1,
    fontSize: 16,
    fontWeight: "700",
    color: "#fff",
    textAlign: "right",
  },
  usageBar: {
    height: 12,
    backgroundColor: "#FF007F",
    borderRadius: 6,
  },
  barBackground: {
    flex: 2,
    height: 12,
    backgroundColor: "#fff",
    borderRadius: 6,
    marginHorizontal: 10,
  },
  positive: {
    color: "#00ff00",
  },
  negative: {
    color: "#ff4444",
  },
  button: {
    marginTop: 25,
    backgroundColor: "#007acc",
    paddingVertical: 12,
    borderRadius: 8,
  },
  buttonText: {
    color: "#e0f7ff",
    fontWeight: "bold",
    fontSize: 18,
    textAlign: "center",
  },
});

export default AppAnalyticsScreen;
