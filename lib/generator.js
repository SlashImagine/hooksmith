'use strict';

const { parseInput, shuffle } = require('./parser');
const { getAllFrameworks, getFrameworksByIds } = require('./frameworks');

// Platform adjustments
const PLATFORM_CONFIG = {
  tiktok: {
    maxLength: 80,
    tone: 'punchy',
    style: (hook) => {
      // Shorten and make punchier
      let h = hook.replace(/\s+here's (what|why|how|the)[^.]*\./i, '.');
      h = h.replace(/\s+—[^.]*/, '.');
      if (h.length > 80) h = h.substring(0, 77) + '...';
      return h;
    }
  },
  twitter: {
    maxLength: 200,
    tone: 'sharp',
    style: (hook) => {
      if (hook.length > 200) return hook.substring(0, 197) + '...';
      return hook;
    }
  },
  linkedin: {
    maxLength: 300,
    tone: 'professional',
    style: (hook) => {
      // Make more professional
      return hook
        .replace(/Hot take:/i, 'Perspective:')
        .replace(/Fight me\./i, 'Let\'s discuss.')
        .replace(/insane/gi, 'remarkable')
        .replace(/scam/gi, 'inefficient')
        .replace(/crush/gi, 'achieve')
        .replace(/kill/gi, 'hinder');
    }
  },
  facebook: {
    maxLength: 250,
    tone: 'emotional',
    style: (hook) => {
      // Add emotional amplifiers
      const prefixes = ['Honestly, ', 'Real talk: ', 'I need to share this — ', 'This hit different: '];
      if (Math.random() > 0.6) {
        return prefixes[Math.floor(Math.random() * prefixes.length)] + hook.charAt(0).toLowerCase() + hook.slice(1);
      }
      return hook;
    }
  },
  default: {
    maxLength: 300,
    tone: 'balanced',
    style: (hook) => hook
  }
};

function generateHooks(input, options = {}) {
  const {
    frameworks: frameworkIds,
    count = 15,
    platform = 'default',
  } = options;

  const ctx = parseInput(input);
  const platformConfig = PLATFORM_CONFIG[platform] || PLATFORM_CONFIG.default;

  // Select frameworks
  let selectedFrameworks;
  if (frameworkIds && frameworkIds.length > 0) {
    selectedFrameworks = getFrameworksByIds(frameworkIds);
    if (selectedFrameworks.length === 0) {
      throw new Error(`No matching frameworks found. Use --list to see available frameworks.`);
    }
  } else {
    selectedFrameworks = getAllFrameworks();
  }

  // Generate hooks from each framework
  const allHooks = [];

  for (const framework of selectedFrameworks) {
    const raw = framework.generate(ctx, platform);
    const styled = raw.map(h => platformConfig.style(h));
    allHooks.push({
      framework,
      hooks: shuffle(styled),
    });
  }

  // Distribute count across frameworks
  const perFramework = Math.max(1, Math.floor(count / selectedFrameworks.length));
  const remainder = count - (perFramework * selectedFrameworks.length);

  const result = [];
  let hookNum = 1;

  for (let i = 0; i < allHooks.length; i++) {
    const { framework, hooks } = allHooks[i];
    const take = i < remainder ? perFramework + 1 : perFramework;
    const selected = hooks.slice(0, Math.min(take, hooks.length));

    if (selected.length > 0) {
      result.push({
        framework: {
          id: framework.id,
          name: framework.name,
          emoji: framework.emoji,
        },
        hooks: selected.map(h => ({
          number: hookNum++,
          text: h,
        })),
      });
    }

    if (hookNum > count) break;
  }

  return {
    input,
    platform,
    count: hookNum - 1,
    frameworkCount: result.length,
    groups: result,
    meta: {
      audience: ctx.audience,
      industry: ctx.industry,
      painPoints: ctx.painPoints,
    }
  };
}

module.exports = { generateHooks, PLATFORM_CONFIG };
