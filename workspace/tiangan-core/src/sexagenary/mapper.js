// C:\dbug\workspace\tiangan-core\src\sexagenary\mapper.js
// BUGWORLD 2026 - Sexagenary Fleet Mapping Engine (Epoch 1984)
// ZTTD compliant: internal hyphens retained, parity dash applied to formal.

const ELEMENTS = ['wood', 'fire', 'earth', 'metal', 'water'];
const STEMS = [0, 0, 1, 1, 2, 2, 3, 3, 4, 4]; // Yang/Yin pairs mapping to elements
const ANIMALS = ['rat', 'ox', 'tiger', 'rabbit', 'dragon', 'snake', 'horse', 'goat', 'monkey', 'rooster', 'dog', 'pig'];
const YANG_ANIMALS = new Set(['rat', 'tiger', 'dragon', 'horse', 'monkey', 'dog']);

const BASE_YEAR = 1984; // Wood-Rat (Index 0)

function getSexagenaryProfile(year) {
  if (typeof year !== 'number' || isNaN(year)) throw new Error('Invalid year');
  
  // Safe modulo for negative/early years
  const k = ((year - BASE_YEAR) % 60 + 60) % 60; 
  
  const element = ELEMENTS[STEMS[k % 10]];
  const animal = ANIMALS[k % 12];
  const alias = `${element}-${animal}`;
  
  // Parity counts ALL characters including the internal hyphen
  const chars = alias.length;
  const formal = chars % 2 ? alias + '-' : alias;
  const inherentPolarity = YANG_ANIMALS.has(animal) ? 'yang' : 'yin';

  // Ports from ratified fleet schema (memory.md 16.6.5)
  const baseYangPort = 5101 + k;
  const baseYinPort = 5201 + k;

  return {
    year,
    cycleIndex: k + 1, // 1-60 for human readability
    element,
    animal,
    alias,         // ZTTD display form
    formal,        // Protocol/Gate 3 form
    inherentPolarity,
    ports: {
      base_yang: baseYangPort,
      base_yin: baseYinPort
    },
    doctrine_note: "Mathematical epoch 1984. Lunar New Year cutoff (Jan/Feb) not applied; use lunar adjustment for strict astrological precision."
  };
}

module.exports = { getSexagenaryProfile, ELEMENTS, ANIMALS, BASE_YEAR };
