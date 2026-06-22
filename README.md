# Gestor de Productos

Aplicación en React + TypeScript + Tailwind CSS para gestionar productos con la API de Platzi Fake Store.

## Funcionalidades

- Listar productos desde la API
- Crear productos nuevos con título, precio, descripción, categoría e imágenes
- Editar productos existentes con el formulario prellenado
- Eliminar productos con una ventana de confirmación personalizada
- Interfaz responsiva construida con Tailwind CSS
- Notificaciones con React Toastify

## Tecnologías

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Axios
- React Toastify

## Instalación

```bash
npm install
```

## Ejecución local

```bash
npm run dev
```

Abre `http://localhost:5173` en tu navegador.

## Compilación

```bash
npm run build
```

## Endpoints usados

- `GET https://api.escuelajs.co/api/v1/products?offset=0&limit=50`
- `GET https://api.escuelajs.co/api/v1/categories`
- `POST https://api.escuelajs.co/api/v1/products/`
- `PUT https://api.escuelajs.co/api/v1/products/{id}`
- `DELETE https://api.escuelajs.co/api/v1/products/{id}`

## Estructura de carpetas

- `src/components/` — componentes reutilizables de la interfaz
- `src/hooks/` — hook de gestión de datos de productos
- `src/services/` — funciones cliente para la API
- `src/types.ts` — interfaces compartidas de TypeScript

## Notas

- El formulario valida campos obligatorios y el precio
- Las URLs de imagen se ingresan una por línea y se envían como un arreglo
- Las notificaciones muestran estados de éxito y error
