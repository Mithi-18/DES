// Login
$("#loginForm").submit(function(e){
 e.preventDefault();
 let email = $("#email").val();
 let pass = $("#password").val();

 if(email==="admin@gmail.com" && pass==="1234"){
   localStorage.setItem("user","ok");
   alert("Login Success");
   window.location.href="dashboard.html";
 } else {
   alert("Invalid Login");
 }
});

// Register
$("#regForm").submit(function(e){
 e.preventDefault();

 let user={
  name:$("#name").val(),
  email:$("#email").val()
 };

 localStorage.setItem("userData", JSON.stringify(user));
 alert("Registered Successfully!");
});