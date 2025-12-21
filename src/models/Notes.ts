export interface InputNote {
      title : string 
    description : string
    isComplete?: boolean
}
export interface Note extends InputNote {
    id : string
    created_at : String
    updated_at : string
}
