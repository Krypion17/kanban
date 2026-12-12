const board = document.getElementById("board");

function addColumn() {
    const col = document.getElementById('column-temp').content.cloneNode(true);
    board.insertBefore(col, board.querySelector(".addcolumn"));
}

function addCard(button) {
    const col = button.parentElement;
    const cards = col.querySelector("#cards");
    const card = document.getElementById('card-temp').content.cloneNode(true);
    cards.appendChild(card);
}

function removeCol(button) {
    const col = button.parentElement.parentElement;
    col.remove();
}
