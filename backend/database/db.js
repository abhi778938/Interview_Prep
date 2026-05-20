/* eslint-disable no-undef */
import mongoose from "mongoose";

const dbconnection = async () => {
    try {
        await mongoose.connect(process.env.URL);
        console.log("Database connected");
    } catch (error) {
        console.log("Database connection failed");
        console.log(error);
    }
};

export default dbconnection;