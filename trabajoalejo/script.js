const titleInput = document.getElementById("title");
const contentInput = document.getElementById("content");
const addBtn = document.getElementById("addBtn");
const notesDiv = document.getElementById("notes");

addBtn.addEventListener("click", () => {

    const title = titleInput.value;
    const content = contentInput.value;

    

    const note = document.createElement("div");
    note.classList.add("note");

    note.innerHTML = `
        <h3>${title}</h3>
        <p>${content}</p>
    `;

    notesDiv.appendChild(note);

    titleInput.value = "";
    contentInput.value = "";
});