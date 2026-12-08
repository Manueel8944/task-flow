import { api } from "../utils/api.js"
import { showToast } from "../utils/toast.js"
import { requireAuth, initNavbar } from "../utils/auth.js"
import { initProjectModal } from "./dashboard/createOrEditProjectModal.js"

const user = requireAuth()
if (user) {
  initNavbar(user)
}

let projects = []
const projectsGrid = document.getElementById("projectsGrid")

const projectModalCtrl = initProjectModal({
  userId: user._id,
  onSaved: loadProjects,
})

document.getElementById("newProjectButton").addEventListener("click", () => projectModalCtrl.open())

async function loadProjects() {
  try {
    const { data } = await api.get(`/projects/user/${user._id}`)
    projects = data
    renderProjects()
  } catch {
    showToast("Error al cargar proyectos", "error")
  }
}

function renderProjects() {
  if (!projects.length) {
    projectsGrid.innerHTML = `
      <div class="col-12 text-center py-5 text-secondary">
        <i class="bi bi-kanban fs-1 d-block mb-2"></i>
        <p class="mb-0">No tienes proyectos todavía.</p>
      </div>`
    return
  }

  projectsGrid.innerHTML = projects
    .map((project) => {
      const isAdmin = String(project.adminId._id) === String(user._id)
      const totalMembers = 1 + project.members.length

      return `
      <div class="col-12 col-md-6 col-lg-4">
        <div class="card project-card h-100">
          <div class="card-body d-flex flex-column justify-content-between p-4">
            <div class="d-flex justify-content-between align-items-start gap-3 mb-2">
              <div>
                <h5 class="fw-bold text-light mb-1 text-break">${project.name}</h5>
                <p class="text-secondary small mb-0 text-break">${project.description}</p>
              </div>
              ${
                isAdmin
                  ? `<div class="d-flex gap-1 flex-shrink-0">
                      <button class="btn btn-sm btn-secundary-tf edit-btn" data-id="${project._id}" title="Editar">
                        <i class="bi bi-pencil"></i>
                      </button>
                      <button class="btn btn-sm btn-outline-danger border-0 del-btn" data-id="${project._id}" title="Eliminar">
                        <i class="bi bi-trash"></i>
                      </button>
                    </div>`
                  : ""
              }
            </div>

            <div>
              <div class="d-flex justify-content-between align-items-center text-secondary small mb-3">
                <span><i class="bi bi-person me-1"></i>${project.adminId.username}</span>
                <span><i class="bi bi-people me-1"></i>${totalMembers} miembro(s)</span>
              </div>
              <a href="./board.html?projectId=${project._id}" class="btn tf-btn-primary w-100 btn-sm py-2">
                Abrir tablero <i class="bi bi-arrow-right ms-1"></i>
              </a>
            </div>
          </div>
        </div>
      </div>`
    })
    .join("")
}

projectsGrid.addEventListener("click", async (e) => {
  const editBtn = e.target.closest(".edit-btn")
  const delBtn = e.target.closest(".del-btn")

  if (editBtn) {
    const project = projects.find((project) => project._id === editBtn.dataset.id)
    projectModalCtrl.open(project)
  }

  if (delBtn) {
    try {
      await api.delete(`/projects/${delBtn.dataset.id}`, {
        data: { userId: user._id },
      })
      showToast("Proyecto eliminado", "info")
      loadProjects()
    } catch {
      showToast("No se pudo eliminar", "error")
    }
  }
})

loadProjects()