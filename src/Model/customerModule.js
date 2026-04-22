import mongoose from "./index.js"

const customerSchema = new mongoose.Schema({
    custId: {
    type: String,
    unique: true
  },
  custName: {
    type: String,
    required: [true, "Customer name is required"]
  },
  custNo: {
    type: String,
    required: [true, "Mobile number is required"],
    unique: true,          // 🔥 prevents duplicates
    index: true            // ⚡ faster search
  }
}, {
  collection: "customers",
  versionKey: false
})

const customerModel = mongoose.model("Customer", customerSchema)

export default customerModel