const mongoose = require("mongoose");

const connectDB = async () => {
    const uri = process.env.MONGODB_URI;
    if (!uri) {
        throw new Error("MONGODB_URI is not defined in .env");
    }

    mongoose.set("strictQuery", true);
    await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 5000,
        maxPoolSize: 10,
    });

    console.log("MongoDB Atlas connected");
};

module.exports = connectDB;
