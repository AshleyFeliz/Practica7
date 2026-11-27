# Práctica 7 - API REST de productos con MongoDB

## Cómo ejecutar

```bash
npm install
npm start
```

La API corre en http://localhost:3000 (o el puerto configurado en `.env`).
La aplicación se conecta a MongoDB antes de iniciar el servidor.

## Configuración de MongoDB

Edita `.env` en la raíz y configura `MONGODB_URI` con la cadena de conexión
de tu base MongoDB. La configuración inicial apunta a una instancia local:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/tienda
PORT=3000
```

Para Atlas, usa la cadena que entrega MongoDB Atlas y conserva `/tienda` como
nombre de la base de datos. No compartas ni subas `.env`; está excluido por
`.gitignore`.

El modelo en `models/Producto.js` requiere `nombre`, `descripcion` y un `precio`
numérico no negativo. Los productos se guardan en la colección `productos` y
permanecen en MongoDB aunque reinicies el servidor.

## Endpoints

| Método | Ruta              | Estado        |
|--------|-------------------|---------------|
| GET    | /productos        | Implementado  |
| GET    | /productos/:id    | Implementado  |
| POST   | /productos        | Implementado  |
| PUT    | /productos/:id    | Implementado  |
| DELETE | /productos/:id    | Implementado  |

Las rutas POST y PUT reciben un JSON con `nombre`, `descripcion` y `precio`.
Los campos son obligatorios y el precio debe ser un número no negativo. Las
rutas responden con JSON y usan `400` para datos o IDs inválidos y `404` cuando
el producto solicitado no existe.
