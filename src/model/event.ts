export interface EventConfiguration {
	id: string
	name: string
	description: string
	requiresGuestApproval: boolean
	requiresRSVP: boolean
	ticketAssignmentMode: 'manual' | 'automatic'
	seatingEnabled: boolean
}
