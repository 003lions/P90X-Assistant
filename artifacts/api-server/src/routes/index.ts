import { Router, type IRouter } from "express";
import healthRouter from "./health.js";
import p90xRouter from "./p90x.js";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/p90x", p90xRouter);

export default router;
