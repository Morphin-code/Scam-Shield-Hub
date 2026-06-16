import { Router, type IRouter } from "express";
import healthRouter from "./health";
import authRouter from "./auth";
import scansRouter from "./scans";
import statsRouter from "./stats";
import threatsRouter from "./threats";
import digestRouter from "./digest";
import pricingRouter from "./pricing";
import contactRouter from "./contact";
import adminRouter from "./admin";

const router: IRouter = Router();

router.use(healthRouter);
router.use(authRouter);
router.use(scansRouter);
router.use(statsRouter);
router.use(threatsRouter);
router.use(digestRouter);
router.use(pricingRouter);
router.use(contactRouter);
router.use(adminRouter);

export default router;
