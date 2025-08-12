import { Rule, RuleContext } from './rule'

export class RuleEngine {
	constructor(private rules: Rule[]) {}

	async evaluateAll(ctx: RuleContext): Promise<boolean> {
		for (const rule of this.rules) {
			const allowed = await rule.evaluate(ctx)
			if (!allowed) return false // corta en la primera que falle
		}
		return true
	}
}

// EXAMPLE
export class TenantRule implements Rule {
	async evaluate(ctx: RuleContext): Promise<boolean> {
		// BLOCK IF TENANT IS SUSPENDED
		return !ctx.tenant.isSuspended
	}
}

/*
@UseBefore(async (req, res, next) => {
    const context: RuleContext = buildContextFromRequest(req); // extract user, entities, action
    const rules = [new TenantRule(), new CountryRule(), new TeamRule(), ...];
    const engine = new RuleEngine(rules);
    const allowed = await engine.evaluateAll(context);
    if (!allowed) return res.status(403).json({ error: 'Access denied by rule engine' });
    next();
  })
  @Post('/projects/:id/events')
  createEvent(@Param('id') projectId: string, @Body() data: EventDto) {
    // endpoint logic
  }
*/
