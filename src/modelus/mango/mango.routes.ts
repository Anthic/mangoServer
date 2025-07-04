import { Router } from "express";
import { mangoController } from "./mango.controller";

const useMangoRouter = Router();

useMangoRouter.post("/", mangoController.postMango);
useMangoRouter.get("/:MangoId", mangoController.getMangoById);
useMangoRouter.patch("/:MangoId", mangoController.updateMango);
useMangoRouter.delete("/:MangoId", mangoController.deleteMango);
useMangoRouter.get("/", mangoController.getMango);

export default useMangoRouter;
