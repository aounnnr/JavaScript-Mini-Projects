const btn = document.querySelector("#btn");
const nameInput = document.querySelector("#name");
const form = document.querySelector("form");

const FADE_DURATION = 1500;

function showToast(message, duration) {
    form.style.display = "none";

    const toast = document.createElement("div");
    toast.classList.add(
        "fixed", "top-5", "right-5", "rounded-lg",
        "bg-neutral-800", "px-4", "py-3", "text-sm", "text-white", "shadow-lg"
    );

    toast.textContent = `Hey There! ${message}`;
    toast.style.transition = `all ${FADE_DURATION}ms ease-out`;
    toast.style.opacity = "1";

    document.body.appendChild(toast);

    setTimeout(function () {
        toast.style.opacity = "0";

        setTimeout(function () {
            toast.remove();
        }, FADE_DURATION);
    }, duration * 1000);
}

btn.addEventListener("click", function (e) {
    e.preventDefault();

    const name = nameInput.value.trim();

    if (name === "") return;

    showToast(name, 2);
});
