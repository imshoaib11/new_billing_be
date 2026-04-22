import mongoose from "./index.js"

const billingSchema = new mongoose.Schema({
    
    billDate: {
            type: Date,
            default: Date.now
        },
    billId:{
        type: String,
        required: [true, "Billing Id is required"],
        unique: true,
        default: 0
    },
    date:{
        type: String
    },
    
    billTime:{
        type: String,
    },
     // 🔥 LINK TO CUSTOMER (MAIN CHANGE)
    customerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Customer",
        required: true
    },
    items: [
    {
      itemId: String,
      itemName: String,
      product: String,
      category: String,
      price: String,
      size: String,
      quantity: String
    }
  ],
    gpay:{
        type: Number,
        
        default: 0
    },
    cash:{
        type: Number,
        
        default: 0
    },
    totalAmount:{
        type: Number,
        required: [true, "Total Amount is required"]
    }
},
    {
        collection: "bill",
        versionKey: false
    })

    const billingModel = mongoose.model("Bill",billingSchema)

    export default billingModel