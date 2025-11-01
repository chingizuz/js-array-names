let input = document.getElementById("inp");
let form = document.querySelector(".form");
let box = document.querySelector(".box");
let box1 = document.querySelector(".box1");

const people = ["Tom", "Jimmy", "Tobey", "George", "Brad", "Benjamin"];

form.addEventListener("submit", function (evt) {
  evt.preventDefault();

  if (!people.length) {
    box1.textContent = `No names remained!`;
    box.textContent = "";
    return;
  }

  let person = input.value.trim();
  if (!person) {
    box.textContent = "⚠️ Please enter a name.";
    return;
  }

  let index = people.indexOf(person);

  if (index === -1) {
    box.textContent = `❌ "${person}" not found in the list.`;
  } else {
    people.splice(index, 1);

    box.textContent = `✅ Removed "${person}"`;

    if (!people.length) {
      box1.textContent = `No names remained!`;
    } else {
      box1.textContent = `Remaining: [${people.join(", ")}]`;
    }
  }

  input.value = "";
});