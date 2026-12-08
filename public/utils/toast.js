import {
  TOAST_CONFIG,
  TOAST_DURATION_MS,
} from "../constants/toast.js"

export function showToast(message, type) {
  let container = document.getElementById("toast-container")

  if (!container) {
    container = document.createElement("div")
    container.id = "toast-container"
    container.className = "toast-container position-fixed bottom-0 end-0 p-3"
    document.body.appendChild(container)
  }

  const { icon, color } = TOAST_CONFIG[type]

  const toastEl = document.createElement("div")
  toastEl.className = `toast align-items-center bg-dark text-light border border-${color}`
  toastEl.innerHTML = `
    <div class="d-flex">
      <div class="toast-body d-flex align-items-center gap-2">
        <i class="bi ${icon} text-${color}"></i>
        <span>${message}</span>
      </div>
      <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
    </div>
  `

  container.appendChild(toastEl)

  const toast = new bootstrap.Toast(toastEl, { delay: TOAST_DURATION_MS })
  toastEl.addEventListener("hidden.bs.toast", () => toastEl.remove())
  toast.show()
}