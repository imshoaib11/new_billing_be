import stockModel from "../Model/stockModule.js";

const getAllStocks = async(req,res) => {
    try{
        let stocks = await stockModel.find()    
        res.status(200).send({message: "List of Stocks", data: stocks})
    }
    catch(error){
        res.status(500).send({
        error: error.message || "Internal Server Error"
    }); 
    }
}

const newStock = async(req,res) => {
    try{
        await stockModel.findOneAndUpdate({}, req.body, { upsert: true, new: true, setDefaultsOnInsert: true });
        res.status(201).send({message: "Stock overwritten securely"})
    }
    catch(error){
        res.status(500).send({
        error: error.message || "Internal Server Error"
    }); 
    }
}


export default {getAllStocks, 
                newStock}