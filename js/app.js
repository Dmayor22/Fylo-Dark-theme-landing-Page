// Variables
const emailInput = document.getElementById("email");
const submitForm = document.getElementById("formSubmit");
const errMsg = document.getElementById("errorMessage");
const mobileErrMsg = document.getElementById("mobileerr");

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

let hasError = false;

// Handle error display
function handleErr() {
  if (!hasError) return;

  if (window.innerWidth > 768) {
    errMsg.textContent = "Please provide a valid email address";

    errMsg.style.display = "block";
    mobileErrMsg.style.display = "none";
  } else {
    mobileErrMsg.textContent = "Please provide a valid email address";

    mobileErrMsg.style.display = "block";
    errMsg.style.display = "none";
  }
}

// Handle form submission
submitForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const inputValue = emailInput.value.trim().toLowerCase();

  if (!inputValue || !emailRegex.test(inputValue)) {
    hasError = true;
    handleErr();

    return;
  }

  hasError = false;

  errMsg.style.display = "none";
  mobileErrMsg.style.display = "none";

  alert("Email submitted");

  emailInput.value = "";
});

// Handle input changes
emailInput.addEventListener("input", () => {
  hasError = false;

  errMsg.style.display = "none";
  mobileErrMsg.style.display = "none";
});

// Handle screen resizing
window.addEventListener("resize", handleErr);
