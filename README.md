# Wiki-Brain-NTT

Aplicación web privada (segundo cerebro profesional) con Next.js + React.

## Estado actual

- CRUD completo con datos mock para: Oportunidades, Proyectos, Reuniones y Tareas.
- Dashboard ejecutivo con bloques clave.
- Preparada para migrar a Firebase/Firestore/Storage.
- **Lista para despliegue remoto en Vercel desde GitHub (sin terminal local).**
- La ruta raíz `/` existe en `app/page.tsx` y redirige a `/dashboard` (entrada estándar para Next.js App Router).

---

## Despliegue remoto en Vercel (sin usar terminal)

Sigue estos pasos exactos para obtener una URL pública web:

1. Entra en **https://vercel.com**.
2. Pulsa **Sign Up** o **Log In**.
3. Elige **Continue with GitHub** y autoriza Vercel.
4. Dentro de Vercel, pulsa **Add New...** → **Project**.
5. En “Import Git Repository”, localiza este repositorio de GitHub y pulsa **Import**.
6. En la pantalla de configuración:
   - **Framework Preset**: `Next.js` (debería detectarse solo)
   - **Build Command**: `npm run build`
   - **Output Directory**: dejar vacío (auto)
   - **Install Command**: `npm install`
7. Pulsa **Deploy**.
8. Espera 1–3 minutos.
9. Vercel mostrará una URL tipo:
   - `https://wiki-brain-ntt-xxxxx.vercel.app`

Esa URL ya será tu **preview remota** accesible desde cualquier navegador.

---

## Cómo obtener previews por cada cambio (recomendado)

Para que cada push/PR tenga su URL automática:

1. En Vercel, abre tu proyecto → **Settings** → **Git**.
2. Verifica que esté conectado al repo correcto.
3. Activa (si no lo está): **Automatically expose System Environment Variables** y despliegues de Preview por rama/PR.
4. Desde ese momento, cada commit en ramas o PR generará su propia URL de preview.

---

## Variables de entorno (cuando conectes Firebase)

En Vercel: **Project Settings** → **Environment Variables**.

Añade (cuando toque integrar Firebase real):

- `NEXT_PUBLIC_FIREBASE_API_KEY`
- `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
- `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
- `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
- `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
- `NEXT_PUBLIC_FIREBASE_APP_ID`

Después pulsa **Redeploy**.

---

## Notas de compatibilidad Next.js / Vercel

- Este proyecto usa App Router estándar de Next.js.
- No requiere `vercel.json`; Vercel autodetecta Next.js con la estructura estándar del proyecto.
- No requiere configuración local para publicar preview desde GitHub.

---

## Estructura funcional

- `app/(app)/dashboard`: dashboard ejecutivo
- `app/(app)/oportunidades|proyectos|reuniones|tareas`: listados y CRUD
- `components/`: componentes reutilizables UI
- `types/entities.ts`: tipado de dominio
- `lib/entity-config.ts`: definición de campos/columnas
- `lib/mock-data.ts`: seed inicial mock
- `context/app-store.tsx`: almacenamiento temporal en `localStorage`
