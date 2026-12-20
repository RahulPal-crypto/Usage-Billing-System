const mongoose = require('mongoose');
const Bill = require('../models/Bill');

const listBills = async (req, res) => {
    try {
        const bills = await Bill.find().sort({ createdAt: -1 });
        res.status(200).json({ bills });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bills', error: error.message });
    }
};

const getBill = async (req, res, billId) => {
    try {
        if (!mongoose.isValidObjectId(billId)) {
            return res.status(400).json({ message: 'Invalid bill ID' });
        }

        const bill = await Bill.findById(billId);
        if (!bill) {
            return res.status(404).json({ message: 'Bill not found' });
        }

        res.status(200).json({ bill });
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch bill', error: error.message });
    }
};

module.exports = { listBills, getBill };
