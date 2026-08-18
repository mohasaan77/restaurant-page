import createHomePage from "./home.js";

function initialPageLoad() {
    const contentDiv = document.getElementById("content");
    contentDiv.append(createHomePage());
}

export default initialPageLoad;
