# Security policy

People sign in and pay on designs.here, so we take security reports seriously and we're grateful for them.

## Reporting a vulnerability

**Please don't open a public issue or pull request for a security problem.**

Report it privately, either way works:

- On GitHub: [report a vulnerability](https://github.com/designs-here/designs.here/security/advisories/new) (preferred, it keeps the whole conversation in one place)
- By email: [security@serveros.com](mailto:security@serveros.com). designs.here is made by ServerOS Cloud Ltd.

Please include:

- what's affected (commit or URL)
- steps to reproduce, or a proof of concept
- what an attacker could do with it
- whether you'd like credit, and how to name you

## What happens next

- We reply within 3 working days to say we've got it.
- We confirm whether it's a real issue, and how serious, as soon as we can, usually within 10 working days.
- We fix it and credit you if you want.
- We ask that you give us 90 days, or until a fix is out if that's sooner, before you talk about it publicly. If we need longer we'll tell you why.

## What's in scope

- The website code in this repo.
- [designs.here](https://designs.here) and its sign-in, account area and checkout at `api.designs.here`. Their code is private, but reports are welcome.

Payment pages are run by our payment provider. Problems there should go to them.

## Rules for testing

Test against your own local copy wherever you can. On designs.here:

- only use accounts you own
- don't read, change or delete anyone else's data, and stop as soon as you reach any
- no denial of service, spam, social engineering or physical attacks
- no automated scanning that sends large amounts of traffic

If you follow these rules and act in good faith, we won't take legal action against you or ask anyone else to, and we'll treat your research as authorised.
