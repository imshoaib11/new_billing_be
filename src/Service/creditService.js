import creditModel from "../Model/creditModule.js";

const addCredit = async(req,res) =>{
    try {
        await creditModel.create(req.body)
        res.status(201).json({ message: "Credit added successfully" });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getAllCredit = async (req,res) => {
    try {
        const credits = await creditModel.find();
        res.status(200).json(credits);
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

const getCreditByMonth = async (req, res) => {
  try {
    const { month, year } = req.query; // example: 04, 2026

    const credits = await creditModel.find({
      paidDate: { $regex: `/${month}/${year}$` }
    });

    res.json(credits);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateCredit = async (req, res) => {
    try {
        const { id } = req.params;
        const updatedCredit = await creditModel.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedCredit) {
            return res.status(404).json({ message: "Credit record not found" });
        }
        res.status(200).json({ message: "Credit updated successfully", data: updatedCredit });
    } catch (error) {
        res.status(400).json({ message: error.message });
    }
};

export default { addCredit, getAllCredit, getCreditByMonth, updateCredit };