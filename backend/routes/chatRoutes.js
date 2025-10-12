const express = require('express');
const router = express.Router();
const fetch = (...args) => import('node-fetch').then(({ default: f }) => f(...args));

const User = require('../models/User');
const Exam = require('../models/Exam');
const Syllabus = require('../models/Syllabus');
const Note = require('../models/Note');
const Chat = require('../models/Chat');

// Helper: clean snippet (NO BOLDING)
function formatSnippet(snippet) {
  if (!snippet) return '';
  // remove extra whitespace and ellipses, trim
  let clean = snippet.replace(/\s+/g, ' ').replace(/\.\.\./g, '').trim();

  // ensure sentence ends cleanly (if truncated, we keep as-is)
  // capitalize first letter for consistency
  clean = clean.charAt(0).toUpperCase() + clean.slice(1);

  return clean;
}

// POST /api/chat/message — main chat route
router.post('/message', async (req, res) => {
  try {
    const { userId, message, chatId } = req.body;
    if (!userId || !message)
      return res.status(400).json({ error: 'Missing userId or message' });

    const user = await User.findById(userId);
    if (!user) return res.status(400).json({ error: 'User not found' });

    const year = user.year;
    const text = message.toLowerCase();

    // Find or create chat session
    let chat = chatId ? await Chat.findById(chatId) : new Chat({ userId, title: 'New Chat', messages: [] });
    if (!chat) return res.status(404).json({ error: 'Chat not found' });

    // Save user message to chat
    chat.messages.push({ from: 'user', text: message });

    let botReply = '';

    // Built-in data: exams / syllabus / notes
    if (text.includes('exam')) {
      const exams = await Exam.find({ year }).sort({ date: 1 });
      botReply = exams.length
        ? `Exams for Year ${year}:\n\n${exams.map(e => `${e.subject} — ${e.date}`).join('\n')}`
        : `No exam data found for your year ${year}.`;
    } else if (text.includes('syllabus')) {
      const syl = await Syllabus.find({ year });
      botReply = syl.length
        ? `Syllabus for Year ${year}:\n\n${syl.map(s => `${s.subject}:\n${s.topics.join(', ')}`).join('\n\n')}`
        : `No syllabus data found for your year ${year}.`;
    } else if (text.includes('note') || text.includes('notes') || text.includes('resource')) {
      const notes = await Note.find({ year });
      botReply = notes.length
        ? `Study Notes for Year ${year}:\n\n${notes.map(n => `${n.subject} → ${n.link}`).join('\n')}`
        : `No notes found for your year ${year}.`;
    } else {
      // Fallback: SerpAPI (Google Search)
      const q = encodeURIComponent(message);
      const url = `https://serpapi.com/search.json?q=${q}&api_key=${process.env.SERPAPI_KEY}`;
      const r = await fetch(url);
      const data = await r.json();

      const wantsMoreInfo = /(more info|explain|detail|understand|deeper|tell me more|more about)/i.test(text);

      if (data && data.organic_results && data.orgic_results_length !== 0) {
        // handle malformed response object safety
      }

      if (data && data.organic_results && data.organic_results.length > 0) {
        const snippets = data.organic_results
          .filter(item => item.snippet)
          .slice(0, wantsMoreInfo ? 5 : 3)
          .map(item => formatSnippet(item.snippet));

        if (snippets.length > 0) {
          const responseText = snippets.map(sn => `${sn}`).join('\n\n');
          botReply = wantsMoreInfo
            ? `Detailed Explanation:\n\n${responseText}\n\n(Source: Google Search)`
            : `Quick Summary:\n\n${responseText}\n\nYou can say "tell me more" for a deeper explanation.`;
        } else {
          const links = data.organic_results
            .slice(0, 3)
            .map(item => `${item.title}\n${item.link}`)
            .join('\n\n');
          botReply = `Here are some helpful links:\n\n${links}`;
        }
      } else {
        botReply = 'Sorry, I could not find relevant results from Google.';
      }
    }

    // Save bot reply and persist chat
    chat.messages.push({ from: 'bot', text: botReply });
    if (chat.title === 'New Chat') chat.title = message.substring(0, 30);
    await chat.save();

    res.json({ reply: botReply, chatId: chat._id, chat });
  } catch (err) {
    console.error('Chat error:', err);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET all chats for user
router.get('/:userId', async (req, res) => {
  try {
    const chats = await Chat.find({ userId: req.params.userId }).sort({ updatedAt: -1 });
    res.json(chats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch chats' });
  }
});

// GET specific chat
router.get('/view/:chatId', async (req, res) => {
  try {
    const chat = await Chat.findById(req.params.chatId);
    if (!chat) return res.status(404).json({ error: 'Chat not found' });
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch chat' });
  }
});

// Create new chat
router.post('/new', async (req, res) => {
  try {
    const { userId, title } = req.body;
    const chat = new Chat({ userId, title: title || 'New Chat', messages: [] });
    await chat.save();
    res.json(chat);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to create chat' });
  }
});

module.exports = router;
