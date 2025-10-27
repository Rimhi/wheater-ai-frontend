# Weather AI

Aplicación de asistente de clima desarrollada en Vue 3 + Vite. Permite buscar el clima, consultar tu ubicación actual y chatear con un asistente virtual.

## Características

- Búsqueda y predicción del clima usando [Open-Meteo](https://open-meteo.com/)
- Geolocalización inversa utilizando [BigDataCloud](https://www.bigdatacloud.net/)
- Chatbot para consultas de clima con historial de chats
- Estilos de TailwindCSS

## Requisitos

- Node.js >= 18.x
- npm >= 9.x

## Instalación

1. **Clonar el repositorio:**

```bash
git clone https://github.com/Rimhi/wheater-ai-frontend.git
cd wheater-ai-frontend
```

2. **Instalar dependencias:**

```bash
npm install
```

3. **Configurar variables de entorno:**

Crea un archivo `.env` en la raíz del proyecto y pega lo siguiente (ajusta los valores si necesitas usar endpoints distintos):

```bash
VITE_API_URL_CHAT=http://localhost:8000/api
VITE_API_URL_GEO=https://api.bigdatacloud.net/data/reverse-geocode-client
VITE_API_URL_WEATHER=https://api.open-meteo.com/v1
VITE_API_URL_GEOCODING=https://geocoding-api.open-meteo.com/v1
```

4. **Correr el proyecto:**

```bash
npm run dev
```

5. **Abrir en tu navegador:**

Accede normalmente a [http://localhost:5173](http://localhost:5173) (o el puerto que indique la terminal).

## Scripts básicos

- `npm run dev` – arranca el servidor de desarrollo en modo hot reload
- `npm run build` – genera la carpeta de distribución para producción
- `npm run preview` – previsualización del build productivo localmente

## Licencia

MIT
