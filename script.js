let card = document.getElementById("card");

document.querySelector("#yes").addEventListener("click", function () {

    let question = document.getElementById("question");
    let message = document.getElementById("answer");

    question.style.display = "none";
    message.style.display = "block";
});

document.querySelector("#no").addEventListener("mouseover", function () {

    let width = window.innerWidth - 30;
    let height = window.innerHeight - 30;

    this.style.position = "absolute";
    this.style.top = Math.random() * height + "px";
    this.style.left = Math.random() * width + "px";
});
