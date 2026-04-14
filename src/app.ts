import express from "express";

const app = express();
app.use(express.json());
app.use((req, res, next) => {
    console.log( `Time: ${Date.now()} | ${req.method} | Url: ${req.path} `);
    next()
});

app.get("/health", (req, res) => {
    res.status(200).json({ status: "ok" })
})



export default app;
