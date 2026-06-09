const { Issues } = require("../models/issues");

async function getAllIssues(req, res) {
	try {
		const allIssues = await Issues.findAll()
		
		res.status(200).json(allIssues)
	} catch (err) {
		res.status(500).json({ message: `${err}` });
	}
}

async function getIssueById(req, res) {
	try {
        const { id } = req.params

		const foundIssue = await Issues.findByPk(id)
		
		if (!foundIssue) {
			throw new Error("Issue not found")
		}

		const filterResults = await Issues.findByPk(id)

		res.status(200).json(filterResults);
	} catch (err) {
		console.error(err);
		res.status(500).json({ message: `${err}` })
	}
}

async function createIssue(req, res) {
	try {
		console.log(req.body)
		const {
			title,
			description,
			category,
			status,
            votes,
		} = req.body;

		if (
			!title ||
			!description ||
			!category ||
			!status
		) {
			throw new Error("Please provide all necessary info")
		}

		const newIssue = await Issues.create(req.body)
		console.log(newIssue)

		res.status(201).json({
			message: "Issue created",
			data: newIssue
		})

	} catch (err) {
		console.error(err)
		res.status(500).json({ message: `${err}` });
	}
}

async function updateIssue(req, res) {
	try {
		const { id } = req.params

		const foundIssue = await Issues.findByPk(id)
		
		if (!foundIssue) {
			throw new Error("Issue not found")
		}

		const updatedData = {
			title: req.body.title ?? foundIssue.title,
			description: req.body.description ?? foundIssue.description,
			category: req.body.category ?? foundIssue.category,
			status: req.body.status ?? foundIssue.status,
			votes: req.body.votes ?? foundIssue.votes,
		}
		
		await foundIssue.update(updatedData)
		
		res.status(200).json(foundIssue)
		
	} catch(err) {
		console.error(err)
		res.status(500).json({ message: `${err}` })
	}
}

async function deleteIssue(req, res) {
	try {
        const { id } = req.params

		const foundIssue = await Issues.findByPk(id)
		
		if (!foundIssue) {
			throw new Error("ID does not exist")
		}

        await foundIssue.destroy()

		res.status(200).json({ message: "Issue deleted"})
		
	} catch (err) {
		console.error(err)
		res.status(500).json({ message: `${err}` })
	}
}

module.exports = { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue };
