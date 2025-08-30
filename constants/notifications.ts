import * as Device from 'expo-device';
import * as Notifications from 'expo-notifications';
import { Platform } from 'react-native';

export async function registerForPushNotificationsAsync() {
  let token;
  if (Device.isDevice) {
    const { status: existingStatus } = await Notifications.getPermissionsAsync();
    let finalStatus = existingStatus;
    if (existingStatus !== 'granted') {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }
    if (finalStatus !== 'granted') {
      alert('No se pudo obtener el permiso para notificaciones push.');
      return;
    }
    token = (await Notifications.getExpoPushTokenAsync()).data;
  } else {
    alert('Las notificaciones push requieren un dispositivo físico.');
  }

  if (Platform.OS === 'android') {
    Notifications.setNotificationChannelAsync('default', {
      name: 'default',
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: '#FF231F7C',
    });
  }

  return token;
}

// Simula el agendado de una notificación 15 minutos antes de la cita
export async function scheduleAppointmentNotification(date, reason) {
  const trigger = new Date(date.getTime() - 15 * 60 * 1000); // 15 minutos antes
  await Notifications.scheduleNotificationAsync({
    content: {
      title: 'Recordatorio de Cita',
      body: `Tienes una cita por: ${reason} en 15 minutos.`,
    },
    trigger,
  });
}
