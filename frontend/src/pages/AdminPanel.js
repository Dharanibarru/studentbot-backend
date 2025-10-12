import React, { useState, useEffect } from 'react';
import axios from 'axios';

export default function AdminPanel() {
  const [year, setYear] = useState(1);
  const [exams, setExams] = useState([]);
  const [subject, setSubject] = useState('');
  const [date, setDate] = useState('');

  const load = async () => {
    const r = await axios.get(`${process.env.REACT_APP_API_URL}/api/admin/exams/${year}`);
    setExams(r.data.exams || []);
  };

  useEffect(() => { load(); }, [year]);

  const addExam = async () => {
    if (!subject || !date) return alert('Fill all fields');
    await axios.post(`${process.env.REACT_APP_API_URL}/api/admin/exams`, { year, subject, date });
    setSubject('');
    setDate('');
    load();
  };

  return (
    <div>
      <h3>Admin Panel</h3>
      <label>Year</label>
      <select value={year} onChange={e => setYear(parseInt(e.target.value))}>
        <option value={1}>1</option>
        <option value={2}>2</option>
        <option value={3}>3</option>
        <option value={4}>4</option>
      </select>

      <div style={{ marginTop: 12 }}>
        <h4>Exams</h4>
        {exams.map(e => (
          <div key={e._id}>{e.subject} — {e.date}</div>
        ))}

        <div style={{ marginTop: 8 }}>
          <input
            placeholder="Subject"
            value={subject}
            onChange={e => setSubject(e.target.value)}
          />
          <input
            placeholder="YYYY-MM-DD"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
          <button onClick={addExam}>Add Exam</button>
        </div>
      </div>
    </div>
  );
}
