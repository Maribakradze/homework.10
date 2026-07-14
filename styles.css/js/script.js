const form = document.getElementById("form");
const button = document.getElementById("submitBtn");
const success = document.getElementById("success");

const scriptURL =
  "https://script.google.com/macros/s/PASTE_YOUR_SCRIPT_URL_HERE/exec";

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  button.classList.add("loading");

  button.innerHTML = "Saving...";

  const formData = new FormData(form);

  try {
    await fetch(scriptURL, {
      method: "POST",
      body: formData,
    });

    success.style.display = "block";

    form.reset();
  } catch (error) {
    alert("Error sending data.");
  }

  button.classList.remove("loading");

  button.innerHTML = "<span>Submit</span>";
});
