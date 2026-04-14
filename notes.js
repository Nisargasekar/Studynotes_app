let notes = JSON.parse(localStorage.getItem("notes")) || [];

function displayNotes() {
    let container = document.getElementById("notesContainer");
    container.innerHTML = "";

    notes.forEach((note, index) => {
        let div = document.createElement("div");
        div.className = "note";

        div.innerHTML = `
            <textarea onchange="updateNote(${index}, this.value)">${note}</textarea>
            <div class="actions">
                <button onclick="deleteNote(${index})">Delete</button>
            </div>
        `;

        container.appendChild(div);
    });
}

function addNote() {
    let input = document.getElementById("noteInput");
    let text = input.value.trim();

    if (text === "") return;

    notes.push(text);
    input.value = "";

    saveNotes();
    displayNotes();
}

function updateNote(index, value) {
    notes[index] = value;
    saveNotes();
}

function deleteNote(index) {
    notes.splice(index, 1);
    saveNotes();
    displayNotes();
}

function saveNotes() {
    localStorage.setItem("notes", JSON.stringify(notes));
}

// Load notes on page open
displayNotes();