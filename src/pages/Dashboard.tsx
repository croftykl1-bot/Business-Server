export default function Dashboard() {
  const milestones = [
    { title: 'Discovery Call', status: 'completed', date: 'May 18, 2026', desc: 'Initial consultation and scope discussion' },
    { title: 'Intake Form', status: 'completed', date: 'May 20, 2026', desc: 'Project requirements and preferences submitted' },
    { title: 'Photo Session', status: 'in-progress', date: 'Jun 5, 2026', desc: 'On-location wedding photography' },
    { title: 'Editing & Curation', status: 'pending', date: 'Jun 15, 2026', desc: 'Photo selection and professional editing' },
    { title: 'Final Delivery', status: 'pending', date: 'Jun 30, 2026', desc: 'Digital gallery and print release' },
  ]

  const deliverables = [
    { name: 'Engagement Photos', status: 'completed', files: 24 },
    { name: 'Ceremony Highlights', status: 'in-progress', files: 0 },
    { name: 'Reception Gallery', status: 'pending', files: 0 },
    { name: 'Album Design Proof', status: 'pending', files: 0 },
    { name: 'Print-Ready Photos', status: 'pending', files: 0 },
    { name: 'Highlight Reel', status: 'pending', files: 0 },
    { name: 'Photo Booth Gallery', status: 'pending', files: 0 },
  ]

  return (
    <div className="p-6 lg:p-10">
      <h1 className="text-2xl font-bold mb-6">Project Dashboard</h1>

      {/* Project Timeline */}
      <div className="demo-card p-6 mb-6">
        <h2 className="text-lg font-semibold mb-4">Project Timeline</h2>
        <div className="space-y-0">
          {milestones.map((m, i) => (
            <div key={i} className="flex gap-4 pb-4 last:pb-0">
              <div className="flex flex-col items-center">
                <div className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  m.status === 'completed' ? 'bg-green-500' :
                  m.status === 'in-progress' ? 'bg-blue-500 ring-4 ring-blue-100' :
                  'bg-gray-200'
                }`}>
                  {m.status === 'completed' && (
                    <svg className="w-3 h-3 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={3} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  )}
                </div>
                {i < milestones.length - 1 && <div className="w-px flex-1 bg-gray-200 my-1"></div>}
              </div>
              <div className="flex-1 pb-4">
                <div className="flex items-center justify-between">
                  <h3 className="font-medium text-gray-900">{m.title}</h3>
                  <span className={`status-badge ${m.status}`}>
                    {m.status === 'in-progress' ? 'In Progress' : m.status.charAt(0).toUpperCase() + m.status.slice(1)}
                  </span>
                </div>
                <p className="text-sm text-gray-500 mt-1">{m.desc}</p>
                <p className="text-xs text-gray-400 mt-1">{m.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Deliverables */}
      <div className="demo-card p-6">
        <h2 className="text-lg font-semibold mb-4">Deliverables</h2>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="text-left text-sm text-gray-500 border-b border-gray-100">
                <th className="pb-3 font-medium">Deliverable</th>
                <th className="pb-3 font-medium">Status</th>
                <th className="pb-3 font-medium">Files</th>
                <th className="pb-3 font-medium">Action</th>
              </tr>
            </thead>
            <tbody>
              {deliverables.map((d, i) => (
                <tr key={i} className="border-b border-gray-50 last:border-0">
                  <td className="py-3 text-sm font-medium text-gray-900">{d.name}</td>
                  <td className="py-3">
                    <span className={`status-badge ${d.status}`}>
                      {d.status === 'in-progress' ? 'In Progress' : d.status.charAt(0).toUpperCase() + d.status.slice(1)}
                    </span>
                  </td>
                  <td className="py-3 text-sm text-gray-500">{d.files} files</td>
                  <td className="py-3">
                    <button className="text-sm text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                      {d.status === 'completed' ? 'View' : d.status === 'in-progress' ? 'Upload' : '—'}
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
