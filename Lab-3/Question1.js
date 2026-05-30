const addBtn = document.getElementById("addBtn");
const removeBtn = document.getElementById("removeBtn");
const addSection = document.getElementById("inputListContainer");
const list = document.getElementById("itemList");
const inputAddBtn = document.getElementById("addItemBtn");
const addInput = document.getElementById("listInput");

// Show input box
addBtn.addEventListener("click", () => {
    addSection.style.display = 'block';
});


inputAddBtn.addEventListener("click", () => {
    let value = addInput.value.trim();

    if (value === "") {
        alert("Enter something!");
        return;
    }

    let li = document.createElement("li");
    li.textContent = value;

    list.appendChild(li);

    list.style.display = "block"; 

    addInput.value = "";
    addInput.focus(); 
});


removeBtn.addEventListener("click", () => {
    if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);

        
        if (list.children.length === 0) {
            list.style.display = "none";
        }

    } else {
        alert("List is empty!");
    }
});