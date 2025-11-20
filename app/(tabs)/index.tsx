import { FlatList, Platform, SafeAreaView, StatusBar } from 'react-native';
import ProductCard from '../../components/ProductCard';

const PRODUCTS = [
  {
    id: '1',
    title: 'Chaussure Sport',
    price: '199 DH',
    description: 'Chaussure confortable pour running et fitness.',
    image: require('../../assets/images/p1.png')
  },
  {
    id: '2',
    title: 'Casque Audio',
    price: '349 DH',
    description: 'Qualité sonore HD + réduction de bruit.',
    image: require('../../assets/images/p2.png')
  },
];


export default function HomeScreen() {
  const buy = (product: any) => {
    alert(`Achat : ${product.title}`);
  };

  return (
    <SafeAreaView
      style={{
        flex: 1,
        paddingTop: Platform.OS === 'android' ? StatusBar.currentHeight : 0,
        padding: 12,
      }}
    >
      <FlatList
        data={PRODUCTS}
        keyExtractor={(item) => item.id}
        numColumns={2}
        renderItem={({ item }) => (
          <ProductCard product={item} onBuy={buy} />
        )}
        contentContainerStyle={{ paddingBottom: 40 }}
      />
    </SafeAreaView>
  );
}
