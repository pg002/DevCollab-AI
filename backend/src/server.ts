import app from "./app.js";
import { connectDB } from "./config/database.js";
import { env } from "./config/env.js";

const PORT = env.port;
async function startServer(){
    await connectDB();
    app.listen(PORT, () => {
       console.log(`Server running on port ${PORT}`);
       });
    
}

startServer();