

import mongoose from 'mongoose'
import validator from 'validator'

 const reservetionSchema= new mongoose.Schema({
    firstName:{
        type:String,
        require: true,
        minLength:[3,"your name is less then 3!"],
        maxLength:[30,"your name is less then 30 !"]
    },
    lastName:{
        type:String,
        require: true,
        minLength:[3,"your name is less then 3!"],
        maxLength:[30,"your name is less then 30 !"]
    },
       phone:{
        type:Number,
        require:true,
        minLength:[10,"your name is less then 10!"],
        
       },

       email:{
        type:String,
        require:true,
        validator:[validator.isEmail,"Email not should be valid ! "]
       }
        , 
         time :{
        type:String,
        require:true
         },
         date:{
            type:String,
            require:true
         }
       
 
 })
 export const Reservetion= mongoose.model("Reservetion",reservetionSchema)
    