document.getElementById("form")?.addEventListener("submit",function(e){
 e.preventDefault();

 let data=JSON.parse(localStorage.getItem("candidates"))||[];

 data.push({
  name:document.getElementById("name").value,
  party:document.getElementById("party").value
 });

 localStorage.setItem("candidates",JSON.stringify(data));
 alert("Candidate Added!");
});