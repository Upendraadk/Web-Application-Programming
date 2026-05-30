const form = document.getElementById("registrationForm");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  // Clear previous errors
  const inputs = form.querySelectorAll("input, select");
  inputs.forEach(input => {
    input.classList.remove("error");
    const errDiv = input.closest(".form-group").querySelector(".error-message");
    errDiv.textContent = "";
  });

  let isValid = true;

  // Validate required fields
  inputs.forEach(input => {
    if (input.type !== "checkbox" && input.hasAttribute("required") && !input.value.trim()) {
      setError(input, "This field is required");
      isValid = false;
    }
    if (input.type === "checkbox" && input.hasAttribute("required") && !input.checked) {
      setError(input, "You must accept the terms");
      isValid = false;
    }
  });

  // Validate role selection
  const role = form.role.value;
  if (!role) {
    setError(form.role, "Please select a role");
    isValid = false;
  }

  // Validate email pattern depending on role
  const email = form.email.value.trim();
  if (email) {
    if (role === "Student" && !email.endsWith("@student.edu.np")) {
      setError(form.email, "Student email must end with @student.edu.np");
      isValid = false;
    } else if (role === "Teacher" && !email.endsWith("@tutor.edu.np")) {
      setError(form.email, "Teacher email must end with @tutor.edu.np");
      isValid = false;
    }
  }

  // Validate confirm password matches password
  const password = form.password.value;
  const confirmPassword = form.confirmPassword.value;
  if (password && confirmPassword && password !== confirmPassword) {
    setError(form.confirmPassword, "Passwords do not match");
    isValid = false;
  }

  // Age minimum check (positive number)
  const ageVal = Number(form.age.value);
  if (form.age.value && (isNaN(ageVal) || ageVal <= 0)) {
    setError(form.age, "Please enter a valid positive age");
    isValid = false;
  }

  if (isValid) {
    alert("Registration successful!");
    form.reset();
  }
});

function setError(element, message) {
  element.classList.add("error");
  const errorDiv = element.closest(".form-group").querySelector(".error-message");
  if (errorDiv) {
    errorDiv.textContent = message;
  }
}