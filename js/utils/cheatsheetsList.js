import cheatsheets from "../data/cheatsheets.js"

function crearHTMLCheatsheetCards (cheatsheet) {
    return `
        <a href="${cheatsheet.link}" class="cheatsheet-card">
            <div class="cheatsheet-icon-wrapper">
                <img src="${cheatsheet.icon}">
            </div>
            <h3>${cheatsheet.name}</h3>
            <p>Guía rápida de referencia</p>
        </a>
    `
}

function cheatsheetList(cheatsheet){
    const contenedorCheatsheets = document.querySelector("#cheatsheets-container")
    if(!contenedorCheatsheets) return

    const htmlCheatsheets = cheatsheets.map(crearHTMLCheatsheetCards)
    contenedorCheatsheets.innerHTML = htmlCheatsheets.join("")
}

export {crearHTMLCheatsheetCards, cheatsheetList}