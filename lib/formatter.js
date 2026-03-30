'use strict';

// ANSI color codes (no deps needed)
const c = {
  reset: '\x1b[0m',
  bold: '\x1b[1m',
  dim: '\x1b[2m',
  cyan: '\x1b[36m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  magenta: '\x1b[35m',
  red: '\x1b[31m',
  white: '\x1b[37m',
  gray: '\x1b[90m',
  bgCyan: '\x1b[46m',
  bgMagenta: '\x1b[45m',
};

// Framework color rotation
const FRAMEWORK_COLORS = [
  c.cyan, c.green, c.yellow, c.magenta, c.red, c.white,
];

function formatOutput(result) {
  const lines = [];
  const inputDisplay = result.input.length > 50
    ? result.input.substring(0, 47) + '...'
    : result.input;

  // Header
  lines.push('');
  lines.push(`${c.bold}🪝 hooksmith${c.reset} ${c.dim}— ${result.count} hooks for "${inputDisplay}"${c.reset}`);

  if (result.platform !== 'default') {
    lines.push(`${c.dim}   Platform: ${result.platform} · Tone optimized${c.reset}`);
  }

  lines.push('');

  // Groups
  result.groups.forEach((group, gi) => {
    const color = FRAMEWORK_COLORS[gi % FRAMEWORK_COLORS.length];

    // Framework header
    lines.push(`${color}${c.bold}━━━ ${group.framework.emoji} ${group.framework.name} ━━━${c.reset}`);

    // Hooks
    group.hooks.forEach(hook => {
      const num = String(hook.number).padStart(2, ' ');
      lines.push(`${c.dim}${num}.${c.reset} ${hook.text}`);
    });

    lines.push('');
  });

  // Footer
  lines.push(`${c.dim}── ${result.frameworkCount} frameworks · ${result.count} hooks · hooksmith v1.0.0 ──${c.reset}`);
  lines.push('');

  return lines.join('\n');
}

function formatList(frameworks) {
  const lines = [];
  lines.push('');
  lines.push(`${c.bold}🪝 hooksmith${c.reset} ${c.dim}— available frameworks${c.reset}`);
  lines.push('');

  frameworks.forEach((f, i) => {
    const color = FRAMEWORK_COLORS[i % FRAMEWORK_COLORS.length];
    lines.push(`  ${color}${f.emoji} ${c.bold}${f.id.padEnd(15)}${c.reset} ${f.description}`);
  });

  lines.push('');
  lines.push(`${c.dim}Use --frameworks id1,id2,id3 to select specific frameworks${c.reset}`);
  lines.push('');

  return lines.join('\n');
}

function formatJson(result) {
  return JSON.stringify(result, null, 2);
}

module.exports = { formatOutput, formatList, formatJson };
