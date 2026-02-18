import { routes } from "../helpers/routes.js"

export function notFound() {
    const div = document.createElement("div")
    const h1  = document.createElement("h1")
    const a   = document.createElement("a")

    h1.textContent = "Page not found!"

    a.textContent = "Back to home"
    a.href = routes["/notfound"]

    return div
}