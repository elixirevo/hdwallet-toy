const bip39 = require("bip39");
const HDWallet = require("ethereum-hdwallet");
const { Keypair } = require("@solana/web3.js");
const { derivePath } = require("ed25519-hd-key");
const bs58 = require("bs58").default;

const mnemonic = bip39.generateMnemonic();
const entropy = bip39.mnemonicToEntropy(mnemonic);
const hdwallet = HDWallet.fromMnemonic(mnemonic);
const mywallet = hdwallet.derive(`m/44'/60'/0'/0`);
const seed = bip39.mnemonicToSeedSync(mnemonic);

for (let i = 0; i < 5; i++) {
  const wallet = mywallet.derive(i);
  const solanaKey = derivePath(`m/44'/501'/${i}'/0'`, seed.toString("hex")).key;
  const solanaWallet = Keypair.fromSeed(solanaKey);
  console.log(
    `${i} EVM:`,
    `0x${wallet.getAddress().toString("hex")}`,
    `0x${wallet.getPrivateKey().toString("hex")}`,
  );
  console.log(
    `${i} SOL:`,
    solanaWallet.publicKey.toBase58(),
    bs58.encode(solanaWallet.secretKey),
  );
}
// console.log(`0x${mywallet.derive(0).getAddress().toString('hex')}`)

console.log(mnemonic);
console.log(entropy);
// console.log(bip39.wordlists)
console.log("=======================================");
