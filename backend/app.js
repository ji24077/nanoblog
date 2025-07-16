// CI/CD test - backend deployment test comment
// Testing automatic deployment pipeline
import { sequelize } from "./datasource.js";
import express from "express";
import bodyParser from "body-parser";
import { messagesRouter } from "./routers/messages_router.js";
import { usersRouter } from "./routers/users_router.js";
import session from "express-session";
import cors from "cors";

const PORT = 3000;
export const app = express();
app.use(bodyParser.json());

// Configure CORS
app.use(cors({
  origin: ['http://localhost:4200', 'http://localhost:80', 'http://localhost', 'http://15.222.2.70', 'http://15.222.2.70:80', 'https://ji24077.me', 'http://ji24077.me'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'X-Requested-With']
}));

app.use(express.static("static"));

try {
  await sequelize.authenticate();
  await sequelize.sync({ alter: { drop: false } });
  console.log("Connection has been established successfully.");
} catch (error) {
  console.error("Unable to connect to the database:", error);
}

app.use(
  session({
    secret: process.env.SECRET_KEY || "test",
    resave: false,
    saveUninitialized: true,
  })
);

app.use("/api/messages", messagesRouter);
app.use("/users", usersRouter);

app.listen(PORT, (err) => {
  if (err) console.log(err);
  else console.log("HTTP server on http://localhost:%s", PORT);
});
