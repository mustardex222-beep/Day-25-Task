
let count = 0;

const display = document.querySelector("#count-display");
const addButton = document.querySelector("#add-btn");
const subtractButton = document.querySelector("#subtract-btn");
const resetButton = document.querySelector("#reset-btn");

function addOne() {
  count = count + 1;
  display.textContent = count;
}

function subtractOne() {
  count = count - 1;
  display.textContent = count;
}

function resetCount() {
  count = 0;
  display.textContent = count;
}

addButton.addEventListener("click", addOne);
subtractButton.addEventListener("click", subtractOne);
resetButton.addEventListener("click", resetCount);


const liveNameInput = document.querySelector("#live-name-input");
const livePreview = document.querySelector("#live-preview");

liveNameInput.addEventListener("input", () => {
  const typedName = liveNameInput.value.trim();
  if (typedName === "") {
    livePreview.textContent = "Hello, friend!";
  } else {
    livePreview.textContent = `Hello, ${typedName}!`;
  }
});


const form = document.querySelector("#signup-form");
const message = document.querySelector("#message");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.elements["name"].value.trim();
  const email = form.elements["email"].value.trim();

  if (name === "" || !email.includes("@")) {
    message.textContent = "Please enter your name and a valid email.";
    message.className = "error";
  } else {
    message.textContent = `Thanks, ${name}! You are signed up.`;
    message.className = "success";
    form.reset();
  }
});
