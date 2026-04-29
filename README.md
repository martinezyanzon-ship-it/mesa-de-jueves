# Mesa de Jueves

Sitio web público de crítica gastronómica para San Juan, con admin privado para vos y tu amigo.

---

## ÍNDICE

1. [Lo que vas a necesitar](#1-lo-que-vas-a-necesitar)
2. [Crear cuenta en GitHub](#2-crear-cuenta-en-github)
3. [Subir el código a GitHub](#3-subir-el-código-a-github)
4. [Crear cuenta en Supabase](#4-crear-cuenta-en-supabase)
5. [Configurar la base de datos](#5-configurar-la-base-de-datos)
6. [Configurar el almacenamiento de fotos](#6-configurar-el-almacenamiento-de-fotos)
7. [Crear cuenta en Vercel y desplegar](#7-crear-cuenta-en-vercel-y-desplegar)
8. [Probar el sitio](#8-probar-el-sitio)
9. [Cómo usar el sitio](#9-cómo-usar-el-sitio)
10. [Cómo modificar el sitio en el futuro](#10-cómo-modificar-el-sitio-en-el-futuro)
11. [Solución de problemas](#11-solución-de-problemas)

---

## 1. Lo que vas a necesitar

- Una computadora con navegador (Chrome, Firefox, Safari, Edge — cualquiera).
- Un email para crear las cuentas.
- 30-45 minutos la primera vez.
- **NO** necesitás instalar nada. Todo se hace desde el navegador.

**Antes de empezar, pensá y anotá en algún lado:**

- **Una clave de admin:** la que vos y tu amigo van a usar para entrar a votar. Ejemplo: `mesadelosjueves2025`. Tiene que ser fácil de recordar pero no obvia.
- **Una frase secreta larga:** cualquier frase rara, ejemplo: `nadiesabequeyovotopormipropiarestaurantefavorito`. Esto es interno, no la vas a tipear más.

---

## 2. Crear cuenta en GitHub

1. Andá a **https://github.com/signup**
2. Ingresá tu email, una contraseña nueva, y elegí un nombre de usuario (ej. `eduardomy`).
3. GitHub te va a hacer verificar el email con un código.
4. Cuando termines, vas a estar logueado en GitHub.

---

## 3. Subir el código a GitHub

Vas a crear un "repositorio" (una carpeta de código en GitHub) y subir el contenido de este proyecto.

### 3.1 Crear el repositorio

1. En GitHub, arriba a la derecha, hacé click en el **`+`** y elegí **"New repository"**.
2. Llenalo así:
   - **Repository name:** `mesa-de-jueves`
   - **Description:** `Crítica gastronómica de San Juan` (opcional)
   - Dejá seleccionado **"Public"** (es lo normal y no expone datos sensibles).
   - **NO** tildes "Add a README file".
3. Hacé click en **"Create repository"**.

### 3.2 Subir los archivos

Vas a ver una página con varias opciones. Buscá el link que dice **"uploading an existing file"** (está en el medio de la página, en una frase tipo "or push an existing repository from the command line").

1. Hacé click en **"uploading an existing file"**.
2. **Importante:** descomprimí el `.zip` que te pasé en tu computadora primero. Vas a tener una carpeta llamada `mesa-de-jueves`.
3. Abrí esa carpeta. Seleccioná **TODOS** los archivos y subcarpetas adentro (Ctrl+A o Cmd+A) y arrastralos a la zona de GitHub donde dice "Drag files here".
4. Asegurate que veas archivos como `package.json`, `next.config.mjs`, y carpetas como `app`, `components`, `lib`.
5. Abajo, donde dice "Commit changes", dejá lo que está y hacé click en **"Commit changes"** (botón verde).
6. Esperá unos segundos. Vas a ver tus archivos en el repositorio.

✅ **Listo paso 3.** El código está en GitHub.

---

## 4. Crear cuenta en Supabase

1. Andá a **https://supabase.com**
2. Hacé click en **"Start your project"** (arriba a la derecha).
3. Elegí **"Continue with GitHub"** (te ahorra crear otra contraseña).
4. Autorizá a Supabase a usar tu cuenta de GitHub.
5. Ya estás dentro del dashboard de Supabase.

### 4.1 Crear el proyecto Supabase

1. Hacé click en **"New project"**.
2. Si te pide crear una "organization", ponele cualquier nombre (ej. `mesa de jueves`) y elegí el plan **Free**.
3. Llená los campos del proyecto:
   - **Name:** `mesa-de-jueves`
   - **Database Password:** generá una contraseña con el botón "Generate a password" y **GUARDALA en algún lado** (la vas a necesitar muy raramente, pero guardala).
   - **Region:** elegí **"South America (São Paulo)"** — es la más cercana a Argentina.
   - **Pricing Plan:** Free.
4. Hacé click en **"Create new project"**.
5. Esperá 1-2 minutos a que termine de configurarse.

---

## 5. Configurar la base de datos

Ahora vas a crear las tablas (lugares, votos, críticos) ejecutando un script SQL.

1. En el menú izquierdo de Supabase, hacé click en el ícono de **SQL Editor** (parece una hoja con `</>`).
2. Hacé click en **"New query"**.
3. En tu computadora, abrí el archivo `supabase-schema.sql` que está en la carpeta del proyecto (con el Bloc de notas o cualquier editor de texto).
4. Copiá **TODO** el contenido del archivo.
5. Pegalo en el SQL Editor de Supabase.
6. Hacé click en **"Run"** (abajo a la derecha) o presioná `Ctrl+Enter`.
7. Tiene que aparecer "Success. No rows returned" o un mensaje similar en verde.

✅ **Listo paso 5.** La base de datos está creada con las tablas y dos críticos por defecto ("Crítico A" y "Crítico B"), que vas a renombrar después.

---

## 6. Configurar el almacenamiento de fotos

Vas a crear un "bucket" (carpeta en la nube) para guardar las fotos de los lugares.

1. En el menú izquierdo de Supabase, hacé click en **Storage** (ícono de carpeta).
2. Hacé click en **"New bucket"**.
3. Llenalo así:
   - **Name:** `places`  (todo en minúscula, así exacto)
   - **Public bucket:** **TILDÁ ESTA CASILLA** (importante — sin esto las fotos no se ven en el sitio).
4. Hacé click en **"Save"** o **"Create bucket"**.

✅ **Listo paso 6.**

---

## 7. Crear cuenta en Vercel y desplegar

Vercel es el que pone tu sitio online. Te va a pedir las claves de Supabase, así que vamos a copiarlas primero.

### 7.1 Copiar las claves de Supabase

1. En Supabase, en el menú izquierdo, hacé click en el **ícono de engranaje** (Settings), abajo del todo.
2. En el submenú, hacé click en **"API"**.
3. Vas a ver tres datos importantes. **Dejá esta pestaña abierta**, vas a volver:
   - **Project URL** (ejemplo: `https://abcdxyz.supabase.co`)
   - **anon public** (una clave larga)
   - **service_role** (otra clave larga, marcada como "secret" — hay que clickear "Reveal" para verla).

### 7.2 Crear cuenta en Vercel

1. Andá a **https://vercel.com/signup**
2. Hacé click en **"Continue with GitHub"**.
3. Autorizá a Vercel.
4. Si te pregunta el plan, elegí **Hobby** (es el gratis).

### 7.3 Importar el proyecto

1. En Vercel, hacé click en **"Add New..."** → **"Project"**.
2. Vas a ver una lista de tus repositorios de GitHub. Buscá **`mesa-de-jueves`** y hacé click en **"Import"**.
3. Si no aparece, hacé click en **"Adjust GitHub App Permissions"** y dale permiso a Vercel para ver tu repo.

### 7.4 Configurar las variables de entorno

Esto es la parte clave. **Antes de hacer click en Deploy**, vas a expandir la sección "Environment Variables" y cargar 5 variables:

| Variable | Valor |
|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | El **Project URL** de Supabase (paso 7.1) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | La clave **anon public** de Supabase |
| `SUPABASE_SERVICE_ROLE_KEY` | La clave **service_role** de Supabase |
| `ADMIN_PASSWORD` | La clave de admin que pensaste al inicio (ej. `mesadelosjueves2025`) |
| `SESSION_SECRET` | La frase secreta larga que pensaste al inicio |

**Cómo cargarlas:**

1. En el campo "Key" escribí el nombre de la variable (ej. `NEXT_PUBLIC_SUPABASE_URL`).
2. En "Value" pegá el valor.
3. Hacé click en **"Add"**.
4. Repetí para las 5 variables.

### 7.5 Desplegar

1. Hacé click en el botón **"Deploy"** (grande, abajo).
2. Esperá 1-3 minutos. Vercel va a compilar tu sitio.
3. Cuando termine, vas a ver una pantalla con confeti 🎉 y un link a tu sitio (algo como `mesa-de-jueves-xxx.vercel.app`).

✅ **Listo paso 7.** Tu sitio está online.

---

## 8. Probar el sitio

1. Hacé click en el link que te dio Vercel (o copialo y pegalo en el navegador).
2. Vas a ver la home pública: "La cocina de San Juan, tribunal de la mesa".
3. Andá al final de la página y clickeá **"Sala de redacción"**.
4. Te pide la clave de admin. Poné la que cargaste en `ADMIN_PASSWORD`.
5. Ahora estás en el panel admin. Probá:
   - Cargar un lugar (con foto si querés).
   - Ir a "Críticos" en la home admin → renombrar "Crítico A" y "Crítico B" con los nombres reales que usen vos y tu amigo.
   - Volver a la home admin, abrir el lugar que cargaste, y emitir un voto.
   - Volver al sitio público (link en el footer del admin) y verificar que se ve el voto pero con el nombre "Crítico A" (no el real).

Si todo funciona, **terminaste**.

---

## 9. Cómo usar el sitio

### Para vos y tu amigo (votar)

- URL del admin: `https://tu-sitio.vercel.app/admin/login`
- La clave la conocen sólo ustedes dos.
- Cada uno entra, va al lugar correspondiente, y vota. La identidad real queda guardada pero **nunca se muestra al público**.

### Para recomendar a terceros

- Pasales el link de tu sitio: `https://tu-sitio.vercel.app`
- Pueden ver: el ranking, los lugares, las puntuaciones por criterio, los comentarios y "lo que dijo la mesa".
- **NO** pueden ver: los nombres reales de los críticos ni votar.

### Personalizar la URL

Vercel te da un subdominio tipo `mesa-de-jueves-abc123.vercel.app`. Para acortarlo:

1. En Vercel, andá al proyecto → **Settings** → **Domains**.
2. Vas a ver tu URL actual. Hacé click en los tres puntos → **"Edit"** y elegí algo más corto, como `mesadejueves.vercel.app` (si está libre).

---

## 10. Cómo modificar el sitio en el futuro

Cuando quieras agregar funciones, cambiar colores o lo que sea:

1. Me decís en este chat qué querés cambiar.
2. Te paso los archivos modificados.
3. Vos los subís a GitHub (igual que en el paso 3, pero reemplazando archivos existentes).
4. Vercel detecta el cambio y republica el sitio automáticamente en 1-2 minutos.

---

## 11. Solución de problemas

### "Build failed" en Vercel

- Asegurate de haber cargado las **5 variables de entorno** correctamente.
- Verificá que copiaste las claves de Supabase **completas**, sin espacios al inicio o final.

### "Error al cargar foto"

- Verificá que el bucket `places` en Supabase esté marcado como **público**.
- El nombre tiene que ser `places` exacto, en minúsculas.

### "No me deja entrar al admin"

- Asegurate de que la `ADMIN_PASSWORD` en Vercel sea exactamente la que estás tipeando.
- Si la cambiaste en Vercel, hacé un "Redeploy" del proyecto (Settings → Deployments → tres puntos del último → Redeploy).

### "El sitio carga pero no veo lugares aunque cargué uno"

- Verificá que se ejecutó el SQL del paso 5 sin errores.
- Andá a Supabase → Table Editor → `places` y mirá si tu lugar está cargado.

### Cualquier otra cosa

- Sacá una captura de pantalla del error y mandámela en este chat. Lo resolvemos.

---

**Hecho con cariño para los jueves de San Juan.**
