const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/auth').admin;
const Attendance = require('../models/Attendance');
const User = require('../models/User');

// @route   POST /api/attendance/checkin
router.post('/checkin', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0,0,0,0);
    let record = await Attendance.findOne({
      employee: req.user.id,
      date: { $gte: today }
    });
    if (record) return res.status(400).json({ msg: 'Already checked in today' });

    const newRecord = new Attendance({
      employee: req.user.id,
      checkIn: new Date(),
      status: 'present'
    });
    await newRecord.save();
    res.json(newRecord);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/attendance/checkout
router.put('/checkout', auth, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0,0,0,0);
    let record = await Attendance.findOne({
      employee: req.user.id,
      date: { $gte: today }
    });
    if (!record) return res.status(400).json({ msg: 'No check-in found for today' });
    if (record.checkOut) return res.status(400).json({ msg: 'Already checked out' });

    record.checkOut = new Date();
    await record.save();
    res.json(record);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/attendance/me
router.get('/me', auth, async (req, res) => {
  try {
    const records = await Attendance.find({ employee: req.user.id }).sort({ date: -1 });
    res.json(records);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/attendance/reports
router.get('/reports', [auth, admin], async (req, res) => {
  const { from, to, employee } = req.query;
  let filter = {};
  if (from && to) {
    filter.date = { $gte: new Date(from), $lte: new Date(to) };
  } else if (from) {
    filter.date = { $gte: new Date(from) };
  } else if (to) {
    filter.date = { $lte: new Date(to) };
  }
  if (employee) {
    filter.employee = employee;
  }
  try {
    const records = await Attendance.find(filter)
      .populate('employee', 'name email department position')
      .sort({ date: -1 });
    res.json(records);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   GET /api/attendance/stats
router.get('/stats', [auth, admin], async (req, res) => {
  try {
    const totalEmployees = await User.countDocuments({ role: 'employee' });
    const today = new Date();
    today.setHours(0,0,0,0);
    const presentToday = await Attendance.countDocuments({
      date: { $gte: today },
      status: 'present'
    });
    const absentToday = totalEmployees - presentToday;
    res.json({ totalEmployees, presentToday, absentToday });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;