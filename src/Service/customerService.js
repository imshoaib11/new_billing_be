import customerModel from "../Model/customerModule.js";
import Counter from "../Model/counterModule.js";
 
const getAllCustomers = async(req,res) => {
    try{
        let customers = await customerModel.find()
        res.status(200).send({message: "List of Customers", data: customers})
    }
    catch{
        res.status(500).send({
        error: error.message || "Internal Server Error"
    }); 
    }
}

const findOrCreateCustomer = async (custName, custNo) => {
  let customer = await customerModel.findOne({ custNo });

  if (!customer) {
    const counter = await Counter.findOneAndUpdate(
      { sequenceName: "custId" },
      { $inc: { sequenceValue: 1 } },
      { new: true, upsert: true }
    );

    const custId = `CUST-${counter.sequenceValue}`;

    customer = await customerModel.create({
      custId,
      custName,
      custNo
    });
  }

  return customer;
};

export default {findOrCreateCustomer,
                getAllCustomers
};