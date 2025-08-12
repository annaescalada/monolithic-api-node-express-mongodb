import { Service } from 'typedi'
// import { IUnit } from '@gets/shared'
import { CreateUnitDto } from './unit.dto'
import { MockUnit } from './mock'

@Service()
export class UnitsService {
	async get(): Promise<CreateUnitDto[]> {
		return [MockUnit]
	}

	async getById(id: string): Promise<CreateUnitDto> {
		console.log(id)
		return MockUnit
	}

	async create(unit: CreateUnitDto) {
		console.log(unit)
		return { success: true }
	}
}
