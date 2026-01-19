import { STRINGS } from "../lang/messages/en/Strings.js";

const STORAGE_KEY = 'notes';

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
        const storedData = localStorage.getItem(STORAGE_KEY);
        if (storedData) {
            this.notes = JSON.parse(storedData);
            this.render();
        }

        document.getElementById('add-btn').onclick = () => this.addNote();

        setInterval(() => {
            this.saveToStorage();
        }, 2000);
    }

    render() {
        this.container.innerHTML = '';
        this.notes.forEach(note => this.createNoteElement(note));
    }

    createNoteElement(noteObj) {
        const div = document.createElement('div');
        div.className = 'note-container';

        const textarea = document.createElement('textarea');
        textarea.value = noteObj.content;

        const removeBtn = document.createElement('button');
        removeBtn.className = 'remove-btn';
        
        removeBtn.innerText = STRINGS.removeBtn; 
        
        removeBtn.onclick = () => this.removeNote(noteObj.id);

        div.appendChild(textarea);
        div.appendChild(removeBtn);
        this.container.appendChild(div);
    }

    addNote() {
        const newNote = { id: Date.now(), content: "" };
        this.notes.push(newNote);
        this.createNoteElement(newNote);
    }

    removeNote(id) {
        this.notes = this.notes.filter(n => n.id !== id);
        this.render();
        this.saveToStorage();
    }

    saveToStorage() {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(this.notes));
        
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
        const storedData = localStorage.getItem(STORAGE_KEY);
        this.container.innerHTML = ''; 

        if (storedData) {
            const notes = JSON.parse(storedData);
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

if (document.getElementById('writer-page')) {
    new NoteWriter();
} else if (document.getElementById('reader-page')) {
    new NoteReader();
}