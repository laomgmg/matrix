
import React, { useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  SafeAreaView,
} from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function SettingsScreen() {
  const [newMatches, setNewMatches] = useState(true);
  const [messages, setMessages] = useState(true);
  const [discoverTips, setDiscoverTips] = useState(false);

  const sections = [
    {
      title: "Account",
      items: [
        { icon: "person-outline", title: "Account details", subtitle: "Email, password and verification" },
        { icon: "eye-outline", title: "Discovery preferences", subtitle: "Who you want to meet" },
      ],
    },
    {
      title: "Privacy & safety",
      items: [
        { icon: "shield-outline", title: "Privacy controls", subtitle: "Profile visibility and activity" },
        { icon: "close-outline", title: "Blocked accounts", subtitle: "Manage blocked students" },
      ],
    },
  ];

  const notifications = [
    {
      icon: "heart-outline",
      title: "New matches",
      subtitle: "When someone likes you back",
      value: newMatches,
      setter: setNewMatches,
    },
    {
      icon: "chatbubble-outline",
      title: "Messages",
      subtitle: "New messages and replies",
      value: messages,
      setter: setMessages,
    },
    {
      icon: "sparkles-outline",
      title: "Discover tips",
      subtitle: "Helpful connection suggestions",
      value: discoverTips,
      setter: setDiscoverTips,
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >
        <Text style={styles.heading}>Settings</Text>
        <Text style={styles.description}>
          Make Team Matrix work for you.
        </Text>

        {sections.map((section) => (
          <View key={section.title}>
            <Text style={styles.sectionTitle}>{section.title}</Text>
            <View style={styles.card}>
              {section.items.map((item, index) => (
                <TouchableOpacity
                  key={item.title}
                  style={[
                    styles.row,
                    index !== section.items.length - 1 && styles.border,
                  ]}
                >
                  <View style={styles.iconBox}>
                    <Ionicons
                      name={item.icon as any}
                      size={21}
                      color="#713BFF"
                    />
                  </View>

                  <View style={styles.rowText}>
                    <Text style={styles.rowTitle}>{item.title}</Text>
                    <Text style={styles.subtitle}>{item.subtitle}</Text>
                  </View>

                  <Ionicons name="chevron-forward" size={19} color="#25213B" />
                </TouchableOpacity>
              ))}
            </View>
          </View>
        ))}

        <Text style={styles.sectionTitle}>Notifications</Text>
        <View style={styles.card}>
          {notifications.map((item, index) => (
            <View
              key={item.title}
              style={[
                styles.row,
                index !== notifications.length - 1 && styles.border,
              ]}
            >
              <View style={styles.iconBox}>
                <Ionicons
                  name={item.icon as any}
                  size={21}
                  color="#713BFF"
                />
              </View>

              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{item.title}</Text>
                <Text style={styles.subtitle}>{item.subtitle}</Text>
              </View>

              <Switch
                value={item.value}
                onValueChange={item.setter}
                trackColor={{ false: "#DAD5DF", true: "#713BFF" }}
                thumbColor="#FFFFFF"
              />
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.logout}>
          <Ionicons name="log-in-outline" size={21} color="#E0444D" />
          <Text style={styles.logoutText}>Log out</Text>
        </TouchableOpacity>

        <Text style={styles.version}>Team Matrix · Version 1.0</Text>
      </ScrollView>

      <View style={styles.tabBar}>
        {[
          { icon: "compass-outline", label: "Discover" },
          { icon: "person-add-outline", label: "Matches" },
          { icon: "chatbubble-outline", label: "Messages" },
          { icon: "person-outline", label: "Profile" },
          { icon: "settings-outline", label: "Settings" },
        ].map((tab) => {
          const active = tab.label === "Settings";

          return (
            <TouchableOpacity key={tab.label} style={styles.tab}>
              <View style={active ? styles.activeTab : undefined}>
                <Ionicons
                  name={tab.icon as any}
                  size={20}
                  color={active ? "#713BFF" : "#A39BAF"}
                />
              </View>
              <Text style={[styles.tabText, active && styles.activeText]}>
                {tab.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFF9F2",
  },
  content: {
    paddingHorizontal: 20,
    paddingTop: 15,
    paddingBottom: 25,
  },
  heading: {
    fontSize: 27,
    fontWeight: "bold",
    color: "#30283D",
  },
  description: {
    fontSize: 11,
    color: "#92899B",
    marginTop: 3,
    marginBottom: 22,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: "700",
    color: "#82798C",
    marginBottom: 9,
    marginTop: 5,
  },
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 17,
    marginBottom: 17,
    overflow: "hidden",
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: 9,
    paddingVertical: 11,
    minHeight: 67,
  },
  border: {
    borderBottomWidth: 0.6,
    borderBottomColor: "#F0EDF2",
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 13,
    backgroundColor: "#F0E9FF",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  rowText: {
    flex: 1,
  },
  rowTitle: {
    fontSize: 11,
    fontWeight: "600",
    color: "#393347",
  },
  subtitle: {
    fontSize: 8,
    color: "#A39BAA",
    marginTop: 4,
  },
  logout: {
    backgroundColor: "#FFE5E3",
    height: 47,
    borderRadius: 15,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    marginTop: -2,
  },
  logoutText: {
    color: "#DF414B",
    fontWeight: "700",
    fontSize: 13,
  },
  version: {
    textAlign: "center",
    fontSize: 8,
    color: "#AAA1AD",
    marginTop: 13,
  },
  tabBar: {
    flexDirection: "row",
    backgroundColor: "#FFFFFF",
    height: 68,
    justifyContent: "space-around",
    alignItems: "center",
    borderTopWidth: 0.5,
    borderTopColor: "#F0EDF2",
  },
  tab: {
    alignItems: "center",
    justifyContent: "center",
    gap: 3,
  },
  activeTab: {
    backgroundColor: "#F0E9FF",
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: 10,
  },
  tabText: {
    fontSize: 8,
    color: "#A39BAF",
  },
  activeText: {
    color: "#713BFF",
    fontWeight: "700",
  },
});
