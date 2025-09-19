import React, { useState } from 'react';
import { View, Text, Switch, StyleSheet } from 'react-native';

//@ts-ignore
import Freshpaint from '@freshpaint/freshpaint-react-native';

function Settings() {
  const [isTrackingEnabled, setIsTrackingEnabled] = useState(true);

  const handleTrackingToggle = (value: boolean | ((prevState: boolean) => boolean)) => {
    setIsTrackingEnabled(value);
    
    Freshpaint.setOptOut(!value);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Settings</Text>
      
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Privacy</Text>
        
        <View style={styles.settingItem}>
          <Text style={styles.settingLabel}>
            Enable Analytics
          </Text>
          <Switch
            value={isTrackingEnabled}
            onValueChange={handleTrackingToggle}
            trackColor={{ false: "#767577", true: "#81b0ff" }}
            thumbColor={isTrackingEnabled ? "#f4511e" : "#f4f3f4"}
          />
        </View>
        
        <Text style={styles.description}>
          When enabled, we collect anonymous usage data to improve your experience.
          We do not share your personal data with third parties.
        </Text>

        <View style={styles.statusContainer}>
          <Text style={[
            styles.statusText,
            isTrackingEnabled ? styles.statusEnabled : styles.statusDisabled
          ]}>
            {isTrackingEnabled 
              ? "Analytics tracking is active - all events will be recorded"
              : "Analytics tracking is disabled - no events will be recorded (opted-out)"}
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>App Information</Text>
        <Text style={styles.info}>Version: 1.0.0</Text>
        <Text style={styles.info}>Build: 1</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
    color: '#333',
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
    paddingVertical: 10,
  },
  settingLabel: {
    fontSize: 16,
    flex: 1,
    marginRight: 10,
  },
  description: {
    fontSize: 14,
    color: '#666',
    marginTop: 10,
    lineHeight: 20,
  },
  info: {
    fontSize: 14,
    color: '#666',
    marginBottom: 5,
  },
  statusContainer: {
    marginTop: 15,
    padding: 10,
    borderRadius: 8,
    backgroundColor: '#f8f9fa',
  },
  statusText: {
    fontSize: 14,
    textAlign: 'center',
    fontWeight: '500',
  },
  statusEnabled: {
    color: '#2ecc71',
  },
  statusDisabled: {
    color: '#e74c3c',
  },
});

export default Settings; 