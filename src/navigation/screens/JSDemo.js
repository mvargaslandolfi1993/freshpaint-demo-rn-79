import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  Switch,
  TextInput,
  TouchableOpacity,
  TouchableHighlight,
  TouchableWithoutFeedback,
  TouchableNativeFeedback,
  ScrollView,
  Pressable,
  Platform,
  Alert,
} from "react-native";
//@ts-ignore
import Freshpaint from "@freshpaint/freshpaint-react-native";

// Import wrapped components with Freshpaint
const TrackedTouchableHighlight =
  Freshpaint.withFreshpaintTouchableAutocapture(TouchableHighlight);
const TrackedTouchableWithoutFeedback =
  Freshpaint.withFreshpaintTouchableAutocapture(TouchableWithoutFeedback);

/**
 * Component that demonstrates all Freshpaint capabilities
 */
export function JSDemo() {
  // States for different controls
  const [isEnabled, setIsEnabled] = useState(false);
  const [text, setText] = useState("");
  const [userId, setUserId] = useState("");
  const [groupId, setGroupId] = useState("");

  // Effect to set initial properties
  useEffect(() => {
    // Add initial properties that will be available in all events
    Freshpaint.addInitialEventProperties({
      app_version: "1.0.0",
      platform: Platform.OS,
    });

    // Add properties that can be overwritten
    Freshpaint.addEventProperties({
      last_screen: "FreshpaintDemo",
    });
  }, []);

  // Handlers for different events
  const handleSwitchChange = (value) => {
    setIsEnabled(value);
    console.log("Switch changed to:", value);
  };

  const handleTextChange = (text) => {
    setText(text);
    console.log("Text changed to:", text);
  };

  const handlePress = (buttonType) => {
    console.log(`${buttonType} pressed`);
  };

  // Main Freshpaint API methods
  const handleIdentify = () => {
    // Identify user with properties
    Freshpaint.identify(userId, {
      email: `${userId}@example.com`,
      subscription_type: "premium",
      last_login: new Date().toISOString(),
    });
    Alert.alert("User Identified", `ID: ${userId}`);
  };

  const handleGroup = () => {
    // Assign user to a group with properties
    Freshpaint.group(groupId, {
      group_type: "team",
      group_plan: "enterprise",
      member_count: 5,
    });
    Alert.alert("Group Assigned", `Group ID: ${groupId}`);
  };

  const handleCustomEvent = () => {
    // Send custom event with properties
    Freshpaint.track("custom_demo_action", {
      action_type: "button_click",
      screen: "demo",
      timestamp: new Date().toISOString(),
    });
    Alert.alert("Event Sent", "custom_demo_action");
  };

  const handleReset = () => {
    // Reset user state
    Freshpaint.reset();
    setUserId("");
    setGroupId("");
    Alert.alert("State Reset", "All user data has been cleared");
  };

  const handleRemoveProperty = () => {
    // Remove a specific property
    Freshpaint.removeEventProperty("last_screen");
    Alert.alert("Property Removed", "last_screen property was removed");
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Complete Freshpaint Demo (JS)</Text>

      {/* Main Freshpaint API */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Main API</Text>

        <TextInput
          style={styles.input}
          value={userId}
          onChangeText={setUserId}
          placeholder="Enter User ID"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={handleIdentify}>
          <Text style={styles.buttonText}>Identify User</Text>
        </TouchableOpacity>

        <TextInput
          style={styles.input}
          value={groupId}
          onChangeText={setGroupId}
          placeholder="Enter Group ID"
          placeholderTextColor="#999"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={handleGroup}>
          <Text style={styles.buttonText}>Assign Group</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={handleCustomEvent}>
          <Text style={styles.buttonText}>Send Custom Event</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#ff6b6b" }]}
          onPress={handleReset}>
          <Text style={styles.buttonText}>Reset State</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, { backgroundColor: "#ffeaa7" }]}
          onPress={handleRemoveProperty}>
          <Text style={[styles.buttonText, { color: "#2d3436" }]}>
            Remove Property
          </Text>
        </TouchableOpacity>
      </View>

      {/* 1. Switch Component - tracked via instrumentSwitchComponent */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>1. Switch Tracking</Text>
        <Switch
          testID="demo-switch"
          value={isEnabled}
          onValueChange={handleSwitchChange}
          trackColor={{ false: "#767577", true: "#81b0ff" }}
          thumbColor={isEnabled ? "#f5dd4b" : "#f4f3f4"}
          ios_backgroundColor="#3e3e3e"
        />
      </View>

      {/* 2. TextInput - tracked via instrumentTextInput */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>2. TextInput Tracking</Text>
        <TextInput
          testID="demo-text-input"
          style={styles.input}
          value={text}
          onChangeText={handleTextChange}
          placeholder="Type something..."
          placeholderTextColor="#999"
        />
      </View>

      {/* 3. Touchable Components - tracked via instrumentTouchables */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          3. Touchable Components Tracking
        </Text>

        <TouchableOpacity
          style={styles.button}
          onPress={() => handlePress("TouchableOpacity")}>
          <Text style={styles.buttonText}>TouchableOpacity</Text>
        </TouchableOpacity>

        <TrackedTouchableHighlight
          style={styles.button}
          onPress={() => handlePress("TouchableHighlight")}
          underlayColor="#DDDDDD">
          <Text style={styles.buttonText}>TouchableHighlight (Tracked)</Text>
        </TrackedTouchableHighlight>

        <TrackedTouchableWithoutFeedback
          onPress={() => handlePress("TouchableWithoutFeedback")}>
          <View style={styles.button}>
            <Text style={styles.buttonText}>
              TouchableWithoutFeedback (Tracked)
            </Text>
          </View>
        </TrackedTouchableWithoutFeedback>

        {Platform.OS === "android" && (
          <TouchableNativeFeedback
            onPress={() => handlePress("TouchableNativeFeedback")}
            background={TouchableNativeFeedback.SelectableBackground()}>
            <View style={styles.button}>
              <Text style={styles.buttonText}>TouchableNativeFeedback</Text>
            </View>
          </TouchableNativeFeedback>
        )}
      </View>

      {/* 4. Pressable - tracked via instrumentPressableHoc */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>4. Pressable Tracking</Text>
        <Pressable
          style={({ pressed }) => [
            styles.button,
            { opacity: pressed ? 0.5 : 1 },
          ]}
          onPress={() => handlePress("Pressable")}>
          <Text style={styles.buttonText}>Pressable</Text>
        </Pressable>
      </View>

      {/* 6. Ignored Components - using FreshpaintIgnore */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>6. Ignored Components</Text>
        <Freshpaint.Ignore>
          <TouchableOpacity
            style={styles.button}
            onPress={() => console.log("Not tracked")}>
            <Text style={styles.buttonText}>This button won't be tracked</Text>
          </TouchableOpacity>
        </Freshpaint.Ignore>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },
  section: {
    marginBottom: 30,
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#f5f5f5",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "600",
    marginBottom: 10,
  },
  input: {
    height: 40,
    borderColor: "gray",
    borderWidth: 1,
    borderRadius: 5,
    paddingHorizontal: 10,
    backgroundColor: "white",
    marginBottom: 10,
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 5,
    marginVertical: 5,
    alignItems: "center",
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "600",
  },
  scrollInfo: {
    textAlign: "center",
    marginVertical: 10,
  },
  scrollSpace: {
    height: 200,
    backgroundColor: "#e0e0e0",
    borderRadius: 8,
  },
}); 