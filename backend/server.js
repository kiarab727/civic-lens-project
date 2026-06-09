require("dotenv").config()
const express = require("express")
const app = express()
const cors = require("cors")

const PORT = process.env.PORT || 4000
const HOST = process.env.HOST || "127.0.0.1"

const auth = require("./src/routes/auth")
const routes = require("./src/routes/routes")
const sessionValidation = require("./src/middleware/validate")
const { db } = require("./src/config");

app.use(cors())
app.use(express.json());
app.use(express.urlencoded({ extended: true }))
app.use(auth)
app.use(sessionValidation, routes)

async function startServer() {
	try {
		// Ensure models are registered and tables exist before serving requests.
		await db.authenticate();
		await db.sync({ force: false });

		app.listen(PORT, HOST, () => {
			console.log(`[server] listening on ${HOST}:${PORT}`);
			console.log(`[database] running`);
		});
	} catch (err) {
		console.error(err);
		process.exit(1);
	}
}

startServer();
