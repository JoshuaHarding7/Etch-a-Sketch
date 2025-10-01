const container = document.getElementById("container");

function createGrid(n = 16) {
  // clear any old cells
  container.innerHTML = "";

  // set CSS var so each cell can size itself with flex
  container.style.setProperty("--cells-per-row", n);

  // make n*n cells
  const total = n * n;
  for (let i = 0; i < total; i++) {
    const cell = document.createElement("div");
    cell.className = "cell";

    // draw effect on hover
    cell.addEventListener("mouseenter", () => {
      cell.style.backgroundColor = "white";
    });

    container.appendChild(cell);
  }
}

// boot with 16×16
createGrid(16);const resizeBtn = document.getElementById("resizeBtn");

resizeBtn.addEventListener("click", () => {
  let size = parseInt(prompt("Enter new grid size (max 100):"), 10);

  if (isNaN(size) || size < 1) {
    alert("Please enter a valid number.");
    return;
  }

  if (size > 100) size = 100;

  createGrid(size);
});

