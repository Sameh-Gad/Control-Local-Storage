// Elements
const input = document.getElementById("the-input");
const results = document.querySelector(".results");
const buttons = document.querySelectorAll(".buttons button");
const toggle = document.getElementById("theme-toggle");
const modeLabel = document.querySelector(".mode-label");

// Load theme from localStorage
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggle.checked = true;
  modeLabel.textContent = "🌙";
}

// Theme toggle
toggle.addEventListener("change", () => {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  localStorage.setItem("theme", isDark ? "dark" : "light");
  modeLabel.textContent = isDark ? "🌙" : "🌞";
});

// Event Listeners
buttons.forEach((btn) => {
  btn.addEventListener("click", () => handleAction(btn.classList[0]));
});

// Handle Action
function handleAction(action) {
  const value = input.value.trim();

  switch (action) {
    case "check-item":
      checkItem(value);
      break;
    case "add-item":
      addItem(value);
      break;
    case "delete-item":
      deleteItem(value);
      break;
    case "show-items":
      showItems();
      break;
  }
}

// Functions
function escapeHtml(text) {
  const div = document.createElement("div");
  div.textContent = text;
  return div.innerHTML;
}

function showMessage(msg, isError = true) {
  results.innerHTML = `<p style="color:${isError ? "var(--error)" : "var(--primary)"}"> ${msg} </p>`;
}

function checkItem(value) {
  input.value = "";
  if (!value) return showMessage("Please enter a key name!");
  if (localStorage.getItem(value)) {
    showMessage(`✅ Found Local Storage item: <span>${escapeHtml(value)}</span>`, false);
  } else {
    showMessage(`❌ No Local Storage item with name <span>${escapeHtml(value)}</span>`);
  }

}

function addItem(value) {
  if (!value) return showMessage("Please enter a key to add!");
  localStorage.setItem(value, "StoredValue");
  showMessage(`✅ Added Local Storage item: <span>${escapeHtml(value)}</span>`, false);
  input.value = "";
}

function deleteItem(value) {
  if (!value) return showMessage("Please enter a key to delete!");
  if (localStorage.getItem(value)) {
    localStorage.removeItem(value);
    showMessage(`🗑️ Deleted Local Storage item: <span>${escapeHtml(value)}</span>`, false);
    input.value = "";
  } else {
    showMessage(`❌ No item found with name <span>${escapeHtml(value)}</span>`);
  }
}

function showItems() {
  if (!localStorage.length)
    return showMessage("Local Storage is empty!");

  results.innerHTML = "<h3>Stored Keys:</h3>";
   Object.keys(localStorage).forEach((key) => {
    results.innerHTML += `<span class="keys">${escapeHtml(key)}</span>`;
  });
}
