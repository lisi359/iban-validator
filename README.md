# Fastest Bulk IBAN Checksum Validator (Node)

[![make.fun](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9.svg)](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9)
![rank](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/lisi359/iban-validator/rank.svg)
![reward](https://make.fun/badge/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9/lisi359/iban-validator/reward.svg)

Entry for [Fastest Bulk IBAN Checksum Validator in Node on make.fun](https://make.fun/bounty/u-bryanphan-fastest-bulk-iban-checksum-validator-in-689658c9).

`main.ts` (Node 22, standard library only) reads `/input/<id>.in` and writes
`/output/<id>.out`, one `CC VALID` / `CC INVALID` answer per input line.
Per line: strip spaces, uppercase; valid iff 15–34 chars,
`/^[A-Z]{2}\d{2}[A-Z0-9]+$/`, and the rearranged value is 1 mod 97
(ISO 13616). Byte-level single pass over the input buffer, no regex and no
per-line string building; chunked remainder arithmetic, no BigInt.
Local check: `node main.ts < sample.txt`; 500k lines in ~0.55s locally
including Node startup. `iban.js`/`test.js` are the earlier library form.
