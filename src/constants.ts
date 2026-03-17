export const COUNTRIES = [
  {code:"US",name:"United States",  dial:"+1",  flag:"🇺🇸"},
  {code:"GB",name:"United Kingdom", dial:"+44", flag:"🇬🇧"},
  {code:"CA",name:"Canada",         dial:"+1",  flag:"🇨🇦"},
  {code:"AU",name:"Australia",      dial:"+61", flag:"🇦🇺"},
  {code:"DE",name:"Germany",        dial:"+49", flag:"🇩🇪"},
  {code:"FR",name:"France",         dial:"+33", flag:"🇫🇷"},
  {code:"JP",name:"Japan",          dial:"+81", flag:"🇯🇵"},
  {code:"KR",name:"South Korea",    dial:"+82", flag:"🇰🇷"},
  {code:"CN",name:"China",          dial:"+86", flag:"🇨🇳"},
  {code:"IN",name:"India",          dial:"+91", flag:"🇮🇳"},
  {code:"BR",name:"Brazil",         dial:"+55", flag:"🇧🇷"},
  {code:"MX",name:"Mexico",         dial:"+52", flag:"🇲🇽"},
  {code:"SG",name:"Singapore",      dial:"+65", flag:"🇸🇬"},
  {code:"HK",name:"Hong Kong",      dial:"+852",flag:"🇭🇰"},
  {code:"AE",name:"UAE",            dial:"+971",flag:"🇦🇪"},
  {code:"NG",name:"Nigeria",        dial:"+234",flag:"🇳🇬"},
  {code:"ZA",name:"South Africa",   dial:"+27", flag:"🇿🇦"},
  {code:"ID",name:"Indonesia",      dial:"+62", flag:"🇮🇩"},
  {code:"PH",name:"Philippines",    dial:"+63", flag:"🇵🇭"},
  {code:"TH",name:"Thailand",       dial:"+66", flag:"🇹🇭"},
  {code:"VN",name:"Vietnam",        dial:"+84", flag:"🇻🇳"},
  {code:"TR",name:"Turkey",         dial:"+90", flag:"🇹🇷"},
  {code:"AR",name:"Argentina",      dial:"+54", flag:"🇦🇷"},
  {code:"ES",name:"Spain",          dial:"+34", flag:"🇪🇸"},
  {code:"IT",name:"Italy",          dial:"+39", flag:"🇮🇹"},
  {code:"NL",name:"Netherlands",    dial:"+31", flag:"🇳🇱"},
  {code:"RU",name:"Russia",         dial:"+7",  flag:"🇷🇺"},
  {code:"PK",name:"Pakistan",       dial:"+92", flag:"🇵🇰"},
  {code:"EG",name:"Egypt",          dial:"+20", flag:"🇪🇬"},
  {code:"MY",name:"Malaysia",       dial:"+60", flag:"🇲🇾"},
];

export const COIN_NETWORKS: Record<string, {id: string, label: string, short: string}[]> = {
  BTC:  [{id:"btc-segwit",label:"Bitcoin Segwit (bc1q…)",short:"Segwit"},{id:"btc-legacy",label:"Bitcoin Legacy (1…)",short:"Legacy"},{id:"btc-ln",label:"Lightning Network",short:"Lightning"}],
  ETH:  [{id:"eth-erc20",label:"Ethereum (ERC-20)",short:"ERC-20"},{id:"eth-arb",label:"Arbitrum One",short:"Arbitrum"},{id:"eth-op",label:"Optimism",short:"Optimism"},{id:"eth-base",label:"Base",short:"Base"}],
  USDT: [{id:"usdt-trc20",label:"Tron (TRC-20)",short:"TRC-20"},{id:"usdt-erc20",label:"Ethereum (ERC-20)",short:"ERC-20"},{id:"usdt-bep20",label:"BNB Chain (BEP-20)",short:"BEP-20"},{id:"usdt-sol",label:"Solana",short:"Solana"}],
  SOL:  [{id:"sol-mainnet",label:"Solana Mainnet",short:"Solana"}],
  BNB:  [{id:"bnb-bep20",label:"BNB Chain (BEP-20)",short:"BEP-20"},{id:"bnb-bep2",label:"Beacon Chain (BEP-2)",short:"BEP-2"}],
  XRP:  [{id:"xrp-main",label:"XRP Ledger",short:"XRP"}],
  DOGE: [{id:"doge-main",label:"Dogecoin Mainnet",short:"DOGE"}],
  ADA:  [{id:"ada-main",label:"Cardano Mainnet",short:"ADA"}],
  AVAX: [{id:"avax-c",label:"Avalanche C-Chain",short:"C-Chain"}],
  USDC: [{id:"usdc-erc20",label:"Ethereum (ERC-20)",short:"ERC-20"},{id:"usdc-sol",label:"Solana",short:"Solana"},{id:"usdc-arb",label:"Arbitrum",short:"Arbitrum"}],
};

export const CURRENCIES = ["USD","EUR","GBP","JPY","CAD","AUD","SGD","HKD","BTC","ETH", "PHP"];
export const CHART_TYPES = ["Line","Area","Bar","Candle"];
export const FONTS = ["'DM Sans',sans-serif","'Inter',sans-serif","'Poppins',sans-serif","'Roboto',sans-serif","'Nunito',sans-serif","'Space Grotesk',sans-serif"];
export const BTN_RADII = [{"label":"Pill","val":"100px"},{"label":"Rounded","val":"12px"},{"label":"Square","val":"4px"}];
export const CARD_RADII = [{"label":"Large","val":"18px"},{"label":"Medium","val":"12px"},{"label":"Small","val":"6px"}];

export const SPOT_COINS = [
  {id:1, symbol:"BTC",  name:"Bitcoin",    price:67432.10, change:2.41,  vol:"42.1B", mcap:"1.32T",icon:"₿",color:"#F7931A"},
  {id:2, symbol:"ETH",  name:"Ethereum",   price:3512.80,  change:1.88,  vol:"18.9B", mcap:"423B", icon:"Ξ",color:"#627EEA"},
  {id:3, symbol:"SOL",  name:"Solana",     price:182.34,   change:-0.92, vol:"6.2B",  mcap:"79B",  icon:"◎",color:"#9945FF"},
  {id:4, symbol:"BNB",  name:"BNB",        price:598.21,   change:0.54,  vol:"2.1B",  mcap:"87B",  icon:"B",color:"#F0B90B"},
  {id:5, symbol:"XRP",  name:"XRP",        price:0.6142,   change:-1.22, vol:"3.1B",  mcap:"35B",  icon:"✕",color:"#00AAE4"},
  {id:6, symbol:"DOGE", name:"Dogecoin",   price:0.1682,   change:4.20,  vol:"2.8B",  mcap:"24B",  icon:"Ð",color:"#C2A633"},
  {id:7, symbol:"ADA",  name:"Cardano",    price:0.4521,   change:-0.33, vol:"890M",  mcap:"16B",  icon:"A",color:"#5B8DB8"},
  {id:8, symbol:"AVAX", name:"Avalanche",  price:38.72,    change:3.11,  vol:"1.4B",  mcap:"16B",  icon:"▲",color:"#E84142"},
  {id:9, symbol:"USDT", name:"Tether",     price:1.0000,   change:0.01,  vol:"98B",   mcap:"108B", icon:"₮",color:"#26A17B"},
  {id:10,symbol:"USDC", name:"USD Coin",   price:1.0000,   change:0.00,  vol:"7.2B",  mcap:"44B",  icon:"$",color:"#2775CA"},
];

export const DEFI_COINS = [
  {id:11,symbol:"UNI",  name:"Uniswap",    price:12.48,    change:3.21,  vol:"420M",  mcap:"7.5B", icon:"🦄",color:"#FF007A"},
  {id:12,symbol:"AAVE", name:"Aave",       price:198.34,   change:5.10,  vol:"380M",  mcap:"2.9B", icon:"A",color:"#B6509E"},
  {id:13,symbol:"COMP", name:"Compound",   price:62.14,    change:-1.88, vol:"120M",  mcap:"630M", icon:"C",color:"#00D395"},
  {id:14,symbol:"MKR",  name:"Maker",      price:1842.00,  change:2.44,  vol:"210M",  mcap:"1.7B", icon:"M",color:"#1AAB9B"},
  {id:15,symbol:"SNX",  name:"Synthetix",  price:3.21,     change:-2.10, vol:"98M",   mcap:"1.1B", icon:"S",color:"#1E1A31"},
  {id:16,symbol:"LDO",  name:"Lido DAO",   price:2.84,     change:1.52,  vol:"210M",  mcap:"2.5B", icon:"L",color:"#F66800"},
  {id:17,symbol:"CRV",  name:"Curve",      price:0.642,    change:-3.44, vol:"180M",  mcap:"840M", icon:"C",color:"#40649F"},
  {id:18,symbol:"1INCH",name:"1inch",      price:0.612,    change:1.10,  vol:"88M",   mcap:"620M", icon:"1",color:"#1B314B"},
  {id:19,symbol:"BAL",  name:"Balancer",   price:4.21,     change:2.80,  vol:"42M",   mcap:"310M", icon:"B",color:"#1E1E1E"},
  {id:20,symbol:"YFI",  name:"Yearn",      price:6842.00,  change:1.98,  vol:"62M",   mcap:"250M", icon:"Y",color:"#006AE3"},
];

export const NFT_COLLECTIONS = [
  {id:21,symbol:"BAYC",  name:"Bored Ape YC",     floor:14.2,  change:3.40,  vol24h:"284 ETH",owners:"6.4K",items:"10K",icon:"🦍",color:"#FFD700"},
  {id:22,symbol:"PUNK",  name:"CryptoPunks",      floor:42.8,  change:-1.20, vol24h:"128 ETH",owners:"3.5K",items:"10K",icon:"👾",color:"#FF6B35"},
  {id:23,symbol:"AZUKI", name:"Azuki",            floor:8.40,  change:5.10,  vol24h:"342 ETH",owners:"5.1K",items:"10K",icon:"🌸",color:"#E33D8A"},
  {id:24,symbol:"MAYC",  name:"Mutant Ape YC",    floor:3.80,  change:2.20,  vol24h:"198 ETH",owners:"12K", items:"20K",icon:"🧬",color:"#9B59B6"},
  {id:25,symbol:"DOODLE",name:"Doodles",          floor:2.10,  change:-4.50, vol24h:"42 ETH", owners:"4.8K",items:"10K",icon:"🎨",color:"#FFA52B"},
  {id:26,symbol:"CLONE", name:"CloneX",           floor:1.80,  change:1.80,  vol24h:"38 ETH", owners:"9.2K",items:"20K",icon:"👾",color:"#00CFFF"},
  {id:27,symbol:"MFER",  name:"mfers",            floor:0.82,  change:7.20,  vol24h:"28 ETH", owners:"6.8K",items:"10K",icon:"🚬",color:"#4A4A4A"},
  {id:28,symbol:"GOBLIN",name:"Goblintown",       floor:0.48,  change:-2.10, vol24h:"18 ETH", owners:"7.1K",items:"10K",icon:"👺",color:"#6B8C3A"},
];

export const FUTURES_PAIRS = [
  {symbol:"BTC-PERP",  base:"BTC",quote:"USDT",price:67521.00,change:2.48, funding:"0.0100%", oi:"$4.2B",  liq24h:"$82M"},
  {symbol:"ETH-PERP",  base:"ETH",quote:"USDT",price:3518.40, change:1.92, funding:"0.0083%", oi:"$2.1B",  liq24h:"$41M"},
  {symbol:"SOL-PERP",  base:"SOL",quote:"USDT",price:183.21,  change:-0.88,funding:"-0.0024%",oi:"$580M",  liq24h:"$12M"},
  {symbol:"BNB-PERP",  base:"BNB",quote:"USDT",price:599.80,  change:0.61, funding:"0.0050%", oi:"$310M",  liq24h:"$8M"},
  {symbol:"DOGE-PERP", base:"DOGE",quote:"USDT",price:0.1688, change:4.18, funding:"0.0150%", oi:"$240M",  liq24h:"$6M"},
  {symbol:"AVAX-PERP", base:"AVAX",quote:"USDT",price:38.91,  change:3.14, funding:"0.0075%", oi:"$180M",  liq24h:"$4M"},
];

export const OPTIONS_DATA = [
  {symbol:"BTC-240329-70000-C", type:"Call",strike:70000,expiry:"Mar 29",iv:"62.4%",mark:"$1,240",delta:"0.42",oi:"4,820"},
  {symbol:"BTC-240329-65000-P", type:"Put", strike:65000,expiry:"Mar 29",iv:"58.1%",mark:"$980", delta:"-0.38",oi:"3,610"},
  {symbol:"ETH-240329-3500-C",  type:"Call",strike:3500, expiry:"Mar 29",iv:"71.2%",mark:"$210", delta:"0.51",oi:"8,420"},
  {symbol:"ETH-240329-3200-P",  type:"Put", strike:3200, expiry:"Mar 29",iv:"68.9%",mark:"$145", delta:"-0.32",oi:"6,110"},
  {symbol:"SOL-240329-180-C",   type:"Call",strike:180,  expiry:"Mar 29",iv:"88.4%",mark:"$12.4",delta:"0.48",oi:"2,840"},
];

export const P2P_MERCHANTS = [
  {id:1, name:"FastCrypto_PH",    avatar:"⚡",rating:4.98,orders:12842,completion:99.2,minOrder:500,   maxOrder:500000,  payMethods:["BDO","BPI","GCash","Maya"],     spread:0.8,  country:"PH",badge:"Pro"},
  {id:2, name:"TrustExchangePH",   avatar:"🛡",rating:4.96,orders:8941, completion:98.8,minOrder:1000,  maxOrder:1000000, payMethods:["UnionBank","Metrobank","GCash"],            spread:0.5,  country:"PH",badge:"Pro"},
  {id:3, name:"QuickTrade_PH",   avatar:"⚡",rating:4.94,orders:7210, completion:99.0,minOrder:500,   maxOrder:300000,  payMethods:["RCBC","Security Bank","Maya"],     spread:1.0,  country:"PH",badge:""},
  {id:4, name:"CryptoKing_PH",   avatar:"👑",rating:4.97,orders:15420,completion:99.5,minOrder:2000,  maxOrder:2000000, payMethods:["BDO","BPI","UnionBank"],               spread:0.6,  country:"PH",badge:"Pro"},
  {id:5, name:"AsianCryptoPH",     avatar:"🌏",rating:4.91,orders:5842, completion:97.8,minOrder:200,   maxOrder:100000,  payMethods:["GCash","Maya","Coins.ph"],         spread:1.2,  country:"PH",badge:""},
  {id:6, name:"EuroCryptoHub",   avatar:"🇪🇺",rating:4.93,orders:9120, completion:98.5,minOrder:100,  maxOrder:80000,  payMethods:["SEPA","Revolut","PayPal"],           spread:0.9,  country:"DE",badge:"Pro"},
  {id:7, name:"NigeriaFastPay",  avatar:"🦅",rating:4.88,orders:3421, completion:96.9,minOrder:10,   maxOrder:5000,   payMethods:["Bank Transfer","Opay","PalmPay"],     spread:2.0,  country:"NG",badge:""},
  {id:8, name:"IndiaCryptoX",    avatar:"🇮🇳",rating:4.90,orders:6140, completion:97.5,minOrder:500,  maxOrder:500000, payMethods:["UPI","IMPS","NEFT"],                 spread:1.4,  country:"IN",badge:""},
  {id:9, name:"SatoshiTrader",   avatar:"₿",rating:4.99,orders:24100,completion:99.8,minOrder:1000, maxOrder:1000000,payMethods:["Bank Wire","Crypto.com Pay"],          spread:0.3,  country:"US",badge:"Elite"},
  {id:10,name:"LightningFast",   avatar:"⚡",rating:4.85,orders:2140, completion:95.8,minOrder:10,   maxOrder:2000,   payMethods:["Venmo","CashApp","PayPal"],           spread:1.8,  country:"US",badge:""},
  {id:11,name:"GoldExchange_AE", avatar:"🥇",rating:4.95,orders:11240,completion:99.1,minOrder:500,  maxOrder:500000, payMethods:["Bank Transfer","Wise","PayPal"],      spread:0.7,  country:"AE",badge:"Pro"},
  {id:12,name:"PhilippinesCX",   avatar:"🇵🇭",rating:4.87,orders:3840, completion:97.1,minOrder:1000,  maxOrder:200000,  payMethods:["GCash","Maya","BDO"],      spread:1.6,  country:"PH",badge:""},
  {id:13,name:"CanadaCryptoHub", avatar:"🍁",rating:4.92,orders:7840, completion:98.2,minOrder:50,   maxOrder:50000,  payMethods:["Interac e-Transfer","Bank Wire"],     spread:1.1,  country:"CA",badge:"Pro"},
  {id:14,name:"AussieTrader",    avatar:"🦘",rating:4.89,orders:4210, completion:97.4,minOrder:100,  maxOrder:30000,  payMethods:["PayID","BSB","Bank Transfer"],        spread:1.3,  country:"AU",badge:""},
  {id:15,name:"PremiumCrypto",   avatar:"💎",rating:4.99,orders:31420,completion:99.9,minOrder:5000, maxOrder:2000000,payMethods:["Bank Wire","SWIFT"],                  spread:0.2,  country:"SG",badge:"Elite"},
  {id:16,name:"TurkeyTrader",    avatar:"🇹🇷",rating:4.84,orders:2840, completion:96.2,minOrder:50,   maxOrder:10000,  payMethods:["Papara","Havale","Bank Transfer"],   spread:2.1,  country:"TR",badge:""},
  {id:17,name:"BrazilCryptoFast",avatar:"🇧🇷",rating:4.86,orders:3140, completion:96.8,minOrder:100,  maxOrder:15000,  payMethods:["PIX","Bank Transfer","Nubank"],      spread:1.9,  country:"BR",badge:""},
  {id:18,name:"KoreanCryptoGuru",avatar:"🇰🇷",rating:4.96,orders:9840, completion:99.0,minOrder:100,  maxOrder:100000, payMethods:["Kakao Pay","Bank Transfer","Toss"],   spread:0.8,  country:"KR",badge:"Pro"},
  {id:19,name:"VietnamFast",     avatar:"🇻🇳",rating:4.83,orders:2140, completion:95.5,minOrder:20,   maxOrder:5000,   payMethods:["MoMo","Bank Transfer","ZaloPay"],     spread:2.3,  country:"VN",badge:""},
  {id:20,name:"WhaleTrades_PH",  avatar:"🐳",rating:4.99,orders:42100,completion:99.9,minOrder:10000,maxOrder:5000000,payMethods:["BDO","BPI","UnionBank"],          spread:0.15, country:"PH",badge:"Elite"},
];

export const DEFAULT_TERMS = `TERMS AND CONDITIONS\n\nLast Updated: January 1, 2025\n\n1. ACCEPTANCE\nBy using this platform you agree to these terms.\n\n2. ELIGIBILITY\nYou must be 18+ and legally authorized to trade crypto.\n\n3. RISKS\nCrypto trading is highly volatile. You may lose your investment.\n\n4. KYC/AML\nWe comply with KYC and AML regulations.\n\n5. PROHIBITED ACTIVITIES\nNo fraud, market manipulation, or illegal activity.\n\n6. LIMITATION OF LIABILITY\nWe are not liable for losses due to market conditions.\n\n7. GOVERNING LAW\nDisputes resolved through binding arbitration.`;

export const DEFAULT_CONFIG = {
  appName:"OKX", logoText:"OKX", logoEmoji:"◈", logoImage:null,
  primaryColor:"", secondaryColor:"#0ea5e9",
  bgColor:"#f2f3f7", cardBg:"#ffffff",
  fontFamily:"'Inter',sans-serif",
  btnRadius:"8px", cardRadius:"12px",
  announcement:"New: Earn up to 12% APY on USDT",
  showAnnouncement:true, showNews:true, showEarn:true, showFooter:true,
  footerText:"© 2025 OKX Exchange. All rights reserved.",
  featuredBanner:"Trade Bitcoin with 0% fees this week!",
  showFeaturedBanner:true,
  depositEnabled:true, withdrawEnabled:true, tradeEnabled:true,
  maintenanceMode:false, maintenanceMsg:"Scheduled maintenance.",
  termsVersion:"1.0",
  isDark: true,
};
