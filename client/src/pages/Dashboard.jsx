
import React, { useState } from 'react';
import Upload from './Upload';
import Search from './Search';
import Workflow from './Workflow';

export default function Dashboard({ token, user, onLogout }) {
  const [refreshFlag, setRefreshFlag] = useState(0);

  return (
    <div className="min-h-screen container mx-auto p-4">
<div className="flex items-center justify-between mb-6">
  <h2 className="text-2xl font-bold">Immortal</h2>
  <div className="flex items-center gap-4">
    <span className="font-semibold text-gray-600">
      {user?.name || user?.username || user?.email?.split('@')[0] || 'User'}
    </span>
    <button
      className="px-3 py-2 bg-red-500 text-white rounded"
      onClick={onLogout}
    >
      Logout
    </button>
  </div>
</div>


      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        <div className="bg-white p-4 rounded shadow">
          <Upload
            token={token}
            onUploadSuccess={() => setRefreshFlag(prev => prev + 1)}
          />
        </div>

        <div className="bg-white p-4 rounded shadow lg:col-span-2">
          <Search token={token} refreshFlag={refreshFlag} />
        </div>

        <div className="bg-white p-4 rounded shadow">
          <Workflow token={token} refreshFlag={refreshFlag} />
        </div>
      </div>
    </div>
  );
}
  