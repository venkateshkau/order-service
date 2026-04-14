import app from './app';
import 'dotenv/config';
import {connectDb} from "./config/db";

const PORT = Number(process.env.PORT) || 8080;

async function startup() {
    await connectDb();
    app.listen(PORT, ()=>{
        console.log(`Server started!...Running on port: ${PORT}`)
    });
}

startup();
