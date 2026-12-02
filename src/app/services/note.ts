import { Injectable } from '@angular/core';
import Note from '../../models/Note';
import { HttpClient } from '@angular/common/http';

@Injectable({
    providedIn: 'root'
})
export class NoteService {
    readonly API_URL = 'https://ca725d391c254533274f.free.beeceptor.com/api/notes/';

    notes: Note[];
    
    constructor(private http: HttpClient) {
        this.notes = [];
    }

    getNotes() {
        return this.http.get<Note[]>(this.API_URL);
    }
    
    createNote(note: Note) {
        //this.notes.unshift(note);
        // push añade elementos al final del array, unshift los añade al principio

        return this.http.post<Note>(this.API_URL, note);
    }
    updateTitle(id: string, newTitle: string) {
        const updatedNote = this.notes.find((note) => note.id === id);

        if (!updatedNote) return;

        updatedNote.title = newTitle;
    }

    updateMarked(id: string) {
        const updatedNote = this.notes.find((note) => note.id === id);

        if (!updatedNote) return;

        updatedNote.marked = !updatedNote.marked;
    }

    createId = () => {
        return Date.now().toString(36) + Math.random().toString(36).slice(2);
    }

}