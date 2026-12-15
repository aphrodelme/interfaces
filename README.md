# Aphrodel interfaces

ABIs and addresses of the [Aphrodel](https://aphrodel.me) contracts on Robinhood Chain (chain ID 4663), as plain JSON
and as `as const` TypeScript for viem and wagmi.

| Path | Contents |
| :--- | :--- |
| `abi/*.json` | One ABI per contract |
| `deployments/4663.json` | Addresses, start blocks, fee parameters and the external contracts Aphrodel calls |
| `src/index.ts` | The same ABIs and addresses, typed, plus a `robinhoodChain` definition |
| `examples/read-payer.ts` | Reads a paying address from `AphrodelLens` |

## Addresses

| Contract | Address |
| :--- | :--- |
| AphrodelPolicyModule | `0x3f496403eda144bc6506cbf95c763f2cc6fe577a` |
| AphrodelAttestor | `0x96fa1422b5f03ca038b71a4320a8f821f00af97d` |
| AphrodelLens | `0xe76aec51f2e5f8a9919d7b2bd11fdb2aba71f752` |
| AphrodelTreasury | `0x809a953a20332375661b0fd9afdeb2de200a899e` |
| MerchantSplitterFactory (merchants, 0.2%) | `0x1b695dAf73e2102F491E4F00E5E4D77230Cfaf3d` |
| MerchantSplitter (implementation) | `0xE07750cba905EA3426C317107fD2Fd03233746C7` |
| X402Permit2Proxy | `0x13e8808574dEd21359F9587fFf5E0Aa0376E5Ce6` |
| DataProviderRegistry | `0x79169053E1126882e40cebe79EAF39520A50fC99` |
| MerchantSplitterFactory (data providers, 1%) | `0xc2610c4BEDc910BB4724E7fB907b805f14b3d669` |
| AphUnset | `0x1608B5C6510E07daEC9602A05f79C3fFa924523d` |
| RewardPool | `0x183c3688ef988Eb3d189eEb6206D0713600Fb9C5` |
| AphAchievements | `0x67Cf2a78F714dDe5ec7184A71770883bd4F68A1c` |
| VerifiedAgentVerifier | `0x4F8324571128977f089E75be0b262BB394C25867` |
| TemplateMarketUsdg (80% creator, 20% treasury) | `0xD1Dc4d984a0A2E81E8FdF7C2420f00594615eea8` |
| AphrodelJobEscrow (one job between agents, 0.2%) | `0xee671Cfaee03bb9Eb5E7FB3507C48B7985ee4f8e` |
| AphrodelTabs (pay-later tabs, 0.2%) | `0x95986CdED88C60875735375B31c4270b67d8721C` |
| AphrodelSlhDsaVerifier (FIPS 205) | `0xcCb1Aeda3349153f62e3Fc0B70748E72378D443d` |
| AphrodelQuantumCanary | `0x7b51f6e9CA836A1CCB36FcFc86B50824A99309D6` |
| AphrodelPqCosigner (SLH-DSA co-signer, 7 day exit) | `0xAb39f581C125Cb1CD5dAf49288E33664FC511049` |
| AphrodelShield (private USDG balance, 0.5% deposit and withdrawal fee) | `0x414685B04C13a06Bb36dbec2010B4B7105EDbe4f` |
| ShieldHonkVerifier (UltraHonk verifier of the transact circuit) | `0x79d61ee5d41cbd383e3a44713c857a02e099906e` |

USDG on Robinhood Chain is `0x5fc5360D0400a0Fd4f2af552ADD042D716F1d168` (6 decimals, EIP-3009).

## Use

```ts
import { createPublicClient, http } from "viem";
import { aphrodel4663, aphrodelLensAbi, robinhoodChain } from "aphrodel-interfaces";

const client = createPublicClient({ chain: robinhoodChain, transport: http() });
const view = await client.readContract({
  address: aphrodel4663.contracts.AphrodelLens,
  abi: aphrodelLensAbi,
  functionName: "checkBySigner",
  args: ["0xPAYING_ADDRESS"],
});
```

Install from GitHub with `npm install github:Aphrodelme/interfaces`, or copy the JSON files.

Run the example: `npm install && npx tsx examples/read-payer.ts 0xPAYING_ADDRESS`.

## Related

[contracts](https://github.com/Aphrodelme/contracts) · [api](https://github.com/Aphrodelme/api) · [sdk](https://github.com/Aphrodelme/sdk) · [docs](https://github.com/Aphrodelme/docs)

## License

MIT
