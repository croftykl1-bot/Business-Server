import { useState } from 'react'

const initialFolders = [
  { name: 'Reference Photos', files: 12, size: '45 MB', date: 'May 22, 2026', icon: '🖼️' },
  { name: 'Contracts & Forms', files: 3, size: '2.1 MB', date: 'May 18, 2026', icon: '📄' },
  { name: 'Inspiration Board', files: 8, size: '18 MB', date: 'May 20, 2026', icon: '🎯' },
  { name: 'Deliverables', files: 24, size: '1.2 GB', date: 'Jun 10, 2026', icon: '📦' },
]

export default function FileSharing() {
  const [uploading, setUploading] = useState(false)
  const [uploadDone, setUploadDone] = useState(false)

  const handleUpload = () => {
    setUploading(true)
    setTimeout(() => {
      setUploading(false)
      setUploadDone(true)
      setTimeout(() => setUploadDone(false), 3000)
    }, 2000)
  }

  return (
    <div className="p-6 lg:p-10">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold">File Sharing</h1>
          <p className="text-gray-500 mt-1">Upload and share files securely</p>
        </div>
        <button
          onClick={handleUpload}
          disabled={uploading}
          className="inline-flex items-center px-5 py-2.5 rounded-xl bg-gray-900 text-white font-medium hover:bg-gray-800 transition-all disabled:opacity-50 shadow-lg"
        >
          {uploading ? (
            <>
              <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
              Uploading...
            </>
          ) : (
            <>
              <svg className="w-5 h-5 mr-2" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l3 3m-3-3l-3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Upload Files
            </>
          )}
        </button>
      </div>

      {uploadDone && (
        <div className="mb-6 p-4 rounded-xl bg-green-50 border border-green-200 text-green-800 text-sm flex items-center gap-3">
          <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Files uploaded successfully! They are now available in the deliverables folder.
        </div>
      )}

      {/* Folders Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {initialFolders.map((folder, i) => (
          <div key={i} className="demo-card p-5 hover:-translate-y-1 cursor-pointer">
            <div className="text-2xl mb-3">{folder.icon}</div>
            <h3 className="font-semibold text-gray-900 mb-1">{folder.name}</h3>
            <div className="flex items-center justify-between text-xs text-gray-500">
              <span>{folder.files} files</span>
              <span>{folder.size}</span>
            </div>
            <div className="text-xs text-gray-400 mt-1">Updated {folder.date}</div>
          </div>
        ))}
      </div>

      {/* Recent Files */}
      <div className="demo-card p-6">
        <h2 className="text-lg font-semibold mb-4">Recent Files</h2>
        <div className="space-y-2">
          {[
            { name: 'wedding-timeline.pdf', folder: 'Contracts & Forms', size: '1.2 MB', date: 'May 18', shared: true },
            { name: 'color-palette-reference.jpg', folder: 'Reference Photos', size: '4.5 MB', date: 'May 20', shared: true },
            { name: 'DJ-playlist-request.docx', folder: 'Inspiration Board', size: '256 KB', date: 'May 22', shared: true },
            { name: 'venue-layout-sketch.png', folder: 'Reference Photos', size: '8.1 MB', date: 'May 22', shared: false },
            { name: 'engagement-gallery-preview.zip', folder: 'Deliverables', size: '450 MB', date: 'Jun 10', shared: true },
          ].map((file, i) => (
            <div key={i} className="flex items-center justify-between p-3 rounded-lg hover:bg-gray-50 transition-colors">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gray-100 flex items-center justify-center">
                  <svg className="w-4 h-4 text-gray-500" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-900">{file.name}</div>
                  <div className="text-xs text-gray-500">{file.folder} · {file.size}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-gray-400">{file.date}</span>
                <button className="text-xs text-indigo-600 font-medium hover:text-indigo-800 transition-colors">
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Upload Zone */}
      <div className="mt-6 border-2 border-dashed border-gray-200 rounded-2xl p-10 text-center hover:border-indigo-300 hover:bg-indigo-50/20 transition-colors cursor-pointer">
        <svg className="w-12 h-12 text-gray-300 mx-auto mb-4" fill="none" viewBox="0 0 24 24" strokeWidth={1} stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
        </svg>
        <h3 className="text-lg font-semibold text-gray-600 mb-1">Drop files here or click to upload</h3>
        <p className="text-sm text-gray-400">Max file size: 500MB. Supports images, PDFs, videos, and more.</p>
      </div>
    </div>
  )
}
