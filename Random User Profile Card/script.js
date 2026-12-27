fetch("https://randomuser.me/api/")
.then(function(data){
    return data.json();
})
.then(function(newData){
    console.log(newData.results[0]);
    let pfp = document.querySelector(".avatar").src = newData.results[0].picture.medium;
    let name = document.querySelector(".name").textContent = (newData.results[0].name.first) + " " + (newData.results[0].name.last);
    let username = document.querySelector(".username").textContent = newData.results[0].login.username;
    let email = document.querySelector(".email").textContent = newData.results[0].email;
})
.catch(function(err){
    console.error("Something Went Wrong");
})