import { api } from "../../utils/api.js"
import { showToast } from "../../utils/toast.js"
import { ISSUE_STATUSES } from "../../constants/kanban.js"

const board = document.getElementById("kanbanBoard")

let state = {}

export function renderKanban({ issues, isAdmin, userId, onReload, onEdit }) {
  state = { userId, onReload, onEdit }

  board.innerHTML = ISSUE_STATUSES.map((status) => {
    const cards = issues
      .filter((issue) => issue.status === status)
      .map((issue) => buildIssueCard(issue, isAdmin))
      .join("")

    return `
      <div class="kanban-column">
        <div class="kanban-column-header">
          <span>${status}</span>
        </div>
        <div class="flex-grow-1 kanban-list" data-status="${status}">${cards}</div>
      </div>`
  }).join("")

  if (isAdmin) {
    board.querySelectorAll(".kanban-list").forEach((list) => {
      Sortable.create(list, {
        group: "kanban",
        animation: 150,
        ghostClass: "kanban-ghost",
        onEnd: async ({ from, to, item }) => {
          if (from === to) {
            return
          }
          try {
            await api.patch(`/issues/${item.dataset.id}/status`, {
              userId,
              status: to.dataset.status,
            })
          } catch {
            showToast("No se pudo mover", "error")
          }
          onReload()
        },
      })
    })
  }
}

function buildIssueCard(issue, isAdmin) {
  const tasksHtml = issue.tasks
    .map(
      (task) => `
      <label class="d-flex align-items-center gap-2 task-item mb-1">
        <input type="checkbox" class="form-check-input mt-0 task-check"
          data-issue="${issue._id}" data-task="${task._id}" ${task.completed ? "checked" : ""}>
        <span class="${task.completed ? "completed-task" : ""}">${task.text}</span>
      </label>`
    )
    .join("")

  return `
    <div class="issue-card" data-id="${issue._id}">
      <div class="d-flex justify-content-between align-items-start gap-2 mb-1">
        <strong class="small text-light">${issue.title}</strong>
        ${
          isAdmin
            ? `<div class="d-flex gap-1">
                <button class="btn btn-sm p-0 text-secondary edit-issue-btn" data-id="${issue._id}">
                  <i class="bi bi-pencil"></i>
                </button>
                <button class="btn btn-sm p-0 text-danger delete-issue-btn" data-id="${issue._id}">
                  <i class="bi bi-x-lg"></i>
                </button>
              </div>`
            : ""
        }
      </div>

      ${issue.description ? `<p class="text-secondary small mb-2">${issue.description}</p>` : ""}
      ${tasksHtml ? `<div class="border-top border-secondary border-opacity-25 pt-2 mt-2">${tasksHtml}</div>` : ""}
    </div>`
}

// Eventos delegados en el tablero (se registran una sola vez)
board.addEventListener("click", async (e) => {
  const editBtn = e.target.closest(".edit-issue-btn")
  const delBtn = e.target.closest(".delete-issue-btn")

  if (editBtn) {
    state.onEdit(editBtn.dataset.id)
  }

  if (delBtn) {
    try {
      await api.delete(`/issues/${delBtn.dataset.id}`, {
        data: { userId: state.userId },
      })
      showToast("Incidencia eliminada", "info")
      state.onReload()
    } catch {
      showToast("Error al eliminar", "error")
    }
  }
})

board.addEventListener("change", async (e) => {
  const check = e.target.closest(".task-check")
  if (!check) {
    return
  }

  try {
    await api.patch(`/issues/${check.dataset.issue}/tasks/${check.dataset.task}`)
    state.onReload()
  } catch {
    showToast("Error al actualizar tarea", "error")
  }
})