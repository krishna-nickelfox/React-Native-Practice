
import { InputNote, Note, NoteModel } from "../models/Notes"
import {v4 as uuid} from 'uuid'
import { database } from "../models/index.native"
class NoteService {
  private notes: NoteModel[] = [] 
  private initialized = false

  private  notesCollection = database.get<NoteModel>('notes')


  initlize = async () => {
    if (this.initialized) return


    
     this.notesCollection
    .query()
    .observe()
    .subscribe(item=>{
      this.notes = item
    })


    this.initialized = true
  }

  addNote = async (data: InputNote) => {


    const newNote: Note = {
      ...data,
      id: uuid(),
      created_at: Date.now(),
      updated_at: Date.now(),
    }


    await database.write(async()=>{
    
     await database.get<NoteModel>('notes').create(note=>{
        note.title= newNote.title
        note._raw.id =newNote.id
        note.description= newNote.description
        note.created_at= newNote.created_at
        note.updated_at= newNote.updated_at
      }) 
    })
  }

  // getSnapShot = async (): Promise<Note[]> => {
  //   this.initlize()
  //   return [...this.notes] // immutable copy
  // }

  async deleteNote(id:string){


    database.write(async()=>{
   const note=  await this.notesCollection.find(id)
      await note.markAsDeleted()
    })
 
  }

    async updateNote(id:string,note:InputNote){

      database.write(async()=>{
        const data = await this.notesCollection.find(id)
       

           data.update(record => {
          record.title = note.title,
          record.description = note.description,
          record.isComplete = note.isComplete || false,
            record.updated_at = Date.now()
        })

      })


     
    
  }


}

export const noteService = new NoteService()