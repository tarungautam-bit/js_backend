import monogoose from 'mongoose'

const urlSchema = new monogoose.Schema({
    originalUrl :{
        type:String,
        required:true,
    },
    shortCode:{
        type:String,
        required:true,
    },
    clicks:{
        type:Number,
        default :0
    },

},{
    timestamps:true
})

const urlModel = monogoose.model('urls',urlSchema);

export default urlModel
