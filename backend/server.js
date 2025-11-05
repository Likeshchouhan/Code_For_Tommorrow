import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import connectDB from './config.js/db.js';
import userRoutes from './routes/userRoutes.js';
import categoryRoutes from './routes/categoryRoutes.js';
import serviceRoute from './routes/serviceRoutes.js';

dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use(cors({origin:'*', methods:['GET','POST','PUT','DELETE'], credentials:true}));
app.use(bodyParser.json({extended:true}));

const PORT = process.env.PORT || 5000;

app.use('/api/users', userRoutes);
app.use('/api/services', serviceRoute);
app.use('/api/categories', categoryRoutes);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});