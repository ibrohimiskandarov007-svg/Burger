const foods = {
    plainBurger : {
        price: 10000,
        amount: 0,
        name:"GAMBURGER",
        kcall:400,
        get all_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    },
    freshBurger : {
        price: 20500,
        amount: 0,
        name:"GAMBURGER",
        kcall:700,
            get all_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    },
    freshCombo : {
        price: 31900,
        amount: 0,
        name:"GAMBURGER",
        kcall:1000,
            get all_sum(){
            return this.price * this.amount
        },
        get all_kcall(){
            return this.kcall * this.amount
        }
    }
}
let btn = document.querySelectorAll('.main__product-btn');

for(let i = 0; i < btn.length; i++){
    btn[i].addEventListener('click', function(){
        // console.log("btn bosildi");
        foods_shop(this);
    })
}

function foods_shop(item){
    let parent = item.closest(".main__product");
    let parent_id = parent.getAttribute("id");
    // console.log(parent_id);
    let symbol = item.getAttribute("data-symbol");
    // console.log(symbol);
    let parent_num = parent.querySelector(".main__product-num");
    let parent_sum = parent.querySelector(".main__product-price span");
    let parent_kcall = parent.querySelector(".main__product-kcall span");
    
    let count = foods[parent_id].amount;
    // console.log(count);
    if(symbol == "+"){
        count++;
    } else if(symbol == "-" && count > 0){
        count--;
    }
    foods[parent_id].amount = count;
    parent_num.value = count;
    parent_sum.innerHTML = foods[parent_id].all_sum;
    parent_kcall.innerHTML = foods[parent_id].all_kcall;
}

let addCart = document.querySelector(".addCart")
let receipt = document.querySelector(".receipt")
let receipt_window = document.querySelector(".receipt__window")
let receipt_window_out = document.querySelector(".receipt__window-out")
let receipt_window_btn = document.querySelector(".receipt__window-btn")

addCart.addEventListener("click", function(){
    receipt.style.display = "block"
    receipt.style.opacity = "1"

    let gamburger 
    let freshburger 
    let freshcombo 
    let totalprice = 0
    let totalkcall = 0

    for(let key in foods){
        if(foods[key].amount > 0){
            gamburger =foods.plainBurger.amount
            freshburger = foods.freshBurger.amount
            freshcombo = foods.freshCombo.amount
            totalprice += foods[key].all_sum
            totalkcall += foods[key].all_kcall
        }
    }
        receipt_window_out.innerHTML = `
        <h3 class="receipt__window-title">FOOD 100 LVL</h3>
        <p class="receipt__window-descr">Gamburger: ${gamburger}</p>
        <p class="receipt__window-descr">Freshburger: ${freshburger}</p>
        <p class="receipt__window-descr">Freshcombo: ${freshcombo}</p>
        <p class="receipt__window-descr">Total price: ${totalprice} сум</p>
        <p class="receipt__window-descr">Total kcall: ${totalkcall} ккал</p>
        `
    setTimeout(() => {
        receipt_window.style.top = "20%"
    }, 1000);
})    

receipt_window_btn.addEventListener("click", function(){
    receipt_window.style.top = "-100%"
    receipt.style.display = "none"
    receipt.style.opacity = "0"
})












