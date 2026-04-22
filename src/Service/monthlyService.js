import monthlyModel from "../Model/monthlyModule.js";

const getMonthlyData = async(req,res) =>{
    try {
       const monthlyData = await monthlyModel.findOne({ month: req.query.month, year: req.query.year })
       res.json(monthlyData);
    } catch (error) {
        console.error("Error fetching monthly data:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

const endOfMonth = async(req,res) =>{
    try {
         const existingData = await monthlyModel.findOne({ month: req.body.month, year: req.body.year });
         if(existingData){
            res.status(400).json({ message: "Data for this month and year already exists" });
         }
         else{
            await monthlyModel.create(req.body)
            res.status(201).json({ message: "EOM Data saved successfully" });
         }
    } catch (error) {
        console.error("Error ending month:", error);
        res.status(500).json({ message: "Internal server error" });
    }
}

export default {getMonthlyData,
                endOfMonth}