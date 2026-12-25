import app from "./app.js";
import { env } from "./config/env.js";

const startServer = () => {
  app.listen(env.port, () => {
    console.log(
      `SERVER RUNNING IN ${env.nodeEnv} MODE AT http://localhost:${env.port}`,
    );
  });
};

startServer()