const {validateIBAN,validateBulk}=require("./iban.js");
const valid=["GB29NWBK60161331926819","DE89370400440532013000","FR1420041010050500013M02606","CH9300762011623852957","NL91ABNA0417164300","ES9121000418450200051332","IT60X0542811101000000123456","BE68539007547034","gb29 nwbk 6016 1331 9268 19"];
const invalid=["GB29NWBK60161331926818","DE89370400440532013001","XX89370400440532013000","GB29NWBK6016133192681","",null,123,"DE89 3704 0044 0532 0130 01"];
let fail=0;
for(const v of valid)if(!validateIBAN(v)){console.log("FAIL valid",v);fail++}
for(const v of invalid)if(validateIBAN(v)){console.log("FAIL invalid",v);fail++}
console.log("bulk:",validateBulk(valid).every(Boolean));
// benchmark
const N=200000,batch=Array.from({length:N},(_,i)=>valid[i%valid.length]);
const t0=process.hrtime.bigint();const r=validateBulk(batch);const ms=Number(process.hrtime.bigint()-t0)/1e6;
console.log(`bench ${N} IBANs in ${ms.toFixed(1)}ms = ${(N/ms*1000/1e6).toFixed(2)}M/s, allValid=${r.every(Boolean)}`);
process.exit(fail?1:0);
