const Report = require('../models/report');

exports.createReport = async (req, res) => {
  try {
    const newReport = new Report(req.body);
    const savedReport = await newReport.save();
    res.status(201).json(savedReport);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

exports.getAllReports = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Access denied' });
    }
    try {
        const reports = await Report.find().sort({ date: -1 });
        res.status(200).json(reports);
    } catch (err) {
        res.status(500).json({ error: 'Server error' });
    }
};

exports.updateReportStatus = async (req, res) => {
    if (req.user.role !== 'admin') {
        return res.status(403).json({ msg: 'Access denied' });
    }
    try {
        const { id } = req.params;
        const updatedReport = await Report.findByIdAndUpdate(id, req.body, { new: true });
        if (!updatedReport) {
            return res.status(404).json({ error: 'Report not found' });
        }
        res.status(200).json(updatedReport);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};