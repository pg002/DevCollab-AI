
import app from "./app.js";
import {
    connectDB,
    disconnectDB,
} from "./config/database.js";
import { env } from "./config/env.js";

const PORT = env.port;

async function startServer() {
    // 1. Connect to MongoDB before starting the HTTP server
    try {
        await connectDB();
    } catch (error) {
        console.error("Application startup failed:", error);
        process.exitCode = 1;
        return;
    }

    // 2. Start the HTTP server
    const server = app.listen(PORT, () => {
        console.log(`Server running on port ${PORT}`);
    });

    // 3. Track shutdown state
    let isShuttingDown = false;
    let shutdownFailed = false;

    // 4. Graceful shutdown function
    const shutdown = () => {
        // Prevent multiple shutdown attempts
        if (isShuttingDown) {
            return;
        }

        isShuttingDown = true;

        console.log("Starting graceful shutdown...");

        // 5. Close HTTP server first
        server.close(async (error) => {
            if (error) {
                console.error("HTTP server shutdown failed:", error);
                shutdownFailed = true;
            } else {
                console.log("HTTP server closed successfully");
            }

            // 6. Close MongoDB connection
            try {
                await disconnectDB();
            } catch (error) {
                console.error("MongoDB shutdown failed:", error);
                shutdownFailed = true;
            }

            // 7. Set the final process exit code
            process.exitCode = shutdownFailed ? 1 : 0;

            if (shutdownFailed) {
                console.error("Shutdown completed with errors");
            } else {
                console.log("Shutdown completed successfully");
            }
        });
    };

    // 8. Register shutdown signal handlers
    process.on("SIGINT", shutdown);
    process.on("SIGTERM", shutdown);
}

startServer();
