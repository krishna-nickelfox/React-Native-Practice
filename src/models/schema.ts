import { appSchema, tableSchema } from "@nozbe/watermelondb";


export default appSchema({
    version:1,
    tables:[
        tableSchema({
            name:'notes',
            columns:[ 
                { name: 'title', type: 'string' },
                { name: 'description', type: 'string' },
                { name: 'isComplete', type: 'boolean' ,isOptional:false},
                { name: 'created_at', type: 'number' },
                { name: 'updated_at', type: 'number' },
            ]
        })
    ]
})