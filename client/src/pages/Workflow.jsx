
import React, { useState, useEffect } from 'react';
import { searchDocuments, transitionWorkflow } from '../services/api';

export default function Workflow({ token }) {
  const [docs, setDocs] = useState([]);
  const [selectedDocId, setSelectedDocId] = useState('');
  const [newState, setNewState] = useState('approved');
  const [loading, setLoading] = useState(false);


  useEffect(() => {
    const fetchDocs = async () => {
      try {
        const res = await searchDocuments({}, token);
        setDocs(res.data);
        if(res.data.length > 0) setSelectedDocId(res.data[0]._id);
      } catch (err) {
        alert('Failed to fetch documents: ' + (err.response?.data?.err || err.message));
      }
    };
    fetchDocs();
  }, [token]);

  const doTransition = async () => {
    if (!selectedDocId) return alert('Select a document first');
    setLoading(true);
    try {
      const res = await transitionWorkflow({ documentId: selectedDocId, newState }, token);
      alert(`Document "${res.data.title}" transitioned to "${res.data.workflowStatus}"`);
    } catch (e) {
      alert('Transition err: ' + (e.response?.data?.msg || e.message));
    }
    setLoading(false);
  };

  return (
    <div className="space-y-3">
      <h4 className="font-semibold text-lg">Workflow (select document)</h4>

      <select 
        className="w-full p-2 border rounded" 
        value={selectedDocId} 
        onChange={e => setSelectedDocId(e.target.value)}
      >
        {docs.map(doc => (
          <option key={doc._id} value={doc._id}>
            {doc.title} ({doc.docType})
          </option>
        ))}
      </select>

      <select 
        className="w-full p-2 border rounded" 
        value={newState} 
        onChange={e => setNewState(e.target.value)}
      >
        <option value="in_review">in_review</option>
        <option value="approved">approved</option>
        <option value="archived">archived</option>
      </select>

      <button 
        className="w-full py-2 bg-yellow-500 text-white rounded" 
        onClick={doTransition} 
        disabled={loading}
      >
        {loading ? 'Processing...' : 'Transition'}
      </button>
    </div>
  );
}
