# Incidencias en vía pública

Instrucciones para ejecutar el proyecto en un entorno de desarrollo local.

## Requisitos previos

- [Node.js](https://nodejs.org/) v18 o superior (incluye `npm`)
- Cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) con un cluster activo

## 1. Clonar el repositorio

```bash
git clone https://github.com/C-M-Cesar/ParcialDesarrolloSoftware.git
cd ParcialDesarrolloSoftware
```

## 2. Configurar variables de entorno

En la raíz del proyecto, copia el archivo de ejemplo y edítalo con tus credenciales de MongoDB:

```bash
cp .env.example .env
```

Edita `.env` y sustituye los valores de ejemplo:

```env
mongo_uri=mongodb+srv://<usuario>:<password>@<cluster>.mongodb.net/?appName=Cluster0
PORT=3000
DB_NAME=incidencias_db
FRONTEND_URL=http://localhost:5173
```

En MongoDB Atlas, en **Network Access**, agrega tu IP actual (o `0.0.0.0/0` solo para pruebas locales).

## 3. Instalar dependencias

**Backend:**

```bash
cd backend
npm install
cd ..
```

**Frontend:**

```bash
cd frontend
npm install
cd ..
```

## 4. Iniciar el proyecto

Abre **dos terminales** en la raíz del proyecto.

**Terminal 1 — Backend (API, puerto 3000):**

```bash
cd backend
npm run dev
```

Debes ver: `MongoDB conectado` y `Servidor en http://localhost:3000`.

**Terminal 2 — Frontend (puerto 5173):**

```bash
cd frontend
npm run dev
```

Debes ver la URL local de Vite (por ejemplo `http://localhost:5173/`).

## 5. Usar la aplicación

1. Abre en el navegador: **http://localhost:5173/**
2. **Registrar reporte:** crea incidencias y adjunta evidencias (foto, video o audio).
3. **Ver incidencias:** consulta el listado y cambia el estado (solucionado / no solucionado).

## Verificación rápida

- API en funcionamiento: http://localhost:3000/api/health  
  Respuesta esperada: `"status":"ok"` y `"baseDeDatos":"conectada"`.

## Detener los servicios

En cada terminal, presiona `Ctrl + C`.
