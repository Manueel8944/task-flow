import { api } from "../../utils/api.js"
import { showToast } from "../../utils/toast.js"

export function initMembersModal({ userId, onUpdated }) {
  document.body.insertAdjacentHTML(
    "beforeend",
    `
      <div class="modal fade" id="membersModal" tabindex="-1" aria-hidden="true">
        <div class="modal-dialog modal-dialog-centered">
          <div class="modal-content modal-tf">
            <div class="modal-header">
              <h5 class="modal-title fw-semibold text-white">Equipo del proyecto</h5>
              <button
                type="button"
                class="btn-close btn-close-white"
                data-bs-dismiss="modal"
              ></button>
            </div>
            <div class="modal-body">
              <form id="inviteForm" class="d-flex gap-2 mb-4 d-none">
                <input
                  type="email"
                  class="form-control form-input-tf"
                  id="inviteEmail"
                  placeholder="correo@usuario.com"
                  required
                />
                <button type="submit" class="btn tf-btn-primary px-3">
                  Invitar
                </button>
              </form>

              <h6 class="small text-secondary text-uppercase mb-2">
                Participantes
              </h6>
              <ul id="membersList" class="list-group list-group-flush"></ul>
            </div>
          </div>
        </div>
      </div>
    `,
  )

  const modal = new bootstrap.Modal(document.getElementById("membersModal"))
  const inviteForm = document.getElementById("inviteForm")
  const inviteInput = document.getElementById("inviteEmail")
  const membersList = document.getElementById("membersList")
  const membersCount = document.getElementById("membersCount")

  let projectId = null

  document
    .getElementById("membersButton")
    .addEventListener("click", () => modal.show())

  inviteForm.addEventListener("submit", async (e) => {
    e.preventDefault()
    try {
      await api.post(`/projects/${projectId}/members`, {
        userId,
        emailToInvite: inviteInput.value.trim(),
      })
      showToast("Miembro añadido al proyecto", "success")
      inviteInput.value = ""
      onUpdated()
    } catch {
      showToast("No se pudo invitar", "error")
    }
  })

  membersList.addEventListener("click", async (e) => {
    const btn = e.target.closest(".rm-member")
    if (!btn) {
      return
    }

    try {
      await api.delete(
        `/projects/${projectId}/members/${btn.dataset.id}`,
        { data: { userId } },
      )
      showToast("Miembro retirado", "info")
      onUpdated()
    } catch {
      showToast("Error al quitar miembro", "error")
    }
  })

  function render(project, isAdmin) {
    projectId = project._id
    const admin = project.adminId
    const members = project.members

    membersCount.textContent = 1 + members.length
    inviteForm.classList.toggle("d-none", !isAdmin)

    const row = (user, canRemove = false) => `
      <li class="list-group-item bg-transparent text-light d-flex justify-content-between align-items-center px-0">
        <div>
          <strong>${user.username}</strong>
          <div class="small text-secondary">${user.email}</div>
        </div>
        ${canRemove ? `<button class="btn btn-sm btn-outline-danger rm-member" data-id="${user._id}">Quitar</button>` : ""}
      </li>`

    membersList.innerHTML =
      row(admin) +
      members.map((member) => row(member, isAdmin)).join("")
  }

  return { render }
}
