const mongoose = require("mongoose");

const destinoSchema = new mongoose.Schema(
{
    usuarioId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Usuario",
        required:true
    },

    nombre:{
        type:String,
        required:true
    },

    direccion:{
        type:String,
        required:true
    },

    latitud:{
        type:Number,
        required:true
    },

    longitud:{
        type:Number,
        required:true
    },

    fechaRegistro:{
        type:Date,
        default:Date.now
    }

},
{
    timestamps:true,
    versionKey:false
}
);

module.exports = mongoose.model("Destino", destinoSchema);