import { buildModule } from "@nomicfoundation/hardhat-ignition/modules";

// export default buildModule("FloppyModule", (m) => {
//   const floppy = m.contract("Floppy");
//   return { floppy };
// });

// export default buildModule("VaultModule", (m) => {
//   const token = m.contract("Floppy");
//   const vault = m.contract("Vault", [m.getAccount(0)]);

//   m.call(vault, "setToken", [token]);

//   return { token, vault };
// });

// export default buildModule("USDTModule", (m) => {
//   const usdt = m.contract("USDT");
//   return { usdt };
// });

  const DeployCrowdsale = buildModule("DeployCrowdsale", (m) => {
  const ethRate = 1000; // Giá ETH
  const usdtRate = 100; // Giá USDT
  const wallet = "0x3598EC75533a49C56A8DfE40ae0694688F7E19C2"; // ví nhận tiền
  const token = "0x5662957Aa7D680253907AaAccAaE43c95694a4f6"; // địa chỉ token
  const owner = "0xD6273487c12706f83f9ea299Bd130DbEAe0349d0";

  const flpCrowdsale = m.contract("FLPCrowdSale", [
    ethRate,
    usdtRate,
    wallet,
    token,
    owner,
  ]);

  return { flpCrowdsale };
});

export default DeployCrowdsale;