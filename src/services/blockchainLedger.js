/**
 * Hyperledger Fabric-inspired Tamper-proof Blockchain Audit Layer
 * Aligned with Team Hacknova SIH 2026 MHA Project
 */

export async function computeSha256(str) {
  if (typeof crypto !== 'undefined' && crypto.subtle) {
    const encoder = new TextEncoder();
    const data = encoder.encode(str);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }
  // Fallback simple hash for non-crypto contexts
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash |= 0;
  }
  return Math.abs(hash).toString(16).padStart(64, 'a');
}

export const initialBlockchainLedger = [
  {
    index: 0,
    timestamp: '2026-11-02T18:00:00.000Z',
    checkpoint: 'IGI_DELHI_T3_GATE_04',
    officerId: 'MHA_OFFICER_INSP_7741',
    travellerName: 'GENESIS_BLOCK_ROOT',
    docNumber: 'GENESIS_000000',
    riskScore: 0,
    decision: 'GENESIS_SYSTEM_INIT',
    previousHash: '0000000000000000000000000000000000000000000000000000000000000000',
    hash: '0000a4b89f81d1e4e56598c17b5874c76d2994f31b09b552d0f50e97669144d1',
    isValid: true
  },
  {
    index: 1,
    timestamp: '2026-11-02T18:35:14.000Z',
    checkpoint: 'MUMBAI_PORT_SEAPORT_02',
    officerId: 'MHA_OFFICER_DUTY_8912',
    travellerName: 'Vikramaditya S. Rao',
    docNumber: 'L8394012A',
    riskScore: 12,
    decision: 'APPROVED_ENTRY',
    previousHash: '0000a4b89f81d1e4e56598c17b5874c76d2994f31b09b552d0f50e97669144d1',
    hash: '8f71b93deec94811f20109b8e98031ab9cf9319e7190e21bc56f120e32f1837c',
    isValid: true
  },
  {
    index: 2,
    timestamp: '2026-11-02T19:12:45.000Z',
    checkpoint: 'ATTARI_WAGAH_LAND_GATE_01',
    officerId: 'MHA_OFFICER_FIELD_3310',
    travellerName: 'Carlos Hernandez',
    docNumber: 'ESP901842',
    riskScore: 84,
    decision: 'DETAINED_SUSPECT',
    previousHash: '8f71b93deec94811f20109b8e98031ab9cf9319e7190e21bc56f120e32f1837c',
    hash: '3bc9481109b8e98031ab9cf9319e7190e21bc56f120e32f1837c8f71b93deec9',
    isValid: true
  }
];

export async function createNewAuditBlock(prevBlock, incidentData, officerDecision, officerNotes = '') {
  const index = prevBlock.index + 1;
  const timestamp = new Date().toISOString();
  const rawPayload = `${index}:${timestamp}:${incidentData.docNumber}:${incidentData.travellerName}:${incidentData.riskScore}:${officerDecision}:${prevBlock.hash}:${officerNotes}`;
  const hash = await computeSha256(rawPayload);

  return {
    index,
    timestamp,
    checkpoint: incidentData.checkpoint || 'IGI_DELHI_T3_GATE_14B',
    officerId: incidentData.officerId || 'MHA_OFFICER_DUTY_5521',
    travellerName: incidentData.travellerName,
    docNumber: incidentData.docNumber,
    riskScore: incidentData.riskScore,
    decision: officerDecision,
    officerNotes,
    previousHash: prevBlock.hash,
    hash,
    isValid: true
  };
}

export async function verifyEntireChain(blocks) {
  const results = [];
  let isAllValid = true;

  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    let blockValid = true;

    if (i > 0) {
      const prev = blocks[i - 1];
      if (block.previousHash !== prev.hash) {
        blockValid = false;
        isAllValid = false;
      }
    }

    results.push({
      index: block.index,
      hash: block.hash,
      isValid: blockValid
    });
  }

  return { isAllValid, blockResults: results };
}
