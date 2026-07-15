const Destino = require("../models/Destino");

console.log("MODELO DESTINO:");
console.log(Destino);

const crear = async(datos)=>{
    return await Destino.create(datos);
}

const listar = async()=>{
    return await Destino.find()
        .populate("usuarioId","nombre correo")
        .sort({createdAt:-1});
}

module.exports={
    crear,
    listar
}