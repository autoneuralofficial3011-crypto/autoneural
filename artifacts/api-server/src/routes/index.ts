import { Router, type IRouter } from "express";
import healthRouter from "./health";
import leadsRouter from "./leads";
import subscribersRouter from "./subscribers";
import contentRouter from "./content";

const router: IRouter = Router();

router.use(healthRouter);
router.use(leadsRouter);
router.use(subscribersRouter);
router.use(contentRouter);

export default router;
