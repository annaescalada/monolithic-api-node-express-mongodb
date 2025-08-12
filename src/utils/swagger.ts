import swaggerUi from 'swagger-ui-express'
import { validationMetadatasToSchemas } from 'class-validator-jsonschema'
import { routingControllersToSpec } from 'routing-controllers-openapi'
import { getMetadataArgsStorage } from 'routing-controllers'

export default function configureSwagger(app) {
	// Generar los esquemas de validación a partir de class-validator
	const schema = validationMetadatasToSchemas({
		refPointerPrefix: '#/components/schemas/',
	})

	// Generar la especificación OpenAPI (Swagger)
	const storage = getMetadataArgsStorage()
	const spec = routingControllersToSpec(
		storage,
		{ routePrefix: '/api/v1' },
		{
			components: {
				schemas: schema as any,
				securitySchemes: {
					bearerAuth: {
						type: 'http',
						scheme: 'bearer',
						bearerFormat: 'JWT', // Opcional, solo para especificar que el token es JWT
					},
				},
			},
			security: [
				{
					bearerAuth: [],
				},
			],
			info: {
				title: 'ESL API',
				// description: 'Enjoy!',
				version: '1.0.0',
			},
		},
	)
	const cleanSchema = JSON.parse(JSON.stringify(spec), (key, value) => {
		if (key === '$ref' && value === '#/components/schemas/Array') {
			return undefined // o null
		}
		return value
	})
	app.use('/apidocs', swaggerUi.serve, swaggerUi.setup(cleanSchema))
	app.use('/openapi', (req, res) => res.json(cleanSchema))
}

interface OpenAPIRequestBody {
	content: {
		'application/json': {
			schema: {
				type: 'object'
				properties: any // Puede aceptar cualquier estructura como propiedades
				required: string[] // Las propiedades requeridas son una lista de strings
			}
			example: any // Ejemplo de cómo lucirá el request body
		}
	}
}

export function swaggerExampleBody(exampleData: any): OpenAPIRequestBody {
	return {
		content: {
			'application/json': {
				schema: {
					type: 'object',
					properties: exampleData, // Propiedades que recibirá el request body
					required: Object.keys(exampleData), // Todas las propiedades como requeridas
				},
				example: exampleData, // Valor de ejemplo que se mostrará en Swagger
			},
		},
	}
}

// Función para generar el listado de parámetros
export function swaggerExampleParams(paramDefinitions: { [key: string]: any }): any[] {
	return Object.entries(paramDefinitions).map(([key, value]) => ({
		name: key,
		in: 'path', // Cambia esto si quieres soportar otros tipos
		description: key, // La descripción es la misma que la clave
		required: true, // Asumiendo que todos son requeridos, puedes ajustar esto si es necesario
		type: 'string', // Tipo predeterminado (puedes modificar esto según tus necesidades)
		example: value, // El valor de ejemplo se toma directamente
	}))
}

// Función para generar el listado de parámetros
export function swaggerExampleQueryParams(paramDefinitions: { [key: string]: any }): any[] {
	return Object.entries(paramDefinitions).map(([key, value]) => ({
		name: key,
		in: 'query', // Cambia esto si quieres soportar otros tipos
		description: key, // La descripción es la misma que la clave
		required: true, // Asumiendo que todos son requeridos, puedes ajustar esto si es necesario
		type: 'string', // Tipo predeterminado (puedes modificar esto según tus necesidades)
		example: value, // El valor de ejemplo se toma directamente
	}))
}
