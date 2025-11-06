const mongoose = require('mongoose');
const WorkflowSchema = new mongoose.Schema({
documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
state: String,
startedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
startedAt: { type: Date, default: Date.now },
trace_id: String
});
module.exports = mongoose.model('Workflow', WorkflowSchema);