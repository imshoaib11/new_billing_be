import dailyModel from "../Model/dailyModule.js";

const endofDay = async(req,res) =>{
    try {
       const eod = await dailyModel.findOne({date:req.body.date}) 
       if(!eod){
        await dailyModel.create(req.body)
        res.status(200).send({message:"Data Sent"})
       }
       else{
        res.status(400).send({message:"Date Already Exists"})
       }
    } 
    catch (error) {
      res.status(500).send({message:error.message})  
    }
}

const getMonthlyExpense = async (req, res) => {
  try {
    const { month, year } = req.query;

    if (!month || !year) {
      return res.status(400).send({
        message: "Month and Year are required ❌"
      });
    }

    const allData = await dailyModel.find();

    const filtered = allData.filter(item => {
      const [day, m, y] = item.date.split("/");

      return (
        Number(m) === Number(month) &&
        Number(y) === Number(year)
      );
    });

    // ✅ format data for frontend table
    const tableData = filtered.map(item => ({
      date: item.date,
      totalSales: item.totalSales || 0,
      totalGpay: item.totalGpay || 0,
      totalCash: item.totalCash || 0,
      expense: item.expense || 0
    }));

    // ✅ totals
    const totalExpense = tableData.reduce((acc, item) => acc + item.expense, 0);
    const totalSales = tableData.reduce((acc, item) => acc + item.totalSales, 0);

    res.status(200).send({
      message: "Monthly data fetched ✅",
      totalExpense,
      totalSales,
      data: tableData   // 👈 clean data for UI
    });

  } catch (error) {
    res.status(500).send({
      error: error.message || "Internal Server Error"
    });
  }
};



export default {endofDay, getMonthlyExpense}

