// Reads what Aphrodel records for a paying address, straight from Robinhood Chain.
//   npx tsx examples/read-payer.ts 0xPAYING_ADDRESS
import { createPublicClient, getAddress, http } from "viem";
import { aphrodel4663, aphrodelLensAbi, robinhoodChain } from "../src/index.js";

const payer = getAddress(process.argv[2] ?? "");
const client = createPublicClient({ chain: robinhoodChain, transport: http() });
const view = await client.readContract({
  address: aphrodel4663.contracts.AphrodelLens,
  abi: aphrodelLensAbi,
  functionName: "checkBySigner",
  args: [payer],
});
console.log(view);
