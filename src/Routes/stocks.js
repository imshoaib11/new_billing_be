import { Router } from "express";
import stockService from "../Service/stockService.js";

const stockRoute = Router();

stockRoute.get('/allstocks', stockService.getAllStocks);
stockRoute.post('/newstock', stockService.newStock)

export default stockRoute;  