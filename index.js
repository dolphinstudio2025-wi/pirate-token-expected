/**
 * Pirate Token Expected Value Calculator
 * 
 * Computes expected number of chests to open for a given drop rate.
 * Used for planning pirate token farming sessions in Fortnite.
 */

function expectedChestsFor(dropRate) {
  if (!(typeof dropRate === 'number' && dropRate > 0 && dropRate <= 1)) {
    throw new Error('Drop rate must be greater than 0 and at most 1');
  }
  return 1 / dropRate;
}

function probabilityAtLeastOne(dropRate, chests) {
  if (!(typeof dropRate === 'number' && dropRate >= 0 && dropRate <= 1)) {
    throw new Error('Drop rate must be between 0 and 1');
  }
  if (!(typeof chests === 'number' && chests >= 0)) {
    throw new Error('Chest count must be non-negative');
  }
  const p = Math.pow(1 - dropRate, chests);
  return 1 - p;
}

module.exports = {
  expectedChestsFor,
  probabilityAtLeastOne
};
