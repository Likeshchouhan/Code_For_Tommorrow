import express from 'express';
import Service from '../models/serviceSchema.js';


export const createService = async (req, res) => {
    const { category_id, serviceName, type, Price } = req.body;
    try {
        const newService = await Service(req.body)
        await newService.save();
        return res.status(201).json({ message: 'Service created successfully', newService });

    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}

export const getServices = async (req, res) => {
    try {
        const services = await Service.find().populate('category');
        return res.status(200).json({ services });

    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}

export const getServiceById = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findById(id).populate('category');
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }
        return res.status(200).json({ service });

    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}

export const deleteService = async (req, res) => {
    try {
        const { id } = req.params;
        const service = await Service.findByIdAndDelete(id);
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }
        return res.status(200).json({ message: 'Service deleted successfully' });

    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}

export const updateService = async (req, res) => {
    try {
        const { id } = req.params;
        const { category_id, serviceName, type, Price } = req.body;
        const service = await Service.findByIdAndUpdate(id, { category_id, serviceName, type, Price }, { new: true });
        if (!service) {
            return res.status(404).json({ message: 'Service not found' });
        }
        return res.status(200).json({ message: 'Service updated successfully', service });
    } catch (error) {
        return res.status(500).json({ message: 'Server error' });
    }
}
