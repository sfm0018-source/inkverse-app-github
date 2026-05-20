# Instalar InkVerse en iPhone

InkVerse queda preparada como PWA, así que se instala desde Safari usando "Añadir a pantalla de inicio".

## Opción recomendada: app publicada

1. Publica el proyecto en Vercel, Netlify u otro hosting con HTTPS.
2. Abre la URL publicada en Safari desde el iPhone.
3. Toca el botón de compartir.
4. Elige "Añadir a pantalla de inicio".
5. Confirma el nombre "InkVerse".

Cuando se abra desde el icono del iPhone, InkVerse funcionará como una app independiente.

## Para probar en la misma Wi-Fi

1. Arranca el proyecto en el ordenador con `npm run dev`.
2. Busca la IP local del ordenador.
3. En Safari del iPhone abre `http://IP-DEL-ORDENADOR:3000/home`.
4. Toca compartir y elige "Añadir a pantalla de inicio".

Esta opción sirve para probar, pero para Google Login y modo PWA completo conviene usar una URL HTTPS publicada.

## Google Login

Para que el inicio de sesión con Google funcione en producción, añade el dominio publicado en Firebase:

1. Firebase Console.
2. Authentication.
3. Settings.
4. Authorized domains.
5. Añade el dominio de la app, por ejemplo `inkverse.vercel.app`.

También debes configurar las variables `NEXT_PUBLIC_FIREBASE_*` en el hosting.
