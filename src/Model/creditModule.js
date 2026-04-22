import mongoose from "./index.js";

const creditSchema = new mongoose.Schema({
    abiPending:{
        type: Number,
        default: 0
    },
    amountPaid:{
        type: Number,
        required: [true, "Amount paid is required"] 
    },
    paidDate:{
        type: String,
        required: [true, "Paid date is required"]
    },
    paidBy:{
        type: String,
        required: [true, "Payer's name is required"]
    }
},
    {
        collection: "credit",
        versionKey: false
});

const creditModel = mongoose.model("credit", creditSchema);

export default creditModel;