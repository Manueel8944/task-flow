import { api } from "../../utils/api.js"
import { showToast } from "../../utils/toast.js"

export function initIssueModal({ projectId, userId, onSaved }) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="modal fade" id="issueModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content modal-tf">
            <div class="modal-header">
              <h5 id="issueModalTitle" class="modal-title fw-semibold text-white">
                Nueva incidencia
              </h5>
              <button
                type="button"
                class="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <form id="issueForm">
              <div class="modal-body">
                <input type="hidden" id="editIssueId" />

                <div class="mb-3">
                  <label for="issueTitle" class="form-label form-label-tf">Título</label>
                  <input
                    type="text"
                    class="form-control form-input-tf"
                    id="issueTitle"
                    required
                  />
                </div>

                <div class="mb-3">
                  <label for="issueDescription" class="form-label form-label-tf">Descripción</label>
                  <textarea
                    class="form-control form-input-tf"
                    id="issueDescription"
                    rows="2"
                  ></textarea>
                </div>

                <div>
                  <label class="form-label form-label-tf">Tareas (opcional)</label>
                  <div class="d-flex gap-2 mb-2">
                    <input
                      type="text"
                      class="form-control form-input-tf form-control-sm"
                      id="newTaskInput"
                      placeholder="Añadir tarea..."
                    />
                    <button
                      type="button"
                      id="addTaskButton"
                      class="btn btn-secundary-tf btn-sm px-3"
                    >
                      Añadir
                    </button>
                  </div>
                  <ul id="draftTasksList" class="list-unstyled small mb-0"></ul>
                </div>
              </div>

              <div class="modal-footer">
                <button
                  type="button"
                  class="btn btn-secundary-tf"
                  data-bs-dismiss="modal"
                >
                  Cancelar
                </button>
                <button type="submit" class="btn tf-btn-primary px-4">
                  Guardar
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    `,
  )

  const modal = new bootstrap.Modal(document.getElementById("issueModal"))
  const form = document.getElementById("issueForm")
  const titleEl = document.getElementById("issueModalTitle")
  const editIdInput = document.getElementById("editIssueId")
  const titleInput = document.getElementById("issueTitle")
  const descriptionInput = document.getElementById("issueDescription")
  const taskInput = document.getElementById("newTaskInput")
  const tasksList = document.getElementById("draftTasksList")

  let draftTasks = []

  function renderDraftTasks() {
    tasksList.innerHTML = draftTasks
      .map(
        (task, taskIndex) => `
        <li class="d-flex justify-content-between align-items-center py-1 border-bottom border-secondary border-opacity-25">
          <span class="text-white">${task.text}</span>
          <button type="button" class="btn btn-sm p-0 text-danger rm-task" data-idx="${taskIndex}">
            <i class="bi bi-trash"></i>
          </button>
        </li>`
      )
      .join("")
  }

  tasksList.addEventListener("click", (e) => {
    const btn = e.target.closest(".rm-task")
    if (!btn) {
      return
    }
    draftTasks.splice(btn.dataset.idx, 1)
    renderDraftTasks()
  })

  document.getElementById("addTaskButton").addEventListener("click", () => {
    const text = taskInput.value.trim()
    if (!text) {
      return
    }
    draftTasks.push({ text, completed: false })
    taskInput.value = ""
    renderDraftTasks()
  })

  function openModal(issue = null) {
    titleEl.textContent = issue ? "Editar incidencia" : "Nueva incidencia"
    editIdInput.value = issue?._id || ""
    titleInput.value = issue?.title || ""
    descriptionInput.value = issue?.description || ""
    draftTasks = issue
      ? issue.tasks.map(({ text, completed }) => ({ text, completed }))
      : []
    renderDraftTasks()
    modal.show()
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const id = editIdInput.value
    const payload = {
      userId,
      title: titleInput.value.trim(),
      description: descriptionInput.value.trim(),
      tasks: draftTasks,
    }

    try {
      if (id) {
        await api.put(`/issues/${id}`, payload)
        showToast("Incidencia actualizada", "success")
      } else {
        await api.post("/issues", { ...payload, projectId })
        showToast("Incidencia creada", "success")
      }
      modal.hide()
      onSaved()
    } catch {
      showToast("Error al guardar incidencia", "error")
    }
  })

  return {
    openCreate: () => openModal(),
    openEdit: (issue) => openModal(issue),
  }
}