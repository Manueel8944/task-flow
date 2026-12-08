import Issue from "../models/Issue.js"
import Project from "../models/Project.js"

// Obtener todas las issues de un proyecto
export const getIssuesByProject = async (req, res) => {
  try {
    const { projectId } = req.params
    const issues = await Issue.find({ projectId })
    res.status(200).json(issues)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al obtener las issues", error: error.message })
  }
}

// Crear una issue (solo admin)
export const createIssue = async (req, res) => {
  try {
    const { title, description, projectId, tasks, userId } = req.body

    const foundProject = await Project.findById(projectId)
    if (!foundProject) {
      return res.status(400).json({ message: "Proyecto no encontrado" })
    }

    if (foundProject.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede crear issues" })
    }

    const newIssue = new Issue({
      title,
      description,
      projectId,
      tasks,
    })

    await newIssue.save()
    res.status(200).json(newIssue)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al crear la issue", error: error.message })
  }
}

// Editar una issue (solo admin)
export const updateIssue = async (req, res) => {
  try {
    const { issueId } = req.params
    const { title, description, tasks, userId } = req.body

    const issue = await Issue.findById(issueId)
    if (!issue) {
      return res.status(400).json({ message: "Issue no encontrada" })
    }

    const project = await Project.findById(issue.projectId)
    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede editar issues" })
    }

    if (title) {
      issue.title = title
    }
    if (description) {
      issue.description = description
    }
    if (tasks) {
      issue.tasks = tasks
    }

    await issue.save()
    res.status(200).json(issue)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al editar la issue", error: error.message })
  }
}

// Mover issue de columna (solo admin)
export const updateIssueStatus = async (req, res) => {
  try {
    const { issueId } = req.params
    const { status, userId } = req.body

    const issue = await Issue.findById(issueId)
    if (!issue) {
      return res.status(400).json({ message: "Issue no encontrada" })
    }

    const project = await Project.findById(issue.projectId)
    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede mover issues" })
    }

    issue.status = status
    await issue.save()

    res.status(200).json(issue)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al mover la issue", error: error.message })
  }
}

// Marcar o desmarcar los checks de las tareas de cada issue 
export const toggleTask = async (req, res) => {
  try {
    const { issueId, taskId } = req.params

    const issue = await Issue.findById(issueId)
    if (!issue) {
      return res.status(400).json({ message: "Issue no encontrada" })
    }

    const task = issue.tasks.id(taskId)
    if (!task) {
      return res.status(400).json({ message: "Tarea no encontrada" })
    }

    task.completed = !task.completed
    await issue.save()

    res.status(200).json(issue)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al actualizar la tarea", error: error.message })
  }
}

// Eliminar una issue (solo admin)
export const deleteIssue = async (req, res) => {
  try {
    const { issueId } = req.params
    const { userId } = req.body

    const issue = await Issue.findById(issueId)
    if (!issue) {
      return res.status(400).json({ message: "Issue no encontrada" })
    }

    const project = await Project.findById(issue.projectId)
    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede eliminar issues" })
    }

    await Issue.findByIdAndDelete(issueId)
    res.status(200).json({ message: "Issue eliminada correctamente" })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al eliminar la issue", error: error.message })
  }
}
