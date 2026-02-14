import express from "express";
import routes from "#bootstrap/routes.js"; 
import { errorHandler } from "#middlewares/errorMiddleware.js";
import { notFound } from "#middlewares/notFoundMiddleware.js";

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(routes);

app.use(notFound);
app.use(errorHandler);

export default app;