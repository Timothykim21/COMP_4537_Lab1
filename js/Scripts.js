import { STRINGS } from "../lang/messages/en/Strings.js";


function getCurrentTime() {
    return new Date().toLocaleTimeString();
}


class NoteWriter {
    constructor() {
        this.notes = [];
        this.container = document.getElementById('notes-wrapper');
        this.timeDisplay = document.getElementById('time-display');
        
        this.init();
    }

    init() {
        const data = localStorage.getItem("notes");
        if (data) {
            this.notes = JSON.parse(data);
            this.render();
        }

        document.getElementById('add-btn').onclick = () => this.addNote();

        setInterval(() => {
            this.saveToStorage();
        }, 2000);
    }

    render() {
        this.container.innerHTML = '';
        this.notes.forEach(note => this.createNote(note));
    }

    createNote(note) {
        const div = document.createElement('div');
        div.className = 'note-container';

        const textarea = document.createElement('textarea');
        textarea.value = note.content;

        textarea.oninput = () => {
            note.content = textarea.value;
        };

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        
        removeBtn.innerText = STRINGS.removeBtn; 
        
        removeBtn.onclick = () => this.removeNote(note.id);

        div.appendChild(textarea);
        div.appendChild(removeBtn);
        this.container.appendChild(div);
    }

    addNote() {
        const newNote = { id: Date.now(), content: "" };
        this.notes.push(newNote);
        this.createNote(newNote);
    }

    removeNote(id) {
        this.notes = this.notes.filter(n => n.id !== id);
        this.render();
        this.saveToStorage();
    }

    saveToStorage() {
        localStorage.setItem("notes", JSON.stringify(this.notes));
        
        this.timeDisplay.innerText = STRINGS.storedSuccess + getCurrentTime();
    }
}

class NoteReader {
    constructor() {
        this.container = document.getElementById('reader-wrapper');
        this.timeDisplay = document.getElementById('time-display');
        
        this.retrieveNotes();
        
        setInterval(() => this.retrieveNotes(), 2000);
    }

    retrieveNotes() {
        const data = localStorage.getItem("notes");
        this.container.innerHTML = ''; 

        if (data) {
            const notes = JSON.parse(data);
            notes.forEach(note => {
                const div = document.createElement('div');
                div.className = 'note-display';
                div.textContent = note.content;
                this.container.appendChild(div);
            });
        }
        this.timeDisplay.innerText = STRINGS.updated + getCurrentTime();
    }
}

if (document.getElementById('writer')) {
    new NoteWriter();
} else if (document.getElementById('reader')) {
    new NoteReader();
}