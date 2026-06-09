const router = require("express").Router();
const { getAllIssues, getIssueById, createIssue, updateIssue, deleteIssue } = require("../controllers/routes");

// Get /all
router.get("/issues", getAllIssues);
// GET /filter
router.get("/issues/:id", getIssueById);
// POST /create
router.post("/issues", createIssue);
// PUT /:id
router.put("/:issue/:id", updateIssue);
// DELETE /:id
router.delete("/:issue/:id", deleteIssue);

module.exports = router;