import { Router } from "express";
import billingRoute from "./billing.js";
import customerRoute from "./customers.js";
import stockRoute from "./stocks.js";
import dailyRoute from "./daily.js";
import userRoute from "./user.js"; 
import monthlyRoute from "./monthly.js";
import purchaseRoute from "./purchase.js";
import creditRoute from "./credit.js";

import auth from "../common/auth.js";

const router = Router();

router.use('/user',userRoute) // Public routes handled specifically inside user.js
router.use('/bills',auth.validate, billingRoute)
router.use('/',auth.validate, customerRoute)
router.use('/',auth.validate, stockRoute)
router.use('/daily',auth.validate, dailyRoute)
router.use('/eom',auth.validate, monthlyRoute)
router.use('/purchase',auth.validate, purchaseRoute)
router.use('/credit',auth.validate, creditRoute)


export default router