import mongoose from 'mongoose';

const DB_URI = 'mongodb://127.0.0.1:27017/logindatabase';

const ConnectDB = async () => {
    try {
        await mongoose.connect(DB_URI);
        console.log('Connected to MongoDB');
    } catch (error) {
        console.error('Could not connect to MongoDB', error);
        process.exit(1);
    }
};

export default ConnectDB;
