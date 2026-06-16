const productBtn = document.querySelectorAll(".quantity button")
const quantity = document.querySelector(".quantity span")
let num = parseFloat(quantity.innerHTML)


// for increasing the number of product quantity
productBtn.forEach(elem => {
    elem.addEventListener("click", () => {
        if(elem.innerHTML === "+"){
            num++
            quantity.innerHTML = num
        }else{
            // check so that quantity doesnt go negative
            if(num === 0){
                return 0
            }else{
                num--
                quantity.innerHTML = num
            }
        }
    })
});