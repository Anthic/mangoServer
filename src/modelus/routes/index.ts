import { Router } from "express";
import userRoute from "../users/user.routes";
import useMangoRouter from "../mango/mango.routes";

const router = Router()

router.use("/user", userRoute)
router.use("/mango",useMangoRouter)

export default router;