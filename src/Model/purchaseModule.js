import mongoose from "./index.js";

const purchaseSchema = new mongoose.Schema({
    date:{
        type: String,
        required: [true, "Date is required"]
    },
    amount:{
        type: Number,
        required: [true, "Amount is required"]
    },
    abiCredit:{
        type: Number,
        default: 0
    },
    fullSleeve:{
        type: Number,
        default: 0
    },
    halfSleeve:{
        type: Number,
        default: 0
    },
    fiSleeve:{
        type: Number,
        default: 0
    },
    collar:{
        type: Number,
        default: 0
    },
    hoodie:{
        type: Number,
        default: 0
    },
    trackPant:{
        type: Number,
        default: 0
    },
    shorts:{
        type: Number,
        default: 0
    },
    comboTshirt:{
        type: Number,
        default: 0
    },
    comboShorts:{
        type: Number,
        default: 0
    },
    purchasedBy:{
        type: String,
        required: [true, "Purchaser's name is required"]
    }
},
    {
        collection: "purchase",
        versionKey: false
    })

    const purchaseModel = mongoose.model("Purchase", purchaseSchema)

    export default purchaseModel

