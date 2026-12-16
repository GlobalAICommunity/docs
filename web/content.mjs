export const site = {
  name: 'Global AI Handbook',
  origin: 'https://docs.globalai.community',
  repository: 'https://github.com/GlobalAICommunity/docs',
};

export const sections = [
  { id: 'chapters', title: 'Chapters', label: 'Run a chapter', path: 'chapter-playbook/index.md' },
  { id: 'events', title: 'Events', label: 'Organize an event', path: 'events.md' },
  { id: 'brand', title: 'Brand', label: 'Brand & design', path: 'branding/index.md' },
  { id: 'partners', title: 'Partners', label: 'Partner with us', path: 'partnerships/overview.md' },
  { id: 'updates', title: 'Updates', label: 'Updates & archive', path: 'updates/index.md' },
];

export const directories = {
  'chapter-playbook': 'chapters',
  'chapter-benefits': 'chapters',
  'organisers-101': 'events',
  'agentcon': 'events',
  'global-ai-conference': 'events',
  'agentcamp': 'events',
  'global-ai-bootcamp': 'events',
  'agentic-nights': 'events',
  'construct': 'events',
  'global-ai-connect': 'events',
  'ignite-localhost': 'events',
  'build': 'updates',
  'branding': 'brand',
  'partnerships': 'partners',
  'chapter-leads-meeting': 'updates',
  'resources': 'chapters',
  'updates': 'updates',
};

const rootSections = {
  'new-chapter.md': 'chapters',
  'event-format.md': 'events',
  'conference.md': 'events',
  'events.md': 'events',
  'agentic-nights.md': 'events',
  'global-ai-connect.md': 'events',
  'global-ai-on-tour.md': 'events',
  'construct.md': 'events',
  'hq-organized-events.md': 'events',
  'partner-led-events.md': 'events',
  'ignite-localhost.md': 'events',
  'ai-community-day.md': 'updates',
  'event-photography-checklist.md': 'chapters',
  'platform-event-management.md': 'chapters',
  'presentations.md': 'chapters',
  'workshops.md': 'chapters',
};

export const navigation = {
  chapters: [
    ['Get started', ['chapter-playbook/index.md', 'new-chapter.md', 'chapter-playbook/onboarding.md']],
    ['Run your chapter', ['chapter-playbook/requirements.md', 'chapter-playbook/code-of-conduct.md', 'chapter-playbook/discord.md', 'chapter-playbook/linkedin.md', 'chapter-playbook/advisory-board.md']],
    ['Tools & benefits', ['chapter-benefits/index.md', 'chapter-benefits/azure.md', 'chapter-benefits/azure-client.md']],
    ['Content & creative', ['resources/index.md', 'workshops.md', 'presentations.md', 'branding/index.md', 'event-photography-checklist.md']],
    ['Useful next steps', ['organisers-101/index.md', 'platform-event-management.md']],
  ],
  events: [
    ['Overview', ['events.md', 'event-format.md']],
    ['Seasonal events', ['global-ai-on-tour.md', 'agentic-nights.md', 'global-ai-bootcamp/index.md', 'global-ai-connect.md', 'construct.md']],
    ['Year-round events', ['global-ai-conference/index.md', 'conference.md', 'hq-organized-events.md', 'agentcon/index.md']],
    ['Partner opportunities', ['partner-led-events.md', 'ignite-localhost.md']],
    ['Organizer guide', ['organisers-101/index.md', 'platform-event-management.md', 'event-photography-checklist.md']],
    ['Global AI Nights guide', ['agentic-nights/formats.md', 'agentic-nights/learning-and-speakers.md', 'agentic-nights/promotion.md', 'agentic-nights/checklist.md']],
    ['Global AI Bootcamp guide', ['global-ai-bootcamp/register.md', 'global-ai-bootcamp/checklist.md', 'global-ai-bootcamp/faq.md']],
    ['Global AI Connect guide', ['global-ai-connect/formats.md', 'global-ai-connect/checklist.md']],
    ['Global AI Construct guide', ['construct/format.md', 'construct/checklist.md']],
    ['Community Connect guide', ['global-ai-conference/eligibility-and-roles.md', 'global-ai-conference/application-and-timeline.md', 'global-ai-conference/call-for-speaker-content.md', 'global-ai-conference/venue-logistics.md', 'global-ai-conference/marketing-branding.md', 'global-ai-conference/post-event.md']],
  ],
  partners: [
    ['Work with us', ['partnerships/overview.md', 'partnerships/community-partner.md', 'partnerships/partner.md', 'partnerships/strategic-partner.md']],
    ['Sponsorship & content', ['partnerships/newsletter.md']],
  ],
  updates: [
    ['Community updates', ['updates/index.md', 'chapter-leads-meeting/index.md', 'chapter-leads-meeting/december-2026.md', 'chapter-leads-meeting/november-2026.md', 'chapter-leads-meeting/october-2026.md', 'chapter-leads-meeting/august-2026.md', 'chapter-leads-meeting/july-2026.md', 'chapter-leads-meeting/june-2026.md', 'chapter-leads-meeting/april-2026.md', 'chapter-leads-meeting/march-2026.md', 'chapter-leads-meeting/february-2026.md', 'chapter-leads-meeting/january-2026.md', 'chapter-leads-meeting/december-2025.md', 'chapter-leads-meeting/november-2025.md']],
    ['Previous programs', ['agentcamp/register.md', 'agentcamp/content.md', 'agentcamp/branding.md', 'agentcamp/faq.md', 'agentcamp/benefits.md', 'build/organize.md', 'build/content.md', 'build/register.md', 'build/branding.md', 'build/reimbursement.md', 'ai-community-day.md']],
    ['Previous tools', ['chapter-benefits/meetup.md']],
  ],
};

// Event guides: an overview page and its chapter pages, in reading order. Drives breadcrumbs and chapter navigation.
export const guides = {
  'agentic-nights.md': ['agentic-nights/formats.md', 'agentic-nights/learning-and-speakers.md', 'agentic-nights/promotion.md', 'agentic-nights/checklist.md'],
  'global-ai-bootcamp/index.md': ['global-ai-bootcamp/register.md', 'global-ai-bootcamp/checklist.md', 'global-ai-bootcamp/faq.md'],
  'global-ai-connect.md': ['global-ai-connect/formats.md', 'global-ai-connect/checklist.md'],
  'construct.md': ['construct/format.md', 'construct/checklist.md'],
  'ignite-localhost.md': [
    'ignite-localhost/create-event.md',
    'ignite-localhost/content-and-labs.md',
    'ignite-localhost/content-packs.md',
    'ignite-localhost/host-readiness.md',
    'ignite-localhost/digital-assets.md',
    'ignite-localhost/banner-generator.md',
    'ignite-localhost/reimbursement.md',
    'ignite-localhost/reporting.md',
    'ignite-localhost/faq.md',
    'ignite-localhost/organizer-support.md',
  ],
  'global-ai-conference/index.md': ['global-ai-conference/eligibility-and-roles.md', 'global-ai-conference/application-and-timeline.md', 'global-ai-conference/call-for-speaker-content.md', 'global-ai-conference/venue-logistics.md', 'global-ai-conference/marketing-branding.md', 'global-ai-conference/post-event.md'],
};

const guideParents = Object.fromEntries(Object.entries(guides).flatMap(([parent, children]) => children.map(child => [child, parent])));

const bootcampReview = ['The Global AI Bootcamp 2027 dates on this page are placeholders that HQ has not confirmed yet.'];

// These are editorial review flags, not replacements for the policies they describe.
export const overrides = {
  'chapter-playbook/index.md': { headingAliases: { 'chapter-playbook': 'run-a-chapter', 'quick-reference': 'what-do-you-need-to-do' } },
  // Sections moved to chapter pages; old links to these anchors are forwarded in the browser.
  'agentic-nights.md': { movedAnchors: { 'choose-your-format': 'agentic-nights/formats.md#choose-your-format', 'option-a-hands-on-night': 'agentic-nights/formats.md#option-a-hands-on-night', 'option-b-talks-and-community-night': 'agentic-nights/formats.md#option-b-talks-and-community-night', 'activity-ideas': 'agentic-nights/formats.md#activity-ideas', 'learning-resource-agent-framework-101': 'agentic-nights/learning-and-speakers.md#learning-resource-agent-framework-101', 'speaker-kit': 'agentic-nights/learning-and-speakers.md#speaker-kit', 'hashtags-and-social-sharing': 'agentic-nights/promotion.md#hashtags-and-social-sharing', 'event-description': 'agentic-nights/promotion.md#event-description', 'setup-email-for-option-a': 'agentic-nights/promotion.md#setup-email-for-option-a', 'organizer-checklist': 'agentic-nights/checklist.md', 'organizing-your-event': 'agentic-nights/checklist.md' } },
  'construct.md': { movedAnchors: { 'event-format-2-hours': 'construct/format.md#event-format-2-hours', 'ready-to-use-labs': 'construct/format.md#ready-to-use-labs', 'suggested-challenge-themes': 'construct/format.md#suggested-challenge-themes', 'what-you-need': 'construct/format.md#what-you-need', 'organizer-checklist': 'construct/checklist.md' } },
  'branding/index.md': { headingAliases: { 'typography-specifications': 'typography', 'primary-colors': 'colors', 'accent-colors': 'colors', 'gray-scale': 'colors', 'color-usage-guidelines': 'accessibility' } },
  'new-chapter.md': {
    summary: 'Eligibility, responsibilities, and the application process for a new local chapter.',
    headingAliases: {
      'guidelines-for-starting-your-chapter': 'what-a-chapter-is',
      'benefits-for-chapters': 'what-you-get',
      'role-and-responsibilities-of-the-chapter-lead': 'what-you-commit-to',
      '1-be-an-active-chapter': 'what-you-commit-to',
      '2-work-together': 'what-you-commit-to',
      '3-be-part-of-the-global-community': 'what-you-commit-to',
      '4-be-inclusive-to-everyone': 'what-you-commit-to',
      '5-create-a-safe-place': 'what-you-commit-to',
      '6-be-the-brand': 'what-you-commit-to',
      '7-be-authentic': 'what-you-commit-to',
      'process-overview': 'how-to-apply',
    },
  },
  'chapter-playbook/onboarding.md': {
    headingAliases: { 'step-by-step-process': 'eligibility', 'meetup-group': 'events-on-the-global-ai-community-platform' },
  },
  'chapter-playbook/requirements.md': { review: ['The escalation process at the end of this page is a proposal, not an approved policy.'] },
  'chapter-playbook/offboarding.md': { status: 'draft' },
  'chapter-playbook/transferring.md': { status: 'draft' },
  'chapter-playbook/code-of-conduct.md': { review: ['The linked chapter offboarding process is still a draft. The official Code of Conduct remains the authoritative reference.'] },
  'chapter-benefits/meetup.md': { status: 'archived', section: 'updates', title: 'Meetup retirement notice' },
  'platform-event-management.md': { summary: 'Create, publish, and run a chapter event on the platform: registration, agenda, attendee messages, check-in, and the event report.' },
  'ignite-localhost.md': { guideTitle: 'Ignite //localhost', headingAliases: { 'from-application-to-reporting': 'tl-dr-for-hosts' } },
  'ignite-localhost/create-event.md': { navTitle: 'Create your event' },
  'ignite-localhost/content-and-labs.md': { navTitle: 'Official content and labs' },
  'ignite-localhost/content-packs.md': { navTitle: 'Content packs' },
  'ignite-localhost/host-readiness.md': { navTitle: 'Host readiness' },
  'ignite-localhost/digital-assets.md': { navTitle: 'Digital assets' },
  'ignite-localhost/banner-generator.md': { navTitle: 'Banner generator' },
  'ignite-localhost/organizer-support.md': { navTitle: 'Organizer support' },
  'ignite-localhost/faq.md': { navTitle: 'FAQ' },
  'ignite-localhost/reimbursement.md': { navTitle: 'Reimbursement' },
  'ignite-localhost/reporting.md': { navTitle: 'Event reporting' },
  'partnerships/overview.md': {
    navTitle: 'Explore partnerships',
    headingAliases: {
      'why-partner-with-the-global-ai-community': 'good-partnerships-start-with-something-worth-sharing',
      'partnership-levels': 'find-your-fit',
      'our-community-ecosystem': 'local-connections-more-ways-to-contribute',
      'expose-your-products-and-services': 'give-people-the-tools-to-try-an-idea',
      'agentcon-2027-sponsorship': 'global-ai-conference-2027-sponsorship',
    },
  },
  'partnerships/newsletter.md': {
    headingAliases: {
      'partner-opportunities': 'bring-something-readers-will-use',
      privacy: 'readers-trust-comes-first',
    },
  },
  'partnerships/partnership-proposal.md': { summary: 'A specific partnership proposal, not the standard public partnership terms.' },
  'conference.md': { summary: 'The HQ-run conference series for developers building with AI agents, previously known as AgentCon.' },
  'agentcon/index.md': { navTitle: 'AgentCon announcement', summary: 'AgentCon is discontinued and continues as the Global AI Conference. AgentCon Singapore is the final AgentCon event.' },
  'events.md': { navTitle: 'Events overview' },
  'event-format.md': { navTitle: 'Event calendar & formats', headingAliases: { 'global-ai-conference': 'global-ai-community-connect' } },
  'hq-organized-events.md': { headingAliases: { agentcon: 'global-ai-conference' } },
  'global-ai-conference/index.md': {
    navTitle: 'Global AI Community Connect',
    summary: 'The open, chapter-organized conference format previously called the Global AI Conference.',
    headingAliases: { 'the-global-ai-conference-organizer-guide': 'global-ai-community-connect-organizer-guide' },
  },
  'global-ai-conference/call-for-speaker-content.md': {
    navTitle: 'Call for speakers template',
    headingAliases: { 'global-ai-conference-call-for-speakers-cfs-page': 'global-ai-community-connect-call-for-speakers-cfs-page' },
  },
  'global-ai-connect.md': { movedAnchors: { 'suggested-formats': 'global-ai-connect/formats.md', 'organizer-flow': 'global-ai-connect/checklist.md' } },
  'agentcamp/index.md': { movedAnchors: { 'organize-a-bootcamp': 'global-ai-bootcamp/checklist.md', 'key-details': 'global-ai-bootcamp/index.md#key-dates' }, summary: 'Global AI Bootcamp 2027 has moved to its own page. AgentCamp 2026 materials are archived.' },
  'global-ai-bootcamp/index.md': { guideTitle: 'Global AI Bootcamp', review: bootcampReview },
  'global-ai-bootcamp/register.md': { navTitle: 'Register your event', review: bootcampReview },
  'global-ai-bootcamp/checklist.md': { navTitle: 'Organizer checklist', review: bootcampReview },
  'global-ai-bootcamp/faq.md': { navTitle: 'FAQ', review: bootcampReview },
  'agentcamp/register.md': { title: 'AgentCamp 2026 · registration' },
  'agentcamp/content.md': { title: 'AgentCamp 2026 · workshops & talks' },
  'agentcamp/branding.md': { title: 'AgentCamp 2026 · branding' },
  'agentcamp/faq.md': { title: 'AgentCamp 2026 · FAQ' },
  'agentcamp/benefits.md': { title: 'AgentCamp 2026 · benefits' },
  'build/organize.md': { title: 'Build //localhost 2026 · organizer guide' },
  'build/register.md': { title: 'Build //localhost 2026 · registration' },
  'build/content.md': { title: 'Build //localhost 2026 · content' },
  'build/branding.md': { title: 'Build //localhost 2026 · branding' },
  'build/reimbursement.md': { title: 'Build //localhost 2026 · reimbursement' },
  'ai-community-day.md': { status: 'archived', review: ['The original program date range is ambiguous. These instructions are retained for reference, not as a current event offer.'] },
  'presentations.md': { summary: 'Archived 2025 Bootcamp and AI Tour presentation decks, kept for reference.', review: ['All linked repositories are archived (verified 30 November 2026). Treat these decks as reference material and check every demo before delivery.'] },
  'workshops.md': { summary: 'Archived 2025 Bootcamp workshops with duration, skill level, and Azure requirements.', review: ['These 2025 Bootcamp workshops are archived and their hosted sites are offline (verified 30 November 2026). Test every step against current services before using them at an event.'] },
};

const conferenceSite = 'https://globalaiconference.city/';

// Removed pages keep their URLs as redirects. Targets are handbook paths or external URLs.
export const redirects = {
  'agentcon/events.md': conferenceSite,
  'agentcon/sponsors.md': `${conferenceSite}sponsor.html`,
  'partnerships/agentcon-sponsorship.md': `${conferenceSite}sponsor.html`,
  'streamyard.md': 'chapter-benefits/index.md',
  'agentcamp/checklist.md': 'global-ai-bootcamp/checklist.md',
  'chapter-benefits/canva.md': 'chapter-benefits/index.md',
  ...Object.fromEntries(['appendices', 'application-and-approval-process', 'core-requirments', 'day-of-event-playbook',
    'eligibility-and-roles', 'event-overview', 'marketing-promotion-branding', 'planning-timeline', 'post-event tasks', 'venue-logistics']
    .map(name => [`agentcon/${name}.md`, 'conference.md'])),
};

export function metadataFor(path) {
  const directory = path.split('/')[0];
  const section = path === 'index.md' ? null : directories[directory] ?? rootSections[path];
  if (section === undefined) throw new Error(`Assign a section to ${path} in web/content.mjs.`);
  let status = 'current';
  if (directory === 'build' || (directory === 'agentcamp' && path !== 'agentcamp/index.md')) status = 'archived';
  if (directory === 'chapter-leads-meeting' && path !== 'chapter-leads-meeting/index.md') status = 'historical';
  return { section, status, review: [], parent: guideParents[path], ...overrides[path], ...(status === 'archived' ? { section: 'updates' } : {}) };
}

export function pathToUrl(path) {
  return '/' + path.replace(/(^|\/)index\.md$/, '$1').replace(/\.md$/, '.html')
    .split('/').map(encodeURIComponent).join('/');
}
