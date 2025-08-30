
import { onAuthStateChanged, signOut } from 'firebase/auth';
import React, { useState } from 'react';
import { Button, View } from 'react-native';
import AppointmentHistoryScreen from '../../components/AppointmentHistoryScreen';
import AuthScreen from '../../components/AuthScreen';
import BookAppointmentScreen from '../../components/BookAppointmentScreen';
import { auth } from '../../constants/firebase';
import { registerForPushNotificationsAsync } from '../../constants/notifications';

export default function HomeScreen() {
  const [user, setUser] = useState(auth.currentUser);
  const [showBook, setShowBook] = useState(false);

  React.useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      if (u) await registerForPushNotificationsAsync();
    });
    return unsubscribe;
  }, []);

  if (!user) return <AuthScreen onAuth={() => setUser(auth.currentUser)} />;

  return (
    <View style={{ flex: 1 }}>
      {showBook ? (
        <BookAppointmentScreen onBooked={() => setShowBook(false)} />
      ) : (
        <>
          <Button title="Reservar nueva cita" onPress={() => setShowBook(true)} />
          <Button title="Cerrar sesión" onPress={() => signOut(auth)} color="red" />
          <AppointmentHistoryScreen />
        </>
      )}
    </View>
  );
}
