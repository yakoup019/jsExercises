
const list = document.querySelector("#list");
console.log(list);

function addStudent() {
    const regStudent = document.createElement("li");

    regStudent.textContent = "New Student";

    list.appendChild(regStudent);
}

function removeStudnet() {
    if (list.lastElementChild) {
        list.removeChild(list.lastElementChild);
    } else {
        alert("Nothing to delete");
    }
}
