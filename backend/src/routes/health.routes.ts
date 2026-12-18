import {Router} from "express"
import { healthCheck , liveCheck , readyCheck} from "../controllers/health.controller.js";

const router=Router();

router.get("/health",healthCheck);
router.get("/health/live",liveCheck);
router.get("/health/ready",readyCheck);


export default router;