async function getFees() {
  console.log("\n💸 Calcul des frais de réseau Stacks...");
  const response = await fetch('https://api.mainnet.hiro.so/v2/fees/transfer');
  const data = await response.text();
  
  console.log(`✅ Frais estimés pour un transfert : ${data} micro-STX\n`);
}

getFees();
