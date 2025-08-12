import {
	IsArray,
	IsBoolean,
	IsDateString,
	IsMongoId,
	IsNotEmpty,
	IsOptional,
	IsString,
	ValidateNested,
} from 'class-validator'
import { Type } from 'class-transformer'

class ChartDto {
	@IsString()
	key: string

	@IsString()
	name: string
}

class SeatingDto {
	@IsString()
	publicWorkspaceKey: string

	@IsString()
	secretWorkspaceKey: string

	@IsArray()
	@ValidateNested({ each: true })
	@Type(() => ChartDto)
	charts: ChartDto[]
}

export class CreateUnitDto {
	@IsString()
	_id: string

	@IsNotEmpty()
	@IsString()
	name: string

	@IsString()
	description: string

	@IsMongoId()
	owner: string

	@IsMongoId()
	creator: string

	@IsBoolean()
	active: boolean

	@IsMongoId()
	fallbackSignature: string

	@IsArray()
	@IsString({ each: true })
	ticketTypes: string[]

	@IsArray()
	@IsString({ each: true })
	salutationPresets: string[]

	@IsArray()
	@IsMongoId({ each: true })
	customerTypes: string[]

	@IsArray()
	@IsString({ each: true })
	contractOwner: string[]

	@IsString()
	smtp: string

	@ValidateNested()
	@Type(() => SeatingDto)
	seating: SeatingDto

	@IsBoolean()
	isLocked: boolean

	@IsOptional()
	optional?: boolean

	@IsDateString()
	createdAt: string

	@IsDateString()
	updatedAt: string
}
