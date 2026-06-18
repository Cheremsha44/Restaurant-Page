import "./styles.css";

import createHome from "./home.js";
import loadMenu from "./menu.js";
import loadAbout from "./about.js";

const main = document.getElementById('main')
const menuButton = document.querySelectorAll('.menu-btn')

function clearWebsite(){
    main.innerHTML = ''
}

function renderWebsite(value){
    clearWebsite();
    main.appendChild(value);
}

menuButton.forEach((button) => {
    button.addEventListener("click", () => {
        if(button.id === 'btn-home'){
            renderWebsite(createHome())
        }else if(button.id === 'btn-menu'){
            renderWebsite(loadMenu())
        }else if(button.id === 'btn-about'){
            renderWebsite(loadAbout())
        }
    })
})

renderWebsite(createHome());