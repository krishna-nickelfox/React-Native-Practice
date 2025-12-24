import { create } from "zustand";
import { InputNote, Note, NoteModel } from "../models/Notes";
import { noteService } from "../service/Notes.service";
import { database } from "../models/index.native";
import { Q } from "@nozbe/watermelondb";
import { notEq } from "@nozbe/watermelondb/QueryDescription";


interface NotesState {
    notes: Note[],
    loadNotes:(query?:string)=>void
    addNote:(note:InputNote)=>void
    deleteNote:(id:string)=>void
    updateNote:(id:string,note:InputNote)=>void

}

export const useNotes =  create<NotesState>((set) => ({

     notes: [],

  loadNotes: async (query='') => {
   const collection = database.get<NoteModel>('notes')

    collection
      .query(
        query? Q.or(
          Q.where('title',Q.like(`%${query}%`)),
          Q.where('description',Q.like(`%${query}%`)),
        ): Q.where('id',notEq(''))
      )
      .observe()
      .subscribe((items) => {
        set({ notes: items })
      })

    // const filterNotes = notes.filter((val)=>{
    //   return val.title.includes(query)|| val.description.includes(query)
    // })

    // set({notes: filterNotes })
  },

  addNote: async (note:InputNote) => {
    await noteService.addNote(note)
 
  },
  deleteNote:async(id:string)=>{
    await noteService.deleteNote(id)
   
  },

  updateNote:async(id:string,note:InputNote)=>{
    await noteService.updateNote(id,note)
  
  }

}))