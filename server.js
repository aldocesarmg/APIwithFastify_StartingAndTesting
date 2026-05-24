import "dotenv/config";
import app from "./app.js";
import allRoutes from "./routes/myFirstRoute.js";

// dotenv.config();

const start = async () => {
    try {
        await app.listen({ port: 3000 });
        console.log(`App running in port 3000`)
    } catch (error) {
        app.log.error(error);
        process.exit(1);
    }
}

// START THE SERVER
start();