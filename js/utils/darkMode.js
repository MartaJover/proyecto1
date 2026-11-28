const darkModeButton = () => {
    const boton = document.querySelector("#darkMode")

    boton.addEventListener("click", (e) =>{
        document.body.classList.toggle("dark-mode")
    })
}

export default darkModeButton