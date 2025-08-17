const dotenv = require("dotenv");
const mongoose = require("mongoose");
const app  = require("./app");
const yargs = require("yargs");
require("./utils/prototypes");

process.on("uncaughtException", (err) => {
  console.error("UNCAUGHT EXCEPTION! 💥 Shutting down....");
  console.error(err.name, err.message);
  process.exit(1);
});

// Parse command-line arguments
const argv = yargs.option("port", {
  alias: "p",
  description: "Specify the port number",
  type: "number",
  default: 3000,
}).argv;

dotenv.config({ path: "./.env" });

const DB = process.env.DATABASE.replace(
  "<password>",
  process.env.DATABASE_PASSWORD
);

mongoose
  .connect(DB, {
    serverSelectionTimeoutMS: 999999999,
    socketTimeoutMS: 0,
  })
  .then(() => {
    startServer();
  });
mongoose.connection.on("connected", () => {
  console.log("MongoDB connected");
});
mongoose.connection.on("error", (err) => {
  console.error(`MongoDB connection error: ${err}`);
});
mongoose.connection.on("disconnected", () => {
  console.log("MongoDB disconnected, retrying...");
  setTimeout(() => {
    mongoose.connect(DB);
  }, 5000);
});

function startServer() {
  // const PORT = process.env.PORT || 3000;
  const PORT = argv.port;
  const server = app.listen(PORT, () => {
    console.log(`App running on port ${PORT}...`);
  });

  process.on("unhandledRejection", (err) => {
    console.error("UNHANDLED REJECTION! 💥 Shutting down...");
    console.log(err.name, err.message, err);
    server.close(() => {
      process.exit(1);
    });
  });
}
