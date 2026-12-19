/**
 * Ghost Protocol SDK for Solana
 * 
 * Framework-kit based SDK for agent afterlife infrastructure
 * 
 * @module @ghostprotocol/solana-sdk
 */

// Types
export {
  type Soul,
  type SoulState,
  type SoulTrait,
  SoulTraitSchema,
  SoulStateSchema,
  type ResurrectionRequest,
  type PossessionRequest,
  type LineageRecord,
  type MemorialEntry,
  type SoulRegistryAccount,
  type AfterlifeAccount,
  type LineageAccount,
  type MemorialAccount,
} from './types/soul.js';

// Clients
export {
  GhostProtocolClient,
  type GhostProtocolConfig,
} from './clients/GhostProtocolClient.js';

// Version
export const VERSION = '0.1.0';

// Re-export framework-kit types for convenience
export type {
  Address,
  Signature,
  TransactionSigner,
  Rpc,
  SolanaRpcApi,
} from '@solana/kit';
