import React, {useState} from 'react';
import { uploadDocument } from '../services/api';

export default function Upload({ token }){
  const [title,setTitle] = useState('');
  const [docType,setDocType] = useState('KYC');
  const [retentionDays,setRetentionDays] = useState(3650); // default 10 years
  const [loading,setLoading] = useState(false);

  const handleSubmit = async (e)=>{
    e.preventDefault();
    setLoading(true);
    try{
      const res = await uploadDocument({ title, docType, retentionDays }, token);
      alert('Uploaded: ' + res.data.title + '\nTrace: ' + res.data.trace_id);
      setTitle('');
    }catch(e){ alert('Upload err: ' + (e.response?.data?.err || e.message)); }
    setLoading(false);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <h4 className="font-semibold text-lg">Upload Document</h4>
      <input className="w-full p-2 border rounded" placeholder="Title" value={title} onChange={e=>setTitle(e.target.value)} required />
      <input className="w-full p-2 border rounded" placeholder="Document Type" value={docType} onChange={e=>setDocType(e.target.value)} />
      <input className="w-full p-2 border rounded" placeholder="Retention Days" type="number" value={retentionDays} onChange={e=>setRetentionDays(e.target.value)} />
      <button className="w-full py-2 bg-indigo-600 text-white rounded" type="submit" disabled={loading}>{ loading ? 'Uploading...' : 'Upload' }</button>
    </form>
  )
}
