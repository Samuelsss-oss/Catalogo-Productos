import { useState } from 'react';
import {
  SafeAreaView,
  FlatList,
  View,
  Text,
  Image,
  Pressable,
  StyleSheet,
} from 'react-native';

// 1. DATOS: arreglo con los 8 productos.
// Las imagenes se guardaron en la carpeta /assets.

const productosIniciales = [
  { id: '1', nombre: 'Audífonos Bluetooth', precio: 99900, imagen: require ('./assets/audifonos.jpg'), likes: 0 },
  { id: '2', nombre: 'Mochila Antirrobo', precio: 45900, imagen: require ('./assets/mochila.webp'), likes: 0 },
  { id: '3', nombre: 'Smartwatch Deportivo', precio: 690000, imagen: require ('./assets/reloj.webp'), likes: 0 },
  { id: '4', nombre: 'Teclado Mecánico', precio: 124000, imagen: require ('./assets/teclado.webp'), likes: 0 },
  { id: '5', nombre: 'Lámpara LED de Escritorio', precio: 50000, imagen:require ('./assets/lampara.webp'), likes: 0 },
  { id: '6', nombre: 'Mouse Inalámbrico', precio: 47900, imagen: require ('./assets/mouse.webp'), likes: 0 },
  { id: '7', nombre: 'Parlante Portátil', precio: 749900, imagen: require ('./assets/parlante.webp'), likes: 0 },
  { id: '8', nombre: 'Cargador Rápido USB-C', precio: 59900, imagen: require ('./assets/cargador.webp'), likes: 0 },
];

// 2. COMPONENTE ProductCard

function ProductCard({ nombre, precio, imagen, likes, onLike }) {
  return (
    <View style={styles.card}>
      <Image style={styles.imagen} source={imagen} />

      <View style={styles.info}>
        <Text style={styles.nombre}>{nombre}</Text>
        <Text style={styles.precio}>COP {precio.toLocaleString('es-CO')}</Text>
        <Pressable style={styles.boton} onPress={onLike}>
          <Text style={styles.botonTexto}>❤️ {likes}</Text>
        </Pressable>
      </View>
    </View>
  );
}

// 3. COMPONENTE ProductList

function ProductList() {
  const [listaProductos, setListaProductos] = useState(productosIniciales);

  function agregarLike(idSeleccionado) {
    const listaActualizada = listaProductos.map(function (producto) {
      if (producto.id === idSeleccionado) {
        return {
          id: producto.id,
          nombre: producto.nombre,
          precio: producto.precio,
          imagen: producto.imagen,
          likes: producto.likes + 1,
        };
      }
      return producto;
    });

    setListaProductos(listaActualizada);
  }

  return (
    <FlatList
      data={listaProductos}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.lista}
      renderItem={({ item }) => (
        <ProductCard
          nombre={item.nombre}
          precio={item.precio}
          imagen={item.imagen}
          likes={item.likes}
          onLike={() => agregarLike(item.id)}
        />
      )}
    />
  );
}

export default function App() {
  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.titulo}>Catálogo de Productos</Text>
      <ProductList />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f2f2f2',
  },
  titulo: {
    fontSize: 22,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 16,
    marginBottom: 8,
    color: '#222',
  },
  lista: {
    paddingVertical: 16,
  },
  card: {
    flexDirection: 'row',
    backgroundColor: '#ffffff',
    borderRadius: 12,
    padding: 12,
    marginHorizontal: 16,
    marginVertical: 8,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 3,
    elevation: 2,
  },
  imagen: {
    width: 80,
    height: 80,
    borderRadius: 8,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  nombre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
  },
  precio: {
    fontSize: 14,
    color: '#666',
    marginTop: 4,
    marginBottom: 8,
  },
  boton: {
    backgroundColor: '#ffe6e6',
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 20,
    alignSelf: 'flex-start',
  },
  botonTexto: {
    fontSize: 14,
    color: '#d63384',
    fontWeight: '600',
  },
});