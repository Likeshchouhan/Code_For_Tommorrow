import express from 'express';
import mongoose from 'mongoose';

const serviceSchema = new mongoose.Schema({
    category_id: { type: String, required: true, unique: true },
    serviceName: { type: String, required: true, unique: true },
    type: { type: String, required: true, options: ['Normal', 'VIP'] },
    Price: { type: Number, required: true, default: 0, options: ['0', '50', '100', '150'] },

})
export default mongoose.model('Service', serviceSchema);