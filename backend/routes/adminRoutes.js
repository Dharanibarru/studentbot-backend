const express = require('express');
const router = express.Router();
const User = require('../models/User');
const Exam = require('../models/Exam');
const Syllabus = require('../models/Syllabus');
const Note = require('../models/Note');

// get all users (admin)
router.get('/users', async (req, res) => {
  const users = await User.find({}, 'username year role');
  res.json({ users });
});

// exams CRUD (simple)
router.get('/exams/:year', async (req, res) => {
  const year = parseInt(req.params.year);
  const exams = await Exam.find({ year });
  res.json({ exams });
});

router.post('/exams', async (req, res) => {
  const { year, subject, date } = req.body;
  const e = new Exam({ year, subject, date });
  await e.save();
  res.json({ message: 'Exam added', exam: e });
});

// syllabus CRUD
router.get('/syllabus/:year', async (req, res) => {
  const year = parseInt(req.params.year);
  const s = await Syllabus.find({ year });
  res.json({ syllabus: s });
});

router.post('/syllabus', async (req, res) => {
  const { year, subject, topics } = req.body;
  const s = new Syllabus({ year, subject, topics });
  await s.save();
  res.json({ message: 'Syllabus added', syllabus: s });
});

// notes
router.get('/notes/:year', async (req, res) => {
  const year = parseInt(req.params.year);
  const n = await Note.find({ year });
  res.json({ notes: n });
});

router.post('/notes', async (req, res) => {
  const { year, subject, link } = req.body;
  const n = new Note({ year, subject, link });
  await n.save();
  res.json({ message: 'Note added', note: n });
});

module.exports = router;
