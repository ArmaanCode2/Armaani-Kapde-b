// script for alltenate click effect on size buttons and changing size text

const sizeText = document.querySelector("#size-information");
const boxes = document.querySelectorAll('.sizes div');
const sizesDiv = document.querySelector('.sizes');
function resetStyle(){
    for (let i = 0; i < sizesDiv.childElementCount; i++) {
        let box = document.querySelector('.sizes').children[i]
        box.style.background = "white";
        box.style.color = "black";
    }

}

const setActive = (elem)=>{
    elem.style.background = "black";
    elem.style.color = "white";
}

boxes.forEach(box =>{
    box.addEventListener('click',(e)=>{
        resetStyle();
        setActive(e.target);
        let sText = e.target.innerHTML;
        let sizeInfotext = `Size: ${sText}`;
        sizeText.innerHTML = sizeInfotext;
    })
})

//--------------------------------------------------------------------------------------------------------

//changing product Name dynamically
const pNametextElem = document.querySelector(".productName");
let product_Name = window.location.search.split("?")[1].split("-");
pNametextElem.innerHTML = product_Name[0] + " " + product_Name[1];

//changin image dynamically
const product_image = document.querySelector(".image-container img");
let imgName = window.location.search.slice(1);
product_image.src = `./img/products/${imgName}.jpg`;