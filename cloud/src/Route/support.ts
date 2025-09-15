import { Router } from "express";
import { supportController } from "@Controller";

const router = Router();

router.post("/", supportController.SendMail);
router.post("/contact-us", supportController.contactUs);

export default router;
