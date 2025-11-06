
import React, { useState, useEffect } from "react";
import { searchDocuments, deleteDocument, updateDocument } from "../services/api";

export default function Search({ token, refreshFlag }) {
  const [title, setTitle] = useState("");
  const [docs, setDocs] = useState([]);
  const [loading, setLoading] = useState(false);
  const [editDoc, setEditDoc] = useState(null);
  const [editForm, setEditForm] = useState({ title: "", docType: "", retentionDays: 365 });

  useEffect(() => {
    const fetchDocs = async () => {
      setLoading(true);
      try {
        const res = await searchDocuments({}, token);
        setDocs(res.data);
      } catch (e) {
        alert("Fetch err: " + (e.response?.data?.err || e.message));
      }
      setLoading(false);
    };
    fetchDocs();
  }, [token, refreshFlag]); 


  const doSearch = async () => {
    setLoading(true);
    try {
      const res = await searchDocuments({ title }, token);
      setDocs(res.data);
    } catch (e) {
      alert("Search err: " + (e.response?.data?.err || e.message));
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this document?")) return;
    try {
      await deleteDocument(id, token);
      alert("Deleted successfully ");
      setDocs(docs.filter((d) => d._id !== id));
    } catch (err) {
      alert("Delete failed ");
    }
  };

  const openEdit = (doc) => {
    setEditDoc(doc);
    setEditForm({
      title: doc.title,
      docType: doc.docType,
      retentionDays: doc.retentionEndDate
        ? Math.ceil((new Date(doc.retentionEndDate) - new Date()) / (1000 * 60 * 60 * 24))
        : 365,
    });
  };

  const handleEditChange = (e) => setEditForm({ ...editForm, [e.target.name]: e.target.value });

  const handleUpdate = async () => {
    try {
      await updateDocument(editDoc._id, editForm, token);
      alert("Document updated ");
      setDocs(
        docs.map((d) =>
          d._id === editDoc._id ? { ...d, title: editForm.title, docType: editForm.docType } : d
        )
      );
      setEditDoc(null);
    } catch (err) {
      alert("Update failed ");
    }
  };

  return (
    <div className="p-4 bg-gray-100 flex flex-col gap-3">
      <h4 className="font-semibold text-lg">Search Documents</h4>

      <div className="flex gap-2">
        <input
          className="flex-1 p-2 border rounded"
          placeholder="Title contains"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button
          className="px-4 py-2 bg-green-600 text-white rounded"
          onClick={doSearch}
          disabled={loading}
        >
          {loading ? "Searching..." : "Search"}
        </button>
      </div>

      <div className="flex-1 overflow-auto space-y-2 mt-2">
        {docs.length === 0 && <div className="text-sm text-gray-500">No documents found</div>}
        {docs.map((d) => (
          <div key={d._id} className="p-3 bg-white border rounded flex justify-between items-center">
            <div>
              <div className="font-medium">{d.title}</div>
              <div className="text-sm text-gray-600">
                {d.docType} • {new Date(d.createdAt).toLocaleString()}
              </div>
              <div className="text-xs text-gray-500">Trace: {d.trace_id}</div>
            </div>
            <div className="flex flex-col gap-1 items-end">
              <div className="text-sm font-semibold">{d.workflowStatus || "Uploaded"}</div>
              <div className="text-xs text-gray-500">
                Retention: {d.retentionEndDate ? new Date(d.retentionEndDate).toLocaleDateString() : "-"}
              </div>
              <div className="flex gap-2 mt-1">
                <button
                  onClick={() => openEdit(d)}
                  className="bg-yellow-500 px-2 py-1 rounded hover:bg-yellow-600 text-white text-xs"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(d._id)}
                  className="bg-red-500 px-2 py-1 rounded hover:bg-red-600 text-white text-xs"
                >
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {editDoc && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded shadow-md w-full max-w-md">
            <h3 className="text-xl font-semibold mb-4">Edit Document</h3>
            <input
              name="title"
              value={editForm.title}
              onChange={handleEditChange}
              placeholder="Title"
              className="w-full border p-2 mb-2 rounded"
            />
            <input
              name="docType"
              value={editForm.docType}
              onChange={handleEditChange}
              placeholder="Document Type"
              className="w-full border p-2 mb-2 rounded"
            />
            <input
              name="retentionDays"
              type="number"
              value={editForm.retentionDays}
              onChange={handleEditChange}
              placeholder="Retention Days"
              className="w-full border p-2 mb-4 rounded"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => setEditDoc(null)}
                className="bg-gray-400 px-4 py-2 rounded hover:bg-gray-500 text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleUpdate}
                className="bg-green-600 px-4 py-2 rounded hover:bg-green-700 text-white"
              >
                Update
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
