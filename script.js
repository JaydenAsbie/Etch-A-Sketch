const container = document.querySelector("#container");

createGrid(16);

const button = document.querySelector("#btn");
button.addEventListener("click", () => {
    const size = Number(prompt("Enter the number of squares per side(1-100)"));

    if(size >= 1 && size <= 100){
        createGrid(size);
    }else{
        alert("Please enter a number between 1 and 100");
    }
});

function createGrid(size){
    container.innerHTML = "";

    const squareSize = 960 / size;
    const totalSquares = size * size;

    for(let i = 0; i < totalSquares; i++){
        const div = document.createElement("div");


        div.classList.add("graph-div");

        div.style.width = `${squareSize}px`;
        div.style.height = `${squareSize}px`;

        div.addEventListener("mouseover", () => {
            div.style.backgroundColor = "black";
        });

        container.appendChild(div);
    }
}
