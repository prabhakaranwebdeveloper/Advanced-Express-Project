import { Router } from "express";
import { createUser } from "../controllers/user.controller";
import { validate } from "../middlewares/validate.middleware";
import { userSchema } from "../validations/user.validation";
import { upload } from "../utils/multer";


const router = Router();



router.post(
  "/create",
  upload.single("image"),
  validate(userSchema),
  createUser
);

router.post(
  "/upload",
  upload.array("files", 5), // max 5 files
  (req: any, res) => {
    res.json({
      files: req.files,
    });
  }
);

router.post(
  "/upload-multiple",
  upload.array("files", 10),
  (req: any, res) => {
    res.json({
      success: true,
      files: req.files,
    });
  }
);

export default router;