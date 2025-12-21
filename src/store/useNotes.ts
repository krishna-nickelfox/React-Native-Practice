import { create } from "zustand";
import { InputNote, Note } from "../models/Notes";
import { noteService } from "../service/Notes.service";


interface NotesState {
    notes: Note[],
    loadNotes:()=>void
    addNote:(note:InputNote)=>void
    deleteNote:(id:string)=>void
    updateNote:(id:string,note:InputNote)=>void

}

export const useNotes =  create<NotesState>((set) => ({

     notes: [],

  loadNotes: async () => {
    const notes = await noteService.getSnapShot()
    set({ notes })
  },

  addNote: async (note:InputNote) => {
    await noteService.addNote(note)
    const updatedNotes = await noteService.getSnapShot()
    set({ notes: updatedNotes })
  },
  deleteNote:async(id:string)=>{
    await noteService.deleteNote(id)
    const notes = await noteService.getSnapShot()
    set({notes})
  },

  updateNote:async(id:string,note:InputNote)=>{
    await noteService.updateNote(id,note)
     const notes = await noteService.getSnapShot()
    set({notes})
  }

}))