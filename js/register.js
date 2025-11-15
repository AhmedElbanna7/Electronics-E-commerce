var fname = document.querySelector("#inputfname")
var lname = document.querySelector("#inputlname")
var userfullname
var email = document.querySelector("#inputemail")
var password = document.querySelector("#inputpassword")
var registerbtn = document.querySelector("#register")

registerbtn.addEventListener("click",function(e){
    e.preventDefault()
    if(fname.value === "" || lname.value === "" || email.value === "" || password.value === ""){
        alert("Please fill data")
    }else{
        localStorage.setItem("UserName",fname.value+lname.value)
        localStorage.setItem("Email",email.value)
        localStorage.setItem("Password",password.value)

        alert("Account created successfully")
        setTimeout(()=>{
            window.location = "login.html"
        },500)
        
    }
})

