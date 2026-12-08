import express from "express"
import {
  getIssuesByProject,
  createIssue,
  updateIssue,
  updateIssueStatus,
  toggleTask,
  deleteIssue,
} from "../controllers/issuesController.js"

const router = express.Router()

router.get("/project/:projectId", getIssuesByProject)
router.post("/", createIssue)
router.put("/:issueId", updateIssue)
router.patch("/:issueId/status", updateIssueStatus)
router.patch("/:issueId/tasks/:taskId", toggleTask)
router.delete("/:issueId", deleteIssue)

export default router
