import express from 'express'
import reservationSubmit from "../controllers/reservetion.js"
const router= express.Router();
 
router.post("/send",reservationSubmit)
export default router