export const site = {
	name: 'Americall, Inc.',
	url: 'https://americall.io',
	domain: 'americall.io',
	email: 'info@americall.io',
	// Mailing/registered address only: no staffed office customers can visit.
	mailingAddress: '101-43 105th St, Ozone Park, NY 11416',
	// Owner decision pending (UI Redesign build-plan Q6). The previous site already showed it.
	showMailingAddress: true,
	phone: '',
	// The Page's username link (same Page as profile.php?id=61583101135869, checked 10 Nov 2026).
	facebook: 'https://www.facebook.com/americallinc',
	// Paste the company Page links here. An empty link stays hidden everywhere it would appear.
	linkedin: '',
	x: '',
	description:
		'Americall provides trained calling teams, appointment-setting support, campaign management, and call operations for U.S. service businesses.',
};

/* Footer, Contact page and search-engine data (sameAs). A link shows only once its URL is filled in above. */
export const socialLinks = [
	{ label: 'Facebook', href: site.facebook },
	{ label: 'LinkedIn', href: site.linkedin },
	{ label: 'X', href: site.x },
].filter((link) => link.href);

export const navItems = [
	{ label: 'How it works', href: '/#how-it-works' },
	{ label: 'Services', href: '/services/' },
	{ label: 'Packages', href: '/#packages' },
	{ label: 'FAQ', href: '/faq/' },
	{ label: 'Contact', href: '/contact/' },
];

export const footerPages = [
	{ label: 'Home', href: '/' },
	{ label: 'Services', href: '/services/' },
	{ label: 'Packages', href: '/#packages' },
	{ label: 'FAQ', href: '/faq/' },
	{ label: 'Contact', href: '/contact/' },
	{ label: 'Privacy', href: '/privacy/' },
];

/* Home "What we run" statement fields (UI Redesign/page-blueprints.md, Home §2). */
export const statements = [
	{
		phrase: 'Trained for your offer',
		text: 'Our agents handle calls in English and Spanish. We train them on your offer, your audience and your qualification rules before they call.',
		ground: 'white',
	},
	{
		phrase: 'Your dialer, handled',
		text: 'We set up and maintain your dialer and CRM, working with VICI Dialer, Calltools, ReadyMode, GoHighLevel, Salesforce, HubSpot and Zoho CRM.',
		ground: 'navy',
	},
	{
		phrase: 'Campaigns watched live',
		text: 'Managers monitor calls as they happen, coach agents one to one and adjust scripts and strategy as results come in.',
		ground: 'soft',
	},
	{
		phrase: 'One point of contact',
		text: "Every client gets a dedicated point of contact, access to the campaign's dialer and the Appointment Master Spreadsheet, so you can see every appointment.",
		ground: 'navy',
	},
] as const;

/* Home "How it runs" stages (sources listed in page-blueprints.md, Home §3). */
export const processStages = [
	{
		name: 'Discovery',
		text: 'We learn your services, your target audience and your appointment qualification criteria, plus any scripts or talking points you want agents to follow.',
	},
	{
		name: 'Setup',
		text: 'We write the call scripts, set up the dialer and connect your CRM or scheduling tool.',
	},
	{
		name: 'Calling',
		text: 'Agents call your leads and check the details that matter to you, from the job type to who makes the decision. Managers listen live and coach agents.',
	},
	{
		name: 'Confirming',
		text: 'Our quality team checks each booking against your criteria. We call the prospect to confirm the visit and follow up if it needs to move.',
	},
	{
		name: 'Hand-off',
		text: 'Appointments reach your CRM, scheduling system or shared Google Sheet with qualification notes and call recordings.',
	},
];

/* Industries. Healthcare is left out until the owner confirms it (build-plan Q3). */
export const industries = [
	{ name: 'Solar', slug: 'solar', phrase: 'solar' },
	{ name: 'Roofing', slug: 'roofing', phrase: 'roofing' },
	{ name: 'HVAC', slug: 'hvac', phrase: 'HVAC' },
	{ name: 'Real estate', slug: 'real-estate', phrase: 'real estate' },
	{ name: 'Home improvement', slug: 'home-improvement', phrase: 'home improvement' },
] as const;

export const examples = {
	solar: ['Which part of your roof gets the most sun?', 'A sunny ZIP code tells you little about a shaded roof. We ask about the property and leave the final assessment to your installer.'],
	roofing: ['Do you need a repair or a full replacement?', 'If your crew only takes replacements, a homeowner who needs a patch isn’t a match. We check before booking the estimate.'],
	hvac: ['Are you looking for a tune-up or a new system?', 'Your team can tell us which jobs to book. We ask about the existing system and what the homeowner wants to change.'],
	'real-estate': ['When are you hoping to put your home on the market?', 'We check the seller’s timeline so your agent knows whether to plan a listing appointment or a follow-up call.'],
	'home-improvement': ['Have you chosen a contractor or just the materials?', 'A homeowner who has picked out materials may still be comparing contractors. We find out what decisions are still open.'],
};

export const services = [
	{
		slug: 'dialer-crm',
		icon: 'screen',
		title: 'Dialers and CRMs',
		description: 'We set up your dialer, manage calling numbers, and connect your CRM. We work with VICI Dialer, CallTools, ReadyMode, GoHighLevel, Salesforce, HubSpot, and Zoho CRM.',
	},
	{
		slug: 'agent-training',
		icon: 'headset',
		title: 'Recruiting and training',
		description: 'We screen agents for communication skills, resilience, and sales aptitude. Before they call, they learn your offer, your customers, and exactly what qualifies as an appointment.',
	},
	{
		slug: 'campaign-management',
		icon: 'chart',
		title: 'Campaign management',
		description: 'Managers listen to calls live, coach agents one-on-one, and track results. They adjust scripts and calling strategy as they learn what works for your audience.',
	},
	{
		slug: 'admin-support',
		icon: 'users',
		title: 'Account support',
		description: 'One point of contact coordinates reporting and follow-ups. You can reach the team directly and review appointments in your dialer and the shared Appointment Master Spreadsheet.',
	},
] as const;

export const servicePackages = [
	{
		title: 'LAUNCH PACKAGE',
		description:
			"Perfect for businesses looking to test the waters. The Launch Package gives you a dedicated two-agent team to start generating qualified appointments, with the full support of Americall's infrastructure behind every call.",
		highlight: false,
		features: [
			{ text: '2 Trained Agents', included: true },
			{ text: '8+ Qualified Appointments Weekly (32-35 Appts / mo.)', included: true },
			{ text: 'Appointment Quality Control and Agent Management', included: false },
			{ text: 'Dedicated Campaign Manager - Operations and KPI Tracking.', included: false },
			{ text: 'Dedicated Client Success Manager', included: false },
		],
	},
	{
		title: 'MOMENTUM PACKAGE',
		description:
			"Built for businesses ready to scale. With a five-agent team working your campaign, the Momentum Package delivers a consistent, higher volume of qualified appointments while maintaining the attention to detail Americall is known for.",
		highlight: true,
		features: [
			{ text: '5 Trained Agents (Fully Managed)', included: true },
			{ text: '20+ Qualified Appointments Weekly (80-100 Appt / mo.)', included: true },
			{ text: 'Appointment Quality Control and Agent KPI Management', included: true },
			{ text: 'Dedicated Campaign Manager - Operations and KPI Tracking.', included: true },
			{ text: 'Dedicated Client Success Manager', included: false },
		],
	},
	{
		title: 'ACCELERATION PACKAGE',
		description:
			'Ready to dominate your market. The Acceleration Package puts 10 dedicated agents on your campaign, generating up to 40 qualified appointments every week — giving your sales team a full, consistent pipeline to close and convert without lifting a finger on outreach.',
		highlight: false,
		features: [
			{ text: '10 Trained Agents (Fully Managed)', included: true },
			{ text: '40+ Qualified Appointments Weekly (160-180 Appt / mo.)', included: true },
			{ text: 'Dedicated Quality Control and Agent KPI Management', included: true },
			{ text: 'Dedicated Campaign Manager - Operations and KPI Tracking.', included: true },
			{ text: 'Dedicated Client Success Manager', included: true },
		],
	},
	{
		title: 'ENTERPRISE PACKAGE',
		description:
			'The full force of Americall behind your business. The Enterprise Package deploys 20 dedicated agents to deliver up to 80 qualified appointments per week — the kind of volume that fuels serious revenue growth, fills your calendar end to end, and positions your business to scale without limits.',
		highlight: false,
		features: [
			{ text: '20 Trained Agents (Fully Managed)', included: true },
			{ text: '80+ Qualified Appointments Weekly (320-350 Appt / mo.)', included: true },
			{ text: 'Dedicated Appointment Quality Control & Training Manager - 1. Appointment Quality 2. Agent KPI Management', included: true },
			{ text: 'Dedicated Campaign and Lead Manager - a. Operations and Strategy b. Cold and Opt in Lead Management c. Appointment Tracking and Confirmations.', included: true },
			{ text: 'Dedicated Client Success Manager', included: true },
		],
	},
];

export const whyAmericallCards = [
	{
		title: 'Trained teams',
		description:
			'Agents practice your script and learn how to represent your business before they speak to a prospect.',
	},
	{
		title: 'Quality first',
		description:
			'Our quality team checks appointments against your requirements and gives agents feedback on their calls.',
	},
	{
		title: 'Smart campaign management',
		description:
			'We clean up lead lists, manage calling numbers and review live calls so your sales team can focus on appointments.',
	},
	{
		title: 'Industry expertise',
		description:
			"We work with solar, roofing, HVAC, real estate, and renovation teams. Each campaign uses questions specific to the trade.",
	},
];

export const stats = [
	{
		value: '100+',
		label: 'Satisfied clients served',
		description:
			'Trusted by clients across the U.S., including solar, roofing, HVAC, and a wide range of home improvement businesses.',
	},
	{
		value: '500+',
		label: 'Agents recruited and trained',
		description:
			'An in-house team of trained agents supports inbound and outbound calling with sales approaches shaped around each client industry.',
	},
	{
		value: '10,000+',
		label: 'Hours logged',
		description:
			'Hours across agents, client managers, operations, quality control, and confirmations teams, all invested in better campaign outcomes.',
	},
	{
		value: '30,000+',
		label: 'Qualified appointments sent',
		description:
			'Qualified appointments generated for U.S. businesses through trained agents and industry-specific call strategies.',
	},
	{
		value: '12,000+',
		label: 'Confirmed customer sit-ins',
		description:
			'Confirmed sit-ins with prospects who showed up, listened, and were ready to engage.',
	},
	{
		value: '3,000+',
		label: 'Sold deals and installs',
		description:
			'Appointments moved through to sold deals and installs, connecting calling operations to measurable business outcomes.',
	},
];

export const testimonials = [
	{
		quote:
			'What stood out was the attention behind every appointment. Americall took time to understand our business, and it showed in the quality of prospects we sat with.',
		name: 'Marquis P.',
		role: 'Owner, Jusi Power LLC',
	},
	{
		quote:
			'They have been a reliable extension of our team. The appointments are with homeowners who are actually interested, and every lead comes with context.',
		name: 'Samuel L.',
		role: 'Owner, Your Home Improved LLC',
	},
];

export const faqs = [
	{
		question: 'What pricing plans does Americall offer?',
		answer:
			'Choose a monthly team of 2, 5, 10 or 20 agents, or buy appointments in bulk. Request pricing for your industry and expected call volume. You can also email info@americall.io for a quote.',
	},
	{
		question: 'Is there a minimum commitment or contract length?',
		answer:
			'Contract terms vary by plan. Monthly plans offer flexible terms, while bulk appointment packages can be purchased as needed. Our team can help you choose the arrangement that works best for your business.',
	},
	{
		question: 'What information do I need to provide to get started?',
		answer:
			'You will work with a dedicated point of contact on our campaign team who guides you through the process. Typically, we need details about your services, target audience, appointment qualification criteria, and any scripts or talking points you want agents to follow.',
	},
	{
		question: 'Will I have a dedicated point of contact?',
		answer:
			'Yes. Every Americall client is assigned a dedicated point of contact on our campaign team who oversees the campaign, monitors performance, and is available to answer questions or make adjustments as your needs evolve. Momentum and larger packages also include a dedicated campaign manager.',
	},
	{
		question: 'What services does Americall provide?',
		answer:
			'We call consumer and business leads, check them against your criteria and set appointments for your sales team. We handle inbound and outbound calls in English and Spanish.',
	},
	{
		question: 'How quickly can my business get up and running?',
		answer:
			'Timing depends on your qualification rules, lead lists, scripts and CRM setup. Share your preferred start date on the demo call so we can discuss the steps for your campaign.',
	},
	{
		question: 'How do I receive the appointments your agents book?',
		answer:
			'Booked appointments are pushed directly into your connected scheduling system or CRM in real time. Americall can also maintain Google Sheets using your company Google email for tracking. You will have visibility into appointment details, qualification notes, and call recordings once appointments are confirmed by quality assurance.',
	},
	{
		question: 'Does Americall integrate with my existing tools?',
		answer:
			'Yes. Americall integrates with popular CRM platforms such as Salesforce, HubSpot, and GoHighLevel, as well as scheduling software, so appointments and lead data can flow into your existing workflow.',
	},
	{
		question: 'What industries does Americall work with?',
		answer:
			'We work with solar, roofing, HVAC, real estate and home improvement businesses. Tell us which jobs you want to book so we can train agents on your criteria.',
	},
	{
		question: 'How do you prevent poor-fit appointments?',
		answer:
			'You define the jobs you take. For example, if you only replace roofs, our agents ask whether the homeowner needs a patch or a full replacement. Our quality team checks the booking and we confirm the visit by phone. You receive qualification notes and the recording.',
	},
	{
		question: 'Can I track campaign performance?',
		answer:
			'Yes. Your point of contact reports on call volumes, appointments and outcomes. You can also review the dialer and shared appointment spreadsheet.',
	},
];

export const agents = [
	{
		name: 'Bryan Tucker',
		role: 'Appointment Setter',
		quote: 'Every strong appointment starts with listening carefully.',
		initials: 'BT',
		audio: '',
	},
	{
		name: 'Alex Mercer',
		role: 'Confirmation Specialist',
		quote: 'Clear confirmation helps every sales team protect its time.',
		initials: 'AM',
		audio: '',
	},
	{
		name: 'Raiyan Dio Sarwar',
		role: 'Campaign Support',
		quote: 'The details behind each call are what turn activity into outcomes.',
		initials: 'RDS',
		audio: '',
	},
	{
		name: 'Omar',
		role: 'Appointment Setter',
		quote: 'Every strong appointment starts with listening carefully.',
		initials: 'O',
		audio: '',
	},
	{
		name: 'Rezwan Chowdhury',
		role: 'Confirmation Specialist',
		quote: 'Clear confirmation helps every sales team protect its time.',
		initials: 'RC',
		audio: '',
	},
];

/*
 * Package comparison rows for the redesign (from servicePackages above).
 * Weekly numbers are shown as "targets" pending owner approval (build-plan Q2).
 * "Account manager" is retired: the owner's term is "campaign manager" (30 Oct 2026). Copy calls every
 * client's contact a "point of contact on our campaign team", because the Launch column below doesn't
 * include a campaign manager. Whether Launch clients get one is still open (build-plan Q5).
 */
export const packagePlans = [
	{ slug: 'launch', name: 'Launch', agents: 2, summary: 'Start with two agents, appointment checks and a point of contact.' },
	{ slug: 'momentum', name: 'Momentum', agents: 5, summary: 'Add a dedicated campaign manager to oversee five agents.' },
	{ slug: 'acceleration', name: 'Acceleration', agents: 10, summary: 'Add dedicated client support and quality control for ten agents.' },
	{ slug: 'enterprise', name: 'Enterprise', agents: 20, summary: 'Put twenty agents under dedicated quality, campaign and lead management.' },
] as const;

export const defaultPlan = 'momentum';
export const weeklyTargets = [8, 20, 40, 80] as const;

export const packageRows: { label: string; values: [string, string, string, string] }[] = [
	{ label: 'Trained agents', values: ['2', '5, fully managed', '10, fully managed', '20, fully managed'] },
	{ label: 'Weekly target for qualified appointments', values: weeklyTargets.map(n => n + ' or more') as [string, string, string, string] },
	{
		label: 'Appointment quality control',
		// Launch: the owner confirmed on 28 Oct 2026 that Launch clients also get QA, confirmation and live coaching.
		values: ['Included', 'Included, with agent KPI management', 'Dedicated, with agent KPI management', 'Dedicated manager for quality and agent KPIs'],
	},
	{ label: 'Campaign manager', values: ['Not included', 'Dedicated', 'Dedicated', 'Dedicated campaign and lead manager'] },
	{ label: 'Client success manager', values: ['Not included', 'Not included', 'Dedicated', 'Dedicated'] },
];

/*
 * FAQ order by importance to a first-time buyer (indexes into faqs):
 * services, pricing, industries, how appointments arrive, point of contact,
 * commitment, time to launch, integrations, what to provide, tracking.
 */
export const faqOrder = [4, 9, 0, 8, 6, 3, 1, 5, 7, 2, 10];

/* Quick answers on the homepage. */
export const homeFaqIndexes = [9, 0, 6, 1];

export const slugify = (text: string) =>
	text
		.toLowerCase()
		.replace(/[^a-z0-9]+/g, '-')
		.replace(/(^-|-$)/g, '');
