import { api } from "../../utils/api.js"
import { showToast } from "../../utils/toast.js"

export function initProjectModal({ userId, onSaved }) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="modal fade" id="projectModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content modal-tf">
            <div class="modal-header">
              <h5 id="projectModalTitle" class="modal-title fw-semibold text-white">
                Nuevo proyecto
              </h5>
              <button
                type="button"
                class="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <form id="projectForm">
              <div class="modal-body">
                <input type="hidden" id="editProjectId" />
                <div class="mb-3">
                  <label for="projectName" class="form-label form-label-tf">Nombre</label>
                  <input
                    type="text"
                    class="form-control form-input-tf"
                    id="projectName"
                    required
                  />
                </div>
                <div class="mb-2">
                  <label for="projectDescription" class="form-label form-label-tf">Descripción</label>
                  <textarea
                    class="form-control form-input-tf"
                    id="projectDescription"
                    rows="3"
                  ></textarea>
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

  const modal = new bootstrap.Modal(document.getElementById("projectModal"))
  const form = document.getElementById("projectForm")
  const titleEl = document.getElementById("projectModalTitle")
  const editIdInput = document.getElementById("editProjectId")
  const nameInput = document.getElementById("projectName")
  const descriptionInput = document.getElementById("projectDescription")

  function open(project = null) {
    titleEl.textContent = project ? "Editar proyecto" : "Nuevo proyecto"
    editIdInput.value = project?._id || ""
    nameInput.value = project?.name || ""
    descriptionInput.value = project?.description || ""
    modal.show()
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault()
    const id = editIdInput.value
    const payload = {
      name: nameInput.value.trim(),
      description: descriptionInput.value.trim(),
    }

    try {
      if (id) {
        await api.put(`/projects/${id}`, { ...payload, userId })
        showToast("Proyecto actualizado", "success")
      } else {
        await api.post("/projects", { ...payload, adminId: userId })
        showToast("Proyecto creado", "success")
      }
      modal.hide()
      onSaved()
    } catch {
      showToast("Error al guardar proyecto", "error")
    }
  })

  return { open }
}