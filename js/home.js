var allproducts = document.querySelector("#products")
let products =[
    {
        id: "1" ,
        title: "Predator Helios" ,
        price: 2700 ,
        category: "Laptop" ,
        imageurl: "image/Laptop1.jpeg",
        number:1
    },
    {
        id: "2" ,
        title: "MacBook Air" ,
        price: 1200 ,
        category: "Laptop" ,
        imageurl: "image/Laptop2.jpeg",
        number:1
    },
    {
        id: "3" ,
        title: "ASUS ROG Zephyrus" ,
        price: 2800 ,
        category: "Laptop" ,
        imageurl: "image/Laptop3.jpeg",
        number:1
    },
    {
        id: "4" ,
        title: "MSI Raider GE78" ,
        price: 2570 ,
        category: "Laptop" ,
        imageurl: "image/Laptop4.jpeg",
        number:1
    },
    {
        id: "5" ,
        title: "iPhone 17 Pro" ,
        price: 1200 ,
        category: "Mobile" ,
        imageurl: "image/mobile1.jpeg",
        number:1
    },
    {
        id: "6" ,
        title: "Xiaomi 17 Pro" ,
        price: 825 ,
        category: "Mobile" ,
        imageurl: "image/mobile2.jpeg",
        number:1
    },
    {
        id: "7" ,
        title: "Samsung S22 Ultra" ,
        price: 370 ,
        category: "Mobile" ,
        imageurl: "image/mobile3.jpeg",
        number:1
    },
    {
        id: "8" ,
        title: "Apple Series X" ,
        price: 400 ,
        category: "Smart Watch" ,
        imageurl: "image/watch1.jpeg",
        number:1
    },
    {
        id: "9" ,
        title: "Apple Series 7" ,
        price: 110 ,
        category: "Smart Watch" ,
        imageurl: "image/watch2.jpeg",
        number:1
    }
]


function drawitems(itemsToDisplay = products) {
    allproducts.innerHTML = ''; 
    
    itemsToDisplay.forEach((item) => {
        allproducts.innerHTML += `
            <div class="product col-12 col-md-6 col-xxl-4">
                <div class="card">
                    <div class="overflow-hidden">
                        <img src="${item.imageurl}" class="card-img-top" alt="...">
                    </div>
                    <div class="card-body mx-auto">
                        <h5 class="card-title">${item.title}</h5>
                        <p class="mb-2">Price: $${item.price}</p>
                        <p class="">Category: ${item.category}</p>
                        <i class="fa-solid fa-heart" id="heart-${item.id}" onclick="addtofavorite('${item.id}')"></i>                       
                        <button class="add btn btn-primary ms-2" id="add-btn-${item.id}" onclick="addtocart('${item.id}')">Add to Cart</button>
                        <button class="remove btn btn-danger ms-2" id="remove-btn-${item.id}" style="display: none;" onclick="removefromcart('${item.id}')">Remove from Cart</button>
                    </div>
                </div>
            </div>
        `
    })
}


drawitems()


document.getElementById("searchInput").addEventListener("input", function () {
    searchProducts();
});

function searchProducts() {
    let searchType = document.getElementById("searchType").value;
    let itput = document.getElementById("searchInput").value.toLowerCase();
    let results = [];

    if (itput === "") {
        drawitems(products);
        return;
    }

    if (searchType === "name") {
        results = products.filter(product => 
            product.title.toLowerCase().includes(itput)
        );
    } else if (searchType === "category") {
        results = products.filter(product => 
            product.category.toLowerCase().includes(itput)
        );
    }

    displayResults(results);
}

function displayResults(results) {
    if (results.length === 0) {
        allproducts.innerHTML = "<p>No products found.</p>";
        return;
    }

    drawitems(results); 
}
////////////////////////////////////////////////////////////////////////////////////////////////////////////////////

var cartlogo = document.querySelector("#cart_logo")
var cartcontent = document.querySelector("#cart")
var cartproducts = document.querySelector("#cart div")
var n_of_products = document.querySelector("#badge")
var cart_link = document.querySelector("#cart_link")
var add_btn = document.querySelector(".add") 
var remove_btn = document.querySelector(".remove") 

cartlogo.addEventListener("click",function(){
    if(cartproducts.innerHTML != ""){
        console.log(cartproducts.innerHTML)
        if(cartcontent.style.display == "block"){
            cartcontent.style.display ="none"
        }else{
            cartcontent.style.display = "block"
        }
    }
})
window.addEventListener('DOMContentLoaded', function() {
    let stored = localStorage.getItem("chosen_products");
    chosen_products = stored ? JSON.parse(stored) : [];

    renderCart();
    display_tot_product()
    chosen_products.forEach(product => {
        toggleButtons(product.id, false); 
    });
    
    let fstored = localStorage.getItem("favorite_products");
    favorite_products = fstored ? JSON.parse(fstored) : [];

    products.forEach(product => {
        let heart = document.getElementById(`heart-${product.id}`);
        if (favorite_products.some(item => item.id === product.id)) {
            heart.style.color = "red"; 
        } else {
            heart.style.color = "black"; 
        }
    });
});
function renderCart() {
    cartproducts.innerHTML = ''; 
    chosen_products.forEach(product => {
        var tot_price = product.price * product.number;
        cartproducts.innerHTML += `
            <div class="product_cart d-flex mt-2 rounded" data-id="${product.id}">
                <div class="title rounded-start p-2">
                    <p class="ms-2">${product.title}</p>
                    <div class="d-flex justify-content-between align-items-center">
                        <button class="rounded" onclick="decreaseQuantity(${product.id})">-</button>
                        <span class="mx-2" id="qty-${product.id}">${product.number}</span>
                        <button class="rounded" onclick="increaseQuantity(${product.id})">+</button>
                    </div>
                </div>
                <div class="price rounded-end p-2">
                    <p>Price: <span>$${tot_price}</span></p>
                </div>
            </div>
        `;
    });
    
    let product_n = document.querySelectorAll("#cart div .product_cart")
    n_of_products.innerHTML = product_n.length
}

function addtocart(id) {
    if(localStorage.getItem("login") === "true") {
        let product = products.find((item) => item.id == id)
        
        if(chosen_products.some(item => item.id == id)) {
            alert("Product already in cart");
            return;
        }

        chosen_products = [...chosen_products, product]
        localStorage.setItem("chosen_products", JSON.stringify(chosen_products))
        
        renderCart();
        toggleButtons(id, false)
        display_tot_product()

    } else {
        alert("You should login first")
        window.location = "login.html"
    }
}

function removefromcart (id){
    chosen_products = JSON.parse(localStorage.getItem("chosen_products")) || [];

    chosen_products = chosen_products.filter(item => item.id != id);
    localStorage.setItem('chosen_products', JSON.stringify(chosen_products));

    document.querySelector(`[data-id="${id}"]`).remove();

    renderCart();
    toggleButtons(id, true)
    display_tot_product()
}

function toggleButtons(id, showAdd) {
    let addBtn = document.querySelector(`#add-btn-${id}`);
    let removeBtn = document.querySelector(`#remove-btn-${id}`);
    
    if(addBtn && removeBtn) {
        if(showAdd) {
            addBtn.style.display = "inline";
            removeBtn.style.display = "none";
        } else {
            addBtn.style.display = "none";
            removeBtn.style.display = "inline";
        }
    }
}

////////////////////////////////////////////////////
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
}
function update_price(id){

    let product = chosen_products.find(item => item.id == id)

    if(product){
        let total_price = product.price * product.number

        let price = document.querySelector(`[data-id="${id}"] .price span`)
        if(price){
            price.innerHTML = "$"+total_price
        }
    }
    
}
///////////////////////////////////////////////////////////////////////

function addtofavorite(id) {
    if(localStorage.getItem("login") === "true") {
        let heart = document.getElementById(`heart-${id}`);
        let product = products.find(item => item.id === id);

        let index = favorite_products.findIndex(item => item.id === id);

        if (index === -1) {
            favorite_products.push(product);
            localStorage.setItem("favorite_products", JSON.stringify(favorite_products));
            heart.style.color = "red";
        } else {
            favorite_products.splice(index, 1);
            localStorage.setItem("favorite_products", JSON.stringify(favorite_products));
            heart.style.color = "black"; 
        }
    } else {
        alert("You should login first")
        window.location = "login.html"
    }
}

///////////////////////////////////////////////////////////////////////////////////////////////////////////////////////



