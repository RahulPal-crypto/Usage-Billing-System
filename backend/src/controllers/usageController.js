const mongoose = require('mongoose');
const User = require('../models/User');
const Resource = require('../models/Resource');
const Session = require('../models/Session');
const Bill = require('../models/Bill');

const calculateBill = (startTime, endTime, service) => {
    const durationMinutes = Math.max(0, Math.ceil((endTime - startTime) / 60000));
    const billedHours = Math.max(1, Math.ceil(durationMinutes / 60));

    const firstHourRate = Number(service.firstHourRate);
    const additionalHourRate = Number(service.additionalHourRate);
    const firstHourCharge = firstHourRate;
    const additionalHoursCharge = (billedHours - 1) * additionalHourRate;
    const totalAmount = firstHourCharge + additionalHoursCharge;

    return {
        durationMinutes,
        billedHours,
        firstHourRate,
        additionalHourRate,
        firstHourCharge,
        additionalHoursCharge,
        totalAmount,
    };
};

const listSessions = async (req, res, status) => {
    try {
        const filter = status ? { status: status.toUpperCase() } : {};
        const sessions = await Session.find(filter).sort({ createdAt: -1 });
        res.status(200).json({ sessions });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch sessions', error: error.message });
    }
};

const startUsage = async (req, res) => {
    let slotReserved = false;
    let resourceId = '';

    try {
        const { resourceId: rawResourceId, serviceId: rawServiceId, userId: rawUserId, startTime: rawStartTime } = req.body;
        resourceId = String(rawResourceId || '').trim();
        const serviceId = String(rawServiceId || '').trim();
        const userId = String(rawUserId || '').trim();
        const startTime = rawStartTime ? new Date(rawStartTime) : new Date();

        if (!resourceId || !serviceId || !userId) {
            return res.status(400).json({ message: 'resourceId, serviceId, and userId are required' });
        }
        if (
            !mongoose.isValidObjectId(resourceId) ||
            !mongoose.isValidObjectId(serviceId) ||
            !mongoose.isValidObjectId(userId) ||
            Number.isNaN(startTime.getTime())
        ) {
            return res.status(400).json({ message: 'Invalid ID or startTime' });
        }

        const user = await User.findById(userId);
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        const resource = await Resource.findById(resourceId);
        if (!resource) {
            return res.status(404).json({ message: 'Resource not found' });
        }

        const service = resource.services.id(serviceId);
        if (!service) {
            return res.status(400).json({ message: 'Service not found for this resource' });
        }

        const updatedResource = await Resource.findOneAndUpdate(
            { _id: resourceId, $expr: { $lt: ['$activeCount', '$capacity'] } },
            { $inc: { activeCount: 1 } },
            { new: true }
        );
        if (!updatedResource) {
            return res.status(409).json({
                message: `${resource.name} is at full capacity (${resource.capacity}/${resource.capacity})`,
            });
        }
        slotReserved = true;

        const session = await Session.create({
            resourceId: resource._id,
            serviceId: service._id,
            userId: user._id,
            resourceName: resource.name,
            serviceName: service.name,
            userName: user.name,
            startTime,
        });

        res.status(201).json({ message: 'Usage started', session });
    } catch (error) {
        if (slotReserved) {
            await Resource.updateOne({ _id: resourceId, activeCount: { $gt: 0 } }, { $inc: { activeCount: -1 } });
        }
        res.status(500).json({ message: 'Failed to start usage', error: error.message });
    }
};

const stopUsage = async (req, res, sessionId) => {
    try {
        if (!mongoose.isValidObjectId(sessionId)) {
            return res.status(400).json({ message: 'Invalid session ID' });
        }

        const endTime = req.body.endTime ? new Date(req.body.endTime) : new Date();
        if (Number.isNaN(endTime.getTime())) {
            return res.status(400).json({ message: 'Invalid endTime' });
        }

        const existing = await Session.findById(sessionId);
        if (!existing) {
            return res.status(404).json({ message: 'Session not found' });
        }
        if (existing.status === 'COMPLETED') {
            return res.status(409).json({ message: 'Session is already stopped' });
        }
        if (endTime < existing.startTime) {
            return res.status(400).json({ message: 'endTime cannot be earlier than startTime' });
        }

        const session = await Session.findOneAndUpdate(
            { _id: sessionId, status: 'ACTIVE' },
            { endTime, status: 'COMPLETED' },
            { new: true }
        );
        if (!session) {
            return res.status(409).json({ message: 'Session is already stopped' });
        }

        await Resource.updateOne({ _id: session.resourceId, activeCount: { $gt: 0 } }, { $inc: { activeCount: -1 } });

        const resource = await Resource.findById(session.resourceId);
        const service = resource.services.id(session.serviceId);
        const billData = calculateBill(session.startTime, endTime, service);

        const bill = await Bill.create({
            sessionId: session._id,
            userId: session.userId,
            userName: session.userName,
            resourceName: session.resourceName,
            serviceName: session.serviceName,
            ...billData,
        });

        res.status(200).json({ message: 'Usage stopped and bill generated', session, bill });
    } catch (error) {
        res.status(500).json({ message: 'Failed to stop usage', error: error.message });
    }
};

module.exports = { listSessions, startUsage, stopUsage, calculateBill };
