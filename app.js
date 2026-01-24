const btn = document.getElementById("btn");
const result = document.getElementById("result");

const pick = ["デュエ","センチ","モク","イニシ","なんでも枠"];

btn.addEventListener("click", () => {
    result.innerHTML = "";

    for (let i = 0; i < 5; i++) {
        const randomIndex = Math.floor(Math.random() * pick.length);
        const li = document.createElement("li");
        li.textContent = pick[randomIndex];
        result.appendChild(li);
    }
} );

