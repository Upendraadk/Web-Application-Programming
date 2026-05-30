const addRowBtn = document.getElementById("addRowBtn");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const tableBody = document.querySelector("#dynamicTable tbody");


tableBody.querySelectorAll(".delete-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    btn.closest("tr").remove();
  });
});

addRowBtn.addEventListener("click", () => {
  const name = nameInput.value.trim();
  const age = ageInput.value.trim();

  if (!name) {
    alert("Please enter a name.");
    return;
  }

  if (!age || isNaN(age) || Number(age) <= 0) {
    alert("Please enter a valid age.");
    return;
  }

  const newRow = document.createElement("tr");

  const nameCell = document.createElement("td");
  nameCell.textContent = name;
  newRow.appendChild(nameCell);

  const ageCell = document.createElement("td");
  ageCell.textContent = age;
  newRow.appendChild(ageCell);

  const actionCell = document.createElement("td");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.addEventListener("click", () => {
    newRow.remove();
  });
  actionCell.appendChild(deleteBtn);
  newRow.appendChild(actionCell);

  tableBody.appendChild(newRow);

 
  nameInput.value = "";
  ageInput.value = "";
  nameInput.focus();
});