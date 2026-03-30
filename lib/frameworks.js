'use strict';

const { pick, shuffle } = require('./parser');

/**
 * Each framework has:
 *   - id: unique key
 *   - name: display name
 *   - emoji: icon
 *   - description: what it does
 *   - generate(ctx, platform): returns array of hook strings
 */

const frameworks = [
  {
    id: 'curiosity',
    name: 'CURIOSITY GAP',
    emoji: '🔮',
    description: '"What if [X] could [Y]?" — Opens a loop the reader must close',
    generate(ctx, platform) {
      const hooks = [
        `What if your ${ctx.industry} strategy could run on autopilot?`,
        `What if ${ctx.productName} could do in seconds what takes you hours?`,
        `What if one tool could replace your entire ${ctx.industry} stack?`,
        `What if you never had to worry about ${pick(ctx.painPoints)} again?`,
        `What if the secret to ${pick(ctx.actions)}ing ${ctx.industry} was already in your pocket?`,
      ];
      return hooks;
    }
  },
  {
    id: 'interrupt',
    name: 'PATTERN INTERRUPT',
    emoji: '🛑',
    description: '"Stop [doing X]. Start [doing Y]." — Breaks mental autopilot',
    generate(ctx, platform) {
      return [
        `Stop ${pick(ctx.oldWays)}. Start using ${ctx.productShort}.`,
        `Stop overthinking ${ctx.industry}. Start ${pick(ctx.actions)}ing results.`,
        `Stop wasting money on ${pick(ctx.oldWays)}. Start seeing ${pick(ctx.amounts.percentage)} better results.`,
        `Stop settling for ${pick(ctx.painPoints)}. Start demanding better.`,
        `Stop doing ${ctx.industry} the hard way. There's a smarter path.`,
      ];
    }
  },
  {
    id: 'authority',
    name: 'FEAR / AUTHORITY',
    emoji: '⚠️',
    description: '"The #1 mistake [audience] make with [topic]" — Positions you as the expert',
    generate(ctx, platform) {
      return [
        `The #1 mistake ${ctx.audience} make with ${ctx.industry}? ${pick(ctx.oldWays)}.`,
        `The biggest ${ctx.industry} mistake you're probably making right now.`,
        `${pick(ctx.amounts.percentage)} of ${ctx.audience} get this wrong about ${ctx.industry}.`,
        `The #1 reason your ${ctx.industry} strategy isn't working.`,
        `Every ${pick(ctx.audience.split(' '))} makes this mistake. Here's how to fix it.`,
      ];
    }
  },
  {
    id: 'story',
    name: 'STORY / CURIOSITY',
    emoji: '📖',
    description: '"I tried [X] for 30 days. Here\'s what happened." — Irresistible narrative hook',
    generate(ctx, platform) {
      return [
        `I tried ${ctx.productName} for 30 days. Here's what happened.`,
        `I replaced ${pick(ctx.oldWays)} with ${ctx.productShort}. The results were insane.`,
        `I spent ${pick(ctx.amounts.money)} on ${pick(ctx.oldWays)}. Then I found ${ctx.productShort}.`,
        `I went all-in on ${ctx.productShort} for a month. My ${ctx.industry} numbers tell the story.`,
        `What happened when I stopped ${pick(ctx.oldWays)} and switched to ${ctx.productShort}.`,
      ];
    }
  },
  {
    id: 'listicle',
    name: 'LISTICLE',
    emoji: '📋',
    description: '"[Number] [things] that [surprising outcome]" — Scannable, shareable',
    generate(ctx, platform) {
      const nums = shuffle([3, 5, 7, 9, 10, 12]);
      return [
        `${nums[0]} ${ctx.industry} hacks that actually work in 2026.`,
        `${nums[1]} things every ${pick(ctx.audience.split(' '))} should know about ${ctx.productShort}.`,
        `${nums[2]} reasons ${ctx.audience} are switching to ${ctx.productShort}.`,
        `${nums[3]} ${ctx.industry} mistakes costing you ${pick(ctx.amounts.money)} ${pick(ctx.amounts.timeFrame)}.`,
        `${nums[4]} ways ${ctx.productShort} beats ${pick(ctx.oldWays)}.`,
      ];
    }
  },
  {
    id: 'insider',
    name: 'INSIDER KNOWLEDGE',
    emoji: '🤫',
    description: '"Most [audience] don\'t know [secret]" — Makes the reader feel chosen',
    generate(ctx, platform) {
      return [
        `Most ${ctx.audience} don't know this about ${ctx.industry}. But the top 1% do.`,
        `The ${ctx.industry} secret that nobody's talking about.`,
        `What top ${ctx.audience} know about ${ctx.productShort} that you don't.`,
        `Most ${ctx.audience} have never heard of this ${ctx.industry} strategy.`,
        `The underground ${ctx.industry} playbook that ${pick(ctx.refs)} doesn't want you to see.`,
      ];
    }
  },
  {
    id: 'loss',
    name: 'LOSS AVERSION',
    emoji: '💸',
    description: '"You\'re losing [money/time] every time you [action]" — Fear of missing out on savings',
    generate(ctx, platform) {
      return [
        `You're losing ${ctx.amounts.money} ${ctx.amounts.timeFrame} by not using ${ctx.productShort}.`,
        `Every day without ${ctx.productShort} is costing you ${ctx.amounts.time}.`,
        `You're burning ${ctx.amounts.money}/month on ${pick(ctx.oldWays)} that ${ctx.productShort} does for free.`,
        `Still using ${pick(ctx.oldWays)}? That's ${ctx.amounts.money} down the drain ${ctx.amounts.timeFrame}.`,
        `The hidden cost of ignoring ${ctx.productShort}: ${ctx.amounts.money}+ in lost revenue.`,
      ];
    }
  },
  {
    id: 'social',
    name: 'SOCIAL PROOF',
    emoji: '🏆',
    description: '"[Famous brand] uses this strategy. Here\'s why." — Borrowed credibility',
    generate(ctx, platform) {
      return [
        `${pick(ctx.refs)} uses this ${ctx.industry} strategy. Here's why you should too.`,
        `The exact approach ${pick(ctx.refs)} used to ${pick(ctx.actions)} their ${ctx.industry}.`,
        `Why ${pick(ctx.refs)} switched to this ${ctx.industry} approach — and never looked back.`,
        `${pick(ctx.refs)}'s secret ${ctx.industry} weapon? Something like ${ctx.productShort}.`,
        `What ${pick(ctx.refs)} and ${pick(ctx.refs)} have in common: this ${ctx.industry} strategy.`,
      ];
    }
  },
  {
    id: 'urgency',
    name: 'URGENCY / FOMO',
    emoji: '⏰',
    description: '"In 2026, [old way] is dead. Here\'s what\'s replacing it." — Act now or fall behind',
    generate(ctx, platform) {
      return [
        `In 2026, ${pick(ctx.oldWays)} is dead. Here's what's replacing it.`,
        `${pick(ctx.oldWays)} won't exist in 2 years. ${ctx.productShort} is the future.`,
        `The ${ctx.industry} landscape just shifted. Are you keeping up?`,
        `If you're still using ${pick(ctx.oldWays)}, you're already behind.`,
        `The window for early adopters of ${ctx.productShort} is closing fast.`,
      ];
    }
  },
  {
    id: 'benefit',
    name: 'BENEFIT-PAIN',
    emoji: '✨',
    description: '"The [adjective] way to [desired outcome] without [pain point]" — Promise + relief',
    generate(ctx, platform) {
      return [
        `The fastest way to ${pick(ctx.actions)} your ${ctx.industry} without ${pick(ctx.painPoints)}.`,
        `The simplest way to ${pick(ctx.actions)} ${ctx.industry} results without ${pick(ctx.oldWays)}.`,
        `The smartest way to handle ${ctx.industry} without the ${pick(ctx.painPoints)}.`,
        `Finally: ${pick(ctx.actions)} your ${ctx.industry} without burning out.`,
        `Get ${pick(ctx.amounts.percentage)} better ${ctx.industry} results — without the ${pick(ctx.painPoints)}.`,
      ];
    }
  },
  {
    id: 'fear',
    name: 'FEAR',
    emoji: '🚨',
    description: '"Warning: [consequence] if you [action]" — Triggers protective instinct',
    generate(ctx, platform) {
      return [
        `Warning: your ${ctx.industry} competitors are using ${ctx.productShort}. Are you?`,
        `Warning: ${pick(ctx.painPoints)} will kill your ${ctx.industry} growth in 2026.`,
        `Warning: ignoring ${ctx.productShort} is the most expensive mistake in ${ctx.industry} right now.`,
        `Warning: ${pick(ctx.amounts.percentage)} of ${ctx.audience} will fail this year. Here's how to not be one of them.`,
        `Warning: if you're still doing ${pick(ctx.oldWays)}, read this immediately.`,
      ];
    }
  },
  {
    id: 'controversy',
    name: 'CONTROVERSY',
    emoji: '🔥',
    description: '"[Contrarian take] — and here\'s the proof" — Polarizes and engages',
    generate(ctx, platform) {
      return [
        `${pick(ctx.oldWays)} is a scam — and here's the proof.`,
        `Hot take: most ${ctx.industry} advice is wrong. Here's what actually works.`,
        `Unpopular opinion: ${ctx.audience} don't need ${pick(ctx.oldWays)}. They need ${ctx.productShort}.`,
        `Everyone's doing ${ctx.industry} wrong. Here's the uncomfortable truth.`,
        `${ctx.industry} "best practices" are holding you back. Fight me.`,
      ];
    }
  },
  {
    id: 'transformation',
    name: 'TRANSFORMATION',
    emoji: '🦋',
    description: '"How [person] went from [bad] to [good]" — Aspirational before/after',
    generate(ctx, platform) {
      return [
        `How one ${pick(ctx.audience.split(' '))} went from struggling with ${pick(ctx.painPoints)} to ${pick(ctx.actions)}ing ${ctx.industry}.`,
        `From ${pick(ctx.painPoints)} to ${pick(ctx.amounts.percentage)} growth: a ${ctx.productShort} story.`,
        `How ${ctx.productShort} transformed a failing ${ctx.industry} strategy into a money machine.`,
        `Before ${ctx.productShort}: ${pick(ctx.painPoints)}. After: ${pick(ctx.amounts.percentage)} growth.`,
        `From zero to ${pick(ctx.amounts.percentage)} — how ${ctx.productShort} changes ${ctx.industry}.`,
      ];
    }
  },
  {
    id: 'silverbullet',
    name: 'SILVER BULLET',
    emoji: '🎯',
    description: '"This one [thing] changed everything about [topic]" — Singular breakthrough',
    generate(ctx, platform) {
      return [
        `This one ${ctx.industry} trick changed everything for me.`,
        `One change. ${pick(ctx.amounts.percentage)} better results. Here's what I did.`,
        `The single biggest lever in ${ctx.industry} that nobody's pulling.`,
        `This one shift in ${ctx.industry} strategy changed everything.`,
        `I changed one thing about my ${ctx.industry} approach. ${pick(ctx.amounts.percentage)} improvement.`,
      ];
    }
  },
  {
    id: 'expose',
    name: 'EXPOSÉ',
    emoji: '🕵️',
    description: '"Nobody talks about [hidden truth] in [industry]" — Forbidden knowledge',
    generate(ctx, platform) {
      return [
        `Nobody talks about the dark side of ${ctx.industry}. Until now.`,
        `The ${ctx.industry} industry doesn't want you to know this.`,
        `The truth about ${ctx.industry} that ${pick(ctx.audience.split(' '))}s aren't ready to hear.`,
        `What ${ctx.industry} insiders know that you don't.`,
        `Nobody talks about how broken ${pick(ctx.oldWays)} really is.`,
      ];
    }
  },
  {
    id: 'aspirational',
    name: 'ASPIRATIONAL',
    emoji: '🌟',
    description: '"POV: You just [did desirable thing]" — Visualize the win',
    generate(ctx, platform) {
      return [
        `POV: You just ${pick(ctx.actions)}ed your entire ${ctx.industry} with one tool.`,
        `POV: You just saved ${ctx.amounts.time} this week on ${ctx.industry}.`,
        `POV: Your ${ctx.industry} runs itself while you sleep.`,
        `POV: You just got ${pick(ctx.amounts.percentage)} better ${ctx.industry} results. On autopilot.`,
        `POV: You just fired your ${pick(ctx.oldWays)} and nothing broke.`,
      ];
    }
  },
  {
    id: 'thread',
    name: 'THREAD HOOK',
    emoji: '🧵',
    description: '"🔥 [Bold claim]. Here\'s the breakdown:" — Thread-starter format',
    generate(ctx, platform) {
      const emojis = ['🔥', '🚀', '💡', '⚡', '🧠', '💰', '🎯', '🪝'];
      return [
        `${pick(emojis)} ${ctx.productShort} is about to change ${ctx.industry} forever. Here's the breakdown:`,
        `${pick(emojis)} I spent ${ctx.amounts.time} testing every ${ctx.industry} tool. The winner might surprise you.`,
        `${pick(emojis)} The ${ctx.industry} playbook for 2026 just dropped. Here's what you need to know:`,
        `${pick(emojis)} ${pick(ctx.amounts.percentage)} of ${ctx.audience} are doing ${ctx.industry} wrong. Here's the fix:`,
        `${pick(emojis)} Everything you know about ${ctx.industry} is about to change. Thread:`,
      ];
    }
  },
  {
    id: 'opportunity',
    name: 'OPPORTUNITY COST',
    emoji: '💎',
    description: '"If you\'re [audience] and you\'re not [doing X], you\'re leaving [value] on the table" — What they\'re missing',
    generate(ctx, platform) {
      return [
        `If you're in ${ctx.industry} and you're not using ${ctx.productShort}, you're leaving ${ctx.amounts.money} on the table.`,
        `If you're a ${pick(ctx.audience.split(' '))} and you haven't tried ${ctx.productShort}, you're behind.`,
        `${ctx.audience} who ignore ${ctx.productShort} are leaving ${pick(ctx.amounts.percentage)} growth on the table.`,
        `Not using ${ctx.productShort}? You're leaving your best ${ctx.industry} results on the table.`,
        `If you're still relying on ${pick(ctx.oldWays)}, you're missing out on ${pick(ctx.amounts.percentage)} gains.`,
      ];
    }
  },
];

function getFramework(id) {
  return frameworks.find(f => f.id === id);
}

function getFrameworkIds() {
  return frameworks.map(f => f.id);
}

function getAllFrameworks() {
  return frameworks;
}

function getFrameworksByIds(ids) {
  return frameworks.filter(f => ids.includes(f.id));
}

module.exports = { getAllFrameworks, getFramework, getFrameworkIds, getFrameworksByIds };
