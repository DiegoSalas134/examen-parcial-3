import { Router } from "express";
import { BrandController } from "../controllers/brand.controller";
import { createBrandValidator } from "../validators/brand.validator.ts";
import { validate } from "../middlewares/validateData.ts";
import { paginationValidator } from "../validators/pagination.ts";
export class BrandRoutes {

    static get router(): Router{
        const router = Router();
        const brandController = new BrandController();

        router.get("/", paginationValidator, validate, brandController.getAll);
        router.post("/", createBrandValidator, validate, brandController.create);

        return router;
    }
}
