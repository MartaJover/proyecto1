import resources from "../data/resources.js";

// recibe un recurso y el nombre de su categoría
// dvuelve el html de una card para ese recurso
function crearHTMLRecurso(recurso, categoria){
    return `
        <article class="resource-category" data-category="${categoria}">
            <h3>${categoria}</h3>
            <a href="${recurso.url}" target="_blank" rel="noopener noreferrer">
                ${recurso.title}
            </a>
            <p>${recurso.note}</p>
        </article>
    `
}

// recibe una categoria y crea una card por cada recurso
function crearHTMLCategoria(categoria){
    return categoria.items.map(recurso => crearHTMLRecurso(recurso, categoria.category)).join("")
}

// recibe una categoría y crea un botón de filtro
function crearHTMLFiltro(categoria) {
    return `
    <button type="button" class="resource-filter" data-category="${categoria.category}">
        ${categoria.category}
    </button>`
}

// busca los contenedores de cards y filtros
// genera su contenido
// configura el comportamiento de los botones
function resourcesGenerator() {
    const contenedor = document.querySelector("#resources-container")
    const filtros = document.querySelector("#resource-filters")
    if (!contenedor || !filtros) return

    // genera y coloca las cards dentro del contenedor con el id="resources-container"
    contenedor.innerHTML = resources.map(crearHTMLCategoria).join("")

    // un botón de filtro para cada categoría
    filtros.innerHTML = resources.map(crearHTMLFiltro).join("")

    const primeraCategoria = resources[0].category
    contenedor.querySelectorAll(".resource-category").forEach((tarjeta) => {
        tarjeta.hidden = tarjeta.dataset.category !== primeraCategoria
    })

    filtros.addEventListener("click", (event) => {
        // encuentra el botón de filtro que contiene el elemento pulsado
        const boton = event.target.closest(".resource-filter")
        if(!boton) return

        const categoriaSeleccionada = boton.dataset.category

        contenedor.querySelectorAll(".resource-category").forEach((tarjeta) => {
            const coincide = tarjeta.dataset.category === categoriaSeleccionada
            tarjeta.hidden = !coincide
        })

        filtros.querySelectorAll(".resource-filter").forEach((filtro) => {
            const activo = filtro === filtro.dataset.category === primeraCategoria
            filtro.classList.toggle("is-active", activo)
            filtro.setAttribute("aria-pressed", activo)
        })
    })
}

export default resourcesGenerator