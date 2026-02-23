let container = document.getElementById("nuits");

let progressBar = document.getElementById("progress-bar");

let progressText = document.getElementById("progress-text");

let completed = 0;

for (let i = 1; i <= 30; i++) {

let div = document.createElement("div");

div.className = "nuit";

div.innerHTML = "Nuit " + i + "<br>Hizb " + (i*2-1) + "-" + (i*2);

div.onclick = function () {

if (!div.classList.contains("active")) {

div.classList.add("active");

completed++;

} else {

div.classList.remove("active");

completed--;

}

update();

};

container.appendChild(div);

}

function update() {

let percent = (completed / 30) * 100;

progressBar.style.width = percent + "%";

progressText.innerHTML = completed + " / 30 nuits";

}