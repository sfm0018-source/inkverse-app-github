# Solucion al error de Vercel

Error:

```text
Couldn't find any `pages` or `app` directory. Please create one under the project root
```

Esto significa que Vercel esta construyendo desde una carpeta que no contiene `app/`.

## Configuracion correcta

En Vercel, entra en:

Project Settings > General > Root Directory

Usa una de estas opciones:

- Si tu repositorio tiene una carpeta llamada `InkVerse-GitHub`, pon `InkVerse-GitHub`.
- Si tu repositorio ya tiene `app`, `package.json` y `public` en la raiz, deja Root Directory vacio.

## Comandos

```text
Framework Preset: Next.js
Install Command: npm install
Build Command: npm run build
Output Directory: dejar vacio
```

## Variables Firebase

En Project Settings > Environment Variables, anade:

```text
NEXT_PUBLIC_FIREBASE_API_KEY
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN
NEXT_PUBLIC_FIREBASE_PROJECT_ID
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID
NEXT_PUBLIC_FIREBASE_APP_ID
```

Luego anade tu dominio de Vercel en Firebase Authentication > Settings > Authorized domains.
