const jwt = require("jsonwebtoken");
const JWT_KEY = process.env.JWT_KEY;

function validateSession(req, res, next) {
	try {
		
		console.log("JWT Token:", req.headers.authorization);
		if (req.method === "OPTIONS") {
			next();
		}

		if (!req.headers.authorization) {
			throw new Error("Forbidden");
		}

		const authToken = req.headers.authorization.includes("Bearer")
			? req.headers.authorization.split(" ")[1]
			: req.headers.authorization;

		const payload = jwt.verify(authToken, JWT_KEY);

		next();

	} catch (error) {
		console.error(error);
		res.status(500).json({
			message: `${error.message}`,
		});
	}
}

module.exports = validateSession;