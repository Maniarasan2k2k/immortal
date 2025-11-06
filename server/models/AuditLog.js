const mongoose = require('mongoose');
const AuditLogSchema = new mongoose.Schema({
action: String,
documentId: { type: mongoose.Schema.Types.ObjectId, ref: 'Document' },
userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
timestamp: { type: Date, default: Date.now },
trace_id: String
});
module.exports = mongoose.model('AuditLog', AuditLogSchema);