const destinoService = require("../services/destinoService");

const crear = async(req,res)=>{

    try{

        const destino = await destinoService.crear(req.body);

        res.status(201).json({

            mensaje:"Destino registrado correctamente",

            datos:destino

        });

    }catch(error){

        res.status(500).json({

            mensaje:error.message

        });

    }

}

const listar = async(req,res)=>{

    try{

        const destinos = await destinoService.listar();

        res.status(200).json({

            total:destinos.length,

            datos:destinos

        });

    }catch(error){

        res.status(500).json({

            mensaje:error.message

        });

    }

}

module.exports={
    crear,
    listar
}