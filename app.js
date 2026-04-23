const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const URI = 'mongodb://localhost:27017/myDatabaseName';

        await mongoose.connect(URI);
        console.log('MongoDB Connected Successfully');
    } catch (error) {
        console.error('MongoDB Connection Error:', error.message);

        process.exit(1);
    }
};

connectDB();
mongoose.connection.on('connected', () => {
    console.log('Mongoose is connected to the database');
});

mongoose.connection.on('disconnected', () => {
    console.log('Mongoose is disconnected');
});

mongoose.connection.on('error', (err) => {
    console.log('Mongoose connection error: ', err);
});

const userSchema = new mongoose.Schema(
    {
        username: String,
        email: String,
    },
    {
        timestamps: true,
        strict: true
    }
);


const User = mongoose.model('User', userSchema);
const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'სახელი სავალდებულოა'],
        trim: true,
        minlength: 3
    },
    status: {
        type: String,
        enum: ['active', 'out_of_stock', 'archived'],
        default: 'active'
    }
});