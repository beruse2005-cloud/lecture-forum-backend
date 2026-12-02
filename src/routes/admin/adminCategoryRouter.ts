// 관리자용 Category 라우터 : /admin/category가 붙어야 도착

import { Router } from "express";
import adminCategoryController from "../../controllers/admin/adminCategoryController.ts";
import { validate } from "../../middlewares/validate.ts";
import { createCategorySchema } from "../../schemas/category/createCategory.ts";
import { adminUpdateCategorySchema } from "../../schemas/category/updateCategory.ts";

const router = Router();

router.post("/", validate(createCategorySchema), adminCategoryController.createCategory);
router.post("/:id", validate(adminUpdateCategorySchema), adminCategoryController.updateCategory);
router.post("/:id/toggle", adminCategoryController.updateCategory);

export default router;
