import DateTimePicker from '@react-native-community/datetimepicker';
import { addDoc, collection, Timestamp } from 'firebase/firestore';
import React, { useState } from 'react';
import { Button, Platform, StyleSheet, Text, TextInput, View } from 'react-native';
import { auth, db } from '../constants/firebase';
import { scheduleAppointmentNotification } from '../constants/notifications';

export default function BookAppointmentScreen({ onBooked }) {
  const [date, setDate] = useState(new Date());
  const [showPicker, setShowPicker] = useState(false);
  const [reason, setReason] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleBook = async () => {
    setError('');
    setLoading(true);
    try {
      await addDoc(collection(db, 'appointments'), {
        userId: auth.currentUser?.uid,
        date: Timestamp.fromDate(date),
        reason,
      });
      await scheduleAppointmentNotification(date, reason);
      setLoading(false);
      onBooked();
    } catch (e) {
      setError(e.message);
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Reservar Cita</Text>
      <Button title="Seleccionar Fecha y Hora" onPress={() => setShowPicker(true)} />
      <Text style={styles.date}>{date.toLocaleString()}</Text>
      {showPicker && (
        <DateTimePicker
          value={date}
          mode="datetime"
          display={Platform.OS === 'ios' ? 'spinner' : 'default'}
          onChange={(_, selectedDate) => {
            setShowPicker(false);
            if (selectedDate) setDate(selectedDate);
          }}
        />
      )}
      <TextInput
        style={styles.input}
        placeholder="Motivo de la cita"
        value={reason}
        onChangeText={setReason}
      />
      {error ? <Text style={styles.error}>{error}</Text> : null}
      <Button title={loading ? 'Guardando...' : 'Reservar'} onPress={handleBook} disabled={loading} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', padding: 20 },
  title: { fontSize: 24, marginBottom: 20, textAlign: 'center' },
  date: { fontSize: 18, marginVertical: 10, textAlign: 'center' },
  input: { borderWidth: 1, borderColor: '#ccc', marginBottom: 10, padding: 10, borderRadius: 5 },
  error: { color: 'red', marginBottom: 10 },
});
