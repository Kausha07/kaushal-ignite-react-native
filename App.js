import React, { useState } from 'react';
import { StyleSheet, Text, View, FlatList, TouchableOpacity, SafeAreaView, StatusBar } from 'react-native';

const RESTAURANTS = [
  { id: '1', name: 'The Gourmet Kitchen', cuisine: 'Italian • Pasta • Pizza', rating: '4.8 ⭐', deliveryTime: '25 min' },
  { id: '2', name: 'Spice Craft Indian', cuisine: 'North Indian • Biryani', rating: '4.7 ⭐', deliveryTime: '30 min' },
  { id: '3', name: 'Tokyo Sushi Bar', cuisine: 'Japanese • Sushi • Ramen', rating: '4.9 ⭐', deliveryTime: '20 min' },
];

export default function App() {
  const [cartCount, setCartCount] = useState(0);

  const addToCart = () => {
    setCartCount(prev => prev + 1);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="light-content" />
      <View style={styles.header}>
        <Text style={styles.headerTitle}>🍽️ DineTime</Text>
        <TouchableOpacity style={styles.cartBadge}>
          <Text style={styles.cartText}>Cart ({cartCount})</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>Popular Restaurants Near You</Text>

      <FlatList
        data={RESTAURANTS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <View style={styles.cardHeader}>
              <Text style={styles.restaurantName}>{item.name}</Text>
              <Text style={styles.rating}>{item.rating}</Text>
            </View>
            <Text style={styles.cuisine}>{item.cuisine}</Text>
            <View style={styles.cardFooter}>
              <Text style={styles.deliveryTime}>⏱️ {item.deliveryTime}</Text>
              <TouchableOpacity style={styles.button} onPress={addToCart}>
                <Text style={styles.buttonText}>+ Add Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#121212', paddingTop: 20 },
  header: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingHorizontal: 20, paddingBottom: 15 },
  headerTitle: { fontSize: 24, fontWeight: 'bold', color: '#FFFFFF' },
  cartBadge: { backgroundColor: '#FF6B00', paddingHorizontal: 14, paddingVertical: 8, borderRadius: 20 },
  cartText: { color: '#FFFFFF', fontWeight: 'bold', fontSize: 14 },
  sectionTitle: { fontSize: 18, fontWeight: '600', color: '#AAAAAA', marginHorizontal: 20, marginVertical: 10 },
  card: { backgroundColor: '#1E1E1E', marginHorizontal: 20, marginBottom: 15, borderRadius: 12, padding: 16 },
  cardHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  restaurantName: { fontSize: 18, fontWeight: 'bold', color: '#FFFFFF' },
  rating: { fontSize: 14, color: '#FFD700', fontWeight: 'bold' },
  cuisine: { fontSize: 14, color: '#888888', marginTop: 4 },
  cardFooter: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 },
  deliveryTime: { color: '#CCCCCC', fontSize: 14 },
  button: { backgroundColor: '#FF6B00', paddingHorizontal: 12, paddingVertical: 6, borderRadius: 8 },
  buttonText: { color: '#FFFFFF', fontWeight: 'bold' },
});
