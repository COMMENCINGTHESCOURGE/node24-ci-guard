# node24-ci-guard

[![Version](https://img.shields.io/badge/version-0.1.0--alpha-blue)]()
[![License](https://img.shields.io/badge/license-MIT-green)]()
[![Node](https://img.shields.io/badge/node-%3E%3D20-blue)]()

> Guards CI pipelines against the Node.js 20 deprecation (June 2026) by installing a self-healing Node 24 workflow.

## Overview

`node24-ci-guard` is a CLI tool and GitHub Action that drops a framework-aware CI workflow into any repository. The generated workflow automatically selects the correct build strategy (Next.js, Vite, NestJS, or generic) and enforces Node 24 across all jobs.

**Preserves:** existing CI structure, framework configuration, package manager lockfiles.

**Sacrifices:** support for EOL Node.js versions, handwritten CI boilerplate.

## Installation

```bash
npm install -g node24-ci-guard
```

Or use the GitHub Action directly:

```yaml
- uses: COMMENCINGTHESCOURGE/node24-ci-guard@v0.1
  with:
    node-version: '24'
```

## Usage

### CLI

```bash
# Install a Node 24 CI workflow into the current repo
node24-ci-guard install

# Install into a specific repo directory
node24-ci-guard install --dir /path/to/repo
```

### GitHub Action

Add to `.github/workflows/ci.yml`:

```yaml
name: Node 24 CI
on: [push, pull_request]
jobs:
  guard:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - uses: COMMENCINGTHESCOURGE/node24-ci-guard@v0.1
        with:
          node-version: '24'
          working-directory: '.'
          skip-build: false
```

## API

```ts
import { Node24CiGuard } from 'node24-ci-guard';

const guard = new Node24CiGuard();
console.log(guard.name);    // 'node24-ci-guard'
console.log(guard.version); // '0.1.0'
console.log(guard.vendor);  // 'Guinea Pig Trench LLC'
```

## Development

```bash
npm install
npm run build    # tsc
npm test         # vitest
```

---

**Vendor:** Guinea Pig Trench LLC  
**Ecosystem:** Vinculum / prompt-asset family  
**Status:** v0.1.0-alpha — active development
