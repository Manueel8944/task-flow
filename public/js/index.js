import { api } from "../utils/api.js"
import { showToast } from "../utils/toast.js"
import { STORAGE_KEYS } from "../constants/auth.js"
import { APP_ROUTES } from "../constants/navigation.js"

// Si el usuario ya está logueado, redirigir al dashboard
if (localStorage.getItem(STORAGE_KEYS.USER)) {
  window.location.href = APP_ROUTES.DASHBOARD_FROM_AUTH
}

const loginForm = document.getElementById("loginForm")
const registerForm = document.getElementById("registerForm")

// Iniciar sesion
loginForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const email = document.getElementById("loginEmail").value.trim()
  const password = document.getElementById("loginPassword").value

  try {
    const { data } = await api.post("/users/login", { email, password })

    const user = data.user
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))

    showToast(`Bienvenido, ${user.username}`, "success")
    setTimeout(
      () => (window.location.href = APP_ROUTES.DASHBOARD_FROM_AUTH),
      700
    )
  } catch (error) {
    const msg = error.response?.data?.message || "Credenciales incorrectas"
    showToast(msg, "error")
  }
})

// Crear cuenta e iniciar sesion automaticamente
registerForm.addEventListener("submit", async (e) => {
  e.preventDefault()

  const username = document.getElementById("registerUsername").value.trim()
  const email = document.getElementById("registerEmail").value.trim()
  const password = document.getElementById("registerPassword").value

  try {
    await api.post("/users/register", { username, email, password })

    const { data } = await api.post("/users/login", { email, password })
    const user = data.user
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user))

    showToast(`Cuenta creada. ¡Bienvenido, ${user.username}!`, "success")
    setTimeout(
      () => (window.location.href = APP_ROUTES.DASHBOARD_FROM_AUTH),
      700
    )
  } catch (error) {
    const msg = error.response?.data?.message || "Error al crear la cuenta"
    showToast(msg, "error")
  }
})