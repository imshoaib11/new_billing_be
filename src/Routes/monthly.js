import { Router } from "express";
import monthlyService from "../Service/monthlyService.js";

const monthlyRoute = Router();

monthlyRoute.get('/getmonthly', monthlyService.getMonthlyData)
monthlyRoute.post('/endofmonth', monthlyService.endOfMonth)

export default monthlyRoute;