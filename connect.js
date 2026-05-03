import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGODB_URI, {
            maxPoolSize: 10, // Optimized connection pool [cite: 220]
            minPoolSize: 2,
            socketTimeoutMS: 30000,
            serverSelectionTimeoutMS: 5000 // [cite: 91]
        });
        console.log(`MongoDB Connected: ${conn.connection.host}`); //[cite: 92]
    } catch (error) {
    console.error("Asli Error ye hai:", error); // Ise poora print hone dein
    process.exit(1);
}
};

export default connectDB;