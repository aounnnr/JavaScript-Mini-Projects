
const fields = ["pfp", "name", "age", "email", "abt"];

function createUser() {
    const userCard = document.createElement("div");
    userCard.classList.add("card");

    fields.forEach(field => {
        const value = document.querySelector(`#${field}`).value.trim();

        const div = document.createElement("div");

        if (field === "pfp") {
            const img = document.createElement("img");
            img.src = value;
            img.alt = "User profile picture";
            img.classList.add("profile-img");

            div.append(img);
        } else {
            div.textContent = value;

            if (field === "name") {
                Object.assign(div.style, {
                    fontSize: "18px",
                    marginBottom: "8px",
                    overflowWrap: "anywhere"
                });
            } 
            else if (field === "email") {
                Object.assign(div.style, {
                    fontSize: "13px",
                    fontWeight: "normal",
                    color: "#aaa",
                    marginBottom: "12px"
                });
            } 
            else {
                Object.assign(div.style, {
                    fontSize: "13px",
                    color: field === "age" ? "#ccc" : "#ccc",
                    lineHeight: "1.6",
                    overflowWrap: "anywhere"
                });
            }
        }

        userCard.append(div);
    });

    document.querySelector("#cards").append(userCard);
}

document.querySelector("#form").addEventListener("submit", function (event) {
    event.preventDefault();

    createUser();
    this.reset();
});
