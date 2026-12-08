# pirate-token-expected

Expected value calculator for Fortnite Pirate Token odds and chest counts.

## Installation

This package is not published to the npm registry. Install it straight from GitHub (requires git):

```bash
npm install git+https://github.com/dolphinstudio2025-wi/pirate-token-expected.git
```

## Usage

```javascript
const { expectedChestsFor, probabilityAtLeastOne } = require('pirate-token-expected');

// Calculate expected chests for a given drop rate
const chests = expectedChestsFor(0.01); // 1% drop rate
console.log(`Expected chests: ${chests}`); // 100

// Calculate probability of at least one drop
const p = probabilityAtLeastOne(0.01, 50);
console.log(`Probability at least one in 50 chests: ${p}`);
```

## API

### `expectedChestsFor(dropRate)`

Returns the expected number of chests to open for a given drop rate.

- `dropRate` (number): Drop rate as a decimal (0.01 for 1%), greater than 0 and at most 1
- Returns: Expected number of chests (number)

### `probabilityAtLeastOne(dropRate, chests)`

Returns the probability of getting at least one drop in the given number of chests.

- `dropRate` (number): Drop rate as a decimal, from 0 to 1
- `chests` (number): Number of chests to open, 0 or more
- Returns: Probability (number) between 0 and 1

Both functions throw an `Error` for arguments outside these ranges.

## Related

- [Pirate Token Odds Calculator](https://piratetokencalculator.com/) - Interactive calculator for Fortnite pirate token odds
- [Fortnite Pirate Token Treasure Hours Guide](https://piratetokencalculator.com/fortnite-treasure/) - When to farm pirate tokens

## License

[MIT](LICENSE)
