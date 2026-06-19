/**
 * Business Coach Portal Template
 * ===============================
 * Reusable configuration for building a business coach client portal.
 * Copy this file, fill in the client's details, and generate their portal.
 *
 * How to use:
 *   1. Copy this file: cp src/templates/business-coach/config.ts src/clients/<client-name>/config.ts
 *   2. Fill in the client's branding, pricing, and intake fields
 *   3. Run: npm run generate-portal <client-name>
 *   4. Deploy on port 3000
 *
 * Estimated time: 2-4 hours per client portal.
 */

export interface PortalConfig {
  /** Business information */
  business: {
    name: string
    tagline: string
    description: string
    logo: string // URL or SVG
    favicon: string // URL
    primaryColor: string // Hex, e.g. "#6366f1"
    secondaryColor: string // Hex, e.g. "#06b6d4"
    accentColor?: string // Hex
    fontFamily?: string // Default: 'Inter'
  }

  /** Portal features to enable */
  features: {
    intakeForm: boolean
    dashboard: boolean
    fileSharing: boolean
    payments: boolean
    scheduling?: boolean
    messaging?: boolean
  }

  /** Pricing packages offered */
  pricing: Array<{
    name: string
    buildFee: number // USD
    monthlyFee: number // USD
    popular?: boolean
    features: string[]
  }>

  /** Intake form fields */
  intakeForm: {
    title: string
    description: string
    sections: IntakeSection[]
  }

  /** File sharing settings */
  fileStorage: {
    maxFileSizeMB: number
    allowedTypes: string[]
    storageLimitGB: number
  }

  /** Default project milestones */
  defaultMilestones: Milestone[]

  /** Welcome email / automation */
  welcomeFlow: {
    sendWelcomeEmail: boolean
    scheduleKickoffCall: boolean
    autoCreateWorkspace: boolean
    welcomeMessage: string
  }
}

export interface IntakeSection {
  title: string
  fields: IntakeField[]
}

export interface IntakeField {
  type: 'text' | 'email' | 'tel' | 'textarea' | 'select' | 'multi-select' | 'date' | 'number' | 'file'
  label: string
  placeholder?: string
  required: boolean
  options?: string[] // For select/multi-select types
  defaultValue?: string
}

export interface Milestone {
  title: string
  description: string
  estimatedDays: number // Days from project start
}

/**
 * ============================================
 * DEFAULT BUSINESS COACH TEMPLATE
 * ============================================
 * This is the starting template for all new business coach portals.
 * Customize the values below for each client.
 */
export const defaultBusinessCoachConfig: PortalConfig = {
  business: {
    name: 'Your Coaching Business',
    tagline: 'Transform your career. Transform your life.',
    description: 'Personalized business coaching for ambitious professionals.',
    logo: '/favicon.svg',
    favicon: '/favicon.svg',
    primaryColor: '#6366f1',
    secondaryColor: '#06b6d4',
    accentColor: '#f59e0b',
  },

  features: {
    intakeForm: true,
    dashboard: true,
    fileSharing: true,
    payments: true,
    scheduling: true,
    messaging: false,
  },

  pricing: [
    {
      name: 'Starter',
      buildFee: 1500,
      monthlyFee: 149,
      features: [
        'Custom branded portal',
        'Intake forms & scheduling',
        'Project dashboard',
        'File sharing (5GB)',
        'Email support',
      ],
    },
    {
      name: 'Professional',
      buildFee: 2500,
      monthlyFee: 249,
      popular: true,
      features: [
        'Everything in Starter',
        'Payment collection (Stripe)',
        'Client workspace automation',
        'File sharing (25GB)',
        'Priority support',
      ],
    },
    {
      name: 'Enterprise',
      buildFee: 3500,
      monthlyFee: 349,
      features: [
        'Everything in Professional',
        'Custom workflow automation',
        'Sub-user accounts',
        'Unlimited file storage',
        'Dedicated support & SLA',
      ],
    },
  ],

  intakeForm: {
    title: 'Client Onboarding Form',
    description: 'Tell us about your coaching goals so we can tailor the experience.',
    sections: [
      {
        title: 'Personal Information',
        fields: [
          { type: 'text', label: 'Full Name', placeholder: 'John Doe', required: true },
          { type: 'email', label: 'Email Address', placeholder: 'john@example.com', required: true },
          { type: 'tel', label: 'Phone Number', placeholder: '(555) 123-4567', required: false },
          { type: 'text', label: 'Company / Role', placeholder: 'CEO at Acme Inc', required: false },
        ],
      },
      {
        title: 'Coaching Goals',
        fields: [
          {
            type: 'select',
            label: 'Primary Focus Area',
            required: true,
            options: [
              'Leadership & Management',
              'Business Strategy',
              'Career Transition',
              'Team Building',
              'Work-Life Balance',
              'Scaling & Growth',
              'Other',
            ],
          },
          {
            type: 'textarea',
            label: 'What specific outcomes do you want to achieve?',
            placeholder: 'I want to...',
            required: true,
          },
          {
            type: 'select',
            label: 'Preferred Coaching Format',
            required: true,
            options: ['Weekly 1-on-1 (virtual)', 'Bi-weekly 1-on-1 (virtual)', 'Monthly', 'Intensive weekend', 'Group coaching'],
          },
        ],
      },
      {
        title: 'Logistics',
        fields: [
          { type: 'date', label: 'Preferred Start Date', required: true },
          { type: 'number', label: 'Session Duration (minutes)', defaultValue: '60', required: true },
          {
            type: 'multi-select',
            label: 'Available Days',
            required: false,
            options: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
          },
        ],
      },
    ],
  },

  fileStorage: {
    maxFileSizeMB: 500,
    allowedTypes: ['pdf', 'docx', 'xlsx', 'jpg', 'png', 'mp4', 'mov'],
    storageLimitGB: 25,
  },

  defaultMilestones: [
    { title: 'Discovery Session', description: 'Initial consultation and goal alignment', estimatedDays: 0 },
    { title: 'Intake & Assessment', description: 'Complete coaching assessment and set baselines', estimatedDays: 3 },
    { title: 'Strategy Development', description: 'Create personalized coaching plan', estimatedDays: 7 },
    { title: 'Implementation Phase', description: 'Active coaching sessions and milestone tracking', estimatedDays: 14 },
    { title: 'Review & Pivot', description: 'Mid-program review and adjustment', estimatedDays: 45 },
    { title: 'Graduation', description: 'Final assessment and next-steps planning', estimatedDays: 90 },
  ],

  welcomeFlow: {
    sendWelcomeEmail: true,
    scheduleKickoffCall: true,
    autoCreateWorkspace: true,
    welcomeMessage:
      "Welcome! I'm excited to start this coaching journey with you. Your personalized portal is ready — here you'll find your intake forms, session schedule, progress dashboard, and more. Let's get started!",
  },
}

/**
 * Generate a URL-safe slug from the business name
 */
export function slugify(name: string): string {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

/**
 * Build the portal page title
 */
export function portalTitle(config: PortalConfig): string {
  return `${config.business.name} — Client Portal`
}