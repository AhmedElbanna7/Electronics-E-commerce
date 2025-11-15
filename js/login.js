var email = document.querySelector("#inputemail")
var password = document.querySelector("#inputpassword")
var loginbtn = document.querySelector("#login")

loginbtn.addEventListener("click",function(e){
    e.preventDefault()
    if(email.value === "" || password.value === ""){
        alert("Please fill data")
    }else{
        if(email.value.trim() === localStorage.getItem("Email") && password.value === localStorage.getItem("Password")){
            alert("Login Successfully")
            localStorage.setItem("login",true)

            setTimeout(()=>{
                window.location = "index.html"
            },500)
        }else{
            alert("Email or Password is wrong")
        }
    }
})