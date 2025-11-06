

const express = require('express');
const router = express.Router();
const Document = require('../models/Document');
const AuditLog = require('../models/AuditLog');
const Workflow = require('../models/Workflow');
const auth = require('../middleware/authMiddleware');
const createTrace = require('../utils/trace');

router.post('/upload', auth, async (req, res) => {
  try {
    const { title, docType, retentionDays } = req.body;
    const trace_id = createTrace();
    const retentionEndDate = new Date();
    retentionEndDate.setDate(retentionEndDate.getDate() + Number(retentionDays || 365));

    const doc = await Document.create({
      title,
      docType,
      uploadedBy: req.user.id,
      retentionEndDate,
      trace_id
    });

    await Workflow.create({ documentId: doc._id, state: 'uploaded', startedBy: req.user.id, trace_id });

    await AuditLog.create({ action: 'upload', documentId: doc._id, userId: req.user.id, trace_id });

    res.json(doc);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.get('/search', auth, async (req, res) => {
  try {
    const { title, docType } = req.query;
    const filter = {};
    if (title) filter.title = { $regex: title, $options: 'i' };
    if (docType) filter.docType = docType;

    const docs = await Document.find(filter).sort({ createdAt: -1 }).limit(100);
    res.json(docs);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.get('/:id', auth, async (req, res) => {
  try {
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ msg: 'Not found' });
    res.json(doc);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.put('/update/:id', auth, async (req, res) => {
  try {
    const { title, docType, retentionDays } = req.body;
    const doc = await Document.findById(req.params.id);
    if (!doc) return res.status(404).json({ msg: 'Document not found' });

    if (title) doc.title = title;
    if (docType) doc.docType = docType;
    if (retentionDays) {
      const newDate = new Date();
      newDate.setDate(newDate.getDate() + Number(retentionDays));
      doc.retentionEndDate = newDate;
    }

    await doc.save();

    await AuditLog.create({ action: 'update', documentId: doc._id, userId: req.user.id, trace_id: createTrace() });

    res.json(doc);
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

router.delete('/delete/:id', auth, async (req, res) => {
  try {
    const doc = await Document.findByIdAndDelete(req.params.id);
    if (!doc) return res.status(404).json({ msg: 'Document not found' });

    await AuditLog.create({ action: 'delete', documentId: doc._id, userId: req.user.id, trace_id: createTrace() });

    res.json({ message: 'Document deleted successfully', id: req.params.id });
  } catch (err) {
    res.status(500).json({ err: err.message });
  }
});

module.exports = router;
