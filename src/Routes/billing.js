import { Router } from "express";
import billingService from "../Service/billingService.js";

const billingRoute = Router();

billingRoute.get('/allbills',billingService.getAllBills)
billingRoute.get('/today',billingService.getTodayBills)
billingRoute.post('/newbill',billingService.newBill)
billingRoute.put('/updatebill/:id',billingService.updateBill)
billingRoute.delete('/deletebill/:id',billingService.deleteBill)
billingRoute.get("/getbill/:billId", billingService.getBillByBillId);
billingRoute.get("/getbillsbydate", billingService.getBillsByDate);
billingRoute.get("/getbillsbymonth", billingService.getBillsByMonth);

export default billingRoute;