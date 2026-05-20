# Configurar Firebase y Google

InkVerse ya usa el flujo real de Firebase con `signInWithPopup`.

Para activar Google:

1. Crea un proyecto en Firebase.
2. Anade una Web App desde la configuracion del proyecto.
3. Copia la configuracion web en `.env.local`:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

4. En Firebase Authentication, activa Email/Password y Google.
5. En Authentication > Settings > Authorized domains, anade `localhost` y tu dominio de produccion.
6. En Firestore Database, crea una base de datos y permite que los usuarios autenticados puedan leer y escribir sus propios datos.
7. Reinicia el servidor:

```bash
npm run dev
```

Despues de esto, al pulsar "Continuar con Google" se abre el selector real de cuentas de Google, se piden permisos, se guarda el usuario en Firestore y se redirige a Inicio.
