import { Link } from 'react-router-dom'

const pricingPlans = [
  {
    name: 'Starter',
    buildFee: '$1,500',
    monthly: '$149/mo',
    features: ['Custom branded portal', 'Intake forms & scheduling', 'Project dashboard', 'File sharing (5GB)', 'Email support'],
    popular: false,
  },
  {
    name: 'Professional',
    buildFee: '$2,500',
    monthly: '$249/mo',
    features: ['Everything in Starter', 'Payment collection (Stripe)', 'Client workspace automation', 'File sharing (25GB)', 'Priority support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    buildFee: '$3,500',
    monthly: '$349/mo',
    features: ['Everything in Professional', 'Custom workflow automation', 'Sub-user accounts', 'Unlimited file storage', 'Dedicated support & SLA'],
    popular: false,
  },
]

const features = [
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
      </svg>
    ),
    title: 'Intake Forms',
    desc: 'Custom intake forms that collect everything you need. Automatically trigger welcome sequences and workspace creation.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
      </svg>
    ),
    title: 'Scheduling',
    desc: 'Built-in scheduling that syncs with your calendar. Clients book directly through their portal.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25a2.25 2.25 0 01-2.25-2.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
      </svg>
    ),
    title: 'Project Dashboards',
    desc: 'Real-time project status, milestones, and deliverables — all in one place. No more status-email chains.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12.75V12A2.25 2.25 0 014.5 9.75h15A2.25 2.25 0 0121.75 12v.75m-8.69-6.44l-2.12-2.12a1.5 1.5 0 00-1.061-.44H4.5A2.25 2.25 0 002.25 6v12a2.25 2.25 0 002.25 2.25h15A2.25 2.25 0 0021.75 18V9a2.25 2.25 0 00-2.25-2.25h-5.379a1.5 1.5 0 01-1.06-.44z" />
      </svg>
    ),
    title: 'File Sharing',
    desc: 'Secure file uploads and downloads. Clients submit deliverables, you share drafts — all under your brand.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
    title: 'Payment Collection',
    desc: 'Seamless Stripe integration. Send invoices, collect deposits, and track payments — all from the portal.',
  },
  {
    icon: (
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.455 2.456L21.75 6l-1.036.259a3.375 3.375 0 00-2.455 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
      </svg>
    ),
    title: 'Workflow Automation',
    desc: 'Automate the entire client journey — intake → welcome → workspace creation → kickoff. No manual steps.',
  },
]

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 brand-gradient rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
                </svg>
              </div>
              <span className="text-xl font-bold">PortalCraft</span>
            </div>
            <div className="hidden md:flex items-center gap-8">
              <a href="#features" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Features</a>
              <a href="#pricing" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Pricing</a>
              <Link to="/demo" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Demo</Link>
              <a href="#cta" className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors">Contact</a>
              <Link to="/demo" className="inline-flex items-center px-4 py-2 rounded-lg bg-gray-900 text-white text-sm font-medium hover:bg-gray-800 transition-colors">
                View Demo
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 text-indigo-700 text-sm font-medium mb-8">
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
              Custom portals built with Lovable + Supabase + Stripe
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-tight">
              Your client portal.{' '}
              <span className="brand-gradient-text">Your brand.</span>
              <br />
              Zero complexity.
            </h1>
            <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              We build beautiful, fully automated client portals for service professionals.
              Intake forms, scheduling, project dashboards, file sharing, and payments —
              all under <span className="font-semibold text-gray-900">your brand</span>.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                to="/demo"
                className="inline-flex items-center px-8 py-3.5 rounded-xl bg-gray-900 text-white text-base font-semibold hover:bg-gray-800 transition-all shadow-lg hover:shadow-xl"
              >
                View Live Demo
                <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="#pricing"
                className="inline-flex items-center px-8 py-3.5 rounded-xl border-2 border-gray-200 text-gray-700 text-base font-semibold hover:border-gray-300 hover:bg-gray-50 transition-all"
              >
                See Pricing
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="py-12 bg-gray-50 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: '72h', label: 'Avg. turnaround' },
              { number: '100%', label: 'Client satisfaction' },
              { number: '50+', label: 'Portals delivered' },
              { number: '$0', label: 'Upfront platform fee' },
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-3xl font-bold brand-gradient-text">{stat.number}</div>
                <div className="mt-1 text-sm text-gray-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Everything your clients need</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              A complete client experience platform — from first contact to final deliverable.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <div key={i} className="p-8 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-1">
                <div className="w-12 h-12 rounded-xl brand-gradient flex items-center justify-center text-white mb-5">
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">How it works</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              From conversation to launch in under 72 hours.
            </p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: '01', title: 'Tell us about your business', desc: 'We learn your workflow, brand, and what you need in a portal.' },
              { step: '02', title: 'We build your portal', desc: 'Using Lovable + Supabase + Stripe, we create a polished, automated portal.' },
              { step: '03', title: 'Review & refine', desc: 'You get a live link. We tweak until it\'s perfect.' },
              { step: '04', title: 'Launch & grow', desc: 'Your portal goes live. New clients onboard automatically.' },
            ].map((item, i) => (
              <div key={i} className="text-center">
                <div className="w-16 h-16 brand-gradient rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="text-2xl font-bold text-white">{item.step}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-gray-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-24 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">Simple, transparent pricing</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              One build fee. A predictable monthly cost. No surprises.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {pricingPlans.map((plan, i) => (
              <div
                key={i}
                className={`relative rounded-2xl p-8 border-2 transition-all duration-200 ${
                  plan.popular
                    ? 'border-indigo-500 bg-white shadow-xl scale-105'
                    : 'border-gray-100 bg-white shadow-sm hover:shadow-md'
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 brand-gradient rounded-full text-white text-xs font-semibold">
                    Most Popular
                  </div>
                )}
                <h3 className="text-xl font-bold mb-1">{plan.name}</h3>
                <div className="mt-4 mb-6">
                  <span className="text-4xl font-bold">{plan.buildFee}</span>
                  <span className="text-gray-500"> build</span>
                  <div className="mt-1">
                    <span className="text-xl font-semibold">{plan.monthly}</span>
                    <span className="text-gray-500"> maintenance</span>
                  </div>
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feat, j) => (
                    <li key={j} className="flex items-start gap-3 text-sm text-gray-600">
                      <svg className="w-5 h-5 text-green-500 shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {feat}
                    </li>
                  ))}
                </ul>
                <a
                  href="#cta"
                  className={`block text-center w-full py-3 rounded-xl font-semibold transition-all ${
                    plan.popular
                      ? 'bg-gray-900 text-white hover:bg-gray-800'
                      : 'bg-gray-50 text-gray-700 hover:bg-gray-100 border border-gray-200'
                  }`}
                >
                  Get Started
                </a>
              </div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <p className="text-gray-500 text-sm">
              Need custom workflows or advanced automation?{' '}
              <a href="#cta" className="text-indigo-600 font-medium hover:underline">Let's talk.</a>
            </p>
          </div>
        </div>
      </section>

      {/* Demo Preview */}
      <section className="py-24 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold">See it in action</h2>
            <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our live demo portal built for a fictional photography studio.
            </p>
          </div>
          <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-gray-200">
            <div className="bg-gray-900 px-4 py-3 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500"></div>
              <div className="ml-3 text-gray-400 text-sm font-mono">Lens & Light Photography — Client Portal</div>
            </div>
            <div className="bg-white p-6">
              <div className="flex gap-6">
                <div className="hidden md:flex flex-col gap-2 w-48 shrink-0">
                  {['Dashboard', 'Projects', 'Files', 'Invoices'].map((item, i) => (
                    <div key={i} className={`flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium ${i === 0 ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>
                      <div className={`w-5 h-5 rounded ${i === 0 ? 'bg-indigo-500' : 'bg-gray-300'}`}></div>
                      {item}
                    </div>
                  ))}
                </div>
                <div className="flex-1 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">Welcome back, Sarah! 👋</h3>
                    <div className="px-3 py-1 rounded-full bg-green-100 text-green-700 text-xs font-medium">Active Project</div>
                  </div>
                  <div className="h-40 bg-gray-50 rounded-xl p-4">
                    <div className="flex items-center gap-4 mb-3">
                      <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-xl"></div>
                      <div>
                        <div className="font-medium">Summer Wedding Collection</div>
                        <div className="text-sm text-gray-500">4 deliverables remaining</div>
                      </div>
                    </div>
                    <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
                      <div className="w-3/5 h-full brand-gradient rounded-full"></div>
                    </div>
                    <div className="mt-2 flex justify-between text-xs text-gray-500">
                      <span>60% complete</span>
                      <span>Due Jun 30</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-8 text-center">
            <Link
              to="/demo"
              className="inline-flex items-center px-6 py-3 rounded-xl bg-gray-900 text-white font-semibold hover:bg-gray-800 transition-all shadow-lg"
            >
              Explore Full Demo Portal
              <svg className="ml-2 w-5 h-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-24 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="brand-gradient rounded-3xl p-12 sm:p-16 text-white">
            <h2 className="text-3xl sm:text-4xl font-bold mb-4">
              Ready to build your portal?
            </h2>
            <p className="text-lg text-indigo-100 max-w-xl mx-auto mb-8">
              Get a custom, automated client portal under your brand — delivered in days, not months.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-flex items-center px-8 py-3.5 rounded-xl bg-white text-gray-900 text-base font-semibold hover:bg-gray-100 transition-all shadow-lg"
              >
                Book a Free Consultation
              </a>
              <Link
                to="/demo"
                className="inline-flex items-center px-8 py-3.5 rounded-xl border-2 border-white/30 text-white text-base font-semibold hover:bg-white/10 transition-all"
              >
                View Demo First
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 border-t border-gray-100">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 brand-gradient rounded-md flex items-center justify-center">
              <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09z" />
              </svg>
            </div>
            <span className="text-sm font-semibold">PortalCraft</span>
          </div>
          <p className="text-sm text-gray-500">
            Custom client portals for service professionals. Powered by Lovable + Supabase + Stripe.
          </p>
        </div>
      </footer>
    </div>
  )
}