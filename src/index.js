import "./style.css"
import contentLoader from './loadContent.js';

const initialize = (() => {
    const home = document.getElementById('home-button');
    const menu = document.getElementById('menu-button');
    const contact = document.getElementById('contact-button');

    function loadEventListeners(){
        home.addEventListener("click", () => {
            contentLoader.removeContent();
            contentLoader.loadHome();
        });
        menu.addEventListener("click", () => {
            contentLoader.removeContent();
            contentLoader.loadMenu();
        });
        contact.addEventListener("click", () => {
            contentLoader.removeContent();
            contentLoader.loadContact();
        });
    }

    function init() {
        contentLoader.loadHome();
    }

    return {loadEventListeners, init};
})();

initialize.init();
initialize.loadEventListeners();