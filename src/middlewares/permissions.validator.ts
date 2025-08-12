import { extractContextFromRequest } from '../utils/context.utils'

function checkPermissions(user, context) {
	// Redis check { key: "user/userId:POST:units/342342", value: { actionX: true, actionY: true, actionZ: true}}
	// Check if the user has the required permissions for the context
	// if not in redis, check in database
	// if not in database, return false
	// if in database, return true
	// add to redis for future checks
	console.log(user, context)
	return false // Placeholder for actual permission check logic
}

export function PermissionsValidator() {
	return (req, res, next) => {
		try {
			// Decoded user information from authentication JWT or Third party
			// const user = req.user
			const user = { id: '123', name: 'Test User' } // Mock user for demonstration
			if (!user) {
				return res.status(401).json({ error: 'Unauthorized' })
			}
			const checked = checkPermissions(user, extractContextFromRequest(req))
			if (!checked) {
				return res.status(403).json({ error: 'Forbidden' })
			}
			// If permissions are valid, proceed to the next middleware or route handler
		} catch (error) {
			console.error('Error in PermissionsValidator:', error)
			return res.status(500).json({ error: 'Internal server error' })
		}
		next()
	}
}
