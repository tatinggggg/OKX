export const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
export const B32C = "qpzry9x8gf2tvdw0s3jn54khce6mua7l";

export function cryptoHex(len=64) { 
  const a=new Uint8Array(Math.ceil(len/2)); 
  crypto.getRandomValues(a); 
  return Array.from(a).map(b=>b.toString(16).padStart(2,"0")).join("").slice(0,len); 
}

export function toB58(hex: string,l=34) { 
  let n=BigInt("0x"+hex),r=""; 
  while(n>0n){r=B58[Number(n%58n)]+r;n/=58n;} 
  return (r.slice(0,l)||"1").padStart(l,"1"); 
}

export function toBech(hex: string,l=38) { 
  let r=""; 
  for(let i=0;i<hex.length&&r.length<l;i++) r+=B32C[parseInt(hex[i],16)%32]; 
  return r.padEnd(l,"q"); 
}

export function genAddr(symbol: string, netId: string) {
  const h = cryptoHex(64);
  if (symbol==="BTC") {
    if (netId==="btc-segwit")  return `bc1q${toBech(h,38)}`;
    if (netId==="btc-legacy")  return `1${toB58(h,33)}`;
    if (netId==="btc-ln")      return `lnbc${toBech(h,50)}`;
    return `bc1q${toBech(h,38)}`;
  }
  if (["ETH","USDC"].includes(symbol)) return `0x${h.slice(0,40)}`;
  if (symbol==="USDT") {
    if (netId==="usdt-trc20") return `T${toB58(h,33)}`;
    return `0x${h.slice(0,40)}`;
  }
  if (symbol==="SOL")  return toB58(h,44);
  if (symbol==="BNB")  return netId==="bnb-bep2"?`bnb1${toBech(h,38)}`:`0x${h.slice(0,40)}`;
  if (symbol==="XRP")  return `r${toB58(h,33)}`;
  if (symbol==="DOGE") return `D${toB58(h,33)}`;
  if (symbol==="ADA")  return `addr1${toBech(h+cryptoHex(32),95)}`;
  if (symbol==="AVAX") return `0x${h.slice(0,40)}`;
  return `0x${h.slice(0,40)}`;
}

export function genPrivKey() { return cryptoHex(64); }
