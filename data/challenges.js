// The curves of the "Challenges" page: the Ceresa cycle is suspected to be torsion, but there is no complete proof yet.
// This is the only file to edit when adding one.
//
// Each curve:
//   id          short name used in the page address (challenge.html?id=...); never change it once published
//   genus
//   dimension   dimension of the locus in the moduli space M_g: 0 for a single curve
//   signature   orders of the branch points of C -> C/Aut(C), e.g. [2, 3, 12]; [] when Aut(C) is trivial.
//               Leave it out if it is not known
//   orbitGenus  genus of C/Aut(C), when it is not 0
//   equations   list of equations in TeX, without the $ signs, one per line of the table
//   group       symbol of the (geometric) automorphism group in TeX, e.g. "C_9". Leave it out if it is not known
//   suspected   "chow" or "griffiths": where it is suspected to be torsion. This decides the table it appears in
//   griffithsLocus   for "chow": the id, in data/examples.js, of the family (or curve) known to be torsion in the
//               Griffiths group that contains it. Leave it out if there is none
//   example     optional: id of the curve's own entry in data/examples.js, if it has one
//   nonhyp      optional: why the curve is not hyperelliptic
//   verified    optional: what was checked on this site
//   notes       optional: anything else, e.g. why it is suspected and what is missing
// The last three are shown on the curve's own page; in them TeX goes between $...$ and {{signature|signature}} is a definition.
//
// The label is built automatically as U.genus.dimension.letter, e.g. U.3.0.a (U for unknown). The letters follow the order
// of this file, both tables together, so add new curves at the end. When a curve is removed, add  "label": "U.3.0.b"  to the
// curves after it, so that their labels do not change.
// Every backslash is doubled: "\\mathrm{PSL}_2(\\mathbb{F}_8)".
window.CERESA_CHALLENGES = [
  {
    "id": "quartic-1",
    "genus": 3,
    "dimension": 0,
    "signature": [2, 2, 2, 2, 3],
    "equations": ["x^3z + 2y^3z + 3x^2y^2 + 3xyz^2 - z^4 = 0"],
    "group": "S_3",
    "suspected": "chow",
    "griffithsLocus": "s3-quartic",
    "example": "s3-quartic",
    "nonhyp": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic.",
    "verified": "The quartic is smooth. Its automorphism group was computed numerically, from the action on the 24 flexes."
  },
  {
    "id": "quartic-2",
    "genus": 3,
    "dimension": 0,
    "signature": [],
    "equations": ["3x^4 + 3x^3y - 6x^3z - xy^3 - 6xyz^2 - 4xz^3 - y^4 - 2y^3z - 4yz^3 + 4z^4 = 0"],
    "group": "C_1",
    "suspected": "chow",
    "griffithsLocus": "sg162-19-quotient",
    "example": "sg162-19-member",
    "nonhyp": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic.",
    "verified": "The quartic is smooth. Its automorphism group was computed numerically, from the action on the 24 flexes."
  },
  {
    "id": "quartic-3",
    "genus": 3,
    "dimension": 0,
    "signature": [2, 2, 2, 2],
    "orbitGenus": 1,
    "equations": ["16x^3y + 108x^2y^2 + 288xy^3 + 216y^4 - 9x^2z^2 - 48xyz^2 - 54y^2z^2 + 3z^4 = 0"],
    "group": "C_2",
    "suspected": "chow",
    "griffithsLocus": "ls-d12-reflection-g3",
    "example": "ls-d12-reflection-member",
    "nonhyp": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic.",
    "verified": "The quartic is smooth. Its automorphism group was computed numerically, from the action on the 24 flexes."
  }
];
