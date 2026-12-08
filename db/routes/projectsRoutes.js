import express from "express"
import {
  createProject,
  getUserProjects,
  updateProject,
  deleteProject,
  addMember,
  removeMember,
} from "../controllers/projectsController.js"

const router = express.Router()

router.post("/", createProject)
router.get("/user/:userId", getUserProjects)
router.put("/:projectId", updateProject)
router.delete("/:projectId", deleteProject)
router.post("/:projectId/members", addMember)
router.delete("/:projectId/members/:memberId", removeMember)

export default router
