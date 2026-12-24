const win = document.querySelector("#chatMessages");
const msgInput = document.querySelector("#messageInput");
const msgSelect = document.querySelector("#senderSelect");
const sendBtn = document.querySelector("#sendBtn");
const clearBtn = document.querySelector("#clearBtn");

const msgClasses = "flex flex-col gap-1.5 max-w-[72%] animate-flip-in [&.p1]:self-end [&.p1]:items-end [&.p1]:origin-top-right [&.p2]:self-start [&.p2]:items-start [&.p2]:origin-top-left px-4 py-[11px] text-[15px] leading-[1.45] [word-break:break-word] border-[2.5px] border-ink rounded-[18px] shadow-[4px_4px_0_var(--color-ink)] transition-[translate,box-shadow] duration-150 ease-[ease] hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_var(--color-ink)] [&.p1]:bg-tomato [&.p1]:text-white [&.p1]:rounded-tr-[4px] [&.p2]:bg-white [&.p2]:rounded-tl-[4px]";
const userClasses = "font-mono text-[11px] tracking-[1px] opacity-60";

let chats = [];

function makeBubble(person, msg) {
    const msgDiv = document.createElement("div");
    msgDiv.className = person.toLowerCase() + " " + msgClasses;

    const user = document.createElement("span");
    user.textContent = person;
    user.className = userClasses;

    const msgText = document.createElement("div");
    msgText.textContent = msg;

    msgDiv.appendChild(user);
    msgDiv.appendChild(msgText);
    win.appendChild(msgDiv);
}

function loadMessages() {
    chats = JSON.parse(localStorage.getItem("chats"));
    chats.forEach(function (chat) {
        makeBubble(chat.person, chat.msg);
    });
    win.scrollTop = win.scrollHeight;
}

if (localStorage.getItem("chats")) {
    loadMessages();
}

function showMsg() {
    const msg = msgInput.value.trim();
    const person = msgSelect.value;

    if (msg !== "" && (person === "P1" || person === "P2")) {
        makeBubble(person, msg);

        chats.push({ person: person, msg: msg });
        localStorage.setItem("chats", JSON.stringify(chats));

        msgInput.value = "";
        msgInput.focus();
        win.scrollTop = win.scrollHeight;
    }
    else if (msg === "") {
        alert("Error! Please type a message");
    }
    else {
        alert("Error! Please select a sender");
    }
}

sendBtn.addEventListener("click", function () {
    showMsg();
});

msgInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
        e.preventDefault();
        sendBtn.click();
    }
});

clearBtn.addEventListener("click", function () {
    const answer = confirm("Delete all messages?");

    if (answer === true) {
        win.innerHTML = "";
        chats = [];
        localStorage.removeItem("chats");
    }
    else {
        alert("Messages not deleted");
    }
});