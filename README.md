# Crown Bingo · Behind the Draw

**How does a random value become five bingo balls?** Run our example with Node.js 24. No wallet, install, or internet connection is needed after downloading the files.

```sh
node draw.mjs
```

Expected output

```text
First five: 30 17 46 18 15
75 unique balls. First batch unchanged.
```

## Follow the draw

Crown Bingo uses [MagicBlock VRF](https://github.com/magicblock-labs/solana-vrf) for randomness. This demo starts after that step. It uses a fixed 32-byte round seed filled with 01 and a fixed first answer filled with 02, so everyone can reproduce the same example.

1. Start with balls 1 through 75 in order.
2. Combine the round seed, request number and sample answer to generate a stream of numbers.
3. Use each number to select a position among the remaining balls. Discard values outside the largest evenly divisible range so every position has the same chance.
4. Swap the selected ball into the next open position. Repeat five times. Keep that order for the next batch.

The hall calls balls individually. A batch may be visible on Solana before the animations finish.

## What you can check

This is a standalone JavaScript translation of the batch shuffle in the Rust release candidate. The example checks the first five numbers and confirms all 75 balls appear once. It does not verify the source of randomness, replay a live round, prove a deployed program matches this example, or audit payouts.

We keep the production repository private because it also contains internal operations and deployment tooling. This public repository has its own history.

[Player’s handbook](https://crownbingo.fun/docs.html)
