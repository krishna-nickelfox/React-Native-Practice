import { create } from "zustand";


interface Toaster{
    visible : boolean
    hide : ()=>void,
    show:(message:string,style:'success' | 'error')=> void,
    config:{
        message?:string,
        style?:string
    }

}

export const useToast = create<Toaster>((set,get)=>({
    visible:false,
    config:{
        message:'',
        style:''
    },
    hide:()=>{ 
        set({visible:false})
    },
    show:(message,style)=>{
        
        set({visible:true,
                config:{
                    message,
                    style
                }

        })
    }
}))