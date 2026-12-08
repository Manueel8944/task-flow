import { STORAGE_KEYS } from "../constants/auth.js"
import { APP_ROUTES } from "../constants/navigation.js"

export function requireAuth() {
  const user = JSON.parse(localStorage.getItem(STORAGE_KEYS.USER))
  if (!user) {
    window.location.href = APP_ROUTES.AUTH_FROM_PAGES
    return null
  }
  return user
}

export function initNavbar(user) {
  const navigationUserName = document.getElementById("navigationUserName")
  if (navigationUserName) {
    navigationUserName.textContent = user.username
  }

  const logoutButton = document.getElementById("logoutButton")
  if (logoutButton) {
    logoutButton.addEventListener("click", () => {
      localStorage.removeItem(STORAGE_KEYS.USER)
      window.location.href = APP_ROUTES.AUTH_FROM_PAGES
    })
  }
}