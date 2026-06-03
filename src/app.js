import express from "express"
import cors from "cors";
import cookieParser from "cookie-parser";


const app = express();

// basic configurat ions
//app.use => middleware
app.use(express.json({limit: "16kb"})); 
app.use(express.urlencoded({extended: true, limit: "16kb"}));
app.use(express.static("public"));
app.use(cookieParser());


//cors configurations
app.use(cors({
    origin: process.env.CORS_ORIGIN?.split(",") || "http://localhost:5173",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: [ "Content-Type","Authorization"],
}));

// import the routes
import healthCheckRouter from "./routes/healthcheck.routes.js";
import authRouter from "./routes/auth.routes.js"


app.use("/api/v1/healthcheck", healthCheckRouter);
app.use("/api/v1/auth", authRouter);

app.get("/", (req, res) => {
    res.send("welcome to baseCampy");
});
app.post("/test", (req, res) => {

    console.log("BODY:", req.body)

    res.json({
        body: req.body
    })

})
//Api Responses & Api errors by server

export default app;

