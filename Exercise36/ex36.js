const colorPicker = document.querySelector("#colorPicker");
const preview = document.querySelector("#preview");
const history = document.querySelector("#history");
colorPicker.addEventListener("input", function() {

    let color = colorPicker.value;

    preview.style.backgroundColor = color;

    let newColor = document.createElement("p");
    newColor.textContent = color;
    newColor.style.color = color;
    history.appendChild(newColor);

});

function clearHistory() {
    history.innerHTML = "";
}
