import { Link } from 'react-router-dom'

const quickActions = [
  { path: '/demo/intake', label: 'Fill Intake Form', desc: 'Tell us about your project', emoji: '📋' },
  { path: '/demo/dashboard', label: 'View Dashboard', desc: 'Track your project progress', emoji: '📊' },
  { path: '/demo/files', label: 'Share Files', desc: 'Upload and download files', emoji: '📁' },
  { path: '/demo/payments', label: 'Make Payment', desc: 'Pay invoices securely', emoji: '💳' },
]

export default function DemoHome() {
  return (
    <div className="p-6 lg:p-10">
      {/* Welcome Banner */}
      <div className="rounded-2xl overflow-hidden mb-8" style={{ background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
        <div className="p-8 lg:p-12 text-white">
          <div className="flex items-center gap-3 mb-4">
            <span className="px-3 py-1 rounded-full bg-white/20 text-sm font-medium">Demo Portal</span>
            <span className="px-3 py-1 rounded-full bg-green-400/20 text-green-200 text-sm font-medium">Active</span>
          </div>
          <h1 className="text-3xl lg:text-4xl font-bold mb-3">Welcome to your portal, Sarah! 👋</h1>
          <p className="text-indigo-100 text-lg max-w-xl">
            This is a demo showing how your clients would experience their own portal — everything under your brand.
          </p>
        </div>
      </div>

      {/* Quick Actions */}
      <h2 className="text-xl font-semibold mb-4">Quick Actions</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-10">
        {quickActions.map((action, i) => (
          <Link
            key={i}
            to={action.path}
            className="demo-card p-5 hover:-translate-y-1 cursor-pointer"
          >
            <div className="text-2xl mb-3">{action.emoji}</div>
            <h3 className="font-semibold text-gray-900">{action.label}</h3>
            <p className="text-sm text-gray-500 mt-1">{action.desc}</p>
          </Link>
        ))}
      </div>

      {/* Active Project */}
      <h2 className="text-xl font-semibold mb-4">Active Project</h2>
      <div className="demo-card p-6 mb-8">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-xl" style={{ background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)' }}></div>
            <div>
              <h3 className="font-semibold text-lg">Summer Wedding Collection</h3>
              <p className="text-sm text-gray-500">Package: Premium Wedding — $4,500</p>
            </div>
          </div>
          <span className="status-badge in-progress">In Progress</span>
        </div>

        <div className="mb-2 flex justify-between text-sm">
          <span className="text-gray-600">Project Progress</span>
          <span className="font-medium">60%</span>
        </div>
        <div className="w-full h-2.5 bg-gray-100 rounded-full overflow-hidden">
          <div className="h-full rounded-full" style={{ width: '60%', background: 'linear-gradient(90deg, #667eea, #764ba2)' }}></div>
        </div>

        <div className="grid sm:grid-cols-3 gap-4 mt-6 pt-6 border-t border-gray-100">
          <div>
            <div className="text-sm text-gray-500">Start Date</div>
            <div className="font-medium">May 15, 2026</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Due Date</div>
            <div className="font-medium">Jun 30, 2026</div>
          </div>
          <div>
            <div className="text-sm text-gray-500">Deliverables</div>
            <div className="font-medium">3 of 7 completed</div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
      <div className="demo-card p-6">
        <div className="space-y-4">
          {[
            { action: 'Payment received', detail: '$1,500 deposit — Summer Wedding Collection', time: '2 days ago', icon: '💳' },
            { action: 'Files uploaded', detail: '5 new reference photos added', time: '3 days ago', icon: '📁' },
            { action: 'Intake form submitted', detail: 'Project requirements finalized', time: '5 days ago', icon: '📋' },
            { action: 'Welcome call scheduled', detail: 'Kickoff call — Jun 1, 2026', time: '1 week ago', icon: '📅' },
          ].map((item, i) => (
            <div key={i} className="flex items-start gap-4 pb-4 border-b border-gray-50 last:border-0 last:pb-0">
              <div className="text-xl">{item.icon}</div>
              <div className="flex-1">
                <div className="font-medium text-sm">{item.action}</div>
                <div className="text-sm text-gray-500">{item.detail}</div>
              </div>
              <div className="text-xs text-gray-400">{item.time}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
