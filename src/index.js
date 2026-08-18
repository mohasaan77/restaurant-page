import "./styles.css";
import initialPageLoad from "./modules/initialPageLoad.js";
import createHomePage from "./modules/home.js";
import createMenuPage from "./modules/menu.js";
import createContactPage from "./modules/contact.js";

initialPageLoad();

const contentDiv = document.getElementById("content");
const homeBtn = document.getElementById("home-btn");
const menuBtn = document.getElementById("menu-btn");
const contactBtn = document.getElementById("contact-btn");

homeBtn.addEventListener("click", () => {
    contentDiv.innerHTML = "";
    contentDiv.append(createHomePage());
});

menuBtn.addEventListener("click", () => {
    contentDiv.innerHTML = "";
    contentDiv.append(createMenuPage());
});

contactBtn.addEventListener("click", () => {
    contentDiv.innerHTML = "";
    contentDiv.append(createContactPage());
});
