# Sistema de Reservas de Citas con Notificaciones

## Descripción
Aplicación móvil hecha con Expo (React Native) que permite a los usuarios:
- Registrarse e iniciar sesión (Firebase Auth)
- Reservar citas (Firestore)
- Recibir notificaciones push 15 minutos antes de la cita (Expo Notifications)
- Ver historial de citas

## Requisitos
- Node.js y npm
- Expo Go instalado en tu dispositivo móvil
- Cuenta de Firebase y proyecto creado

## Instalación
1. Clona el repositorio:
   ```sh
   git clone <URL_DE_TU_REPOSITORIO>
   cd reservas-citas
   ```
2. Instala las dependencias:
   ```sh
   npm install
   expo install expo-notifications expo-device expo-permissions @react-native-community/datetimepicker firebase
   ```
3. Configura Firebase:
   - Ve a [Firebase Console](https://console.firebase.google.com/)
   - Crea un proyecto y habilita Authentication (Email/Password) y Firestore
   - Copia los datos de configuración en `constants/firebase.ts`:
     ```js
     const firebaseConfig = {
       apiKey: 'TU_API_KEY',
       authDomain: 'TU_AUTH_DOMAIN',
       projectId: 'TU_PROJECT_ID',
       storageBucket: 'TU_STORAGE_BUCKET',
       messagingSenderId: 'TU_MESSAGING_SENDER_ID',
       appId: 'TU_APP_ID',
     };
     ```

## Uso
1. Inicia el proyecto:
   ```sh
   npx expo start
   ```
2. Escanea el QR con Expo Go en tu dispositivo.
3. Regístrate o inicia sesión.
4. Reserva una cita (elige fecha/hora y motivo).
5. Verifica el historial de citas.
6. Recibirás una notificación local 15 minutos antes de la cita (simulada en Expo Go).

## Notas sobre notificaciones
- Las notificaciones push funcionan localmente en Expo Go usando `expo-notifications`.
- Debes aceptar los permisos de notificación en tu dispositivo.
- Si quieres notificaciones reales en producción, deberás ejectuar un build con EAS y configurar FCM/APNs.

## Estructura principal
- `components/AuthScreen.tsx`: Pantalla de registro/login
- `components/BookAppointmentScreen.tsx`: Reservar cita
- `components/AppointmentHistoryScreen.tsx`: Historial de citas
- `constants/firebase.ts`: Configuración de Firebase
- `constants/notifications.ts`: Lógica de notificaciones
- `app/(tabs)/index.tsx`: Pantalla principal (autenticación, reserva, historial)

## Licencia
MIT

- [Expo documentation](https://docs.expo.dev/): Learn fundamentals, or go into advanced topics with our [guides](https://docs.expo.dev/guides).
- [Learn Expo tutorial](https://docs.expo.dev/tutorial/introduction/): Follow a step-by-step tutorial where you'll create a project that runs on Android, iOS, and the web.

## Join the community

Join our community of developers creating universal apps.

- [Expo on GitHub](https://github.com/expo/expo): View our open source platform and contribute.
- [Discord community](https://chat.expo.dev): Chat with Expo users and ask questions.
