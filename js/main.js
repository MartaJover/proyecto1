import { header, footer } from "./templates/template.js";
import darkModeButton from "./utils/darkMode.js";
import menuHamburguesa from "./utils/menu.js";
import skillsList from "./utils/skillsList.js";
import { crearHTMLCheatsheetCards, cheatsheetList } from "./utils/cheatsheetsList.js";
import cheatsheets from "./data/cheatsheets.js";
import resourcesGenerator from "./utils/resourcesGenerator.js";

const cajaHeader =  document.querySelector("header")
const cajaFooter = document.querySelector("footer")
cajaHeader.innerHTML = header
cajaFooter.innerHTML = footer

darkModeButton()
menuHamburguesa()
skillsList()
cheatsheetList(cheatsheets)
resourcesGenerator()