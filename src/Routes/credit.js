import { Router } from "express";
import creditService from "../Service/creditService.js";

const creditRouter = Router();

creditRouter.post("/addcredit", creditService.addCredit);
creditRouter.get("/allcredits", creditService.getAllCredit);
creditRouter.get("/month", creditService.getCreditByMonth);
creditRouter.put("/updatecredit/:id", creditService.updateCredit);

export default creditRouter;