import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import Note from '../../../models/Note';
import { NoteService } from '../../services/note';

@Component({
  selector: 'app-create-note',
  imports: [FormsModule],
  templateUrl: './create-note.html',
  styleUrl: './create-note.css',
})
export class CreateNote {
  noteTitle: string = '';

  constructor(public noteService: NoteService) {}

  handleSubmit = () => {
    if(!this.noteTitle) return;

    const newNote: Note = {
      id: this.noteService.createId(),
      title: this.noteTitle,
      marked: false
    }

    //this.noteService.createNote(newNote);

    this.createNote(newNote);
  }

  createNote(newNote: Note) {
    this.noteService.createNote(newNote).subscribe({
      next: () => {
        this.getNotes();
        this.noteTitle = '';
        console.log(newNote);
      },
      error: (e) => {
        console.log(e);
      }
    })
  }

  getNotes() {
    this.noteService.getNotes().subscribe({
      next: (data) => {
        this.noteService.notes = data.reverse();

        console.log(data);
      },
      error: (e) => {
        console.log(e);
      }
    });
  }
}
