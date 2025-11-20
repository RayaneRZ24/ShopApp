import React from 'react';
import { View, Text, Image, TouchableOpacity, StyleSheet } from 'react-native';

export default function ProductCard({ product, onBuy }) {
  return (
    <View style={styles.card}>
      <Image
        source={product.image}
        style={styles.image}
        resizeMode="cover"
      />

      <View style={styles.headerRow}>
        <Text style={styles.title} numberOfLines={1}>{product.title}</Text>
        <Text style={styles.price}>{product.price}</Text>
      </View>

      <Text style={styles.description} numberOfLines={2}>
        {product.description}
      </Text>

      <TouchableOpacity style={styles.buyBtn} onPress={() => onBuy(product)}>
        <Text style={styles.buyBtnText}>Acheter</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    padding: 12,
    width: 250,
    margin: 10,

    // Ombres : OK dans Expo car basé sur RN
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 4,
  },

  image: {
    width: '100%',
    height: 140,
    borderRadius: 10,
    marginBottom: 10,
  },

  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },

  title: {
    fontSize: 16,
    fontWeight: '700',
    flex: 1,
    marginRight: 8,
  },

  price: {
    fontSize: 16,
    fontWeight: '700',
    color: '#e91e63',
  },

  description: {
    color: '#555',
    fontSize: 13,
    marginBottom: 10,
  },

  buyBtn: {
    alignSelf: 'center',
    backgroundColor: '#1976d2',
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 20,
  },

  buyBtnText: {
    color: '#fff',
    fontWeight: '600',
  },
});
