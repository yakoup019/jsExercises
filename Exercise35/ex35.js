
function modifyElement() {
    const image = document.querySelector('#image');
    //  image URL
    const url = prompt("Please enter a new image URL:");
    image.setAttribute('src', url);

    //  border color
    const borderColor = prompt("Please enter a border color:");

    //  image width
    const width = prompt("Please enter image width in pixels:");

    // image height
    const height = prompt("Please enter image height in pixels:");

    // border radius
    const radius = prompt("Please enter border radius in pixels:");

    // Apply the user's styles to the image
    image.style.border = `2px solid ${borderColor}`;
    image.style.width = width + "px";
    image.style.height = height + "px";
    image.style.borderRadius = radius + "px";

}
