import skills from "../data/skills.js";

function crearHTMLSkills(skill) {
    return`
        <article class="skill-card">
            <div class="skill-icon">
                <img src="${skill.icon}" alt="Logo de ${skill.name}" width="48" height="48">
            </div>
            <h3>${skill.name}</h3>
            <p class="skill-level">${skill.level}</p>
            <p class="skill-description">${skill.description}</p>
            <div class="skill-tags">
                ${skill.tags.map((tag)=>`<span class="tag">${tag}</span>`).join("")}
            </div>
        </article>
    `
}

function skillsList() {
    const contenedorSkills = document.querySelector("#skills-container")
    if (!contenedorSkills) return
    const skillsDominadas = skills.filter((skill) => skill.state === "dominada")
    const htmlSkills = skillsDominadas.map(crearHTMLSkills).join("")
    contenedorSkills.innerHTML = htmlSkills
}

export default skillsList