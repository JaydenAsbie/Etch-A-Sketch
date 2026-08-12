const container = document.querySelector("#container");
for(let i = 0; i < 256; i++){
    const div = document.createElement("div");
    div.classList.add("graph-div");
    container.appendChild(div);
}

const pixels = document.querySelectorAll(".graph-div");
pixels.forEach(pixel => {
    pixel.addEventListener('mouseover', () => {
        console.log("Hovering");
        pixel.style.backgroundColor = 'black';
    });
});
