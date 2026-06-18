import { useState } from 'react'

const invoices = [
  { id: 'INV-001', description: 'Premium Wedding Package — Deposit (30%)', amount: 1350, status: 'paid', date: 'May 15, 2026', method: 'Visa ···· 4242' },
  { id: 'INV-002', description: 'Premium Wedding Package — Milestone (40%)', amount: 1800, status: 'pending', date: 'Jun 15, 2026', method: null },
  { id: 'INV-003', description: 'Premium Wedding Package — Final (30%)', amount: 1350, status: 'pending', date: 'Jun 30, 2026', method: null },
  { id: 'INV-004', description: 'Second Shooter Add-On', amount: 750, status: 'pending', date: 'Jul 5, 2026', method: null },
]

export default function Payments() {
  const [paying, setPaying] = useState<string | null>(null)
  const [paid, setPaid] = useState<string | null>(null)

  const handlePay = (id: string) => {
    setPaying(id)
    setTimeout(() => {
      setPaying(null)
      setPaid(id)
      setTimeout(() => setPaid(null), 4000)
    }, 2000)
  }

  const formatCurrency = (cents: number) => {
    return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(cents)
  }

  const totalPaid = invoices.filter(i => i.status === 'paid').reduce((s, i) => s + i.amount, 0)
  const totalPending = invoices.filter(i => i.status === 'pending' || i.status === 'overdue').reduce((s, i) => s + i.amount, 0)

  return (
    <div className="p-6 lg:p-10">
      <h1 className="text-2xl font-bold mb-6">Payments</h1>

      {/* Summary Cards */}
      <div className="grid sm:grid-cols-3 gap-4 mb-8">
        <div className="demo-card p-5">
          <div className="text-sm text-gray-500 mb-1">Total Paid</div>
          <div className="text-2xl font-bold text-green-600">{formatCurrency(totalPaid)}</div>
          <div className="text-xs text-gray-400 mt-1">All invoices settled</div>
        </div>
        <div className="demo-card p-5">
          <div className="text-sm text-gray-500 mb-1">Pending</div>
          <div className="text-2xl font-bold text-amber-600">{formatCurrency(totalPending)}</div>
          <div className="text-xs text-gray-400 mt-1">{invoices.filter(i => i.status === 'pending').length} invoices due</div>
        </div>
        <div className="demo-card p-5">
          <div className="text-sm text-gray-500 mb-1">Next Payment Due</div>
          <div className="text-2xl font-bold">{formatCurrency(1800)}</div>
          <div className="text-xs text-gray-400 mt-1">Due Jun 15, 2026</div>
        </div>
      </div>

      {/* Invoices */}
      <div className="demo-card p-6">
        <h2 className="text-lg font-semibold mb-4">Invoices</h2>
        <div className="space-y-3">
          {invoices.map((inv) => (
            <div key={inv.id} className="p-4 rounded-xl border border-gray-100 hover:border-gray-200 transition-colors">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-1">
                    <span className="text-xs font-mono text-gray-400">{inv.id}</span>
                    <span className={`status-badge ${inv.status === 'paid' ? 'completed' : inv.status === 'overdue' ? 'pending' : 'pending'}`}>
                      {inv.status === 'paid' ? 'Paid' : inv.status === 'overdue' ? 'Overdue' : 'Pending'}
                    </span>
                  </div>
                  <h3 className="font-medium text-gray-900">{inv.description}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-gray-500">
                    <span>Due: {inv.date}</span>
                    {inv.method && <span>· {inv.method}</span>}
                  </div>
                </div>
                <div className="text-right shrink-0">
                  <div className="text-xl font-bold">{formatCurrency(inv.amount)}</div>
                  {inv.status === 'pending' && (
                    <button
                      onClick={() => handlePay(inv.id)}
                      disabled={paying === inv.id}
                      className="mt-2 px-5 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-all disabled:opacity-50 shadow"
                    >
                      {paying === inv.id ? (
                        <span className="flex items-center gap-2">
                          <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                          </svg>
                          Processing...
                        </span>
                      ) : 'Pay Now'}
                    </button>
                  )}
                  {paid === inv.id && (
                    <span className="mt-2 inline-flex items-center gap-1 text-sm text-green-600 font-medium">
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      Payment successful!
                    </span>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Payment Methods */}
      <div className="mt-6 demo-card p-6">
        <h2 className="text-lg font-semibold mb-4">Payment Methods</h2>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 rounded-lg border border-gray-100">
            <div className="flex items-center gap-3">
              <div className="w-10 h-7 rounded bg-gradient-to-r from-blue-600 to-blue-800 flex items-center justify-center text-white text-[10px] font-bold">
                VISA
              </div>
              <div>
                <div className="text-sm font-medium">Visa ending in 4242</div>
                <div className="text-xs text-gray-500">Expires 12/28</div>
              </div>
            </div>
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">Default</span>
          </div>
        </div>
        <button className="mt-4 text-sm text-indigo-600 font-medium hover:text-indigo-800 transition-colors flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add Payment Method
        </button>
      </div>

      {/* Stripe Badge */}
      <div className="mt-6 text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 text-xs text-gray-500">
          <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
            <path d="M13.976 9.15c-2.172-.806-3.356-1.426-3.356-2.409 0-.831.683-1.305 1.901-1.305 2.227 0 4.515.858 6.09 1.631l.89-5.494C18.252.59 15.769 0 13.192 0 9.23 0 5.366 2.08 5.366 6.396c0 4.482 6.014 5.548 8.61 6.486 2.596.938 3.356 1.88 3.356 2.901 0 1.111-.938 1.58-2.344 1.58-2.674 0-5.137-1.032-6.961-1.912l-.902 5.478c1.542.726 3.84 1.333 6.452 1.333 5.022 0 8.594-2.818 8.594-6.996 0-5.08-5.856-6.152-8.597-7.117z" />
          </svg>
          Secure payments powered by Stripe
        </div>
      </div>
    </div>
  )
}
