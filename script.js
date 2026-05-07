const text = "Aspiring Data Analyst";

let index = 0;

function typeText() {

    document.getElementById("typing").innerHTML += text.charAt(index);

    index++;

    if(index < text.length){
        setTimeout(typeText, 100);
    }
}

typeText();

const button = document.querySelector("button");

button.addEventListener("click", () => {

    alert("Thanks for visiting my portfolio!");

});