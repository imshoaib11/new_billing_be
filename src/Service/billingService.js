import billingModel from "../Model/billingModule.js";
import Counter from "../Model/counterModule.js";
import customerService from "./customerService.js";
import stockModel from "../Model/stockModule.js";

const updateStock = async (product, quantity) => {
      const productMap = {
            "F/S": "fullSleeve",
            "5SLV": "fiSleeve",
            "H/S": "halfSleeve",
            "Hoodie": "hoodie",
            "Collar": "collar",
            "Tin Tin": "tinTin",
            "4Way": "fourWay",
            "Cargo": "cargo",
            "LP-Cuff": "lpCuff",
            "LP-Dower": "lpDower",
            "4Way-S": "fourWayShorts",
            "Tin Tin-S": "tinTinShorts",
            "LP-H": "lpHigh",
            "Paper": "paper",
            "Jeans": "jeans",
            "Cotton": "cotton",
            "M-TS-CMB": "mTsCmb",
            "L-TS-CMB": "lTsCmb",
            "XL-TS-CMB": "xlTsCmb",
            "L-CMB": "lCmb",
            "XL-CMB": "xlCmb",
            "XXL-CMB": "xxlCmb",
            "L-TP-CMB": "lTpCmb",
            "XL-TP-CMB": "xlTpCmb",
            "XXL-TP-CMB": "xxlTpCmb"
        }

        const field = productMap[product];

        if (!field) return; // unknown product

        await stockModel.updateOne(
         {}, // assuming single stock document
         { $inc: { [field]: -Number(quantity) } }
  );
};
     
const getAllBills = async (req, res) => {
  try {
    let billings = await billingModel.find().populate("customerId");
    res.status(200).send({
      message: "Displaying All Bills",
      data: billings
    });
  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const getTodayBills = async (req, res) => {
  try {
    // 🕒 Start of today
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);

    // 🕒 End of today
    const endOfDay = new Date();
    endOfDay.setHours(23, 59, 59, 999);

    // 🔍 Fetch only today's bills
    const bills = await billingModel
      .find({
        billDate: {
          $gte: startOfDay,
          $lte: endOfDay
        }
      })
      .populate("customerId");

    res.status(200).send({
      message: "Today's Bills",
      data: bills
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const newBill = async (req, res) => {
  try {
    const {
      custName,
      custNo,
      billItems,
      gpay,
      cash
    } = req.body;

    // ✅ 1. Get or create customer (ONE LINE)
    const customer = await customerService.findOrCreateCustomer(
      custName,
      custNo
    );

    // ✅ 2. Generate Bill ID
    const counter = await Counter.findOneAndUpdate(
      { sequenceName: "billId" },
      { $inc: { sequenceValue: 1 } },
      { new: true, upsert: true }
    );

    const billId = `BILL-${counter.sequenceValue}`;

    // ✅ 3. Calculate total
    const totalAmount = Number(gpay) + Number(cash);

    // ✅ 4. Save bill
    await billingModel.create({
      ...req.body,
      billId,
      customerId: customer._id, // LINK TO CUSTOMER
      items: billItems, 
      totalAmount
    });

   // Update stock after billing
     for (let item of billItems) {
      await updateStock(item.product, item.quantity);
    }
    res.status(200).send({
      message: "Bill created successfully ✅"
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const updateBill = async (req, res) => {
  try {
    const { id } = req.params;

    const updatedBill = await billingModel.findOneAndUpdate(
      { billId: id},
      { ...req.body },
      { new: true, runValidators: true }
    );

    if (!updatedBill) {
      return res.status(404).send({
        message: "Bill not found"
      });
    }

    res.status(200).send({
      message: "Bill updated successfully ✅",
      data: updatedBill
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const deleteBill = async (req, res) => {
  try {
    const { id } = req.params;

    const deletedBill = await billingModel.findOneAndDelete(
      { billId: id}
    );

    if (!deletedBill) {
      return res.status(404).send({
        message: "Bill not found"
      });
    }

    res.status(200).send({
      message: "Bill deleted successfully 🗑️"
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const getBillByBillId = async (req, res) => {
  try {
    const { billId } = req.params;

    const bill = await billingModel
      .findOne({ billId })
      .populate("customerId");

    if (!bill) {
      return res.status(404).send({
        message: "Bill not found ❌"
      });
    }

    res.status(200).send({
      message: "Bill fetched successfully ✅",
      data: bill
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const getBillsByDate = async (req, res) => {
  try {
    const { date } = req.query;

    if (!date) {
      return res.status(400).send({
        message: "Date is required ❌"
      });
    }

    const selectedDate = new Date(date);

    const startOfDay = new Date(selectedDate);
    startOfDay.setHours(0, 0, 0, 0);

    const endOfDay = new Date(selectedDate);
    endOfDay.setHours(23, 59, 59, 999);

    const bills = await billingModel
      .find({
        billDate: {
          $gte: startOfDay,
          $lte: endOfDay
        }
      })
      .populate("customerId");

    res.status(200).send({
      message: "Bills fetched successfully ✅",
      data: bills
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};

const getBillsByMonth = async (req, res) => {
  try {
    const { year, month } = req.query;

    if (!year || !month) {
      return res.status(400).send({
        message: "Year and Month are required ❌"
      });
    }

    // month is 1-12 → convert to 0-11
    const startOfMonth = new Date(year, month - 1, 1);
    startOfMonth.setHours(0, 0, 0, 0);

    const endOfMonth = new Date(year, month, 0); // last day
    endOfMonth.setHours(23, 59, 59, 999);

    const bills = await billingModel
      .find({
        billDate: {
          $gte: startOfMonth,
          $lte: endOfMonth
        }
      })
      .populate("customerId");

    res.status(200).send({
      message: "Monthly bills fetched successfully ✅",
      data: bills
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};


export default {
  getAllBills,
  getTodayBills,
  newBill,
  updateBill,
  deleteBill,
  getBillByBillId,
  getBillsByDate,
  getBillsByMonth
};