#!/usr/bin/env node
'use strict';

const { generateHooks } = require('../lib/generator');
const { getAllFrameworks, getFrameworkIds } = require('../lib/frameworks');
const { formatOutput, formatList, formatJson } = require('../lib/formatter');

// Parse args manually (zero deps)
const args = process.argv.slice(2);
const flags = {};
const positional = [];

for (let i = 0; i < args.length; i++) {
  const arg = args[i];
  if (arg === '--help' || arg === '-h') {
    flags.help = true;
  } else if (arg === '--version' || arg === '-v') {
    flags.version = true;
  } else if (arg === '--list' || arg === '-l') {
    flags.list = true;
  } else if (arg === '--json') {
    flags.json = true;
  } else if (arg === '--copy') {
    flags.copy = true;
  } else if (arg === '--frameworks' || arg === '-f') {
    flags.frameworks = (args[++i] || '').split(',').map(s => s.trim()).filter(Boolean);
  } else if (arg === '--count' || arg === '-c') {
    flags.count = parseInt(args[++i], 10) || 15;
  } else if (arg === '--platform' || arg === '-p') {
    flags.platform = args[++i];
  } else if (arg.startsWith('--frameworks=')) {
    flags.frameworks = arg.split('=')[1].split(',').map(s => s.trim()).filter(Boolean);
  } else if (arg.startsWith('--count=')) {
    flags.count = parseInt(arg.split('=')[1], 10) || 15;
  } else if (arg.startsWith('--platform=')) {
    flags.platform = arg.split('=')[1];
  } else if (!arg.startsWith('-')) {
    positional.push(arg);
  }
}

// Version
if (flags.version) {
  console.log('hooksmith v1.0.0');
  process.exit(0);
}

// Help
if (flags.help) {
  console.log(`
🪝 hooksmith — Forge scroll-stopping hooks for any product

USAGE
  hooksmith <product-description> [options]
  npx hooksmith "AI marketing tool for small businesses"

OPTIONS
  -h, --help                Show this help
  -v, --version             Show version
  -l, --list                List all available frameworks
  -f, --frameworks <ids>    Comma-separated framework IDs (e.g. curiosity,fear,story)
  -c, --count <number>      Number of hooks to generate (default: 15)
  -p, --platform <name>     Optimize for platform: tiktok, twitter, linkedin, facebook
      --json                Output as JSON
      --copy                Copy the first hook to clipboard

EXAMPLES
  hooksmith "AI marketing tool for small businesses"
  hooksmith "premium coffee brand" --frameworks curiosity,fear,story
  hooksmith "SaaS project management" --count 20
  hooksmith "fitness app" --platform tiktok
  hooksmith "B2B software" --platform linkedin
  hooksmith --list
`);
  process.exit(0);
}

// List frameworks
if (flags.list) {
  console.log(formatList(getAllFrameworks()));
  process.exit(0);
}

// Require input
const input = positional.join(' ');
if (!input) {
  console.error('\x1b[31mError: Please provide a product description.\x1b[0m');
  console.error('\x1b[2mUsage: hooksmith "your product description"\x1b[0m');
  console.error('\x1b[2mRun hooksmith --help for more options.\x1b[0m');
  process.exit(1);
}

// Validate frameworks
if (flags.frameworks) {
  const valid = getFrameworkIds();
  const invalid = flags.frameworks.filter(f => !valid.includes(f));
  if (invalid.length > 0) {
    console.error(`\x1b[31mError: Unknown framework(s): ${invalid.join(', ')}\x1b[0m`);
    console.error(`\x1b[2mRun hooksmith --list to see available frameworks.\x1b[0m`);
    process.exit(1);
  }
}

// Validate platform
if (flags.platform) {
  const validPlatforms = ['tiktok', 'twitter', 'linkedin', 'facebook'];
  if (!validPlatforms.includes(flags.platform)) {
    console.error(`\x1b[31mError: Unknown platform "${flags.platform}"\x1b[0m`);
    console.error(`\x1b[2mValid platforms: ${validPlatforms.join(', ')}\x1b[0m`);
    process.exit(1);
  }
}

// Generate
try {
  const result = generateHooks(input, {
    frameworks: flags.frameworks,
    count: flags.count || 15,
    platform: flags.platform || 'default',
  });

  if (flags.json) {
    console.log(formatJson(result));
  } else {
    console.log(formatOutput(result));
  }

  // Copy to clipboard
  if (flags.copy && result.groups.length > 0 && result.groups[0].hooks.length > 0) {
    const bestHook = result.groups[0].hooks[0].text;
    try {
      const { execSync } = require('child_process');
      if (process.platform === 'darwin') {
        execSync(`echo ${JSON.stringify(bestHook)} | pbcopy`);
      } else if (process.platform === 'linux') {
        execSync(`echo ${JSON.stringify(bestHook)} | xclip -selection clipboard 2>/dev/null || echo ${JSON.stringify(bestHook)} | xsel --clipboard 2>/dev/null`);
      }
      console.log('\x1b[32m✓ First hook copied to clipboard\x1b[0m');
    } catch {
      console.error('\x1b[33m⚠ Could not copy to clipboard (xclip/xsel/pbcopy not available)\x1b[0m');
    }
  }
} catch (err) {
  console.error(`\x1b[31mError: ${err.message}\x1b[0m`);
  process.exit(1);
}
