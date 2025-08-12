export enum GuestStatus {
	NOT_YET_INVITED = 'not_yet_invited',
	INVITED = 'invited',
	REGISTERED = 'registered',
	AWAITING_APPROVAL = 'awaiting_approval',
	APPROVED = 'approved',
	DECLINED = 'declined',
	CONFIRMED = 'confirmed',
	TICKETED = 'ticketed',
	ATTENDED = 'attended',
	NO_SHOW = 'no_show',
	WITHDRAWN = 'withdrawn',
}

export interface Guest {
	id: string
	name: string
	email: string
	status: GuestStatus
	history: GuestStatusUpdateEvent[]
	createdAt: Date
	updatedAt: Date
	// Opcional:
	invitedAt?: Date
	registeredAt?: Date
	approvedAt?: Date
	checkedInAt?: Date
	withdrawnAt?: Date
}

export interface GuestStatusUpdateEvent {
	agentId?: string // ID of the user or system that made the change
	guestId: string
	newStatus: GuestStatus
	timestamp: Date
}

type Transition = {
	from: GuestStatus
	to: GuestStatus[]
}

export const guestStatusTransitions: Transition[] = [
	{ from: GuestStatus.NOT_YET_INVITED, to: [GuestStatus.INVITED, GuestStatus.REGISTERED, GuestStatus.WITHDRAWN] },
	{ from: GuestStatus.INVITED, to: [GuestStatus.REGISTERED, GuestStatus.WITHDRAWN] },
	{ from: GuestStatus.REGISTERED, to: [GuestStatus.AWAITING_APPROVAL, GuestStatus.APPROVED, GuestStatus.WITHDRAWN] },
	{ from: GuestStatus.AWAITING_APPROVAL, to: [GuestStatus.APPROVED, GuestStatus.DECLINED, GuestStatus.WITHDRAWN] },
	{ from: GuestStatus.APPROVED, to: [GuestStatus.CONFIRMED, GuestStatus.TICKETED, GuestStatus.WITHDRAWN] },
	{ from: GuestStatus.CONFIRMED, to: [GuestStatus.TICKETED] },
	{ from: GuestStatus.TICKETED, to: [GuestStatus.ATTENDED, GuestStatus.NO_SHOW] },
	{ from: GuestStatus.ATTENDED, to: [] },
	{ from: GuestStatus.NO_SHOW, to: [] },
	{ from: GuestStatus.DECLINED, to: [] },
	{ from: GuestStatus.WITHDRAWN, to: [] },
]

export function canTransition(current: GuestStatus, next: GuestStatus): boolean {
	const state = guestStatusTransitions.find(s => s.from === current)
	return state?.to.includes(next) ?? false
}
