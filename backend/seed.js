const mongoose = require('mongoose');
require('dotenv').config();
const bcrypt = require('bcryptjs');
const User = require('./models/User');
const Exam = require('./models/Exam');
const Syllabus = require('./models/Syllabus');
const Note = require('./models/Note');

const MONGO = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/studentbot';

(async () => {
  try {
    console.log('🔌 Connecting to MongoDB...');
    await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ Connected to MongoDB Atlas');

    // 🔄 Remove duplicates only once if needed
    await Promise.all([
      User.deleteMany({ role: 'admin' }),
      Exam.deleteMany({}),
      Syllabus.deleteMany({}),
      Note.deleteMany({})
    ]);

    console.log('🧹 Old data cleared.');

    // 🔐 Create admin (hashed password)
    const admin = new User({
      username: 'admin',
      gmail: 'admin@studentbot.com',
      password: await bcrypt.hash('admin123', 10),
      role: 'admin',
    });
    await admin.save();
    console.log('👑 Admin account created: admin / admin123');

    // 📚 Example data for students
    const exams = [
      { year: 1, subject: 'Mathematics I', date: '2025-11-12' },
      { year: 1, subject: 'C Programming', date: '2025-11-20' },
      { year: 2, subject: 'Data Structures', date: '2025-11-18' },
      { year: 2, subject: 'Artificial Intelligence', date: '2025-11-22' },
      { year: 3, subject: 'DBMS', date: '2025-11-15' },
      { year: 4, subject: 'Machine Learning', date: '2025-11-14' },
    ];

    const syllabi = [
      { year: 1, subject: 'C Programming', topics: ['Loops', 'Functions', 'Arrays', 'Pointers'] },
      { year: 2, subject: 'Data Structures', topics: ['Stacks', 'Queues', 'Linked Lists', 'Trees', 'Graphs'] },
      { year: 3, subject: 'DBMS', topics: ['ER Model', 'SQL Queries', 'Normalization', 'Transactions'] },
      { year: 4, subject: 'Machine Learning', topics: ['Regression', 'Classification', 'Clustering', 'Model Evaluation'] },
    ];

    const notes = [
      { year: 1, subject: 'C Programming', link: 'https://www.javatpoint.com/c-programming-language-tutorial' },
      { year: 2, subject: 'Data Structures', link: 'https://www.geeksforgeeks.org/data-structures/' },
      { year: 3, subject: 'DBMS', link: 'https://www.javatpoint.com/dbms-tutorial' },
      { year: 4, subject: 'Machine Learning', link: 'https://www.kaggle.com/learn/intro-to-machine-learning' },
    ];

    await Promise.all([
      Exam.insertMany(exams),
      Syllabus.insertMany(syllabi),
      Note.insertMany(notes),
    ]);

    console.log('📘 Exams, syllabi, and notes added successfully.');
    console.log('🎉 Seeding complete! You can now run `npm start` to test the app.');
    process.exit(0);
  } catch (err) {
    console.error('❌ Error during seeding:', err);
    process.exit(1);
  }
})();
