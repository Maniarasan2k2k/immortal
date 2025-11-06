const express = require('express');
const router = express.Router();
const Workflow = require('../models/Workflow');
const Document = require('../models/Document');
const AuditLog = require('../models/AuditLog');
const auth = require('../middleware/authMiddleware');


router.post('/transition', auth, async (req,res)=>{
try{
const { documentId, newState } = req.body;
const doc = await Document.findById(documentId);
if(!doc) return res.status(404).json({ msg: 'Document not found' });


if(newState === 'approved' && !['compliance','admin'].includes(req.user.role)){
return res.status(403).json({ msg: 'Not authorized to approve' });
}


doc.workflowStatus = newState;
await doc.save();


await Workflow.create({ documentId: doc._id, state: newState, startedBy: req.user.id, trace_id: doc.trace_id });
await AuditLog.create({ action: `transition:${newState}`, documentId: doc._id, userId: req.user.id, trace_id: doc.trace_id });


res.json(doc);
}catch(err){ res.status(500).json({ err: err.message }); }
});


module.exports = router;