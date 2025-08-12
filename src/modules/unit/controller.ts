import { JsonController, Get, Post, Body, Params, UseBefore } from 'routing-controllers'
import { Inject, Service } from 'typedi'
import { UnitsService } from './service'
import { CreateUnitDto } from './unit.dto'
import { OpenAPI } from 'routing-controllers-openapi'
import { swaggerExampleBody } from '../../utils/swagger'
import { MockUnit } from './mock'
import { ZodValidator } from '../../middlewares/zod.validator'
import { CreateUnitSchema } from './unit.zod'
import { PermissionsValidator } from '../../middlewares/permissions.validator'

@Service()
@JsonController('/units')
export class UnitsController {
	constructor(@Inject(() => UnitsService) private unitsService: UnitsService) {}

	@Get('/')
	@OpenAPI({ summary: 'Get units' })
	async getUnits() {
		try {
			return await this.unitsService.get()
		} catch (e) {
			return e
		}
	}

	@Get('/:id')
	@OpenAPI({ summary: 'Get unit by id' })
	async getUnitById(@Params() params: { id: string }) {
		try {
			return await this.unitsService.getById(params.id)
		} catch (e) {
			return e
		}
	}

	@Post('/zod')
	@UseBefore(PermissionsValidator(), ZodValidator(CreateUnitSchema))
	// @UseBefore(ZodValidator(CreateUnitSchema))
	@OpenAPI({ summary: 'Create new unit', requestBody: swaggerExampleBody(MockUnit) })
	async createUsingZod(@Body() unit: any) {
		try {
			return await this.unitsService.create(unit)
		} catch (e) {
			return e
		}
	}

	@Post('/')
	@OpenAPI({ summary: 'Create new unit', requestBody: swaggerExampleBody(MockUnit) })
	async create(@Body() unit: CreateUnitDto) {
		try {
			return await this.unitsService.create(unit)
		} catch (e) {
			return e
		}
	}
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const MOCKBODY_POST_UNIT = {
	_id: '507f1f77bcf86cd799439011',
	name: 'asdf',
	description: '23',
	owner: '507f1f77bcf86cd799439012',
	creator: '507f1f77bcf86cd799439013',
	active: true,
	fallbackSignature: '507f1f77bcf86cd799439014',
	ticketTypes: ['general', 'vip', 'staff'],
	salutationPresets: ['Sr.', 'Sra.', 'Dr.'],
	customerTypes: ['507f1f77bcf86cd799439015', '507f1f77bcf86cd799439016'],
	contractOwner: ['owner1@example.com', 'owner2@example.com'],
	smtp: 'smtp.example.com',
	seating: {
		publicWorkspaceKey: 'public-key-123',
		secretWorkspaceKey: 'secret-key-abc',
		charts: [
			{
				key: 'chart1',
				name: 'Plano A',
			},
			{
				key: 'chart2',
				name: 'Plano B',
			},
		],
	},
	isLocked: false,
	createdAt: '2024-01-01T12:00:00.000Z',
	updatedAt: '2025-01-01T12:00:00.000Z',
}
