import purchaseModel from "../Model/purchaseModule.js";

const addPurchase = async(req,res) =>{
    try {
        await purchaseModel.create(req.body)
        res.status(201).json({ message: "Purchase added successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const allPurchases = async(req,res) =>{
    try {
        const purchases = await purchaseModel.find();
        res.status(200).json(purchases);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const getPurchasesByMonth = async (req, res) => {
  try {
    const { month, year } = req.query; // month = "04", year = "2026"

    const purchases = await purchaseModel.find({
      date: { $regex: `/${month}/${year}$` }
    });

    res.json(purchases);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export default { addPurchase, allPurchases, getPurchasesByMonth };