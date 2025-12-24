import { Model } from "@nozbe/watermelondb"

import { date, field } from '@nozbe/watermelondb/decorators'

export interface InputNote {
      title : string 
    description : string
    isComplete?: boolean
}
export interface Note extends InputNote {
    id : string
    created_at : number
    updated_at : number
}



export class NoteModel extends Model {
  static table = 'notes'

  @field('title') title!: string
  @field('description') description!: string
  @field('isComplete') isComplete!: boolean
  @date('created_at') created_at!: number
  @date('updated_at') updated_at!: number
}