import { z } from 'zod'

// Validador para un ObjectId de Mongo (cadena hexadecimal de 24 caracteres)
const objectId = z.string().regex(/^[0-9a-fA-F]{24}$/, 'Invalid MongoDB ObjectId')

// ChartDto
const ChartDto = z.object({
	key: z.string(),
	name: z.string(),
})

// SeatingDto
const SeatingDto = z.object({
	publicWorkspaceKey: z.string(),
	secretWorkspaceKey: z.string(),
	charts: z.array(ChartDto),
})

// CreateUnitDto
export const CreateUnitSchema = z.object({
	_id: z.string(),
	name: z.string().min(1),
	description: z.string(),
	owner: objectId,
	creator: objectId,
	active: z.boolean(),
	fallbackSignature: objectId,
	ticketTypes: z.array(z.string()),
	salutationPresets: z.array(z.string()),
	customerTypes: z.array(objectId),
	contractOwner: z.array(z.string()),
	smtp: z.string(),
	seating: SeatingDto,
	isLocked: z.boolean(),
	optional: z.boolean().optional(),
	createdAt: z.string().datetime(), // ISO 8601
	updatedAt: z.string().datetime(),
})
