const mongoose = require('mongoose');
const Resource = require('../models/Resource');

const listResources = async (req, res) => {
    try {
        const resources = await Resource.find().sort({ createdAt: 1 });
        res.status(200).json({ resources });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch resources', error: error.message });
    }
};

const addResource = async (req, res) => {
    try {
        const { name, type, capacity, services } = req.body;

        if (!name || !type || !capacity || Number(capacity) <= 0) {
            return res.status(400).json({ message: 'name, type, and positive capacity are required' });
        }

        const resource = await Resource.create({
            name: name.trim(),
            type: type.trim(),
            capacity: Number(capacity),
            services: Array.isArray(services) ? services : [],
        });

        res.status(201).json({ message: 'Resource created successfully', resource });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Resource name already exists' });
        }
        res.status(500).json({ message: 'Failed to create resource', error: error.message });
    }
};

const addServiceToResource = async (req, res, resourceId) => {
    try {
        if (!mongoose.isValidObjectId(resourceId)) {
            return res.status(400).json({ message: 'Invalid resource ID' });
        }

        const { name, firstHourRate, additionalHourRate } = req.body;
        if (!name || firstHourRate === undefined || additionalHourRate === undefined) {
            return res.status(400).json({ message: 'name, firstHourRate, and additionalHourRate are required' });
        }

        const resource = await Resource.findById(resourceId);
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        resource.services.push({
            name: name.trim(),
            firstHourRate: Number(firstHourRate),
            additionalHourRate: Number(additionalHourRate),
        });
        await resource.save();

        res.status(201).json({ message: 'Service added successfully', resource });
    } catch (error) {
        res.status(500).json({ message: 'Failed to add service', error: error.message });
    }
};

const updateResource = async (req, res, resourceId) => {
    try {
        if (!mongoose.isValidObjectId(resourceId)) {
            return res.status(400).json({ message: 'Invalid resource ID' });
        }

        const { name, type, capacity } = req.body;
        const updates = {};

        if (name) updates.name = name.trim();
        if (type) updates.type = type.trim();
        if (capacity !== undefined) {
            if (Number(capacity) <= 0 || !Number.isInteger(Number(capacity))) {
                return res.status(400).json({ message: 'capacity must be a positive integer' });
            }
            updates.capacity = Number(capacity);
        }

        const resource = await Resource.findByIdAndUpdate(resourceId, updates, { new: true });
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        res.status(200).json({ message: 'Resource updated successfully', resource });
    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({ message: 'Resource name already exists' });
        }
        res.status(500).json({ message: 'Failed to update resource', error: error.message });
    }
};

const deleteResource = async (req, res, resourceId) => {
    try {
        if (!mongoose.isValidObjectId(resourceId)) {
            return res.status(400).json({ message: 'Invalid resource ID' });
        }

        const resource = await Resource.findById(resourceId);
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }
        if (resource.activeCount > 0) {
            return res.status(409).json({ message: 'Cannot delete resource while users are actively using it' });
        }

        await Resource.findByIdAndDelete(resourceId);
        res.status(200).json({ message: 'Resource deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to delete resource', error: error.message });
    }
};

module.exports = { listResources, addResource, addServiceToResource, updateResource, deleteResource };
