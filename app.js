//Ashley Feliz 2025-0903
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const Producto = require('./models/Producto')

const app = express()
app.use(express.json())

const validarDatosProducto = ({ nombre, descripcion, precio }) => {
    if (
        typeof nombre !== 'string' || nombre.trim() === '' ||
        typeof descripcion !== 'string' || descripcion.trim() === '' ||
        precio === undefined || precio === null || precio === ''
    ) {
        return { mensaje: 'Los campos nombre, descripcion y precio son obligatorios' }
    }

    const precioNumerico = Number(precio)
    if (!Number.isFinite(precioNumerico) || precioNumerico < 0) {
        return { mensaje: 'El precio debe ser un número no negativo' }
    }

    return { nombre, descripcion, precio: precioNumerico }
}

// GET - Listar todos los productos
app.get('/productos', async (req, res) => {
    try {
        const productos = await Producto.find()
        res.json(productos)
    } catch (error) {
        console.error('Error al listar productos:', error.message)
        res.status(500).json({ mensaje: 'Error al obtener los productos' })
    }
})

// GET - Obtener un producto por id
app.get('/productos/:id', async (req, res) => {
    try {
        const producto = await Producto.findById(req.params.id)
        if (!producto) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.json(producto)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        console.error('Error al consultar producto:', error.message)
        res.status(500).json({ mensaje: 'Error al obtener el producto' })
    }
})

// POST - Crear un producto
app.post('/productos', async (req, res) => {
    const datos = validarDatosProducto(req.body || {})
    if (datos.mensaje) {
        return res.status(400).json({ mensaje: datos.mensaje })
    }

    try {
        const nuevoProducto = await Producto.create(datos)
        res.status(201).json(nuevoProducto)
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Los datos del producto no son válidos' })
        }

        console.error('Error al crear producto:', error.message)
        res.status(500).json({ mensaje: 'Error al crear el producto' })
    }
})

// PUT - Actualizar un producto
app.put('/productos/:id', async (req, res) => {
    const datos = validarDatosProducto(req.body || {})
    if (datos.mensaje) {
        return res.status(400).json({ mensaje: datos.mensaje })
    }

    try {
        const productoActualizado = await Producto.findByIdAndUpdate(
            req.params.id,
            datos,
            { new: true, runValidators: true }
        )

        if (!productoActualizado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json(productoActualizado)
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }
        if (error.name === 'ValidationError') {
            return res.status(400).json({ mensaje: 'Los datos del producto no son válidos' })
        }

        console.error('Error al actualizar producto:', error.message)
        res.status(500).json({ mensaje: 'Error al actualizar el producto' })
    }
})

// DELETE - Eliminar un producto
app.delete('/productos/:id', async (req, res) => {
    try {
        const productoEliminado = await Producto.findByIdAndDelete(req.params.id)
        if (!productoEliminado) {
            return res.status(404).json({ mensaje: 'Producto no encontrado' })
        }

        res.status(200).json({
            mensaje: 'Producto eliminado',
            producto: productoEliminado
        })
    } catch (error) {
        if (error.name === 'CastError') {
            return res.status(400).json({ mensaje: 'Id no valido' })
        }

        console.error('Error al eliminar producto:', error.message)
        res.status(500).json({ mensaje: 'Error al eliminar el producto' })
    }
})

const iniciarServidor = async () => {
    if (!process.env.MONGODB_URI) {
        console.error('Error: configura MONGODB_URI en el archivo .env')
        process.exitCode = 1
        return
    }

    try {
        await mongoose.connect(process.env.MONGODB_URI)
        console.log('Conectado a MongoDB')

        const puerto = process.env.PORT || 3000
        app.listen(puerto, () => {
            console.log(`Servidor corriendo en http://localhost:${puerto}`)
        })
    } catch (error) {
        console.error('Error al conectar con MongoDB:', error.message)
        process.exitCode = 1
    }
}

iniciarServidor()
