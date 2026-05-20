# InkVerse

InkVerse es una app mobile-first para escritura creativa, comunidad y talleres literarios. Esta construida con Next.js, React, Tailwind CSS, Firebase Authentication, Firestore y Framer Motion.

## Ejecutar en local

```bash
npm install
npm run dev
```

Abre `http://localhost:3000`.

## Firebase

Copia `.env.example` como `.env.local` y rellena los valores de tu Web App de Firebase:

```bash
NEXT_PUBLIC_FIREBASE_API_KEY=
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=
NEXT_PUBLIC_FIREBASE_PROJECT_ID=
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=
NEXT_PUBLIC_FIREBASE_APP_ID=
```

Activa Email/Password y Google en Firebase Authentication. Anade `localhost` y tu dominio de produccion a los dominios autorizados para que funcione el popup de Google.

Sin valores Firebase, la app mantiene modo demo local para email/contrasena y para los apartados principales.

Google no esta simulado: solo funciona cuando anades las claves Firebase a `.env.local`. Mira `FIREBASE_GOOGLE_SETUP.md`.

## Subir a Vercel

La raiz del proyecto debe ser la carpeta que contiene `app`, `package.json`, `public`, `components`, `lib` y `context`.

Si en GitHub subiste la carpeta completa `InkVerse-GitHub`, en Vercel configura:

- Framework Preset: Next.js
- Root Directory: `InkVerse-GitHub`
- Build Command: `npm run build`
- Install Command: `npm install`

Si subiste el contenido de `InkVerse-GitHub` directamente a la raiz del repositorio, deja Root Directory vacio.

El error `Couldn't find any pages or app directory` aparece cuando Vercel esta construyendo desde una carpeta que no contiene `app/`.
