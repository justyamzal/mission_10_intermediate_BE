// src/routes/index.js
import { Router } from "express";
import filmSeriesRoute from "./filmSeries.route.js";

const router = Router();

router.use("/film-series", filmSeriesRoute);

export default router;
