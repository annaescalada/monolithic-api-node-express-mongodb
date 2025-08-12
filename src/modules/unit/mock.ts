export const MockUnit = {
	_id: '507f1f77bcf86cd799439011',
	name: 'Unit name',
	description: 'desc',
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
