const mongoose = require('mongoose');
const DocumentSchema = new mongoose.Schema({
title: { type: String, required: true },
docType: { type: String, required: true },
uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
workflowStatus: { type: String, enum: ['uploaded','in_review','approved','archived'], default: 'uploaded' },
createdAt: { type: Date, default: Date.now },
retentionEndDate: { type: Date },
trace_id: { type: String, index: true }
});
module.exports = mongoose.model('Document', DocumentSchema);