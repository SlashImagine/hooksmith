'use strict';

// Common stop words to filter out
const STOP_WORDS = new Set([
  'a', 'an', 'the', 'and', 'or', 'but', 'in', 'on', 'at', 'to', 'for',
  'of', 'with', 'by', 'from', 'is', 'are', 'was', 'were', 'be', 'been',
  'being', 'have', 'has', 'had', 'do', 'does', 'did', 'will', 'would',
  'could', 'should', 'may', 'might', 'shall', 'can', 'need', 'dare',
  'ought', 'used', 'it', 'its', 'my', 'your', 'his', 'her', 'our',
  'their', 'this', 'that', 'these', 'those', 'i', 'you', 'he', 'she',
  'we', 'they', 'me', 'him', 'us', 'them', 'what', 'which', 'who',
  'whom', 'whose', 'where', 'when', 'how', 'not', 'no', 'nor', 'as',
  'if', 'then', 'than', 'too', 'very', 'just', 'about', 'above',
  'after', 'again', 'all', 'also', 'any', 'because', 'before',
  'between', 'both', 'each', 'few', 'more', 'most', 'other', 'some',
  'such', 'through', 'until', 'while', 'so'
]);

// Industry/audience mapping
const INDUSTRY_MAP = {
  'saas': { audience: 'founders', industry: 'SaaS', painPoints: ['churn', 'onboarding', 'scaling'] },
  'software': { audience: 'developers', industry: 'tech', painPoints: ['bugs', 'complexity', 'deadlines'] },
  'ai': { audience: 'teams', industry: 'AI', painPoints: ['accuracy', 'cost', 'integration'] },
  'marketing': { audience: 'marketers', industry: 'marketing', painPoints: ['low ROI', 'ad fatigue', 'content creation'] },
  'fitness': { audience: 'fitness enthusiasts', industry: 'fitness', painPoints: ['plateaus', 'motivation', 'time'] },
  'health': { audience: 'health-conscious consumers', industry: 'health', painPoints: ['misinformation', 'cost', 'access'] },
  'finance': { audience: 'investors', industry: 'finance', painPoints: ['risk', 'fees', 'complexity'] },
  'crypto': { audience: 'crypto traders', industry: 'crypto', painPoints: ['volatility', 'security', 'regulation'] },
  'ecommerce': { audience: 'online sellers', industry: 'e-commerce', painPoints: ['conversion', 'shipping', 'returns'] },
  'education': { audience: 'learners', industry: 'education', painPoints: ['engagement', 'retention', 'cost'] },
  'food': { audience: 'food lovers', industry: 'food & beverage', painPoints: ['quality', 'freshness', 'price'] },
  'coffee': { audience: 'coffee lovers', industry: 'coffee', painPoints: ['bitter taste', 'inconsistency', 'price'] },
  'fashion': { audience: 'style-conscious shoppers', industry: 'fashion', painPoints: ['fit', 'sustainability', 'price'] },
  'travel': { audience: 'travelers', industry: 'travel', painPoints: ['planning', 'cost', 'booking hassle'] },
  'real estate': { audience: 'homebuyers', industry: 'real estate', painPoints: ['pricing', 'paperwork', 'timing'] },
  'b2b': { audience: 'decision-makers', industry: 'B2B', painPoints: ['long sales cycles', 'ROI proof', 'integration'] },
  'startup': { audience: 'startup founders', industry: 'startups', painPoints: ['funding', 'growth', 'hiring'] },
  'design': { audience: 'designers', industry: 'design', painPoints: ['client feedback', 'iteration', 'tools'] },
  'productivity': { audience: 'professionals', industry: 'productivity', painPoints: ['distractions', 'overwhelm', 'tools fatigue'] },
  'gaming': { audience: 'gamers', industry: 'gaming', painPoints: ['lag', 'grinding', 'pay-to-win'] },
  'music': { audience: 'musicians', industry: 'music', painPoints: ['distribution', 'discovery', 'monetization'] },
  'video': { audience: 'creators', industry: 'video', painPoints: ['editing time', 'reach', 'monetization'] },
  'social media': { audience: 'creators', industry: 'social media', painPoints: ['algorithm changes', 'engagement', 'burnout'] },
  'app': { audience: 'users', industry: 'mobile', painPoints: ['battery drain', 'storage', 'notifications'] },
  'project management': { audience: 'project managers', industry: 'project management', painPoints: ['missed deadlines', 'scope creep', 'communication gaps'] },
  'analytics': { audience: 'data teams', industry: 'analytics', painPoints: ['data silos', 'slow queries', 'visualization'] },
  'security': { audience: 'IT teams', industry: 'cybersecurity', painPoints: ['breaches', 'compliance', 'complexity'] },
  'hr': { audience: 'HR leaders', industry: 'HR', painPoints: ['retention', 'hiring', 'culture'] },
  'crm': { audience: 'sales teams', industry: 'CRM', painPoints: ['data entry', 'follow-ups', 'pipeline visibility'] },
};

// Benefit keywords
const BENEFIT_WORDS = [
  'fast', 'quick', 'easy', 'simple', 'powerful', 'smart', 'automated',
  'free', 'affordable', 'premium', 'luxury', 'organic', 'natural',
  'innovative', 'modern', 'advanced', 'secure', 'reliable', 'scalable',
  'personalized', 'custom', 'instant', 'seamless', 'beautiful',
  'efficient', 'sustainable', 'ethical', 'handcrafted', 'artisan',
  'professional', 'enterprise', 'lightweight', 'minimalist', 'bold',
  'creative', 'intelligent', 'revolutionary', 'disruptive', 'fresh',
  'clean', 'smooth', 'sleek', 'robust', 'flexible', 'intuitive'
];

// Action verbs for hooks
const ACTION_VERBS = [
  'build', 'create', 'launch', 'grow', 'scale', 'automate', 'optimize',
  'transform', 'revolutionize', 'simplify', 'streamline', 'accelerate',
  'boost', 'amplify', 'unlock', 'discover', 'master', 'dominate',
  'crush', 'nail', 'supercharge', 'skyrocket', 'maximize',
  'monetize', 'convert', 'engage', 'retain', 'delight', 'empower'
];

// Famous brands/people for social proof
const FAMOUS_REFS = [
  'Apple', 'Tesla', 'Nike', 'Amazon', 'Google', 'Spotify',
  'Netflix', 'Airbnb', 'Stripe', 'Shopify', 'HubSpot', 'Notion',
  'Figma', 'Linear', 'Vercel', 'Y Combinator', 'OpenAI'
];

function parseInput(input) {
  const lower = input.toLowerCase();
  const words = lower.split(/\s+/).filter(w => w.length > 1);
  const contentWords = words.filter(w => !STOP_WORDS.has(w));

  // Extract nouns (content words that aren't obvious adjectives)
  const adjectives = contentWords.filter(w => BENEFIT_WORDS.includes(w));
  const nouns = contentWords.filter(w => !BENEFIT_WORDS.includes(w));

  // Detect industry
  let detectedIndustry = null;
  for (const [key, val] of Object.entries(INDUSTRY_MAP)) {
    if (lower.includes(key)) {
      detectedIndustry = val;
      break;
    }
  }

  // Fallback industry detection from nouns
  if (!detectedIndustry) {
    for (const noun of nouns) {
      if (INDUSTRY_MAP[noun]) {
        detectedIndustry = INDUSTRY_MAP[noun];
        break;
      }
    }
  }

  // Default fallback
  if (!detectedIndustry) {
    detectedIndustry = {
      audience: 'people',
      industry: nouns.slice(0, 2).join(' ') || 'this space',
      painPoints: ['wasted time', 'high costs', 'complexity']
    };
  }

  // Extract benefits from adjectives
  const benefits = adjectives.length > 0
    ? adjectives.map(a => a + ' ' + (nouns[0] || 'results'))
    : [`better ${nouns[0] || 'results'}`, `smarter ${nouns[1] || 'approach'}`];

  // Build product short name
  const productShort = nouns.slice(0, 3).join(' ') || input.slice(0, 30);
  const productName = input.length > 40 ? productShort : input;

  // Pick relevant actions
  const actions = shuffle(ACTION_VERBS).slice(0, 5);

  // Pick famous refs
  const refs = shuffle(FAMOUS_REFS).slice(0, 3);

  // Generate competing/old ways
  const oldWays = [
    'manual processes', 'spreadsheets', 'hiring agencies',
    'doing it yourself', 'legacy tools', 'guesswork',
    'trial and error', 'expensive consultants', 'outdated methods'
  ];

  // Generate money/time/value amounts
  const amounts = {
    money: pick(['$500', '$1,000', '$2,000', '$3,000', '$5,000', '$10,000']),
    time: pick(['10 hours', '20 hours', '40 hours', '100 hours']),
    timeFrame: pick(['every week', 'every month', 'every quarter', 'per year']),
    percentage: pick(['30%', '50%', '67%', '80%', '90%', '2x', '3x', '5x', '10x']),
  };

  return {
    raw: input,
    productName,
    productShort,
    nouns,
    adjectives,
    audience: detectedIndustry.audience,
    industry: detectedIndustry.industry,
    painPoints: detectedIndustry.painPoints,
    benefits,
    actions,
    refs,
    oldWays: shuffle(oldWays),
    amounts,
  };
}

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

module.exports = { parseInput, pick, shuffle, FAMOUS_REFS, ACTION_VERBS, BENEFIT_WORDS };
