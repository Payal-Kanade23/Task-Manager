// routes/authRoutes.js
import express from "express";
import { register, login, logout  , refreshToken} from "../controllers/authController.js";
import { authMiddleware } from "../middleware/authMiddleware.js";
import API from "../../pages/api.js";

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/logout", logout);




router.post("/refresh", refreshToken);


// protected route
router.get("/dashboard", authMiddleware, (req, res) => {
  res.json({ msg: `Welcome ${req.user.name}!`, user: req.user });
});
export default router;