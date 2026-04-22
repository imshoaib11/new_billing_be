import { Router } from "express";
import purchaseService from "../Service/purchaseService.js";

const purchaseRoute = Router();

purchaseRoute.post('/addpurchase', purchaseService.addPurchase)
purchaseRoute.get('/allpurchases', purchaseService.allPurchases)
purchaseRoute.get('/purchasesbymonth', purchaseService.getPurchasesByMonth)

export default purchaseRoute;