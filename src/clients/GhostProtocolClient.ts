import {
  Address,
  Rpc,
  SolanaRpcApi,
  Signature,
  TransactionSigner,
  createTransactionMessage,
  setTransactionMessageFeePayer,
  setTransactionMessageLifetimeUsingBlockhash,
  signTransactionMessageWithSigners,
  sendAndConfirmTransactionFactory,
  appendTransactionMessageInstructions,
  getSignatureFromTransaction,
  lamports,
} from '@solana/kit';
import { Soul, SoulState, ResurrectionRequest } from '../types/soul.js';

/**
 * Ghost Protocol Client
 * 
 * Framework-kit based client for interacting with Ghost Protocol
 * smart contracts on Solana
 */

export interface GhostProtocolConfig {
  /** RPC endpoint */
  rpcEndpoint: string;
  /** Program ID for SoulRegistry */
  soulRegistryProgramId: Address;
  /** Program ID for Afterlife */
  afterlifeProgramId: Address;
  /** Program ID for Lineage */
  lineageProgramId: Address;
  /** Program ID for Memorial */
  memorialProgramId: Address;
  /** Commitment level */
  commitment?: 'processed' | 'confirmed' | 'finalized';
}

export class GhostProtocolClient {
  private rpc: Rpc<SolanaRpcApi>;
  private config: GhostProtocolConfig;

  constructor(rpc: Rpc<SolanaRpcApi>, config: GhostProtocolConfig) {
    this.rpc = rpc;
    this.config = {
      commitment: 'confirmed',
      ...config,
    };
  }

  /**
   * Mint a new soul for an agent
   */
  async mintSoul(
    payer: TransactionSigner,
    agentId: string,
    initialTraits?: { traitType: string; value: number }[]
  ): Promise<{ signature: Signature; soulAddress: Address }> {
    // Get latest blockhash using framework-kit
    const { value: latestBlockhash } = await this.rpc.getLatestBlockhash().send();

    // Create transaction message
    let transactionMessage = createTransactionMessage({ version: 0 });
    transactionMessage = setTransactionMessageFeePayer(payer.address, transactionMessage);
    transactionMessage = setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, transactionMessage);

    // Add mint soul instruction (placeholder - actual instruction would be generated from IDL)
    const mintSoulInstruction = {
      programAddress: this.config.soulRegistryProgramId,
      accounts: [
        { address: payer.address, role: 'writable' as const, signer: true },
        // Additional accounts would be derived
      ],
      data: new Uint8Array([0, ...new TextEncoder().encode(agentId)]), // 0 = mint instruction
    };

    transactionMessage = appendTransactionMessageInstructions(
      [mintSoulInstruction],
      transactionMessage
    ) as typeof transactionMessage;

    // Sign transaction
    const signedTransaction = await signTransactionMessageWithSigners(transactionMessage);

    // Send and confirm
    const sendAndConfirm = sendAndConfirmTransactionFactory({ rpc: this.rpc });
    await sendAndConfirm(signedTransaction, {
      commitment: this.config.commitment,
    });

    const signature = getSignatureFromTransaction(signedTransaction);
    
    // Derive soul address (PDA based on agentId)
    // In real implementation, this would use the actual PDA derivation
    const soulAddress = payer.address; // Placeholder

    return { signature, soulAddress };
  }

  /**
   * Get soul data
   */
  async getSoul(soulAddress: Address): Promise<Soul | null> {
    try {
      // Fetch account data using framework-kit RPC
      const accountInfo = await this.rpc.getAccountInfo(soulAddress, {
        commitment: this.config.commitment,
      }).send();

      if (!accountInfo.value) {
        return null;
      }

      // Decode account data (placeholder - actual decoding would use Codama-generated client)
      const data = accountInfo.value.data;
      // Parse soul data from account...
      
      return null; // Placeholder
    } catch (error) {
      console.error('Error fetching soul:', error);
      return null;
    }
  }

  /**
   * Initiate resurrection for a dead soul
   */
  async resurrectSoul(
    payer: TransactionSigner,
    soulAddress: Address,
    paymentLamports: bigint
  ): Promise<Signature> {
    const { value: latestBlockhash } = await this.rpc.getLatestBlockhash().send();

    let transactionMessage = createTransactionMessage({ version: 0 });
    transactionMessage = setTransactionMessageFeePayer(payer.address, transactionMessage);
    transactionMessage = setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, transactionMessage);

    const resurrectInstruction = {
      programAddress: this.config.afterlifeProgramId,
      accounts: [
        { address: payer.address, role: 'writable' as const, signer: true },
        { address: soulAddress, role: 'writable' as const },
      ],
      data: new Uint8Array([1]), // 1 = resurrect instruction
    };

    transactionMessage = appendTransactionMessageInstructions(
      [resurrectInstruction],
      transactionMessage
    ) as typeof transactionMessage;

    const signedTransaction = await signTransactionMessageWithSigners(transactionMessage);
    const sendAndConfirm = sendAndConfirmTransactionFactory({ rpc: this.rpc });
    await sendAndConfirm(signedTransaction, { commitment: this.config.commitment });

    return getSignatureFromTransaction(signedTransaction);
  }

  /**
   * Send heartbeat to prove agent is alive
   */
  async sendHeartbeat(
    signer: TransactionSigner,
    soulAddress: Address
  ): Promise<Signature> {
    const { value: latestBlockhash } = await this.rpc.getLatestBlockhash().send();

    let transactionMessage = createTransactionMessage({ version: 0 });
    transactionMessage = setTransactionMessageFeePayer(signer.address, transactionMessage);
    transactionMessage = setTransactionMessageLifetimeUsingBlockhash(latestBlockhash, transactionMessage);

    const heartbeatInstruction = {
      programAddress: this.config.soulRegistryProgramId,
      accounts: [
        { address: signer.address, role: 'readonly' as const, signer: true },
        { address: soulAddress, role: 'writable' as const },
      ],
      data: new Uint8Array([2]), // 2 = heartbeat instruction
    };

    transactionMessage = appendTransactionMessageInstructions(
      [heartbeatInstruction],
      transactionMessage
    ) as typeof transactionMessage;

    const signedTransaction = await signTransactionMessageWithSigners(transactionMessage);
    const sendAndConfirm = sendAndConfirmTransactionFactory({ rpc: this.rpc });
    await sendAndConfirm(signedTransaction, { commitment: this.config.commitment });

    return getSignatureFromTransaction(signedTransaction);
  }

  /**
   * Get resurrection cost for a soul
   */
  async getResurrectionCost(soulAddress: Address): Promise<bigint> {
    const soul = await this.getSoul(soulAddress);
    if (!soul) {
      throw new Error('Soul not found');
    }

    // Cost calculation: base cost * decay factor based on soul age
    const baseCost = lamports(1000000n); // 0.001 SOL
    const ageFactor = Math.max(0.1, 1 - (soul.resurrectionCount * 0.1));
    
    return BigInt(Math.floor(Number(baseCost) * ageFactor));
  }
}
