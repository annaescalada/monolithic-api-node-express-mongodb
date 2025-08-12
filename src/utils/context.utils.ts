// Dada una request, extrae el contexto en formato "method:segment1/segment2"
// Ejemplo: GET:/api/v1/units/123 -> "GET:units/123"
// Ejemplo: POST:/api/v1/units -> "POST:units"
// Ejemplo: GET:/api/v1/units/123/children
export function extractContextFromRequest(req): string {
	const path = req.path
	const method = req.method.toUpperCase()
	const parts = path.split('/').filter(Boolean) // elimina vacíos
	const lastTwo = parts.slice(-2) // últimos 2 elementos
	return `${method}:${lastTwo.join('/')}` // los une en formato "method:segment1/segment2"
}
