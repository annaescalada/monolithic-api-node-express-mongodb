import 'reflect-metadata'
import express from 'express'
import { useContainer, useExpressServer } from 'routing-controllers'
import { Container } from 'typedi'
import bodyParser from 'body-parser'
import { UnitsController } from './modules/unit/controller'
import configureSwagger from './utils/swagger'

// Configurar typedi como el contenedor para routing-controllers permite inyección de dependencias
const app = express()
app.use(bodyParser.json())

useContainer(Container)

useExpressServer(app, {
	routePrefix: '/api/v1',
	controllers: [UnitsController],
	validation: true,
	classTransformer: true,
	cors: {
		origin: (origin, callback) => callback(null, true),
		methods: ['GET', 'POST', 'PUT', 'DELETE'], // Métodos permitidos
		allowedHeaders: ['Content-Type', 'Authorization'], // Encabezados permitidos
		credentials: true, // Para permitir cookies y credenciales
	},
})

configureSwagger(app)

app.listen(process.env.PORT, () => {
	console.log(`Server: http://localhost:${process.env.PORT}`)
})
