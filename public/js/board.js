import { api } from "../utils/api.js"
import { showToast } from "../utils/toast.js"
import { requireAuth, initNavbar } from "../utils/auth.js"
import { renderKanban } from "./board/kanban.js"
import { initIssueModal } from "./board/issueModal.js"
import { initMembersModal } from "./board/membersModal.js"
import { APP_ROUTES } from "../constants/navigation.js"

const user = requireAuth()
if (user) {
  initNavbar(user)
}

const projectId = new URLSearchParams(window.location.search).get("projectId")
if (!projectId) {
  window.location.href = APP_ROUTES.DASHBOARD_FROM_PAGES
}

let issues = []
let isAdmin = false

const newIssueButton = document.getElementById("newIssueButton")
const membersCtrl = initMembersModal({
  userId: user._id,
  onUpdated: loadProject,
})
const issueModalCtrl = initIssueModal({
  projectId,
  userId: user._id,
  onSaved: loadIssues,
})

newIssueButton.addEventListener("click", issueModalCtrl.openCreate)

async function loadProject() {
  try {
    const { data } = await api.get(`/projects/user/${user._id}`)
    const project = data.find((project) => project._id === projectId)

    if (!project) {
      window.location.href = APP_ROUTES.DASHBOARD_FROM_PAGES
      return
    }

    isAdmin = project.adminId._id === user._id

    document.getElementById("boardTitle").textContent = project.name
    document.getElementById("boardDescription").textContent = project.description
    newIssueButton.classList.toggle("d-none", !isAdmin)

    membersCtrl.render(project, isAdmin)
  } catch {
    showToast("Error al cargar el proyecto", "error")
  }
}

async function loadIssues() {
  try {
    const { data } = await api.get(`/issues/project/${projectId}`)
    issues = data

    renderKanban({
      issues,
      isAdmin,
      userId: user._id,
      onReload: loadIssues,
      onEdit: (issueId) =>
        issueModalCtrl.openEdit(
          issues.find((issue) => issue._id === issueId),
        ),
    })
  } catch {
    showToast("Error al cargar las incidencias", "error")
  }
}

await loadProject()
await loadIssues()
