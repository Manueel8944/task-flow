import Project from "../models/Project.js"
import User from "../models/User.js"
import Issue from "../models/Issue.js"

// Crear un proyecto (el que lo crea se le asigna el admin)
export const createProject = async (req, res) => {
  try {
    const { name, description, adminId } = req.body

    const newProject = new Project({
      name,
      description,
      adminId,
    })

    await newProject.save()
    res.status(200).json(newProject)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al crear proyecto", error: error.message })
  }
}

// Obtener todos los proyectos de un usuario ya sea propio o compartido
export const getUserProjects = async (req, res) => {
  try {
    const { userId } = req.params

    const projects = await Project.find({
      $or: [{ adminId: userId }, { members: userId }],
    })
      .populate("adminId")
      .populate("members")

    res.status(200).json(projects)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al obtener proyectos", error: error.message })
  }
}

// Modificar proyecto, nombre, descripción (solo admin)
export const updateProject = async (req, res) => {
  try {
    const { projectId } = req.params
    const { name, description, userId } = req.body

    const project = await Project.findById(projectId)
    if (!project) {
      return res.status(400).json({ message: "Proyecto no encontrado" })
    }

    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede modificar el proyecto" })
    }

    if (name) {
      project.name = name
    }
    if (description) {
      project.description = description
    }

    await project.save()
    res.status(200).json(project)
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al modificar proyecto", error: error.message })
  }
}

// Eliminar proyecto (solo admin)
export const deleteProject = async (req, res) => {
  try {
    const { projectId } = req.params
    const { userId } = req.body

    const project = await Project.findById(projectId)
    if (!project) {
      return res.status(400).json({ message: "Proyecto no encontrado" })
    }

    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede eliminar el proyecto" })
    }

    // Borrar todos los issues del proyecto que se va a eliminar para que no queden datos residuales
    await Issue.deleteMany({ projectId })
    await Project.findByIdAndDelete(projectId)

    res.status(200).json({ message: "Proyecto eliminado correctamente" })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al eliminar proyecto", error: error.message })
  }
}

// Compartir un proyecto con otro usuario (solo puede admin)
export const addMember = async (req, res) => {
  try {
    const { projectId } = req.params
    const { userId, emailToInvite } = req.body

    const project = await Project.findById(projectId)
    if (!project) {
      return res.status(400).json({ message: "Proyecto no encontrado" })
    }

    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede compartir el proyecto" })
    }

    const userToAdd = await User.findOne({ email: emailToInvite })
    if (!userToAdd) {
      return res
        .status(400)
        .json({ message: "No existe ningún usuario con ese email" })
    }

    if (
      project.members.includes(userToAdd._id) ||
      project.adminId.equals(userToAdd._id)
    ) {
      return res
        .status(400)
        .json({ message: "El usuario ya está en el proyecto" })
    }

    project.members.push(userToAdd._id)
    await project.save()

    res.status(200).json({ message: "Usuario añadido al proyecto", project })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al añadir miembro", error: error.message })
  }
}

// Eliminar miembro del proyecto (solo puede un admin)
export const removeMember = async (req, res) => {
  try {
    const { projectId, memberId } = req.params
    const { userId } = req.body

    const project = await Project.findById(projectId)
    if (!project) {
      return res.status(400).json({ message: "Proyecto no encontrado" })
    }

    if (project.adminId.toString() !== userId) {
      return res
        .status(400)
        .json({ message: "Solo el admin puede eliminar miembros" })
    }

    project.members.pull(memberId)
    await project.save()

    res
      .status(200)
      .json({ message: "Miembro eliminado del proyecto", project })
  } catch (error) {
    res
      .status(500)
      .json({ message: "Error al eliminar miembro", error: error.message })
  }
}
