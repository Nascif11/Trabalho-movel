import React, { useEffect, useState } from 'react';
import { View, StyleSheet } from 'react-native';
import MapView, { Marker } from 'react-native-maps';

// 🔥 Firebase (MODULAR)
import { initializeApp, getApps, getApp } from 'firebase/app';
import { getFirestore, collection, getDocs } from 'firebase/firestore';

// 🔑 CONFIG FIREBASE (COLOQUE OS SEUS DADOS)
const firebaseConfig = {
  apiKey: "AIzaSyAz93ePPypP-udhzYDT4H-A-HBercxLPp8",
  authDomain: "trab-desenvolvimento-movel.firebaseapp.com",
  projectId: "trab-desenvolvimento-movel",
  storageBucket: "trab-desenvolvimento-movel.firebasestorage.app",
  messagingSenderId: "691007775116",
  appId: "1:691007775116:web:63bdf3653fd8f8967476a9",
  measurementId: "G-LVR16SFK5L"
};

// ✅ Inicializa Firebase UMA vez só
const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApp();

const db = getFirestore(app);

export default function App() {
  const [places, setPlaces] = useState([]);

  useEffect(() => {
    loadPlaces();
  }, []);

  async function loadPlaces() {
    try {
      const querySnapshot = await getDocs(collection(db, 'lugares'));

      let lista = [];

      querySnapshot.forEach((doc) => {
        const data = doc.data();

        if (data.latitude && data.longitude) {
          lista.push({
            id: doc.id,
            nome: data.nome,
            descricao: data.descricao,
            latitude: data.latitude,
            longitude: data.longitude
          });
        }
      });

      setPlaces(lista);

    } catch (error) {
      console.log("ERRO FIRESTORE:", error);
    }
  }

  return (
    <View style={styles.container}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: -21.7600,
          longitude: -43.3490,
          latitudeDelta: 0.08,
          longitudeDelta: 0.08,
        }}
      >
        {places.map((place) => (
          <Marker
            key={place.id}
            coordinate={{
              latitude: place.latitude,
              longitude: place.longitude
            }}
            title={place.nome}
            description={place.descricao}
          />
        ))}
      </MapView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  map: { flex: 1 }
});