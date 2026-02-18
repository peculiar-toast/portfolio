/**
 * @typedef {Object} NavLink
 * @property {string} href
 * @property {string} label
 */

/**
 * Creates a nav bar with the supplied links
 * @param {LinkPair[]} links - An array of links to display
 */
export function NavBar(links) {
    const nav = document.createElement('nav')
    const ul = document.createElement('ul')

    links.forEach(({ href, label }) => {
        const li = document.createElement('li')
        const a = document.createElement('a')

        a.href = href
        a.textContent = label

        li.appendChild(a)
        ul.appendChild(li)
    })

    nav.appendChild(ul)
    return nav
}
