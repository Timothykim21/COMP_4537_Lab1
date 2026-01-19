import { STRINGS } from "../lang/messages/en/Strings.js";


function getCurrentTime() {
    return new Date().toLocaleTimeString();
}

class Note {
    constructor(id, content, parentManager) {
        this.id = id;
        this.content = content;
        this.parentManager = parentManager; 
        
        this.element = null;
        this.textArea = null;
        this.removeBtn = null;

        this.createDOM();
    }

    createDOM() {
        this.element = document.createElement('div');
        this.element.className = 'note-container';

        this.textArea = document.createElement('textarea');
        this.textArea.value = this.content;
        
        this.textArea.addEventListener('input', (e) => {
            this.content = e.target.value;
        });

        this.removeBtn = document.createElement('button');
        this.removeBtn.className = 'remove-btn';
        this.removeBtn.innerText = STRINGS.removeBtn;
        
        this.removeBtn.onclick = () => this.remove();

        this.element.appendChild(this.textArea);
        this.element.appendChild(this.removeBtn);
    }

    remove() {
        this.element.remove();
        this.parentManager.removeNote(this.id);
    }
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
            const notesData = JSON.parse(data);
            
            notesData.forEach(data => {
                const noteCard = new Note(data.id,data.content,this);
                this.notes.push(noteCard);
                this.container.appendChild(noteCard.element)
            })
        }

        document.getElementById('add-btn').onclick = () => this.addNote();

        setInterval(() => {
            this.saveToStorage();
        }, 2000);
    }

    addNote() {
        const id = Date.now();
        const noteObj = new Note(id, "", this);
        
        this.notes.push(noteObj);
        this.container.appendChild(noteObj.element);
    }

    removeNote(id) {
        this.notes = this.notes.filter(n => n.id !== id);
        this.saveToStorage();
    }

    saveToStorage() {
        const dataToSave = this.notes.map(note => ({
            id: note.id,
            content: note.content
        }));

        localStorage.setItem("notes", JSON.stringify(dataToSave));
        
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