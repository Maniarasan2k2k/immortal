
const cron = require('node-cron');
const Document = require('../models/Document');
const AuditLog = require('../models/AuditLog');
const createTrace = require('../utils/trace');

async function checkRetention() {
  try {
    const now = new Date();
    console.log(`🔁 Retention job running at: ${now.toLocaleString()}`);

    const expiredDocs = await Document.find({
      retentionEndDate: { $lte: now }
    });

    if (expiredDocs.length === 0) {
      console.log(' No expired documents found.');
      return;
    }

    console.log(`⚠️ Found ${expiredDocs.length} expired document(s). Deleting...`);

    for (const doc of expiredDocs) {
      const trace_id = createTrace();

      // Delete document
      await Document.deleteOne({ _id: doc._id });

      // Log audit entry
      await AuditLog.create({
        action: 'auto_delete',
        documentId: doc._id,
        userId: doc.uploadedBy,
        trace_id
      });

      console.log(`🗑️ Deleted document: ${doc.title} (${doc._id})`);
    }

    console.log(' Retention job completed.\n');
  } catch (err) {
    console.error(' Retention job error:', err.message);
  }
}

function startRetentionJob() {
  const cronExpr = process.env.RETENTION_CHECK_CRON || '*/1 * * * *';
  console.log(`🕒 Starting retention job with CRON: ${cronExpr}`);
  cron.schedule(cronExpr, checkRetention);
}

module.exports = startRetentionJob;
