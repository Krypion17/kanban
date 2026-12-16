const board = document.getElementById("board");

function addColumn() {
    const col = document.getElementById('column-temp').content.cloneNode(true);
    board.insertBefore(col, board.querySelector(".addcolumn"));
}

function addCard(button) {
    const col = button.parentElement;
    const cards = col.querySelector("#cards");
    const card = document.getElementById('card-temp').content.cloneNode(true);
    const idthing = card.querySelector(".card");
    idthing.id = `card-${crypto.randomUUID()}`;
    cards.appendChild(card);
}

function removeCol(button) {
    const col = button.parentElement.parentElement;
    col.remove();
}

function cardDrag(ev) {
    ev.dataTransfer.setData("text", ev.target.id);
}

function hoverCard(ev) {
    ev.preventDefault();
}

function dragEnter(ev) {
    const box = ev.target.closest(".cards");
    box.style.border = "darkgray dashed 3px";
}

function reset(ev) {
    const box = ev.target.closest(".cards");
    box.style.border = "";
}

function dropCard(ev) {
    const box = ev.target.closest(".cards");
    ev.preventDefault;
    const card = document.getElementById(ev.dataTransfer.getData("text"));
    document.querySelectorAll(".cards").forEach((boxx) => {
        boxx.style.border = "";
    });
    box.appendChild(card);
}
