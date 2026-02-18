import { routes } from "./helpers/routes.js"


/**
 * Change the current displayed page to the one one corresponding to *path*.
 * @param {string} path - A url to a page
 */
function navigate(path) {
    const app = document.getElementById("app")
    app.innerHTML = ""
    
    const pageComponent = routes[path]
    const pageNode = pageComponent ? pageComponent() : routes["/notfound"]
    app.appendChild(pageNode)
    history.pushState({}, "", path)
}