import { LocalStorage } from "../utils/localStorage"
import { InputNote, Note } from "../models/Notes"
import {v4 as uuid} from 'uuid'
class NoteService {
  private notes: Note[] = []
  private notes_key = "notes_db"
  private initialized = false

  initlize = async () => {
    if (this.initialized) return

    const notes_db =
      (await LocalStorage.getItem(this.notes_key)) || "[]"

    this.notes = JSON.parse(notes_db)
    this.initialized = true
  }

  addNote = async (note: InputNote) => {
    await this.initlize()

    const newNote: Note = {
      ...note,
      id: uuid(),
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    }

    this.notes.push(newNote)
    await LocalStorage.setItem(
      this.notes_key,
      JSON.stringify(this.notes)
    )
  }

  getSnapShot = async (): Promise<Note[]> => {
    await this.initlize()
    return [...this.notes] // immutable copy
  }

  async deleteNote(id:string){

    this.initlize()

    this.notes = this.notes.filter((cur,i)=>cur.id != id)
    
  }

    async updateNote(id:string,note:InputNote){

      console.log(id,note);
      
    this.initlize()

    this.notes = this.notes.map((cur,i)=>{
      if(cur.id==id){
        
        return {
          ...cur,
          ...note
        }
      }
      return cur
    })
    
  }


}

export const noteService = new NoteService()