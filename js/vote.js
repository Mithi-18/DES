// Load candidates
fetch('../data/candidates.json')
.then(res=>res.json())
.then(data=>{
 let html="";
 data.forEach(c=>{
  html+=`<div class="card p-3 m-2">
    <h4>${c.name}</h4>
    <p>${c.party}</p>
    <button class="btn btn-primary" onclick="vote(${c.id})">Vote</button>
  </div>`;
 });
 document.getElementById("voteList").innerHTML=html;
});

// Vote
function vote(id){
 let votes=JSON.parse(localStorage.getItem("votes"))||{};
 votes[id]=(votes[id]||0)+1;
 localStorage.setItem("votes",JSON.stringify(votes));
 alert("Voted Successfully!");
}