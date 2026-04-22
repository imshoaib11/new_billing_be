import { Router } from "express";
import dailyService from "../Service/dailyService.js";

const dailyRoute = Router();

dailyRoute.post('/eod',dailyService.endofDay)
dailyRoute.get('/getmonthlyexpense', dailyService.getMonthlyExpense)

export default dailyRoute;