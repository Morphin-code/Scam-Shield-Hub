import { Router, type IRouter } from "express";
import healthRouter from "./health";
import scansRouter from "./scans";
import statsRouter from "./stats";
import threatsRouter from "./threats";
import digestRouter from "./digest";
import pricingRouter from "./pricing";

const router: IRouter = Router();

router.use(healthRouter);
router.use(scansRouter);
router.use(statsRouter);
router.use(threatsRouter);
router.use(digestRouter);
router.use(pricingRouter);

export default router;
