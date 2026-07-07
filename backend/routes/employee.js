const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const admin = require('../middleware/auth').admin;
const User = require('../models/User');

// @route   GET /api/employees
router.get('/', [auth, admin], async (req, res) => {
  try {
    const employees = await User.find({ role: 'employee' }).select('-password');
    res.json(employees);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   POST /api/employees
router.post('/', [auth, admin], async (req, res) => {
  const { name, email, password, department, position } = req.body;
  try {
    let user = await User.findOne({ email });
    if (user) return res.status(400).json({ msg: 'User already exists' });

    user = new User({ name, email, password, role: 'employee', department, position });
    await user.save();
    res.json(user);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/employees/:id
router.put('/:id', [auth, admin], async (req, res) => {
  const { name, email, department, position } = req.body;
  try {
    const employee = await User.findByIdAndUpdate(
      req.params.id,
      { name, email, department, position },
      { new: true, runValidators: true }
    ).select('-password');
    if (!employee) return res.status(404).json({ msg: 'Employee not found' });
    res.json(employee);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   DELETE /api/employees/:id
router.delete('/:id', [auth, admin], async (req, res) => {
  try {
    const employee = await User.findById(req.params.id);
    if (!employee) return res.status(404).json({ msg: 'Employee not found' });
    await employee.remove();
    res.json({ msg: 'Employee removed' });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;