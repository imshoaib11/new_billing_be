import { Router } from "express";
import customerService from "../Service/customerService.js";
const customerRoute = Router();

customerRoute.get('/allcustomers', customerService.getAllCustomers);

export default customerRoute;