import { useState } from 'react'

export default function IntakeForm() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <div className="p-6 lg:p-10 flex items-center justify-center min-h-[80vh]">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-green-600" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold mb-2">Intake Form Submitted! 🎉</h2>
          <p className="text-gray-600 mb-6">Thank you, Sarah! Your project requirements have been received. We'll review them and get back to you within 24 hours.</p>
          <div className="demo-card p-4 text-left">
            <h3 className="font-semibold text-sm mb-2">What happens next?</h3>
            <ol className="text-sm text-gray-600 space-y-2">
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">1.</span>
                <span>We review your requirements</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">2.</span>
                <span>Your workspace is created automatically</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">3.</span>
                <span>Welcome email with portal access is sent</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-indigo-600 font-bold">4.</span>
                <span>Kickoff call is scheduled</span>
              </li>
            </ol>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="p-6 lg:p-10 max-w-3xl">
      <div className="mb-8">
        <h1 className="text-2xl font-bold">Project Intake Form</h1>
        <p className="text-gray-500 mt-1">Tell us about your project so we can get started</p>
      </div>

      <div className="space-y-6">
        {/* Basic Info */}
        <div className="demo-card p-6">
          <h2 className="font-semibold mb-4">Basic Information</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
              <input type="text" defaultValue="Sarah Johnson" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
              <input type="email" defaultValue="sarah@example.com" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
              <input type="tel" defaultValue="(555) 123-4567" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Event Date</label>
              <input type="date" defaultValue="2026-08-15" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
          </div>
        </div>

        {/* Project Details */}
        <div className="demo-card p-6">
          <h2 className="font-semibold mb-4">Project Details</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Package Selection</label>
              <select defaultValue="premium" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors bg-white">
                <option value="basic">Basic — $2,500</option>
                <option value="standard">Standard — $3,500</option>
                <option value="premium">Premium — $4,500</option>
                <option value="elite">Elite — $6,500</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Venue / Location</label>
              <input type="text" defaultValue="The Grand Ballroom, Downtown" className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Guest Count</label>
              <input type="number" defaultValue={180} className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Special Requests</label>
              <textarea rows={3} defaultValue="We'd love extra emphasis on candid moments during the reception. Also interested in a second shooter option." className="w-full px-3 py-2.5 rounded-lg border border-gray-200 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 outline-none text-sm transition-colors resize-none" />
            </div>
          </div>
        </div>

        {/* Style Preferences */}
        <div className="demo-card p-6">
          <h2 className="font-semibold mb-4">Style Preferences</h2>
          <div className="space-y-3">
            {[
              { label: 'Classic & Traditional', desc: 'Timeless, posed shots' },
              { label: 'Photojournalistic', desc: 'Candid, storytelling approach' },
              { label: 'Fine Art', desc: 'Artistic, editorial style' },
              { label: 'Dark & Moody', desc: 'Dramatic, low-key lighting' },
              { label: 'Bright & Airy', desc: 'Light, natural, romantic' },
            ].map((style, i) => (
              <label key={i} className="flex items-start gap-3 p-3 rounded-lg border border-gray-100 hover:border-indigo-200 hover:bg-indigo-50/30 cursor-pointer transition-colors">
                <input type="radio" name="style" defaultChecked={i === 0} className="mt-1" />
                <div>
                  <div className="font-medium text-sm">{style.label}</div>
                  <div className="text-xs text-gray-500">{style.desc}</div>
                </div>
              </label>
            ))}
          </div>
        </div>

        {/* Submit */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-gray-500">
            <svg className="w-4 h-4 inline mr-1 text-gray-400" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
            </svg>
            Your data is encrypted and secure
          </p>
          <button
            onClick={() => setSubmitted(true)}
            className="px-8 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all shadow-lg"
          >
            Submit Intake Form
          </button>
        </div>
      </div>
    </div>
  )
}
