import mongoose from "./index.js";

const monthlySchema = new mongoose.Schema({
    month: {
        type: String,
        required: true
    },
    year: {
        type: Number,
        required: true
    },
    totalCash: {
        type: Number,
        default: 0
    },
    rent:{
        type: Number,
        default: 0
    },
    salary1:{
        type: Number,
        default: 0      
    },
    tea:{
        type: Number,
        default: 0
    },
    papa1:{
        type: Number,
        default: 0
    },  
    purchase1:{
        type: Number,
        default: 0
    },
    misc1:{
        type: Number,
        default: 0
    },
    totalGpay: {
        type: Number,
        default: 0
    },
    abi1:{
        type: Number,
        default: 0
    },
    abi2:{  
        type: Number,
        default: 0
    },
    abi3:{
        type: Number,
        default: 0
    },
    papa2:{
        type: Number,
        default: 0
    },
    salary2:{
        type: Number,
        default: 0
    },
    misc2:{
        type: Number,
        default: 0
    },
    purchase2:{
        type: Number,
        default: 0
    },
    totalExpense: {
        type: Number,
        default: 0
    },
    totalSales: {
        type: Number,
        default: 0
    },
    cashLeft:{
        type: Number,
        default: 0
    },
    gpayLeft:{
        type: Number,
        default: 0
    },
    overallBalance:{
        type: Number,
        default: 0
    },
    abiPending:{
        type: Number,
        default: 0
    },
    notes:{
        type: String,
        required: true
    },
    user:{
        type: String,
        required: true
    }
    
}, 
{
    collection: "monthly",
    versionKey: false
});

const monthlyModel = mongoose.model("Monthly", monthlySchema);

export default monthlyModel;