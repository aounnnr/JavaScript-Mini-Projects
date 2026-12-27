function getUser() {
    fetch("https://randomuser.me/api/")
        .then(data => data.json())
        .then(newData => {
            let user = newData.results[0];

            document.querySelector(".avatar").src = user.picture.medium;
            document.querySelector(".name").textContent =
                `${user.name.first} ${user.name.last}`;
            document.querySelector(".username").textContent = user.login.username;
            document.querySelector(".email").textContent = user.email;
        })
        .catch(err => console.error("Something went wrong:", err));
}

getUser();

document.querySelector(".btnn").addEventListener("click", getUser);