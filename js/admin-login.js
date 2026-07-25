function login(){


let email =
document.getElementById("email").value;


let password =
document.getElementById("password").value;



// Admin Details

if(
email=="mehetrekrishna88@gmail.com"
&&
password=="123456"
)

{


localStorage.setItem(
"adminLogin",
"true"
);


window.location.href="admin.html";


}

else

{


document.getElementById("msg").innerHTML =
"❌ Wrong Email or Password";


}


}
function logout(){

localStorage.removeItem("adminLogin");

window.location.href="admin-login.html";

}