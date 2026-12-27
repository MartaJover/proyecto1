import resources from "../data/resources.js";

function crearHTMLRecurso(recurso){
    return `
        <li class="resource-item">
            <a href="${recurso.url}" target="_blank" rel="noopener noreferrer">
                ${recurso.title}
            </a>
            <p>${recurso.note}</p>
        </li>
    `
}

function crearHTMLCategoria(categoria){
    const htmlItems = categoria.items.map(crearHTMLRecurso).join("")

    return `
        <article class="resource-category">
            <h3>${categoria.category}</h3>
            <ul>${htmlItems}</ul>
        </article>
    `
}

function crearHTMLFiltro(categoria) {
    return `
    <button type="button" class="resource-filter" data-category="${categoria.category}">
        ${categoria.category}
    </button>`
}

function resourcesGenerator() {
    const contenedor = document.querySelector("#resources-container")
    if (!contenedor) return

    const htmlCategorias = resources.map(crearHTMLCategoria).join("")
    contenedor.innerHTML = htmlCategorias

    const filtros = document.querySelector("#resource-filters")
    if (!contenedor || !filtros) return

    const htmlFiltros = resources.map(crearHTMLFiltro).join("")
    filtros.innerHTML = htmlFiltros
}

export default resourcesGenerator