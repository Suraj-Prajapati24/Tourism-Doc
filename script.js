import { data } from "./data.js";
const main_div = document.getElementById("main-doc");
let obj;
function div(a, b) {
    main_div.innerHTML = "";
    const divElem = document.createElement("div");
    if (obj) obj.classList.remove("active-div");
    b.classList.add("active-div");
    obj = b;
    init = a;
    divElem.classList = "main-section";
    const h2Elem = document.createElement("h2");
    h2Elem.textContent = data[a].title;
    divElem.appendChild(h2Elem);
    const articleElem = document.createElement("article");
    articleElem.textContent = data[a].article;
    divElem.appendChild(articleElem);
    main_div.appendChild(divElem);
}
const Intro = document.getElementById("Introduction_to_Tourism");
Intro.addEventListener("click", () => div(0, Intro));

const Imp = document.getElementById("Importance");
Imp.addEventListener("click", () => div(1, Imp));

const His = document.getElementById("History");
His.addEventListener("click", () => div(2, His));

const Promo = document.getElementById("Promotion");
Promo.addEventListener("click", () => div(3, Promo));

const Types = document.getElementById("Types_of_Tourism_in_India");
Types.addEventListener("click", () => div(4, Types));

const Top = document.getElementById("Top_tourist_spot_in_India");
Top.addEventListener("click", () => div(5, Top));

let ids = ["Introduction_to_Tourism", "Importance", "History", "Promotion", "Types_of_Tourism_in_India", "Top_tourist_spot_in_India"]

let init = -1;
const next = document.getElementById("next");
const prev = document.getElementById("prev");
if(init == -1){
    func(0);
}
prev.addEventListener("click", () => func(init - 1));
next.addEventListener("click", () => func(init + 1));
function func(a) {
    if (a == 0) {
        prev.setAttribute('disabled', true)
        prev.classList.add('disabled-btn')
    } else if (a == ids.length -1) {
        next.setAttribute('disabled', true)
        next.classList.add('disabled-btn')
    } else {
        prev.removeAttribute('disabled')
        prev.classList.remove('disabled-btn')
        next.removeAttribute('disabled')
        next.classList.remove('disabled-btn')
    }
    const id = document.getElementById(ids[a]);
    div(a, id);
    init = a;
}
