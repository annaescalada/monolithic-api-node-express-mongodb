export interface RuleContext {
	user: any
	action: string
	tenant: any
	country?: any
	team?: any
	unit?: any
	project?: any
	event?: any
}

export interface Rule {
	evaluate(context: RuleContext): Promise<boolean>
}
