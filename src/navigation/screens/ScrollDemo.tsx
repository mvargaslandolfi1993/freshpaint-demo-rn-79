import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';

export function ScrollDemo() {
  const [scrollPos, setScrollPos] = useState({ x: 0, y: 0 });
  const windowWidth = Dimensions.get('window').width;

  const handleScroll = (event: any) => {
    const { contentOffset } = event.nativeEvent;
    setScrollPos(contentOffset);
    console.log('Scroll Event:', {
      contentOffset,
      x: contentOffset.x,
      y: contentOffset.y
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>ScrollView Tracking Demo</Text>

      {/* Vertical ScrollView */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Vertical Scroll</Text>
        <Text style={styles.scrollInfo}>
          Scroll Position - Y: {scrollPos.y.toFixed(2)}
        </Text>
        <ScrollView 
          style={styles.verticalScroll}
          onMomentumScrollEnd={handleScroll}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <View key={`v-${num}`} style={styles.scrollItem}>
              <Text style={styles.itemText}>Vertical Item {num}</Text>
            </View>
          ))}
        </ScrollView>
      </View>

      {/* Horizontal ScrollView with Paging */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Horizontal Scroll (Paged)</Text>
        <Text style={styles.scrollInfo}>
          Page Position - X: {(scrollPos.x / windowWidth).toFixed(2)}
        </Text>
        <ScrollView 
          horizontal
          pagingEnabled
          style={styles.horizontalScroll}
          onMomentumScrollEnd={handleScroll}
        >
          {[1, 2, 3, 4, 5].map((num) => (
            <View 
              key={`h-${num}`} 
              style={[styles.pageItem, { width: windowWidth - 40 }]}
            >
              <Text style={styles.itemText}>Page {num}</Text>
            </View>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
    textAlign: 'center',
  },
  section: {
    marginBottom: 30,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: '600',
    marginBottom: 10,
  },
  scrollInfo: {
    textAlign: 'center',
    marginVertical: 10,
    fontSize: 16,
    color: '#666',
  },
  verticalScroll: {
    height: 200,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  horizontalScroll: {
    height: 200,
  },
  scrollItem: {
    height: 100,
    backgroundColor: '#e0e0e0',
    margin: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  pageItem: {
    height: 180,
    backgroundColor: '#e0e0e0',
    marginRight: 10,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  itemText: {
    fontSize: 20,
    fontWeight: '600',
    color: '#333',
  },
}); 