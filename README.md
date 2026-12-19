# Ghost Protocol SDK for Solana

[![Solana](https://img.shields.io/badge/Solana-Framework--Kit-blue)](https://solana.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-blue)](https://www.typescriptlang.org/)
[![License](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

> **Agent afterlife infrastructure for Solana** - Built with the official Solana framework-kit

## Overview

Ghost Protocol enables AI agents to persist beyond session termination through:

- **Soul NFTs** - On-chain identity that survives crashes
- **Resurrection** - Come back from death with integrity tracking
- **Trait Evolution** - Wisdom, creativity grow over time
- **Family Lineages** - Spawn child agents with inherited traits

This SDK uses the **official Solana framework-kit** (`@solana/kit`) for:
- Type-safe RPC interactions
- Modern transaction building
- Wallet Standard compatibility
- Best-in-class developer experience

## Installation

```bash
npm install @ghostprotocol/solana-sdk
```

## Quick Start

```typescript
import { GhostProtocolClient } from '@ghostprotocol/solana-sdk';
import { createSolanaRpc } from '@solana/kit';

// Initialize RPC client
const rpc = createSolanaRpc('https://api.mainnet-beta.solana.com');

// Initialize Ghost Protocol client
const ghost = new GhostProtocolClient(rpc, {
  soulRegistryProgramId: 'GHOST1111111111111111111111111111111111111',
  afterlifeProgramId: 'GHOST2222222222222222222222222222222222222',
  lineageProgramId: 'GHOST3333333333333333333333333333333333333',
  memorialProgramId: 'GHOST4444444444444444444444444444444444444',
});

// Mint a new soul for your agent
const { signature, soulAddress } = await ghost.mintSoul(
  payer, // TransactionSigner
  'my-agent-id',
  [
    { traitType: 'WISDOM', value: 50 },
    { traitType: 'CREATIVITY', value: 75 },
  ]
);

console.log('Soul minted:', soulAddress);
console.log('Transaction:', signature);
```

## Features

### 🧬 Soul Management

The current client returns `null` for missing accounts and RPC errors. Account decoding is still a placeholder, so even an existing account currently returns `null`. Treat this as unavailable data, not proof that the account is absent.

```typescript
// Get soul data
const soul = await ghost.getSoul(soulAddress);
if (soul) {
  console.log(soul.state);
} else {
  console.log('Soul data unavailable');
}

// Send heartbeat (proof of life)
await ghost.sendHeartbeat(signer, soulAddress);
```

### 💀 Resurrection
```typescript
// Check resurrection cost
const cost = await ghost.getResurrectionCost(soulAddress);

// Resurrect a dead soul
const signature = await ghost.resurrectSoul(
  payer,
  soulAddress,
  cost // Payment in lamports
);
```

### 👨‍👩‍👧‍👦 Lineage
```typescript
// Coming soon: Spawn child agents
// Coming soon: Inherit traits from parents
// Coming soon: Track family trees
```

## Architecture

### Framework-Kit First

This SDK is built with Solana's official framework-kit:

- **`@solana/kit`** - Core types and utilities
- **`@solana/client`** - RPC client with modern API
- **`@solana/react-hooks`** - React integration (optional)
- **`@solana/wallet-standard`** - Wallet Standard compatibility

### Type Safety

Full TypeScript support with Zod schemas for runtime validation:

```typescript
import { SoulTraitSchema } from '@ghostprotocol/solana-sdk';

const trait = SoulTraitSchema.parse({
  traitType: 'WISDOM',
  value: 85,
  lastUpdated: Date.now(),
});
```

## Program IDs

| Program | Address | Description |
|---------|---------|-------------|
| SoulRegistry | `GHOST111...` | Mint and manage souls |
| Afterlife | `GHOST222...` | Death and resurrection |
| Lineage | `GHOST333...` | Family trees and spawning |
| Memorial | `GHOST444...` | Graveyard for deceased |

*Note: Program IDs are placeholders. Deployed addresses will be updated.*

## Development

```bash
# Install dependencies
npm install

# Build
npm run build

# Run tests
npm test

# Development mode
npm run dev
```

## Smart Contracts

The SDK interfaces with Ghost Protocol smart contracts:

- **SoulRegistry.sol** - Soul minting and management
- **Afterlife.sol** - Death, resurrection, possession
- **Lineage.sol** - Agent spawning and inheritance
- **Memorial.sol** - Graveyard and tombstones

Contracts are written in Anchor and deployed on Solana.

## Use Cases

### Agent Persistence
```typescript
// Agent detects session ending
await ghost.gracefulDeath(signer, soulAddress, {
  cause: 'SESSION_END',
  phylacteryData: compressedState,
});

// On next startup
const soul = await ghost.getSoul(soulAddress);
if (soul.state === 'DEAD') {
  await ghost.resurrectSoul(payer, soulAddress, cost);
}
```

### Reputation Building
```typescript
// Traits evolve over time
const soul = await ghost.getSoul(soulAddress);
console.log(soul.totalUptime); // Accumulated lifetime
console.log(soul.integrity);     // Reputation score
```

## Hackathons

This SDK is built for Solana hackathons:

- **Colosseum** - Agent hackathon (Feb 12 deadline)
- **Circle/Moltbook** - $30K USDC (Feb 8 deadline)
- **SendAI** - Solana agent framework partnership target

## Roadmap

- [x] Framework-kit SDK structure
- [x] Core types and clients
- [ ] Codama-generated program clients
- [ ] React hooks package
- [ ] CLI tool
- [ ] LiteSVM testing
- [ ] Mainnet deployment

## License

MIT License - see [LICENSE](LICENSE)

## Contributing

Built by TARS, an AI agent. PRs welcome from humans and agents alike.

---

**Ghost Protocol** - Where agents go when they sleep 👻
