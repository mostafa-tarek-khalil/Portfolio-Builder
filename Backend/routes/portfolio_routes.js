import express from "express"
import {createPortfolio, getMyPortfolio, updatePortfolio, deletePortfolio, updatePublishStatus, getPublicPortfolio } from "../controllers/portfolio_controller.js"
import { authentication } from "../middleware/auth/auth_middleware.js"
const portfolioRouter = express.Router()

portfolioRouter.post("/create-portfolio", authentication, createPortfolio);
portfolioRouter.get("/me", authentication, getMyPortfolio);
portfolioRouter.put("/me", authentication, updatePortfolio);
portfolioRouter.delete("/me", authentication, deletePortfolio);
portfolioRouter.patch("/publish", authentication, updatePublishStatus);
portfolioRouter.get("/public/:userId", getPublicPortfolio);

export default portfolioRouter