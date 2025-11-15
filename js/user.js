var userinfo = document.querySelector("#user_info")
var links = document.querySelector("#links")
var username = document.querySelector("#user")
var logoutbtn = document.querySelector("#logout")

logoutbtn.addEventListener("click",function(){
    localStorage.clear()
})

if(localStorage.getItem("login") === "true"){
        links.remove()
        userinfo.style.display = "flex" 
        username.innerHTML = "Hello, "+ localStorage.getItem("UserName")
    }

////////////////////////////////////////////////////////////////////////////////////////////////////////////////////
var chosen_products = localStorage.getItem("chosen_products")? JSON.parse(localStorage.getItem("chosen_products")):[];
var favorite_products = localStorage.getItem("favorite_products")? JSON.parse(localStorage.getItem("favorite_products")):[];
var n_of_products = document.querySelector("#badge")

function get_tot_product(){
    let chosen_products = JSON.parse(localStorage.getItem("chosen_products"))

    let total_number = chosen_products.reduce((acc,current) => acc + current.number, 0)

    return total_number;
}

function display_tot_product(){
    let total = get_tot_product()

    n_of_products.innerHTML = total
}