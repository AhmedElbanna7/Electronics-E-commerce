var allproducts = document.querySelector("#products")
var favoriteproducts = document.querySelector("#favorite_product")
var chosen_products = JSON.parse(localStorage.getItem("chosen_products"))
var favorite_products = JSON.parse(localStorage.getItem("favorite_products"))
var n_of_products = document.querySelector("#badge")

if(chosen_products){
    draw_chosen_products(chosen_products)
}
function draw_chosen_products(products){
    let y = products.forEach((item) =>{
        allproducts.innerHTML += `
            <div data-id="${item.id}" class="cart_product col-12 col-lg-6">
                <div class="card d-flex flex-row">
                    <div class="image">
                        <div class="overflow-hidden">
                            <img src= ${item.imageurl} width="105" height="130" class=""  alt="...">
                        </div>
                    </div>
                    <div class="card-body mx-auto">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="">Category: ${item.category} </p>
                        <p class="price">Price: $${item.price} </p>  
                        <button class="rounded" onclick="decreaseQuantity(${item.id})">-</button>
                        <span class="mx-2" id="qty-${item.id}">${item.number}</span>
                        <button class="rounded" onclick="increaseQuantity(${item.id})">+</button>                                                    
                        <button class="ms-5 btn btn-danger ms-2" onClick ="removefromcart(${item.id})">Remove from Cart</button>
                    </div>
                </div>
            </div>
        `
    })    
}

if(favorite_products){
    draw_favorite_products(favorite_products)
}
function draw_favorite_products(favorite_products){
    let x = favorite_products.map((item) => {
        favoriteproducts.innerHTML += `
            <div class="product" data-id="${item.id}">
                <div class="card">
                    <div class="overflow-hidden">
                        <img src= ${item.imageurl} class="card-img-top" alt="...">
                    </div>
                    <div class="card-body text-center">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="">Category: ${item.category} </p>
                        <i class="fa-solid fa-heart" id="heart-${item.id}" onclick="removefromfavorite('${item.id}')"></i>
                    </div>                        
                </div>
            </div>
        `
    })    
}
///////////////////////////////////////////////////////////////////////////////////////////////////////////

window.addEventListener('DOMContentLoaded', function() {
    display_tot_product()

    let totalPrice = get_tot_price();
    document.querySelector(".total_price p span").innerHTML = `${totalPrice}`;

    chosen_products.forEach(product => {
        update_price(product.id);
    });
});

function removefromcart (id){
    let chosen_products = JSON.parse(localStorage.getItem('chosen_products'));
    chosen_products = chosen_products.filter(item => item.id != id);
    localStorage.setItem('chosen_products', JSON.stringify(chosen_products));
    document.querySelector(`[data-id="${id}"]`).remove();

    display_tot_product()
    document.querySelector(".total_price p span").innerHTML = `${get_tot_price()}`
}

function removefromfavorite (id){
    let favorite_products = JSON.parse(localStorage.getItem('favorite_products'));
    favorite_products = favorite_products.filter(item => item.id != id);
    localStorage.setItem('favorite_products', JSON.stringify(favorite_products));
    document.querySelector(`#favorite_product [data-id="${id}"]`).remove();
}

function increaseQuantity(id){

    chosen_products = JSON.parse(localStorage.getItem("chosen_products")) || [];

    let index = chosen_products.findIndex(item => item.id == id);

    if (index !== -1) {
        chosen_products[index].number += 1;
        localStorage.setItem("chosen_products", JSON.stringify(chosen_products));
        document.querySelector(`#qty-${id}`).innerHTML = chosen_products[index].number;
        update_price(id)
        display_tot_product()
        
    }
    document.querySelector(".total_price p span").innerHTML = `${get_tot_price()}`
}

function decreaseQuantity(id){

    chosen_products = JSON.parse(localStorage.getItem("chosen_products")) || [];

    let index = chosen_products.findIndex(item => item.id == id);

    if (index !== -1) {
        chosen_products[index].number -= 1;
        if(chosen_products[index].number === 0){
            removefromcart (id)
        }else{
            localStorage.setItem("chosen_products", JSON.stringify(chosen_products));
            document.querySelector(`#qty-${id}`).innerHTML = chosen_products[index].number;
            update_price(id)
            display_tot_product()
        }
    }
    document.querySelector(".total_price p span").innerHTML = `${get_tot_price()}`
}
function update_price(id){

    let product = chosen_products.find(item => item.id == id)

    if(product){
        let total_price = product.price * product.number

        let price = document.querySelector(`[data-id="${id}"] .card-body .price`)
        if(price){
            price.innerHTML = "Price: $"+total_price
        }
    }
    
}

function get_tot_price(){
    let total = 0;
    let chosen_products = JSON.parse(localStorage.getItem("chosen_products")) || [];

    chosen_products.forEach(product => {
        total += product.price * product.number;
    });

    return total;
    
}

