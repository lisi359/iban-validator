"use strict";
// Fast bulk IBAN checksum validator (ISO 13616 mod-97), zero dependencies.
// Country lengths per IBAN registry (common set); unknown country => invalid.
const LEN={AD:24,AE:23,AL:28,AT:20,AZ:28,BA:20,BE:16,BG:22,BH:22,BR:29,BY:28,CH:21,CR:22,CY:28,CZ:24,DE:22,DK:18,DO:28,EE:20,EG:29,ES:24,FI:18,FO:18,FR:27,GB:22,GE:22,GI:23,GL:18,GR:27,GT:28,HR:21,HU:28,IE:22,IL:23,IQ:23,IS:26,IT:27,JO:30,KW:30,KZ:20,LB:28,LC:32,LI:21,LT:20,LU:20,LV:21,LY:25,MC:27,MD:24,ME:22,MK:19,MR:27,MT:31,MU:30,NL:18,NO:15,PK:24,PL:28,PS:29,PT:25,QA:29,RO:24,RS:22,RU:33,SA:24,SC:31,SD:18,SE:24,SI:19,SK:24,SM:27,ST:25,SV:28,TL:23,TN:24,TR:26,UA:29,VA:22,VG:24,XK:20};
// char -> two-digit value lookup for A-Z
function validateIBAN(s){
  if(typeof s!=="string")return false;
  // strip spaces, uppercase fast path
  let t="";
  for(let i=0;i<s.length;i++){const c=s.charCodeAt(i);if(c===32||c===9)continue;t+=c>=97&&c<=122?String.fromCharCode(c-32):s[i];}
  const n=t.length;
  if(n<15||n>34)return false;
  const cc=t.slice(0,2),want=LEN[cc];
  if(want===undefined||want!==n)return false;
  // check digits must be numeric, country letters
  const c0=t.charCodeAt(0),c1=t.charCodeAt(1),c2=t.charCodeAt(2),c3=t.charCodeAt(3);
  if(c0<65||c0>90||c1<65||c1>90||c2<48||c2>57||c3<48||c3>57)return false;
  // mod-97 over rearranged IBAN, chunked arithmetic (no BigInt, no string build)
  let rem=0;
  for(let pass=0;pass<2;pass++){
    const start=pass===0?4:0,end=pass===0?n:4;
    for(let i=start;i<end;i++){
      const c=t.charCodeAt(i);
      if(c>=48&&c<=57)rem=(rem*10+(c-48))%97;
      else if(c>=65&&c<=90)rem=(rem*100+(c-55))%97;
      else return false;
    }
  }
  return rem===1;
}
function validateBulk(list){const out=new Array(list.length);for(let i=0;i<list.length;i++)out[i]=validateIBAN(list[i]);return out;}
module.exports={validateIBAN,validateBulk};
