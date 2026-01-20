const scriptURL = "https://script.google.com/macros/s/AKfycbymmTRzULyZFy-7v9YMg-p-zykQ05-eYkyQ1e7LGoZop8K64cnCEaWbgZq31sxbbgrs/exec";

const form = document.getElementById("suggestionForm");
const submitBtn = document.getElementById("submitBtn");
const toast = document.getElementById("toast");

form.addEventListener("submit", (e) => {
  e.preventDefault();


  // Change button to loading state
  const originalBtnText = submitBtn.innerHTML;
  submitBtn.innerHTML = `<i class="fas fa-spinner"></i> Sending...`;
  submitBtn.classList.add("loading");
  submitBtn.disabled = true;

  fetch(scriptURL, { method: "POST", body: new FormData(form) })
    .then(() => {
      form.reset();
      showToast("✅ Your suggestion was sent successfully!");
    })
    .catch((error) => {
      console.error("Error!", error.message);
      showToast("❌ Failed to send. Please try again.", true);
    })
    .finally(() => {
      // Revert button to normal
      submitBtn.innerHTML = originalBtnText;
      submitBtn.classList.remove("loading");
      submitBtn.disabled = false;
    });
});

function showToast(message, isError = false) {
  toast.style.background = isError ? "#e74c3c" : "#4caf50";
  toast.querySelector("span").textContent = message;
  toast.style.display = "flex";

  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}
