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
de tu base MongoDB. Estos son valores de ejemplo; reemplaza la URI según tu
configuración. Para MongoDB local:

```env
MONGODB_URI=mongodb://127.0.0.1:27017/tienda
PORT=3000
```

Para Atlas, usa la cadena que entrega MongoDB Atlas y conserva `/tienda` como
nombre de la base de datos. El siguiente formato usa datos ficticios y solo
muestra dónde van el usuario, la contraseña y el clúster:

```env
MONGODB_URI=mongodb+srv://usuario_ejemplo:clave_ejemplo@cluster0.ejemplo.mongodb.net/tienda
PORT=3000
```

No uses los valores de muestra como credenciales. No compartas ni subas tu
`.env`, ya que puede contener datos privados; está excluido por `.gitignore`.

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
