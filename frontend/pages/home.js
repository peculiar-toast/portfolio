export function home() {
    const div = document.createElement("div")
    const h1 = document.createElement("h1")

    h1.textContent = "CIAO MONDO!!"

    div.appendChild(h1)
    return div
}