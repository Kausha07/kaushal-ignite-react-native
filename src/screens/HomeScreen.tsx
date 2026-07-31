import React from 'react';
import { View, Text, FlatList, TouchableOpacity, StyleSheet } from 'react-native';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/cartSlice';
const MENU = [{ id: '1', name: 'Margherita Pizza', price: 299 },{ id: '2', name: 'Pasta Arrabbiata', price: 249 }];
export default function HomeScreen({ navigation }: any) {
  const dispatch = useDispatch();
  return (
    <View style={s.c}>
      <Text style={s.title}>DineTime</Text>
      <FlatList data={MENU} keyExtractor={i => i.id} renderItem={({ item }) => (
        <View style={s.card}><Text>{item.name}</Text><Text>Rs.{item.price}</Text>
          <TouchableOpacity style={s.btn} onPress={() => dispatch(addItem(item))}><Text style={s.btxt}>Add</Text></TouchableOpacity>
        </View>
      )} />
      <TouchableOpacity onPress={() => navigation.navigate('Cart')}><Text style={s.link}>View Cart</Text></TouchableOpacity>
    </View>
  );
}
const s = StyleSheet.create({
  c: { flex: 1, padding: 16 }, title: { fontSize: 28, fontWeight: 'bold', marginBottom: 12 },
  card: { padding: 12, marginBottom: 8, backgroundColor: '#f5f5f5', borderRadius: 8 },
  btn: { backgroundColor: '#FF6B35', padding: 6, borderRadius: 4, marginTop: 6 },
  btxt: { color: '#fff', textAlign: 'center' }, link: { color: '#FF6B35', textAlign: 'center', marginTop: 16 }
});
