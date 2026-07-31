import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useSelector } from 'react-redux';
import { RootState } from '../store';
export default function CartScreen() {
  const items = useSelector((s: RootState) => s.cart.items);
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return (
    <View style={{ flex: 1, padding: 16 }}>
      <Text style={{ fontSize: 24, fontWeight: 'bold', marginBottom: 12 }}>Your Cart</Text>
      {items.length === 0 ? <Text>Cart is empty</Text> :
        <><FlatList data={items} keyExtractor={i => i.id} renderItem={({ item }) => (
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 8 }}>
            <Text>{item.name} x{item.quantity}</Text><Text>Rs.{item.price * item.quantity}</Text>
          </View>
        )} /><Text style={{ fontSize: 18, fontWeight: 'bold', marginTop: 12 }}>Total: Rs.{total}</Text></>
      }
    </View>
  );
}
