const currentPage = window.location.pathname.split("/").pop();
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {
  if (link.getAttribute("href") === currentPage) {
    link.classList.add("active");
  }
});


function validateLogin(event) {
  event.preventDefault();

  const email = document.getElementById("email").value;
  const pass = document.getElementById("password").value;

  if (email === "" || pass === "") {
    alert("Please fill all fields!");
    return;
  }

  if (!email.includes("@") || !email.includes(".")) {
    alert("Enter a valid email address.");
    return;
  }

  if (pass.length < 6) {
    alert("Password must be at least 6 characters.");
    return;
  }

  alert("Login Successful!");
}








