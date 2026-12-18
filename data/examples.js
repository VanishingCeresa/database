// All the examples and references. This is the only file to edit when adding an example.
//
// Each example:
//   id          short name used in the page address (example.html?id=...); never change it once published
//   field       field of definition; $\overline{\mathbb{Q}}$ when the exact number field is not known
//   added       date the example was added, "YYYY-MM-DD"; it carries a NEW badge for 3 months
//   type        "curve" or "family"
//   name, equation (TeX) or description (plain text), field    shown on the example's own page
//   parameters  for a family: the parameters in its equation (e.g. ["t"]), shown in colour.
//               Equations use x, y (affine) or x, y, z (projective) with at most three variables,
//               and x_0, ..., x_n otherwise.
//   genus
//   dimension   dimension of the locus in the moduli space M_g: 0 for a single curve (or finitely many),
//               for a family the number of independent parameters (r - 3 when C/Aut(C) has genus 0
//               and r branch points)
//   gap         GAP id of the automorphism group, as [order, number], e.g. [48, 33]
//   signature   orders of the branch points of C -> C/Aut(C), e.g. [2, 3, 12]
//   orbitGenus  genus of C/Aut(C), when it is not 0 (the signature is then [orbitGenus; signature])
//   notA        when the example satisfies criterion (B) but not (A): why criterion (A) does not apply
//   group       symbol of the group in TeX, e.g. "C_9" (C_n = cyclic). Leave it out to show the GAP id instead
//   status      where the Ceresa cycle is torsion: "chow", "griffiths" or "conditional"
//   conjecture  only for "conditional": the conjecture it depends on
//   criterion   short name of the criterion that decides it
//   parent      when the example is obtained from another one: { "id": "fricke-macbeath", "relation": "Quotient of" }.
//               The "Decided by" column then links to that example
//   relations   optional further relations, same form as parent plus "how", e.g. a curve that is also a quotient
//               of another example: [{ "id": "...", "relation": "Quotient of", "how": "..." }]
//   proofs      optional further proofs of vanishing, besides proof/criterion/credit/year:
//               [{ "criterion", "status", "credit", "year", "text" }]. List every genuinely different proof,
//               but not one that obviously follows from another (e.g. Qiu–Zhang implies Laga–Shnidman (A)).
//               Two entries for the same curve should be merged into one entry, with relations and proofs.
//   nonhyp      { proved: true, how: "why the curve is not hyperelliptic" }
//   locus       for a family: { group, statement, source } saying exactly which members are torsion (or that none are)
//   verified    what was recomputed on this site
//   intro       optional opening paragraph of the example's own page (otherwise built from name and description)
//   model       optional: where the equation comes from and what was checked about it
//   proof, methods, computation, credit, year, notes, references     shown on the example's own page
//   seed        true = not yet checked against the references; delete once checked
//
// The label is built automatically as genus.groupidentifier.<kind><number>, e.g. 3.48-33.01.
// kind is 0 for a direct application of a criterion, 1 for a quotient of another example (parent with
// relation "Quotient of"); a quotient takes the group identifier of the curve it is a quotient of,
// e.g. 3.504-156.11. number counts the examples with the same genus, group and kind, in the order of this
// file. Add new examples at the end so that existing labels do not change.
// To override it for one example, add  "label": "..."  to that example.
//
// TeX goes between $...$ and every backslash is doubled: "$\\mathbb{Z}/9$".
// {{id|text}} makes "text" open the definition "id" from data/knowls.js.

window.CERESA_EXAMPLES = {
  "updated": "2026-12-18",
  "examples": [
    {
      "id": "beauville-picard",
      "type": "curve",
      "dimension": 0,
      "name": "Beauville's {{picard-curve|Picard curve}}",
      "equation": "y^3 = x^4 + x",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        9,
        1
      ],
      "signature": [
        3,
        9,
        9
      ],
      "group": "C_9",
      "status": "chow",
      "criterion": "Laga–Shnidman (A)",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Beauville showed that the image under the complex {{abel-jacobi|Abel–Jacobi map}} is torsion, and Beauville–Schoen proved that the cycle is torsion modulo {{algebraic-equivalence|algebraic equivalence}}. Torsion in the {{chow-group|Chow group}} follows from Laga–Shnidman's criterion (A), since $H^3(J)^{\\mathrm{Aut}(C)} = 0$.",
      "methods": [
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J)$",
        "Abel–Jacobi map"
      ],
      "credit": "A. Beauville; A. Beauville and C. Schoen; J. Laga and A. Shnidman",
      "year": "2021–2024",
      "notes": "The first known non-hyperelliptic curve with torsion Ceresa cycle.",
      "references": [
        "Bea21",
        "BS23",
        "LiSh22",
        "LS24"
      ],
      "seed": true,
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_9$, signature $(3,9,9)$: $A=0$, and non-hyperelliptic.",
      "proofs": [
        {
          "criterion": "Laga–Shnidman, Theorem C",
          "status": "chow",
          "credit": "J. Laga and A. Shnidman",
          "year": "2024",
          "text": "It is a {{picard-curve|Picard curve}} with $f = x^4 + x$, so $I = 0$, $J = -27$, $\\mathrm{disc}(f) = -27$ and $P_f = (0, -27)$ on $v^2 = 4u^3 + 729$. A point with $u = 0$ on $v^2 = 4u^3 + k$ has order $3$, so the cycle is torsion by [LS24, Theorem C] (checked on this site)."
        }
      ]
    },
    {
      "id": "picard-48",
      "type": "curve",
      "dimension": 0,
      "name": "The curve $y^4 = x^3 - 1$",
      "equation": "y^4 = x^3 - 1",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        48,
        33
      ],
      "signature": [
        2,
        3,
        12
      ],
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic. See also [QZ24, Lemma 3.1.1]."
      },
      "proof": "The invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ vanish, by a character-table computation. The Qiu–Zhang criterion then gives vanishing of the Ceresa cycle.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Character tables"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "Also given by $y^3 = x^4 + 1$. By [LS24, Example 3.1] it is the only non-hyperelliptic curve of genus 3 to which the Qiu–Zhang criterion applies.",
      "references": [
        "QZ24",
        "LiSh22",
        "LS24"
      ],
      "seed": true,
      "verified": "Recomputed on this site with ceresa_check.py: already the subgroup $C_{12}$ with signature $(3,4,12)$ gives $A=0$, and non-hyperelliptic.",
      "relations": [
        {
          "id": "genus9-cyclic-quartic",
          "relation": "Quotient of",
          "how": "It is the quotient by the normal Klein four-subgroup, the only non-hyperelliptic one among the $8$ quotients of genus $3$; a Magma computation by the site maintainers gives the model $-s X^4 + s Y^3 Z - 6Y^2Z^2 - 4s YZ^3 + 24Z^4 = 0$ with $s = 2\\zeta_{12}^2 - 1 = \\sqrt{-3}$. Checked on this site: in the chart $Z = 1$ this reads $X^4 = Y^3 + 2sY^2 - 4Y - 8s$, and translating $Y$ removes both the quadratic and the linear term (as $-4 - (2s)^2/3 = 0$), leaving $X^4 = Y^3 - \\tfrac{64}{9}s$, which is isomorphic to $y^4 = x^3 - 1$."
        },
        {
          "id": "g9-quotient-g5-28",
          "relation": "Quotient of",
          "how": "It is the quotient of $y^4 = x(x^2+3)^2(x^2-6x-3)$ by the involution $(x,y) \\mapsto (-3/x,\\,-3y/x^2)$, which has no fixed points. The functions $W = x - 3/x$ and $z = y/x$ are invariant and satisfy $z^4 = (W^2+12)(W-6)$; with $u = W - 2$ this is $z^4 = u^3 - 64$, which is isomorphic to $y^4 = x^3 - 1$ over $\\mathbb{Q}(\\sqrt{2})$. Checked on this site."
        }
      ],
      "proofs": [
        {
          "criterion": "Laga–Shnidman, Theorem C",
          "status": "chow",
          "credit": "J. Laga and A. Shnidman",
          "year": "2024",
          "text": "As $y^3 = x^4 + 1$ it is a {{picard-curve|Picard curve}} $y^3 = f(x)$. By [LS24, Theorem C] the Ceresa cycle of a Picard curve is torsion exactly when $P_f = (I, J)$ is torsion on $E_f \\colon v^2 = 4u^3 - 27\\,\\mathrm{disc}(f)$, where $f = x^4 + ax^2 + bx + c$, $I = a^2 + 12c$, $J = 72ac - 2a^3 - 27b^2$. Here $I = 12$, $J = 0$ and $\\mathrm{disc}(f) = 256$, so $P_f = (12, 0)$ has order $2$ (checked on this site)."
        },
        {
          "criterion": "Quotient of the genus 9 curve",
          "via": "genus9-cyclic-quartic",
          "status": "chow",
          "text": "It is a quotient of the <a href=\"example.html?id=genus9-cyclic-quartic\">genus 9 curve</a> (see Quotients and families), whose Ceresa cycle vanishes, and vanishing passes to quotients by pushforward."
        },
        {
          "criterion": "Lilienfeldt–Shnidman",
          "status": "griffiths",
          "credit": "D. Lilienfeldt and A. Shnidman",
          "year": "2022",
          "text": "Earlier, as the cyclic Fermat quotient $D^{12}$, the cycle was shown to be torsion in the {{griffiths-group|Griffiths group}} [LiSh22]."
        }
      ]
    },
    {
      "id": "fm-quotient",
      "type": "curve",
      "dimension": 0,
      "name": "Genus 3 quotient of the Fricke–Macbeath curve",
      "description": "Quotient of the Fricke–Macbeath curve by an involution",
      "equation": "3X^4 - 2X^3Y - 4X^3Z + X^2Y^2 - 4X^2YZ + 2X^2Z^2 - XY^3 - 4XYZ^2 - 4XZ^3 + 2Y^2Z^2 - 2YZ^3 + 4Z^4 = 0",
      "model": "Computed on this site, starting from Brock's model $1 + 7xy + 21x^2y^2 + 35x^3y^3 + 28x^4y^4 + 2x^7 + 2y^7 = 0$ of the <a href=\"example.html?id=fricke-macbeath\">Fricke–Macbeath curve</a>. All involutions of $\\mathrm{PSL}_2(\\mathbb{F}_8)$ are conjugate, so the quotient may be taken by the swap $(x,y) \\mapsto (y,x)$. In $s = x + y$, $p = xy$ the quotient is the plane curve of degree $7$ $$1 + 7p + 21p^2 + 35p^3 + 28p^4 + 2(s^7 - 7s^5p + 14s^3p^2 - 7sp^3) = 0.$$ The holomorphic forms on the Fricke–Macbeath curve are $Q\\,dx/F_y$ with $Q$ an adjoint polynomial of degree $\\le 5$ (vanishing at the $14$ nodes); since the swap maps $dx/F_y$ to $-dx/F_y$, the invariant forms are those with $Q(y,x) = -Q(x,y)$, a space of dimension $3$ with basis $(x - y)X$, $(x - y)Y$, $(x - y)Z$, where $X = 1 + 3p + 4p^2$, $Y = s + ps + 2(s^4 - 3s^2p + p^2)$, $Z = s^2 - p - s^3 + 2sp + 2p(s^2 - p)$. So $(X : Y : Z)$ is the canonical map of the quotient, and the quartic above is the relation among $X, Y, Z$; checked with SymPy that it vanishes identically on the degree $7$ model. No conic passes through the image, so the quotient is not hyperelliptic and the quartic is its canonical model.",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": null,
      "signature": [],
      "status": "chow",
      "criterion": "Quotient of the Fricke–Macbeath curve",
      "nonhyp": {
        "proved": true,
        "how": "Shown by Top–Verschoor, as cited in [QZ24, Cor. 3.3.2]."
      },
      "proof": "The Ceresa cycle of the Fricke–Macbeath curve vanishes, and vanishing passes to the quotient by pushforward. The quotient does not satisfy the Qiu–Zhang criterion itself: its invariants $\\bigl((H^1)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}}$ are non-zero.",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "An example where the cycle vanishes although the criterion does not apply. [QZ24, Cor. 3.3.2, Lemma 3.3.3]",
      "references": [
        "QZ24",
        "TV18"
      ],
      "seed": true,
      "parent": {
        "id": "fricke-macbeath",
        "relation": "Quotient of"
      }
    },
    {
      "id": "picard-family",
      "type": "family",
      "dimension": 2,
      "name": "{{picard-curve|Picard curves}}",
      "equation": "y^3 = x^4 + a x^2 + b x + c",
      "genus": 3,
      "field": "any, characteristic $\\neq 3$",
      "gap": [
        3,
        1
      ],
      "signature": [
        3,
        3,
        3,
        3,
        3
      ],
      "group": "C_3",
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Criterion (B) applies because $H^0(J,\\Omega^3_J)^{\\mathrm{Aut}(C)} = 0$, and the case of the {{hodge-conjecture|Hodge conjecture}} it needs was proved by Schoen, so the result is unconditional. For a general Picard curve the cycle is not torsion in the {{chow-group|Chow group}}.",
      "methods": [
        "Invariant holomorphic 3-forms on $J$",
        "A known case of the Hodge conjecture"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "references": [
        "LS24"
      ],
      "seed": true,
      "notes": "The group and signature are those of the general member. The torsion locus in the Chow group has infinitely many components [LS24].",
      "locus": {
        "group": "Chow group",
        "statement": "For $C_f\\colon y^3 = f(x) = x^4+ax^2+bx+c$, the Ceresa cycle is torsion in the Chow group if and only if the point $$P_f = \\bigl(a^2+12c,\\ 72ac-2a^3-27b^2\\bigr)$$ is a torsion point of the elliptic curve $E_f\\colon y^2 = 4x^3 - 27\\,\\mathrm{disc}(f)$.",
        "source": "[LS24, Theorem C]"
      },
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_3$, signature $(3,3,3,3,3)$: $A=2$ and $B=0$, so (B) applies and (A) does not.",
      "parameters": [
        "a",
        "b",
        "c"
      ],
      "notA": "The automorphism $\\sigma: y \\mapsto \\zeta_3 y$ acts on the basis $\\frac{dx}{y^2}, \\frac{x\\,dx}{y^2}, \\frac{dx}{y}$ of $H^0(C,\\Omega^1)$ by $\\zeta_3^{-2}, \\zeta_3^{-2}, \\zeta_3^{-1}$. Since $\\zeta_3^{-2}\\cdot\\zeta_3^{-2} = \\zeta_3^{-1}$, the class $\\frac{dx}{y^2} \\wedge \\frac{x\\,dx}{y^2} \\otimes \\overline{\\frac{dx}{y}}$ and its complex conjugate are invariant in $H^3(J)$: they have Hodge types $(2,1)$ and $(1,2)$, so $A = 2$, while there is no invariant of type $(3,0)$, so $B = 0$."
    },
    {
      "id": "bielliptic-picard",
      "type": "family",
      "dimension": 1,
      "name": "{{bielliptic|Bielliptic}} Picard curves",
      "equation": "y^3 = x^4 + 2t\\,x^2 + 1",
      "genus": 3,
      "field": "any, characteristic $\\neq 2, 3$",
      "gap": [
        6,
        2
      ],
      "signature": [
        2,
        3,
        3,
        6
      ],
      "group": "C_6",
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "These are Picard curves, so the cycle is torsion in the {{griffiths-group|Griffiths group}}. In the {{chow-group|Chow group}}, the motive that controls the cycle is the $\\mathfrak{h}^1$ of an elliptic curve, which turns the question into one about a point.",
      "methods": [
        "Bielliptic cover",
        "Chow motives",
        "Points on an elliptic curve"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2023",
      "references": [
        "LS23",
        "LS24"
      ],
      "seed": true,
      "notes": "The group and signature are those of the general member. There are infinitely many members with torsion Ceresa cycle, of unbounded order.",
      "locus": {
        "group": "Chow group",
        "statement": "The Ceresa cycle of $C_t\\colon y^3 = x^4+2tx^2+1$ is torsion in the Chow group if and only if $$Q_t = \\bigl(\\sqrt[3]{t^2-1},\\ t\\bigr)$$ is a torsion point of the elliptic curve $y^2 = x^3+1$.",
        "source": "[LS23, Theorem 1.1]"
      },
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_6$, signature $(2,3,3,6)$: $A=2$ and $B=0$.",
      "parameters": [
        "t"
      ],
      "notA": "A generator of $G = C_6$ acts on $H^0(C,\\Omega^1)$ with eigenvalues $\\zeta, \\zeta^4, \\zeta^5$ ($\\zeta = e^{2\\pi i/6}$, up to the choice of generator). Since $\\zeta \\cdot \\zeta^4 = \\zeta^5$, the wedge of the first two forms tensored with the conjugate of the third is an invariant class of type $(2,1)$, and with its conjugate this gives $A = 2$. The product of all three eigenvalues is $\\zeta^{10} \\ne 1$, so $B = 0$."
    },
    {
      "id": "bring",
      "type": "curve",
      "dimension": 0,
      "name": "Bring's curve",
      "equation": "\\textstyle\\sum_{i=0}^{4} x_i = \\sum_{i=0}^{4} x_i^2 = \\sum_{i=0}^{4} x_i^3 = 0 \\quad \\subset \\mathbb{P}^4",
      "genus": 4,
      "field": "$\\mathbb{Q}$",
      "gap": [
        120,
        34
      ],
      "signature": [
        2,
        4,
        5
      ],
      "group": "S_5",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "[QZ24, Lemma 3.1.1] together with Klein's classification."
      },
      "proof": "$H^1(C)$ is twice a single irreducible representation of $S_5 \\cong \\mathrm{PGL}_2(\\mathbb{F}_5)$, and its triple tensor power has no invariants. The Qiu–Zhang criterion gives vanishing of the Ceresa cycle.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Representations of $\\mathrm{PGL}_2(\\mathbb{F}_q)$"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "This is the largest automorphism group in genus 4. It is also a geometric component of the modular curve $Y(2,5)$ [Q, Ex. 4.5.4].",
      "references": [
        "QZ24",
        "Q"
      ],
      "seed": true,
      "relations": [
        {
          "id": "ls-d5",
          "relation": "Member of",
          "how": "It is the member $t = \\pm i$ (the values $t$ and $-t$ give isomorphic curves). At $t = i$ write $A = \\frac{x+1}{x-1}$ and $B = \\frac{x+i}{x-i}$, so the curve is $y^5 = AB^2$. Its four branch points $-1, -i, 1, i$, with exponents $1, 2, 4, 3$, form a square, and the rotation $x \\mapsto ix$ permutes them cyclically and multiplies each exponent by $2$. Indeed $A(ix) = B(x)^{-1}$ and $B(ix) = A(x)$, so $A(ix)B(ix)^2 = (AB^2)^2/B^5$, and $\\varepsilon(x,y) = \\bigl(ix,\\ y^2\\,\\frac{x-i}{x+i}\\bigr)$ is an automorphism of order $4$ on the $x$-line. With $\\rho\\colon y \\mapsto \\zeta_5 y$ this gives $\\mathrm{Aut}(C_{\\pm i}) \\supseteq \\langle\\rho,\\varepsilon\\rangle \\cong \\mathbb{Z}/5 \\rtimes \\mathbb{Z}/4$. Now $\\mathrm{Aut}$ of Bring's curve $\\{\\sum x_j = \\sum x_j^2 = \\sum x_j^3 = 0\\} \\subset \\mathbb{P}^4$ is $S_5$. A $5$-cycle fixes exactly the four points $(1,\\zeta^k,\\zeta^{2k},\\zeta^{3k},\\zeta^{4k})$, $k = 1,\\dots,4$, so by Riemann–Hurwitz the quotient is $\\mathbb{P}^1$ with four branch points. The normaliser of the $5$-cycle, of order $20$, induces a cyclic group of order $4$ on this $\\mathbb{P}^1$; it permutes the branch points transitively (so they form a square) and acts on $\\mathbb{Z}/5$ by an automorphism of order $4$ (so it multiplies the exponents by $2$). Hence the configuration is a square with exponents $e, 2e, 4e, 3e$ in cyclic order, the same as for $C_{\\pm i}$ (a reversed cyclic order is undone by a reflection of the square, which is a Möbius map). A cyclic cover of $\\mathbb{P}^1$ is determined by its branch points and exponents, so $C_{\\pm i}$ is isomorphic to Bring's curve."
        }
      ],
      "verified": "Recomputed on this site with ceresa_check.py: $G=S_5$, signature $(2,4,5)$: $A=0$, and non-hyperelliptic.",
      "proofs": [
        {
          "criterion": "Qiu (modular curves)",
          "status": "chow",
          "credit": "C. Qiu",
          "year": "2023–2025",
          "text": "Bring's curve is a geometric component of the modular curve $Y(2,5)$ [Q, Ex. 4.5.4], and Qiu shows by the vanishing of local trilinear forms that the Ceresa cycle of $Y(2,5)$ vanishes [Q, Theorem 4.5.2]."
        }
      ]
    },
    {
      "id": "trigonal-72",
      "type": "curve",
      "dimension": 0,
      "name": "A cyclic trigonal curve of genus 4",
      "equation": "y^3 = (x^3 - 1)^2 (x^3 + 1)",
      "genus": 4,
      "field": "$\\mathbb{Q}$",
      "gap": [
        72,
        40
      ],
      "signature": [
        2,
        4,
        6
      ],
      "group": "S_3 \\wr C_2",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "Stated in [QZ24, §4]. Add the argument here."
      },
      "proof": "The invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ vanish, by a character-table computation, so the Qiu–Zhang criterion applies.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Character tables"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "[QZ24, §4.1.3]. It is also a geometric component of the {{shimura-curve|Shimura curve}} $Y_0^{54}(1)$ of [Q, §3.1], for the quaternion algebra over $\\mathbb{Q}$ ramified at $2$ and $3$ (see the second proof). Its Jacobian is isogenous over $\\overline{\\mathbb{Q}}$ to $E^4$, with $E$ the elliptic curve 54.a (without CM): for the model above, $\\#C(\\mathbb{F}_p) = p + 1 - 4a_p(54.2.\\mathrm{a.a})$ for all $21$ primes $p \\equiv 1 \\pmod 3$ below $200$ (checked on this site).",
      "references": [
        "QZ24",
        "Q"
      ],
      "proofs": [
        {
          "criterion": "Qiu (Shimura curves)",
          "status": "chow",
          "credit": "C. Qiu",
          "year": "2023–2026",
          "text": "Let $B$ be the quaternion algebra over $\\mathbb{Q}$ ramified at $2$ and $3$, and $Y_0^{54}(1)$ the Shimura curve with level $\\mathcal{O}_{B_2}^\\times$ at $2$ and $1 + \\mathfrak{m}_{B_3}^2$ at $3$. Qiu shows that $Y_0^{54}(1)$ is auto-critical [Q, Theorem 4.4.1 (1.a), $A = 3^3 \\cdot 2$, $N = 1$], so the Ceresa cycle of each of its geometric components vanishes [Q, Lemma 3.3.1]. Each component is isomorphic to this curve (computed on this site). By [Q, (3.3)], $Y_0^{54}(1)_{\\mathbb{C}}$ has two components. The representations occurring are the transfers of the newforms 54.2.a.a and 54.2.a.b, each supercuspidal of conductor $3$ at $3$ with a $4$-dimensional transfer to $B_3^\\times$, so by [Q, (3.7)] the genus is $2 \\cdot 4 = 8$ and each component has genus $4$. This agrees with Riemann–Hurwitz for the cover of $Y_0^{6}(1) \\simeq \\mathbb{P}^1$, which has group of order $36$ and branch points of orders $2, 2, 3, 3$. The stabiliser of a component acts through $B_3^\\times/\\mathbb{Q}_3^\\times(1 + \\mathfrak{m}_{B_3}^2) \\simeq \\mathbb{F}_9 \\rtimes D_4 \\simeq S_3 \\wr C_2 = [72,40]$, which has no elements of order $12$ and only normal elements of order $3$, so Riemann–Hurwitz forces signature $(2,4,6)$. The $144$ generating vectors of type $(2,4,6)$ of this group form a single orbit under its automorphism group, of order $144$, so there is only one curve with such an action, and it is this one. The point counts in the notes confirm this."
        }
      ],
      "seed": true,
      "parent": {
        "id": "family-g4",
        "relation": "Member of",
        "how": "It is the member $t = -1$: then $(x^3+t)^2(tx^3-1) = -(x^3-1)^2(x^3+1)$, and $y \\mapsto -y$ gives the equation above (checked on this site)."
      }
    },
    {
      "id": "family-g4",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $S_3 \\times S_3$ symmetry",
      "genus": 4,
      "field": "$\\overline{\\mathbb{Q}}$",
      "gap": [
        36,
        10
      ],
      "signature": [
        2,
        2,
        2,
        3
      ],
      "group": "S_3^2",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "$H^1(C)$ decomposes explicitly under $S_3 \\times S_3$, and its triple tensor power has no invariants, with no computer calculation needed. The Qiu–Zhang criterion applies to every member.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Hurwitz spaces",
        "Hypergeometric curves"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "The equation is the model given in [Shn]. Equations are not computed in [QZ24, §4.2.1]. <b>Other models</b> (computed on this site). (1) The family is the subfamily $C_\\lambda : y^3 = x^2(x-1)^2\\bigl(x^3 - \\lambda x^2 + (\\lambda-3)x + 1\\bigr)$ of the <a href=\"example.html?id=ls-trigonal-g4\">three-parameter family</a>; see Quotients and families. (2) It is the family of hypergeometric curves $X_{3,\\mu} : (x^3-1)(y^3-1) = \\mu$ of Asakura–Otsubo, $\\mu \\ne 0, 1, \\infty$ [EN25]: with $Y = y(x^3-1)$ this is $Y^3 = (x^3-1)^2\\bigl(x^3-(1-\\mu)\\bigr)$. Rescaling $x$ by a cube root of $-t$ turns the equation above into $X_{3,\\mu}$ with $\\mu = 1 + 1/t^2$. The Möbius map $m(x) = \\frac{\\zeta^2 x + \\zeta}{x + \\zeta}$, $\\zeta = e^{2\\pi i/3}$, sends $0, 1, \\infty$ to $1, \\zeta, \\zeta^2$, conjugates $\\bar\\sigma(x) = \\frac{1}{1-x}$ to $x \\mapsto \\zeta x$, and sends the roots of $f$ to the cube roots of $\\frac{\\lambda - 3\\zeta - 3}{\\lambda + 3\\zeta}$; since a cyclic triple cover of $\\mathbb{P}^1$ is determined by its branch points and exponents, $C_\\lambda \\simeq X_{3,\\mu}$ with $\\mu = \\frac{3\\sqrt{-3}}{\\lambda + 3\\zeta}$. The discriminant of $f$ is $(\\lambda^2 - 3\\lambda + 9)^2$, and its zeros $\\lambda = -3\\zeta, -3\\zeta^2$ correspond to $\\mu = \\infty, 1$, so the smooth members match exactly. Point counts over $\\mathbb{F}_p$ for the primes $p \\equiv 1 \\pmod 3$ below $75$ agree with these isomorphisms up to cubic twists.",
      "references": [
        "QZ24",
        "Shn",
        "EN25"
      ],
      "seed": true,
      "equation": "y^3 = (x^3+t)^2\\,(t x^3 - 1)",
      "verified": "Recomputed on this site with ceresa_check.py: $G=S_3\\times S_3$, signature $(2,2,2,3)$: $A=0$, and non-hyperelliptic.",
      "parameters": [
        "t"
      ],
      "relations": [
        {
          "id": "ls-trigonal-g4",
          "relation": "Member of",
          "how": "It is the subfamily $C_\\lambda : y^3 = x^2(x-1)^2\\bigl(x^3 - \\lambda x^2 + (\\lambda-3)x + 1\\bigr)$, cut out by asking that the order-$3$ Möbius map $\\bar\\sigma(x) = \\frac{1}{1-x}$, which cycles the branch points $0 \\to 1 \\to \\infty \\to 0$ of exponent $2$, permute the three roots of $f$. If $r$ is a root, the roots are $r, \\frac{1}{1-r}, \\frac{r-1}{r}$, with product $-1$ and second symmetric function equal to their sum minus $3$; this gives $f$ above with $\\lambda$ the sum of the roots. Then $f\\bigl(\\frac{1}{1-x}\\bigr) = -f(x)/(1-x)^3$, and $\\bar\\sigma$ lifts to the automorphism $(x,y) \\mapsto \\bigl(\\frac{1}{1-x}, \\frac{-y}{(1-x)^3}\\bigr)$. The isomorphism with the equation above is in the notes (computed on this site)."
        }
      ],
      "proofs": [
        {
          "criterion": "Eskandari–Nemoto",
          "status": "chow",
          "credit": "P. Eskandari and Y. Nemoto",
          "year": "2025",
          "text": "Every member is a hypergeometric curve $X_{3,\\mu} : (x^3-1)(y^3-1) = \\mu$ (see the notes). Eskandari and Nemoto prove that for every $\\mu \\ne 0, 1, \\infty$ and every base divisor supported on the cusps, the modified diagonal cycle of $X_{3,\\mu}$, hence its Ceresa cycle, is torsion in the Chow group [EN25, Theorem 1.2], using the criteria of Qiu–Zhang and of Laga–Shnidman. They present it as a family other than that of Qiu–Zhang; the isomorphism in the notes shows that the two families coincide."
        }
      ]
    },
    {
      "id": "wiman-160",
      "type": "curve",
      "dimension": 0,
      "name": "Wiman's curve with 160 automorphisms",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "$\\mathrm{Aut}(C)$ contains $C_2^4$, and a curve of genus $5$ with an action of $C_2^4$ is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}$",
      "gap": [
        160,
        234
      ],
      "signature": [
        2,
        4,
        5
      ],
      "group": "C_2^4 \\rtimes D_5",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "$|\\mathrm{Aut}(C)| = 160 > \\max\\{8(g+1),\\, 120\\} = 120$, so $C$ is not hyperelliptic by [QZ24, Lemma 3.1.1]."
      },
      "proof": "The invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ vanish, by a character-table computation, so the Qiu–Zhang criterion applies.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Character tables"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "references": [
        "Swi16",
        "QZ24",
        "Lat23"
      ],
      "seed": true,
      "proofs": [
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "$\\mathrm{Aut}(C)$ contains $C_2^4$. A curve of genus $5$ with an action of $C_2^4$ has signature $(0;2,2,2,2,2)$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "equation": "x_0^2 + x_1^2 + x_2^2 + x_3^2 + x_4^2 = 0, \\quad x_0^2 + \\zeta\\,x_1^2 + \\zeta^2x_2^2 + \\zeta^3x_3^2 + \\zeta^4x_4^2 = 0, \\quad \\zeta^4x_0^2 + \\zeta^3x_1^2 + \\zeta^2x_2^2 + \\zeta\\,x_3^2 + x_4^2 = 0 \\quad \\subset \\mathbb{P}^4",
      "model": "Here $\\zeta = e^{2\\pi i/5}$. Wiman's model, as given in [Swi16, §4.3, Genus 5, Locus 2], where the automorphism group is generated by $(x_0, \\dots, x_4) \\mapsto (-x_3, x_2, x_1, -x_0, -x_4)$ and $(x_0, \\dots, x_4) \\mapsto (-x_0, x_4, -x_3, x_2, -x_1)$; the sign changes of the coordinates form the normal subgroup $C_2^4$. The quadrics are $\\sum_k \\zeta^{mk} x_k^2$ for $m = 0, 1, -1$, so $C$ is the <a href=\"example.html?id=humbert\">Humbert curve</a> $x_k^2 = \\zeta^{2k}U + \\zeta^{-2k}V$, and $C \\to C/C_2^4 \\simeq \\mathbb{P}^1$ is branched over $U/V = -\\zeta^k$, the vertices of a regular pentagon, whose symmetry group $D_5$ lifts to $C$. Since the fifth roots of unity form a divisor defined over $\\mathbb{Q}$, the curve is defined over $\\mathbb{Q}$. A model over $\\mathbb{Q}$: write $X = X_0 + X_1t + X_2t^2 + X_3t^3 + X_4t^4$ in $\\mathbb{Q}[t]/(t^5 - 1)$ and ask that $X^2$ have no terms in $t^2, t^3, t^4$, that is, $X_1^2 + 2X_0X_2 + 2X_3X_4 = X_4^2 + 2X_0X_3 + 2X_1X_2 = X_2^2 + 2X_0X_4 + 2X_1X_3 = 0$. Checked on this site with SymPy: this model is smooth, and $x_k = \\zeta^k \\sum_j X_j \\zeta^{jk}$ carries the ideal of Wiman's model onto it; the two maps above preserve Wiman's ideal.",
      "relations": [
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "The model above is an intersection of three diagonal quadrics, with branch points the vertices of a regular pentagon."
        }
      ]
    },
    {
      "id": "wiman-96",
      "type": "curve",
      "dimension": 0,
      "name": "The modular curve $X_0(72)$ (Wiman's curve with 96 automorphisms)",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "$\\mathrm{Aut}(C)$ contains $C_2^4$, and a curve of genus $5$ with an action of $C_2^4$ is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}$",
      "gap": [
        96,
        195
      ],
      "signature": [
        2,
        4,
        6
      ],
      "group": "\\mathrm{GL}_2(\\mathbb{Z}/4)",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "$X_0(72)$ is not in <a href=\"non-hyperelliptic.html#ogg\">Ogg's list</a> of hyperelliptic curves $X_0(N)$ [Ogg74, Theorem 2]."
      },
      "proof": "The invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ vanish, by a character-table computation, so the Qiu–Zhang criterion applies.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Character tables"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "Qiu shows that among the curves $X_0(N)$ the only non-hyperelliptic ones with vanishing Ceresa cycle are $X_0(54)$ and $X_0(72)$ [Q, Theorem 4.2.1]. A geometric component $X$ of the modular curve $Y(8,3) = Y(\\Gamma_0(8) \\cap \\Gamma(3))$ has genus $5$ and $\\mathrm{Aut}(X) \\cong \\mathrm{GL}_2(\\mathbb{Z}/4)$, acting with signature $(0;2,4,6)$ [Q, Ex. 4.5.5]. This curve is $X_0(72)$ over $\\mathbb{C}$: a curve with an action of this group with this signature is unique, since the $96$ generating vectors of type $(2,4,6)$ in $\\mathrm{GL}_2(\\mathbb{Z}/4)$ form a single orbit under $\\mathrm{Aut}(\\mathrm{GL}_2(\\mathbb{Z}/4))$, which has order $96$ (checked on this site). Earlier versions of [Q] gave genus $4$ and automorphism group $S_4$ for this component; version 3 corrects this.",
      "references": [
        "QZ24",
        "Q",
        "Lat23",
        "Ogg74"
      ],
      "seed": true,
      "proofs": [
        {
          "criterion": "Qiu (modular curves)",
          "status": "chow",
          "credit": "C. Qiu",
          "year": "2023–2025",
          "text": "The curve is $X_0(72)$ [Q, Ex. 4.2.4], and Qiu shows by the vanishing of local trilinear forms that the Ceresa cycle of $X_0(72)$ vanishes [Q, Theorem 4.2.1, Ex. 4.1.9 (5)]. Qiu also shows that $Y(8,3)$, whose geometric components are isomorphic to this curve (see the notes), is auto-critical [Q, Theorem 4.5.2]."
        },
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "$\\mathrm{Aut}(C) \\simeq \\mathrm{GL}_2(\\mathbb{Z}/4)$ contains $C_2^4$, the kernel of reduction modulo $2$. A curve of genus $5$ with an action of $C_2^4$ has signature $(0;2,2,2,2,2)$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "intro": "The classical modular curve $X_0(72)$, of genus $5$ [Q, Ex. 4.2.4]. It is also one of Wiman's two curves of genus $5$ with a large automorphism group, here $\\mathrm{GL}_2(\\mathbb{Z}/4)$ of order $96$, studied in [QZ24, §4.1.5]. Over $\\mathbb{C}$ it is also a geometric component of the modular curve $Y(8,3)$ [Q, Ex. 4.5.5] (see the notes), and the modular curve $X_H(48) = X(\\Gamma_H)$, with $\\Gamma_H = \\{\\gamma \\in \\Gamma_0(48) : d \\equiv \\pm 1 \\bmod 12\\}$ and $H = \\{1, 11, 13, 23, 25, 35, 37, 47\\} \\subset (\\mathbb{Z}/48)^\\times$, the kernel of the quadratic character $(\\frac{12}{\\cdot})$; see the equation section.",
      "equation": "x_0x_3 = x_1^2 - x_2^2, \\quad x_1^2 + x_2^2 = x_4^2, \\quad x_3^2 + 2x_4^2 = 3x_0^2 \\quad \\subset \\mathbb{P}^4",
      "model": "Canonical model computed on this site with PARI/GP. With the newforms $f_{72}$, $f_{36}$, $f_{24}$ of levels $72$, $36$, $24$ (LMFDB 72.2.a.a, 36.2.a.a, 24.2.a.a), the coordinates are the basis $x_0 = f_{72}(q)$, $x_1 = f_{36}(q)$, $x_2 = 2f_{36}(q^2)$, $x_3 = f_{24}(q) - 3f_{24}(q^3)$, $x_4 = f_{24}(q) + 3f_{24}(q^3)$ of $S_2(\\Gamma_0(72))$, and the three quadrics are the relations among them, checked to precision $q^{400}$, beyond the Sturm bound. A complete intersection of three quadrics in $\\mathbb{P}^4$ has degree $8 = 2g-2$, so this is the whole canonical curve. Over $\\mathbb{Q}(\\sqrt{-3})$, with $u, v = x_3 \\pm \\sqrt{-3}\\,x_0$, the equations become diagonal: $u^2 - v^2 = 4\\sqrt{-3}\\,(x_1^2 - x_2^2)$, $x_1^2 + x_2^2 = x_4^2$, $u^2 + v^2 + 4x_4^2 = 0$, so $X_0(72)$ is a Humbert curve. The modular curve $X_H(48)$: computed on this site in the same way from the basis of $S_2(\\Gamma_H)$ with integer $q$-expansions $x_0 = q - q^3 - 2q^5 + q^9 + 4q^{11} + \\cdots$, $x_1 = x_0(q^2)$, $x_2 = q + q^3 - 2q^5 + q^9 - 4q^{11} + \\cdots$, $x_3 = 2q - 6q^9 - 4q^{13} + \\cdots$, $x_4 = -6q^3 + 12q^7 + \\cdots$ (precision $q^{900}$), its canonical model is $x_2^2 = x_0^2 + 4x_1^2$, $x_3x_4 = -12x_1^2$, $x_4^2 - 3x_3^2 = -12x_0^2 - 24x_1^2$. It is also a Humbert curve, and its five branch points are Möbius-equivalent to those of $X_0(72)$ (the $j$-invariants of the five elliptic quotients are $0, 0, 2048/3, 2048/3, 2048/3$ for both), so the two curves are isomorphic over $\\mathbb{C}$. Whether they are isomorphic over $\\mathbb{Q}$ is not checked here.",
      "relations": [
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "The diagonal form of the model above exhibits it as a Humbert curve."
        }
      ]
    },
    {
      "id": "family-g5",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family of genus 5",
      "description": "Curves with a $(\\mathbb{Z}/2)^2 \\wr \\mathbb{Z}/2$-action of signature $(2,2,2,4)$",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "$\\mathrm{Aut}(C)$ contains $C_2^4$, and a curve of genus $5$ with an action of $C_2^4$ is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}(s)$",
      "gap": [
        32,
        27
      ],
      "signature": [
        2,
        2,
        2,
        4
      ],
      "group": "C_2^2 \\wr C_2",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "Every member is a Humbert curve (see the equation section), and a Humbert curve is an intersection of three quadrics in $\\mathbb{P}^4$, its canonical model; a hyperelliptic curve of genus $5$ has no such model, its canonical image being a rational normal curve. Also stated in [QZ24, §4]."
      },
      "proof": "The Qiu–Zhang criterion applies to every member of the family: already the base group $C_2^4$ has no invariants in $H^1(C)^{\\otimes 3}$, as for every <a href=\"example.html?id=humbert\">Humbert curve</a>.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Hurwitz spaces"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "The equation above was not in [QZ24, §4.2.2]; it is computed on this site, as explained under the equation. Members in the catalogue: the modular curve $X_H(40)$ ($s = \\sqrt{5}$) and a genus 5 quotient of the genus 9 curve ($s = e^{i\\pi/6}$).",
      "references": [
        "QZ24",
        "Lat23"
      ],
      "seed": true,
      "proofs": [
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "$\\mathrm{Aut}(C) \\simeq C_2^2 \\wr C_2$ contains $C_2^4$. A curve of genus $5$ with an action of $C_2^4$ has signature $(0;2,2,2,2,2)$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "equation": "x_1^2 + x_2^2 = 2x_0^2, \\quad x_3^2 + x_4^2 = 2x_0^2, \\quad s\\,(x_2^2 - x_1^2) = x_4^2 - x_3^2 \\quad \\subset \\mathbb{P}^4",
      "parameters": [
        "s"
      ],
      "model": "Computed on this site. A curve of genus $5$ with an action of $C_2^2 \\wr C_2$ is a <a href=\"example.html?id=humbert\">Humbert curve</a> for the base group $C_2^4$, so it is $x_k^2 = \\ell_k(U,V)$, $k = 0, \\dots, 4$, and $C \\to C/C_2^4 \\simeq \\mathbb{P}^1$ is branched over the $5$ zeros of the $\\ell_k$. The remaining involution acts on $\\mathbb{P}^1$ preserving these $5$ points, so it fixes one of them and swaps the other two pairs; moving its fixed points to $0$ and $\\infty$, the branch points are $0, \\pm 1, \\pm s$, and $\\ell_0 = U$, $\\ell_{1,2} = U \\mp V$, $\\ell_{3,4} = U \\mp sV$ give the equations above. Conversely, for every $s$ with $s^2 \\neq 0, 1$ the involution $x_1 \\leftrightarrow x_2$, $x_3 \\leftrightarrow x_4$ together with the sign changes of the coordinates generates $(C_2^5/\\langle -1 \\rangle) \\rtimes C_2 \\simeq C_2^2 \\wr C_2$: as a module over the swap, $C_2^5/\\langle -1 \\rangle$ is the sum of two regular representations. The parameters $s$, $-s$, $1/s$, $-1/s$ give isomorphic curves. Members with more symmetric branch points have a larger automorphism group.",
      "relations": [
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "Every member is a Humbert curve, for the base group $C_2^4$ of $C_2^2 \\wr C_2$: the equations above are diagonal."
        }
      ]
    },
    {
      "id": "fricke-macbeath",
      "type": "curve",
      "dimension": 0,
      "name": "Fricke–Macbeath curve",
      "description": "The unique Hurwitz curve of genus 7",
      "intro": "The Fricke–Macbeath curve is the unique {{hurwitz-curve|Hurwitz curve}} of genus $7$: its {{automorphism-group|automorphism group}} $\\mathrm{PSL}_2(\\mathbb{F}_8)$, of order $504 = 84(g-1)$, attains the Hurwitz bound. It was found by Fricke and studied by Macbeath [Mac65].",
      "equation": "1 + 7xy + 21x^2y^2 + 35x^3y^3 + 28x^4y^4 + 2x^7 + 2y^7 = 0",
      "model": "Affine plane model of degree $8$, attributed to Bradley Brock in [TV18, p. 119]. Checked on this site: the curve is irreducible over $\\mathbb{Q}$, its only singular points are $14$ ordinary double points (all affine; the two points at infinity are smooth), so its genus is $21 - 14 = 7$; it is invariant under $(x,y)\\mapsto(\\zeta_7 x, \\zeta_7^{-1}y)$ and $(x,y)\\mapsto(y,x)$.",
      "genus": 7,
      "field": "$\\mathbb{Q}$",
      "gap": [
        504,
        156
      ],
      "signature": [
        2,
        3,
        7
      ],
      "group": "\\mathrm{PSL}_2(\\mathbb{F}_8)",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "The Fricke–Macbeath curve is a {{hurwitz-curve|Hurwitz curve}}, so it is not hyperelliptic by <a href=\"non-hyperelliptic.html#qz-cor-3-1-2\">[QZ24, Cor. 3.1.2]</a>."
      },
      "proof": "$H^1(C)$ is twice a cuspidal representation of $\\mathrm{PGL}_2(\\mathbb{F}_8)$, and its triple tensor power has no invariants (also found by Bisogno–Li–Litt–Srinivasan). The Qiu–Zhang criterion gives vanishing of the Ceresa cycle.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Representations of $\\mathrm{PGL}_2(\\mathbb{F}_q)$"
      ],
      "credit": "C. Qiu and W. Zhang; D. Bisogno, W. Li, D. Litt and P. Srinivasan",
      "year": "2020–2022",
      "notes": "Among Hurwitz curves with automorphism group $\\mathrm{PSL}_2(\\mathbb{F}_q)$, this is the only one satisfying the criterion. [QZ24, Thm 3.4.1]",
      "references": [
        "Mac65",
        "QZ24",
        "BLLS",
        "TV18"
      ],
      "seed": true,
      "computation": "In Magma's generators of $G = \\mathrm{SL}_2(\\mathbb{F}_8)$, take $a_0 = G_1 G_2 G_1 G_2^{-1}$ and $a_1 = G_1 G_2 G_1^{-1}$. Then $\\chi_V = \\chi_2$."
    },
    {
      "id": "genus9-cyclic-quartic",
      "type": "curve",
      "dimension": 0,
      "name": "A cyclic fourfold cover of genus 9",
      "equation": "y^4 = \\bigl(x^4 + 2\\sqrt{-3}\\,x^2 + 1\\bigr)\\,\\bigl(x(x^4-1)\\bigr)^2",
      "genus": 9,
      "field": "$\\mathbb{Q}(\\sqrt{-3})$",
      "gap": [
        192,
        194
      ],
      "signature": [
        2,
        3,
        12
      ],
      "status": "chow",
      "criterion": "Laga–Shnidman (A)",
      "nonhyp": {
        "proved": true,
        "how": "$|\\mathrm{Aut}(C)| = 192 > \\max\\{8(g+1),\\, 120\\} = 120$, so $C$ is not hyperelliptic by [QZ24, Lemma 3.1.1]."
      },
      "proof": "The character of $G = \\mathrm{Aut}(C)$ on $V = H^0(C,\\Omega^1)$ is found by the Chevalley–Weil formula, and for $W = V \\oplus V^\\vee$ the trivial representation does not occur in $\\bigwedge^3 W$. So $H^3(J)^{G} = 0$ and Laga–Shnidman's criterion (A) applies. The curve was found by running the criterion over a database of curves with non-trivial automorphism group, of genus up to 48.",
      "methods": [
        "Chevalley–Weil formula",
        "Invariants of $\\mathrm{Aut}(C)$ on $\\bigwedge^3 H^1(C)$",
        "Database search"
      ],
      "credit": "",
      "year": "",
      "notes": "The curve is the normalisation of the affine plane curve above, equivalently of $y^4 = x^{14} + 2s x^{12} - x^{10} - 4s x^8 - x^6 + 2s x^4 + x^2$ with $s = \\sqrt{-3}$. It has the highest genus among the known examples. It lies in the LMFDB family <a href=\"https://www.lmfdb.org/HigherGenus/C/Aut/9.192-194.0.2-3-12.6.1\">9.192-194.0.2-3-12.6.1</a>. A Magma computation by the site maintainers confirms that the normalisation has genus $9$ and, over $\\mathbb{Q}(\\zeta_{12})$, automorphism group $[192,194]$; the model comes from a cyclic subgroup $H \\simeq C_4$ with $C/H \\simeq \\mathbb{P}^1$, $N_G(H)/H \\simeq A_4$ and branch signature $2^6 4^4$.",
      "references": [
        "LS24",
        "QZ24"
      ],
      "seed": true,
      "computation": "In Magma's generators of $G = [192,194]$, take $a_0 = G_1 G_4$, $a_1 = G_2$ and $a_\\infty = G_1 G_2^2 G_4$. Then $\\chi_V = \\chi_5 + \\chi_8 + \\chi_{17}$.",
      "verified": "Recomputed on this site with ceresa_check.py: the subgroup $C_4\\times A_4$ with signature $(3,4,12)$ gives $B=0$ but $A=4$, so the full group $[192,194]$ is needed for criterion (A). The full group was not recomputed here."
    },
    {
      "id": "picard-torsion-family",
      "type": "family",
      "dimension": 1,
      "name": "A family of Picard curves over $\\mathbb{Q}$ with torsion Ceresa cycle",
      "equation": "y^3 = x^4 - 12x^2 + t\\,x - 12",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        3,
        1
      ],
      "signature": [
        3,
        3,
        3,
        3,
        3
      ],
      "group": "C_3",
      "status": "chow",
      "criterion": "Laga–Shnidman, Theorem C",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "By Theorem C of Laga–Shnidman, the Ceresa cycle of a Picard curve is torsion exactly when the point $P_f$ is torsion on $E_f$. For this family $P_f$ is torsion for every $t$.",
      "methods": [
        "Points on an elliptic curve",
        "Invariants of binary quartics"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Checked on this site: here $a=c=-12$ and $b=t$, so $P_f = (0,\\ 13824-27t^2)$. A point with $x=0$ on $y^2=4x^3+k$ is a 3-torsion point.",
      "parent": {
        "id": "picard-family",
        "relation": "Members of"
      },
      "notes": "Gives infinitely many plane quartics over $\\mathbb{Q}$ with torsion Ceresa cycle. More such families are in [LS24, Prop. 4.19].",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "t"
      ]
    },
    {
      "id": "bielliptic-t3",
      "type": "curve",
      "dimension": 0,
      "name": "The bielliptic Picard curve with $t=3$",
      "equation": "y^3 = x^4 + 6x^2 + 1",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        6,
        2
      ],
      "signature": [
        2,
        3,
        3,
        6
      ],
      "group": "C_6",
      "status": "chow",
      "criterion": "Laga–Shnidman, bielliptic criterion",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "For $t=3$ the point $Q_t = (\\sqrt[3]{t^2-1},\\,t) = (2,3)$ on $y^2=x^3+1$ is torsion, so the Ceresa cycle is torsion by the criterion for bielliptic Picard curves.",
      "methods": [
        "Points on an elliptic curve"
      ],
      "credit": "J. Laga and A. Shnidman; noted by J. Ellenberg, A. Logan and P. Srinivasan",
      "year": "2023–2024",
      "verified": "Checked on this site: $(2,3)$ has order 6 on $y^2=x^3+1$, whose rational torsion is $\\{\\infty,(0,\\pm1),(-1,0),(2,\\pm3)\\}$. So over $\\mathbb{Q}$ the only torsion members are $t=0$ (the curve $y^3=x^4+1$) and $t=\\pm3$.",
      "parent": {
        "id": "bielliptic-picard",
        "relation": "Member of"
      },
      "references": [
        "LS23",
        "ELS24"
      ],
      "seed": true
    },
    {
      "id": "ls-trivial-aut",
      "type": "family",
      "dimension": 1,
      "name": "A family of plane quartics with trivial automorphism group",
      "equation": "y^4 = xy^3 + u\\,x^3 + 3y^2 - 2u\\,x - u\\,y - 1",
      "genus": 3,
      "field": "$\\mathbb{Q}(u)$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Laga–Shnidman show that the Ceresa cycle is torsion modulo {{algebraic-equivalence|algebraic equivalence}}, assuming the {{hodge-conjecture|Hodge conjecture}}, although the general member has no automorphisms.",
      "methods": [
        "Criterion (B) applied through a cover"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Here $u = (t-1)/(t+1)$. A genus 4 analogue is mentioned in [LS24].",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "u"
      ],
      "notA": "The automorphism group of the general member is trivial, so $H^3(J)^{\\mathrm{Aut}(C)} = H^3(J) = \\bigwedge^3 H^1(C)$, which has dimension $20$."
    },
    {
      "id": "lefschetz-15",
      "type": "curve",
      "dimension": 0,
      "name": "The curve $y^3 = x^5 + 1$",
      "equation": "y^3 = x^5 + 1",
      "genus": 4,
      "field": "$\\mathbb{Q}$",
      "gap": [
        15,
        1
      ],
      "signature": [
        3,
        5,
        15
      ],
      "group": "C_{15}",
      "status": "chow",
      "criterion": "Laga–Shnidman (A)",
      "nonhyp": {
        "proved": true,
        "how": "It is the cyclic Fermat quotient $C^{15}_{1,5}$, which is not hyperelliptic by [LiSh22, Prop. 2.1]. Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "$H^3(J)^{\\mathrm{Aut}(C)} = 0$, so criterion (A) applies [LS24, Example 3.2]. Earlier, Lilienfeldt–Shnidman had shown that the image under the {{abel-jacobi|Abel–Jacobi map}} is torsion.",
      "methods": [
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J)$",
        "Cyclic Fermat quotients"
      ],
      "credit": "D. Lilienfeldt and A. Shnidman; J. Laga and A. Shnidman",
      "year": "2021–2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_{15}$, signature $(3,5,15)$: $A=0$ for all eight refined passports, and non-hyperelliptic.",
      "notes": "Called $D^{15}$ in [LiSh22].",
      "references": [
        "LS24",
        "LiSh22"
      ],
      "seed": true
    },
    {
      "id": "ls-trigonal-g4",
      "type": "family",
      "dimension": 3,
      "name": "A three-parameter family of cyclic trigonal curves",
      "equation": "y^3 = x^2(x-1)^2\\,(x^3+ax^2+bx+c)",
      "genus": 4,
      "field": "any, characteristic 0",
      "gap": [
        3,
        1
      ],
      "signature": [
        3,
        3,
        3,
        3,
        3,
        3
      ],
      "group": "C_3",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "$H^0(J,\\Omega^3_J)^{\\mathrm{Aut}(C)}=0$ for the general member, so criterion (B) applies. The case of the {{hodge-conjecture|Hodge conjecture}} needed is for $J\\times A$, of dimension 8 [LS24, Example 3.5].",
      "methods": [
        "Invariant holomorphic 3-forms on $J$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_3$ with six branch points has two refined passports. One has $B=0$ (this family) and the other $B=1$; both have $A=8$.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "a",
        "b",
        "c"
      ],
      "notA": "The automorphism $y \\mapsto \\zeta_3 y$ acts on $H^0(C,\\Omega^1)$ with eigenvalue $\\zeta_3$ on a plane $V_1$ and $\\zeta_3^2$ on a plane $V_2$. Then $\\bigwedge^2 V_1$ has eigenvalue $\\zeta_3^2$ and $\\bigwedge^2 V_2$ has eigenvalue $\\zeta_3^4 = \\zeta_3$, so $\\bigwedge^2 V \\supset \\bigwedge^2 V_1 \\oplus \\bigwedge^2 V_2$ contains each eigenvalue of $V$ once: $\\dim \\mathrm{Hom}_{C_3}\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2 + 2 = 4$ and $A = 8$."
    },
    {
      "id": "ls-d5",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_5$ symmetry",
      "equation": "y^5 = \\frac{x+1}{x-1}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{2}",
      "genus": 4,
      "field": "any, characteristic 0",
      "gap": [
        10,
        1
      ],
      "signature": [
        2,
        2,
        5,
        5
      ],
      "group": "D_5",
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "[LS24] check by specialising that the general member is not hyperelliptic."
      },
      "proof": "Criterion (B) applies, and the case of the {{hodge-conjecture|Hodge conjecture}} it needs, for products of abelian surfaces, is known. So the result is unconditional [LS24, Example 3.8].",
      "methods": [
        "Invariant holomorphic 3-forms on $J$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_5$, signature $(2,2,5,5)$: $B=0$ and $A=4$.",
      "notes": "The group and signature were read off from the equation on this site ($y\\mapsto\\zeta_5y$ and $(x,y)\\mapsto(-x,1/y)$); check that this is the full automorphism group.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "t"
      ],
      "notA": "Here $G = D_{5}$ and $V = H^0(C,\\Omega^1) = \\rho_1 \\oplus \\rho_2$. Then $\\rho_1 \\otimes \\rho_2 = \\rho_3 \\oplus \\rho_1 \\cong \\rho_2 \\oplus \\rho_1 = V$ lies in $\\bigwedge^2 V$. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2$ and $A = 4$."
    },
    {
      "id": "humbert",
      "type": "family",
      "dimension": 2,
      "name": "Humbert curves",
      "equation": "\\textstyle\\sum_{i=0}^{4} x_i^2 = \\sum_{i=0}^{4} a_i x_i^2 = \\sum_{i=0}^{4} a_i^2 x_i^2 = 0 \\quad \\subset \\mathbb{P}^4",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "A Humbert curve's canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "any, characteristic $\\neq 2$",
      "gap": [
        16,
        14
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^4",
      "status": "chow",
      "criterion": "Laterveer",
      "nonhyp": {
        "proved": true,
        "how": "Stated in [Lat23]. Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "Laterveer shows that the tautological ring of a Humbert curve injects into cohomology. So these curves have a multiplicative Chow–Künneth decomposition, and their Ceresa cycle is torsion.",
      "methods": [
        "Tautological ring",
        "Multiplicative Chow–Künneth decomposition"
      ],
      "credit": "R. Laterveer",
      "year": "2022",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_2^4$, signature $(2,2,2,2,2)$: $A=0$, and non-hyperelliptic.",
      "notes": "A two-dimensional family. The equation is the usual model as an intersection of three diagonal quadrics; check it against [Lat23].",
      "references": [
        "Lat23",
        "LS24",
        "QZ24"
      ],
      "seed": true,
      "proofs": [
        {
          "criterion": "Qiu–Zhang",
          "status": "chow",
          "credit": "C. Qiu and W. Zhang",
          "year": "2022",
          "text": "Write $C$ as $x_k^2 = \\ell_k(U,V)$, $k = 0, \\dots, 4$, with $W \\simeq C_2^4$ acting by sign changes of the coordinates (modulo the overall sign); the characters of $W$ are the even subsets $S \\subseteq \\{0, \\dots, 4\\}$, $\\varepsilon \\mapsto \\prod_{k \\in S} \\varepsilon_k$. With $t = U/V$, the differentials $\\omega_k = x_k\\,dt/(x_0x_1x_2x_3x_4)$ are holomorphic and form a basis of $H^0(C, \\Omega^1)$, and $\\varepsilon$ multiplies $\\omega_k$ by $\\varepsilon_k \\prod_j \\varepsilon_j$: its character is $\\chi_k = \\{0, \\dots, 4\\} \\smallsetminus \\{k\\}$. So $H^1(C) = \\bigoplus_k V_k$, where $W$ acts on the $2$-dimensional $V_k = H^1(E_k)$ by the real character $\\chi_k$. On $V_a \\otimes V_b \\otimes V_c$, $W$ acts by $\\chi_a\\chi_b\\chi_c$: this is $\\chi_c \\neq 1$ if $a = b$ (and similarly for the other repetitions), and the $2$-element set $\\{0, \\dots, 4\\} \\smallsetminus \\{a, b, c\\}$, also nontrivial, if $a, b, c$ are distinct. Hence $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{C_2^4} = 0$, so $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)} = 0$ for every Humbert curve, and the Qiu–Zhang criterion gives the vanishing of the Ceresa cycle in the Chow group. Since $H^3(J) = \\bigwedge^3 H^1(C) \\subseteq H^1(C)^{\\otimes 3}$, criterion (A) of [LS24] applies as well. Agrees with ceresa_check.py ($G = C_2^4$, signature $(2,2,2,2,2)$: no invariants on $\\bigwedge^3 H^1$)."
        }
      ],
      "parameters": [
        "a_0",
        "a_1",
        "a_2",
        "a_3",
        "a_4"
      ]
    },
    {
      "id": "ls-d12",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_{12}$ symmetry",
      "equation": "y^{12} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{4}",
      "genus": 6,
      "field": "any, characteristic 0",
      "gap": [
        24,
        6
      ],
      "signature": [
        2,
        2,
        3,
        4
      ],
      "group": "D_{12}",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "locus": {
        "group": "Chow group",
        "statement": "The Ceresa cycle of $C_t$ is not torsion in the Chow group for any $t \\neq 0, \\pm1$.",
        "source": "[BDDS26, Theorem 3]"
      },
      "proof": "The family satisfies the hypothesis of criterion (B) [LS24, Example 3.9], so the cycle is torsion in the {{griffiths-group|Griffiths group}} assuming the {{hodge-conjecture|Hodge conjecture}}.",
      "methods": [
        "Invariant holomorphic 3-forms on $J$",
        "Relative canonical shadow"
      ],
      "credit": "J. Laga and A. Shnidman; T. Bhatnagar, S. Devadas, T. D'Nelly-Warady and P. Srinivasan",
      "year": "2024–2026",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_{12}$, signature $(2,2,3,4)$: $B=0$ and $A=4$, and non-hyperelliptic.",
      "notes": "[LS24] say that the examples 3.9 and 3.10 are conditional on the Hodge conjecture only in some cases; check which. Signature computed on this site.",
      "references": [
        "LS24",
        "BDDS26"
      ],
      "seed": true,
      "parameters": [
        "t"
      ],
      "notA": "Here $G = D_{12}$ and $V = H^0(C,\\Omega^1) = \\rho_1 \\oplus \\rho_2 \\oplus \\rho_5$. Then $\\rho_1 \\otimes \\rho_2 = \\rho_3 \\oplus \\rho_1$ contains $\\rho_1$ and $\\rho_2 \\otimes \\rho_5 = \\rho_7 \\oplus \\rho_3$ contains $\\rho_7 \\cong \\rho_5$; $\\rho_2$ does not recur. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2$ and $A = 4$. In fact criterion (A) could not apply to any member: the Ceresa cycle of every smooth member has infinite order in the Chow group [BDDS26, Theorem 3]."
    },
    {
      "id": "ls-d9",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_9$ symmetry",
      "equation": "y^{9} = \\frac{x+1}{x-1}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{3}",
      "genus": 6,
      "field": "any, characteristic 0",
      "gap": [
        18,
        1
      ],
      "signature": [
        2,
        2,
        3,
        9
      ],
      "group": "D_9",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "The family satisfies the hypothesis of criterion (B) [LS24, Example 3.10].",
      "methods": [
        "Invariant holomorphic 3-forms on $J$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_9$, signature $(2,2,3,9)$: $B=0$ and $A=6$, and non-hyperelliptic.",
      "notes": "[LS24] say that the examples 3.9 and 3.10 are conditional on the Hodge conjecture only in some cases; check which. Signature computed on this site.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "t"
      ],
      "notA": "Here $G = D_{9}$ and $V = H^0(C,\\Omega^1) = \\rho_1 \\oplus \\rho_2 \\oplus \\rho_4$. The exponents are closed under doubling modulo $9$: $\\rho_1 \\otimes \\rho_2 \\supset \\rho_1$, $\\rho_2 \\otimes \\rho_4 \\supset \\rho_2$, and $\\rho_1 \\otimes \\rho_4 \\supset \\rho_5 \\cong \\rho_4$. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 3$ and $A = 6$."
    },
    {
      "id": "ls-d15",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_{15}$ symmetry",
      "equation": "y^{15} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{5}",
      "genus": 8,
      "field": "any, characteristic 0",
      "gap": [
        30,
        3
      ],
      "signature": [
        2,
        2,
        3,
        5
      ],
      "group": "D_{15}",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Checked on this site: an automorphism acts on $H^0(C,\\Omega^1)$ with eigenvalues that do not form a geometric progression, which cannot happen on a hyperelliptic curve."
      },
      "proof": "The family satisfies the hypothesis of criterion (B) [LS24, Example 3.10].",
      "methods": [
        "Invariant holomorphic 3-forms on $J$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_{15}$, signature $(2,2,3,5)$: $B=0$ and $A=8$, and non-hyperelliptic.",
      "notes": "[LS24] say that the examples 3.9 and 3.10 are conditional on the Hodge conjecture only in some cases; check which. Signature computed on this site.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "t"
      ],
      "notA": "Here $G = D_{15}$ and $V = H^0(C,\\Omega^1) = \\rho_1 \\oplus \\rho_2 \\oplus \\rho_4 \\oplus \\rho_7$. The exponents are $1, 2, 4, 8 \\equiv -7$, the powers of $2$ modulo $15$: $\\rho_1 \\otimes \\rho_2 \\supset \\rho_1$, $\\rho_2 \\otimes \\rho_4 \\supset \\rho_2$, $\\rho_4 \\otimes \\rho_7 \\supset \\rho_{11} \\cong \\rho_4$ and $\\rho_1 \\otimes \\rho_7 \\supset \\rho_8 \\cong \\rho_7$. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 4$ and $A = 8$."
    },
    {
      "id": "ls-d9-72",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The member of the $D_9$ family with automorphism group $[72,15]$",
      "equation": "y^2 = x^6 + x^3 + 1, \\quad z^2 = (x^3 - 1)(2x^3 + 1 + 2y)",
      "description": "Special member of the one-parameter $D_9$ family whose automorphism group has order 72",
      "genus": 6,
      "field": "$\\mathbb{Q}$",
      "gap": [
        72,
        15
      ],
      "signature": [
        2,
        4,
        9
      ],
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "parent": {
        "id": "ls-d9",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "The automorphism group contains the dihedral group of the $D_9$ family, and the argument for that family (an automorphism whose eigenvalues on $H^0(C,\\Omega^1)$ do not form a geometric progression) applies to every smooth member."
      },
      "proof": "It is a member of the $D_9$ family, which satisfies criterion (B) [LS24, Example 3.10]. So the cycle is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) as the point of the $D_{18}$ pencil $y^9 = R_1R_3^t$ with group $\\mathrm{SG}(72,15)$ and signature $(0;2,4,9)$. In the $D_9$ family $y^{9} = \\frac{x+1}{x-1}\\bigl(\\frac{x+t}{x-t}\\bigr)^{3}$ it is the member $t = -\\frac{7 + 4\\sqrt{-2}}{9}$ (up to $t \\mapsto -t, 1/t, \\bar t$), computed on this site: the quotient by $C_9 = \\langle$a lift of $x \\mapsto \\zeta_9 x\\rangle$ maps to the line $X = x^9$ with degree $4$, as $c\\,w^3 (w-a)/(w-b)$ in a coordinate $w$ with the two points of order $3$ at $0, \\infty$; since it is a square up to a constant over $X = 1$, $b = -a/8$, so the cross-ratio of the points of order $9$ and $3$ is $-8 = \\bigl(\\frac{1-t}{1+t}\\bigr)^2$.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "notA": "Here $G = [72,15] = ((C_2 \\times C_2) \\rtimes C_9) \\rtimes C_2$ with signature $(2,4,9)$, and $V = H^0(C,\\Omega^1)$ is irreducible of dimension $6$ (its restriction to the subgroup $D_9$ is $\\rho_1 \\oplus \\rho_2 \\oplus \\rho_4$, as for the $D_9$ family). The $15$-dimensional representation $\\bigwedge^2 V$ contains $V$ exactly once, so $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 1$ and $A = 2$; and $B = 0$. Computed on this site (group from GAP, character table and the action on $V$ by the holomorphic Lefschetz formula), for each of the three refined passports.",
      "verified": "Computed on this site: with the full automorphism group, $A = 2$ and $B = 0$.",
      "model": "Derived on this site from the group $G = ((C_2 \\times C_2) \\rtimes C_9) \\rtimes C_2$ and its signature $(2,4,9)$. The normal subgroup $K = C_2 \\times C_2$ has $C/K = \\mathbb{P}^1$, on which $G/K = D_9$ acts by $x \\mapsto \\zeta_9 x$, $x \\mapsto 1/x$; the cover $C \\to C/K$ is branched only over the $9$ points $x^9 = 1$ (the images of the points with stabiliser $C_4$), and since $C_9$ permutes the three involutions of $K$ cyclically, the involution over $\\zeta_9^k$ depends only on $k \\bmod 3$. With $f_j = x^3 - \\omega^j$ ($\\omega = e^{2\\pi i/3}$) the curve is the $C_2 \\times C_2$-cover $y_1^2 = f_1 f_2$, $y_2^2 = f_0 f_2$ of the $x$-line, a union of three genus $2$ curves in the sense that $g = 2 + 2 + 2 = 6$. Since $f_1 f_2 = x^6 + x^3 + 1$ and $f_1 + f_2 = 2x^3 + 1$, the functions $y = \\sqrt{f_1 f_2}$ and $z = \\sqrt{f_0 f_1} + \\sqrt{f_0 f_2}$ give the model above over $\\mathbb{Q}$. As a check: $2x^3 + 1 + 2y$ has norm $(2x^3+1)^2 - 4(x^6+x^3+1) = -3$, so the double cover $z^2 = (x^3-1)(2x^3+1+2y)$ of the genus $2$ curve is branched exactly at the $6$ zeros of $x^3 - 1$, and has genus $6$."
    },
    {
      "id": "ls-d12-48",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The member of the $D_{12}$ family with automorphism group $[48,15]$",
      "description": "Special member of the one-parameter $D_{12}$ family whose automorphism group has order 48",
      "genus": 6,
      "field": "$\\overline{\\mathbb{Q}}$",
      "gap": [
        48,
        15
      ],
      "signature": [
        2,
        6,
        8
      ],
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "parent": {
        "id": "ls-d12",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "The automorphism group contains the dihedral group of the $D_{12}$ family, and the argument for that family (an automorphism whose eigenvalues on $H^0(C,\\Omega^1)$ do not form a geometric progression) applies to every smooth member."
      },
      "proof": "It is a member of the $D_{12}$ family, which satisfies criterion (B) [LS24, Example 3.9]. So the cycle is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) as the point of the $D_{24}$ pencil $y^{12} = R_1^3R_4^t$ with group $\\mathrm{SG}(48,15)$ and signature $(0;2,6,8)$. Every smooth member of this family, so also this curve, has Ceresa cycle of infinite order in the Chow group [BDDS26, Theorem 3]. The parameter value is not recorded here.",
      "references": [
        "LS24",
        "BDDS26"
      ],
      "seed": true,
      "notA": "Here $G = [48,15] = (C_3 \\times D_4) \\rtimes C_2$ with signature $(2,6,8)$, and $V = H^0(C,\\Omega^1) = W \\oplus U$ with $W$ irreducible of dimension $2$ (with non-real character) and $U$ irreducible of dimension $4$. Then $\\bigwedge^2 V = \\bigwedge^2 W \\oplus \\bigwedge^2 U \\oplus (W \\otimes U)$, and $U$ occurs exactly once, in $W \\otimes U$; so $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 1$ and $A = 2$, while $B = 0$. Computed on this site (group from GAP), for each of the four refined passports. This agrees with [BDDS26, Theorem 3]: the Ceresa cycle of every smooth member of the $D_{12}$ family has infinite order in the Chow group, so criterion (A) could not apply.",
      "verified": "Computed on this site: with the full automorphism group, $A = 2$ and $B = 0$."
    },
    {
      "id": "ls-d15-60",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The member of the $D_{15}$ family with automorphism group $S_3 \\times D_5$",
      "description": "Special member of the one-parameter $D_{15}$ family whose automorphism group $S_3 \\times D_5$ has order 60",
      "equation": "y^{15} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+i}{x-i}\\Bigr)^{5}",
      "genus": 8,
      "field": "$\\mathbb{Q}(i)$",
      "gap": [
        60,
        8
      ],
      "signature": [
        2,
        6,
        10
      ],
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "parent": {
        "id": "ls-d15",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "The automorphism group contains the dihedral group of the $D_{15}$ family, and the argument for that family (an automorphism whose eigenvalues on $H^0(C,\\Omega^1)$ do not form a geometric progression) applies to every smooth member."
      },
      "proof": "It is a member of the $D_{15}$ family, which satisfies criterion (B) [LS24, Example 3.10]. So the cycle is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) as the point of the $D_{30}$ pencil $y^{15} = R_1^3R_5^t$ with group $\\mathrm{SG}(60,8)$ and signature $(0;2,6,10)$. The parameter is $t = i$ (computed on this site). On the line $z = x^2$ the $D_{15}$-quotient is branched at $z = 0, \\infty$ (order $2$), $z = 1$ (order $5$) and $z = t^2$ (order $3$). An automorphism of order $60$ with signature $(2,6,10)$ needs an involution of this line swapping $0$ and $\\infty$ and fixing $1$ and $t^2$, so it is $z \\mapsto 1/z$ and $t^2 = -1$. For $t = i$ the involution $x \\mapsto 1/x$ lifts: it changes the exponents $(3,5)$ to $(3,-5) \\equiv 11\\cdot(3,5) \\pmod{15}$, which defines the same cover. The quotient by $z \\mapsto 1/z$, with $w = z + 1/z$, is branched at $w = \\infty$ (order $2$), $w = -2$ (order $6$) and $w = 2$ (order $10$).",
      "references": [
        "LS24"
      ],
      "seed": true,
      "group": "S_3 \\times D_5",
      "notA": "Here $G = S_3 \\times D_5$. With $\\rho$ the $2$-dimensional representation of $S_3$ and $\\rho_1, \\rho_2$ those of $D_5$, $V = H^0(C,\\Omega^1) = (\\rho \\boxtimes \\rho_1) \\oplus (\\rho \\boxtimes \\rho_2)$ (computed on this site). Their tensor product $(\\rho \\otimes \\rho) \\boxtimes (\\rho_1 \\otimes \\rho_2)$ contains $\\rho \\boxtimes (\\rho_1 \\oplus \\rho_2) = V$, since $\\rho \\otimes \\rho \\supset \\rho$ and $\\rho_1 \\otimes \\rho_2 \\cong \\rho_1 \\oplus \\rho_2$. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2$ and $A = 4$."
    },
    {
      "id": "shimura-210",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The {{shimura-curve|Shimura curve}} $X_0^{210}(1)$",
      "description": "Shimura curve of discriminant $210 = 2\\cdot3\\cdot5\\cdot7$ and level 1",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "It is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}$",
      "gap": [
        16,
        14
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^4",
      "status": "chow",
      "criterion": "Laterveer",
      "parent": {
        "id": "humbert",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "Following [Q, Ex. 4.3.2]. Let $W \\simeq C_2^4$ be the group of Atkin–Lehner involutions, one for each divisor of $210 = 2\\cdot3\\cdot5\\cdot7$, so $W \\subseteq \\mathrm{Aut}(C)$. By [Rot02, Prop. 1], $\\mathrm{Aut}(C) \\simeq C_2^s$ is an elementary abelian $2$-group, so $s \\ge 4$. If $s > 4$, then $|\\mathrm{Aut}(C)| \\ge 32 > 16 = 4(g-1)$, so $C$ has a large automorphism group; but none of the genus $5$ curves with a large automorphism group has $\\mathrm{Aut} \\simeq C_2^s$ with $s > 4$ (see the classification cited in [Q]). Hence $\\mathrm{Aut}(C) = W \\simeq C_2^4$. By the LMFDB, the only curves of genus $5$ with this automorphism group are the Humbert curves, so $C$ is a Humbert curve. Its canonical model is then a smooth complete intersection of three diagonal quadrics in $\\mathbb{P}^4$, so $C$ is canonically embedded and therefore non-hyperelliptic.<br><br>A direct argument: if $C$ were hyperelliptic, with hyperelliptic involution $\\iota$, then $W/(W \\cap \\langle\\iota\\rangle)$, an elementary abelian group of order at least $8$, would embed in $\\mathrm{Aut}(C)/\\langle\\iota\\rangle \\subset \\mathrm{PGL}_2(\\mathbb{C})$. But the finite subgroups of $\\mathrm{PGL}_2(\\mathbb{C})$ (cyclic, dihedral, $A_4$, $S_4$, $A_5$) contain no $C_2^3$."
      },
      "proof": "Qiu shows $\\mathrm{Aut}(C) = C_2^4$, so $C$ is a Humbert curve; Humbert curves have torsion Ceresa cycle by [Lat23] [Q, Ex. 4.3.2].",
      "methods": [
        "Automorphism groups",
        "Tautological ring"
      ],
      "credit": "C. Qiu",
      "year": "2023–2025",
      "verified": "Signature computed on this site: $C_2^4$ acting in genus 5 forces the signature $(0;2,2,2,2,2)$ by Riemann–Hurwitz (a quotient of genus 1 would need one branch point, impossible for an abelian group).",
      "notes": "Here $S_B = \\{2,3,5,7\\}$ in the notation of [Q], where the curve is written $Y_0(1)$.",
      "references": [
        "PS25",
        "Rot02",
        "Q",
        "Lat23"
      ],
      "seed": true,
      "equation": "x_2^2 = 28\\,x_0^2 - 3\\,x_1^2, \\quad x_3^2 = 5\\,x_1^2 - 4\\,x_0^2, \\quad x_4^2 = 8\\,x_1^2 - 75\\,x_0^2 \\quad \\subset \\mathbb{P}^4",
      "model": "A Humbert model over $\\mathbb{Q}$. The Atkin–Lehner involutions $w_{30}, w_{105}, w_{42}, w_{70}, w_{210}$ change the sign of $x_0, x_1, x_2, x_3, x_4$ respectively, and the other involutions are products of these (for instance $w_2 = w_{105}w_{210}$). The map $C \\to C/W \\simeq \\mathbb{P}^1$, $(x_0^2 : x_1^2)$, is branched over $x_0^2/x_1^2 = 0, \\infty, 3/28, 5/4, 8/75$. The curve has no real points: $x_2^2 \\ge 0$ and $x_4^2 \\ge 0$ give $\\tfrac{75}{8}x_0^2 \\le x_1^2 \\le \\tfrac{28}{3}x_0^2$, so $x_0 = x_1 = 0$. Computed on this site from the models in [PS25] of the four non-elliptic genus $1$ quotients $X_0^{210}(1)/\\langle w_m\\rangle$, $m = 30, 42, 70, 105$, as for $X_0^{330}(1)$: the $j$-invariants of their Jacobians determine the five branch points, and their models over $\\mathbb{Q}$ determine the coefficients (both uniquely). For each of the four $m$, the quotient of this model by $w_m$ is isomorphic over $\\mathbb{Q}$ to the model $y^2 = f(x)$ of [PS25]."
    },
    {
      "id": "shimura-330",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The {{shimura-curve|Shimura curve}} $X_0^{330}(1)$",
      "description": "Shimura curve of discriminant $330 = 2\\cdot3\\cdot5\\cdot11$ and level 1",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "It is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}$",
      "gap": [
        16,
        14
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^4",
      "status": "chow",
      "criterion": "Laterveer",
      "parent": {
        "id": "humbert",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "Following [Q, Ex. 4.3.2]. Let $W \\simeq C_2^4$ be the group of Atkin–Lehner involutions, one for each divisor of $330 = 2\\cdot3\\cdot5\\cdot11$, so $W \\subseteq \\mathrm{Aut}(C)$. By [Rot02, Prop. 1], $\\mathrm{Aut}(C) \\simeq C_2^s$ is an elementary abelian $2$-group, so $s \\ge 4$. If $s > 4$, then $|\\mathrm{Aut}(C)| \\ge 32 > 16 = 4(g-1)$, so $C$ has a large automorphism group; but none of the genus $5$ curves with a large automorphism group has $\\mathrm{Aut} \\simeq C_2^s$ with $s > 4$ (see the classification cited in [Q]). Hence $\\mathrm{Aut}(C) = W \\simeq C_2^4$. By the LMFDB, the only curves of genus $5$ with this automorphism group are the Humbert curves, so $C$ is a Humbert curve. Its canonical model is then a smooth complete intersection of three diagonal quadrics in $\\mathbb{P}^4$, so $C$ is canonically embedded and therefore non-hyperelliptic.<br><br>A direct argument: if $C$ were hyperelliptic, with hyperelliptic involution $\\iota$, then $W/(W \\cap \\langle\\iota\\rangle)$, an elementary abelian group of order at least $8$, would embed in $\\mathrm{Aut}(C)/\\langle\\iota\\rangle \\subset \\mathrm{PGL}_2(\\mathbb{C})$. But the finite subgroups of $\\mathrm{PGL}_2(\\mathbb{C})$ (cyclic, dihedral, $A_4$, $S_4$, $A_5$) contain no $C_2^3$."
      },
      "proof": "Qiu shows $\\mathrm{Aut}(C) = C_2^4$, so $C$ is a Humbert curve; Humbert curves have torsion Ceresa cycle by [Lat23] [Q, Ex. 4.3.2].",
      "methods": [
        "Automorphism groups",
        "Tautological ring"
      ],
      "credit": "C. Qiu",
      "year": "2023–2025",
      "verified": "Signature computed on this site, as for $X_0^{210}(1)$.",
      "notes": "Here $S_B = \\{2,3,5,11\\}$ in the notation of [Q], where the curve is written $Y_0(1)$.",
      "references": [
        "PS25",
        "Rot02",
        "Q",
        "Lat23"
      ],
      "seed": true,
      "equation": "x_2^2 = x_0^2 + x_1^2, \\quad 9\\,x_3^2 = 64\\,x_1^2 - 11\\,x_0^2, \\quad x_4^2 = 32\\,x_0^2 - 243\\,x_1^2 \\quad \\subset \\mathbb{P}^4",
      "model": "A Humbert model over $\\mathbb{Q}$. The Atkin–Lehner involutions $w_3, w_{22}, w_{33}, w_{165}, w_{330}$ change the sign of $x_0, x_1, x_2, x_3, x_4$ respectively, and the other involutions are products of these (for instance $w_2 = w_{165}w_{330}$). The map $C \\to C/W \\simeq \\mathbb{P}^1$, $(x_0^2 : x_1^2)$, is branched over $x_0^2/x_1^2 = 0, \\infty, -1, 64/11, 243/32$. The curve has no real points, as $x_4^2 = 32x_0^2 - 243x_1^2$ and $9x_3^2 = 64x_1^2 - 11x_0^2$ cannot both be non-negative unless $x_0 = x_1 = 0$. Checked on this site against the models in [PS25] of the four non-elliptic genus $1$ quotients $X_0^{330}(1)/\\langle w_m\\rangle$, $m = 3, 22, 33, 165$: the $j$-invariants of their Jacobians determine the five branch points, and their models over $\\mathbb{Q}$ determine the coefficients; for each of the four $m$, the quotient of this model by $w_m$ is isomorphic over $\\mathbb{Q}$ to the model $y^2 = f(x)$ of [PS25]. An equivalent model with smaller coefficients, also checked against [PS25]: $x_{330}^2 = 8x_{33}^2 - 11x_{22}^2$, $x_3^2 = 25x_{33}^2 - 4x_{22}^2$, $x_{165}^2 = 12x_{22}^2 - 11x_{33}^2$, where $x_m$ is the coordinate changed by $w_m$."
    },
    {
      "id": "x0-54",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular curve $X_0(54)$",
      "description": "The classical modular curve $X_0(54)$, of genus 4",
      "equation": "x_0x_3 - x_1x_2 + x_2x_3 = 0, \\quad x_0^2x_2 - x_0x_2^2 - x_1^3 + x_1^2x_3 - 3x_1x_3^2 + x_2^3 + 3x_3^3 = 0 \\quad \\subset \\mathbb{P}^3",
      "model": "Canonical model computed on this site with PARI/GP: $x_0, \\dots, x_3$ is the basis of $S_2(\\Gamma_0(54))$ in echelon form, with $q$-expansions $q - q^{7} - 2q^{10} - \\cdots$, $q^2 - 2q^{8} - q^{14} + \\cdots$, $q^4 - q^{10} - 3q^{13} + \\cdots$, $q^5 - q^{8} - q^{11} + \\cdots$. The quadric and the cubic are the relations among them, checked to precision $q^{300}$, beyond the Sturm bounds.",
      "gonality": {
        "value": 3,
        "how": "also over $\\mathbb{Q}$: the quadric is $x_0x_3 = x_2(x_1 - x_3)$, whose rulings are defined over $\\mathbb{Q}$, so $(x_0 : x_2)$ is a map of degree $3$ to $\\mathbb{P}^1$ defined over $\\mathbb{Q}$"
      },
      "genus": 4,
      "field": "$\\mathbb{Q}$",
      "gap": null,
      "signature": [],
      "status": "chow",
      "criterion": "Qiu (modular curves)",
      "nonhyp": {
        "proved": true,
        "how": "$X_0(54)$ is not in <a href=\"non-hyperelliptic.html#ogg\">Ogg's list</a> of hyperelliptic curves $X_0(N)$ [Ogg74, Theorem 2]."
      },
      "proof": "Qiu shows that the Ceresa cycle vanishes in the Chow group by checking that no triple of automorphic representations occurring in $H^1$ admits an invariant trilinear form; for $N=54$ this is [Q, Example 4.1.9 (4)]. By [Q, Theorem 4.2.1], $X_0(54)$ and $X_0(72)$ are the only non-hyperelliptic curves $X_0(N)$ with this property.",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations"
      ],
      "credit": "C. Qiu",
      "year": "2023–2025",
      "verified": "The model $y^3 = x^6 - 1$ given in [Q, Ex. 4.2.3] is not $X_0(54)$. Indeed $J_0(54)$ is isogenous to $E_{27a}^2 \\times E_{54a} \\times E_{54b}$, and $E_{54a}$, $E_{54b}$ have $j = 9261/8$, which is not an integer, so they have no CM; but $y^3 = x^6 - 1$ is a quotient of the Fermat sextic, so its Jacobian has CM.",
      "notes": "<b>Automorphism group not recorded.</b> [Q, Ex. 4.2.3] states $\\mathrm{Aut}(X_0(54)_{\\mathbb{C}}) \\cong C_6 \\times S_3$. That is exactly the automorphism group of $y^3 = x^6 - 1$, which is not $X_0(54)$ (see above), so it is left open here until it is checked.",
      "references": [
        "Q",
        "Ogg74"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-217",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^A_{217}$",
      "equation": "3 x^{3} z - 3 x^{2} y^{2} - 11 x^{2} z^{2} - 3 x y^{3} + 13 x y^{2} z - 2 x y z^{2} + 11 x z^{3} - 2 y^{4} - y^{3} z - 4 y^{2} z^{2} + y z^{3} - 2 z^{4} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 217 = 7 \\cdot 31$: it is dominated by $X_1(217)$ and its Jacobian is a factor of $J_0(217)^{\\mathrm{new}}$. It is called $C^A_{217}$ in [QZ23] and $C^B_{217}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: sign test at the primes $7$, $31$ [QZ23, (4.1)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to one Galois orbit of dimension 3, the newform orbit <a href=\"https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/217/2/a/b/\">217.2.a.b</a> (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_7 = w_{31} = +1$.",
      "notes": "The automorphism group is trivial by [QZ23, Theorem 4.3.1 (2)], since $\\mathrm{End}(\\mathrm{Jac}(C))_{\\mathbb{Q}}$ is a totally real cubic field [QZ23, Lemma 4.3.2]. <b>Warning: the published argument does not apply as stated.</b> The proof of [QZ23, Theorem 4.3.1] needs, for every triple of newforms $f_1, f_2, f_3$ occurring in $\\mathrm{Jac}(C)$, a prime $p \\mid N$ where the product of their Atkin–Lehner signs is $-1$. Here every newform has Atkin–Lehner sign $+1$ at every prime $p \\,\\|\\, N$, so its local component there is $\\mathrm{St} \\otimes (-1)$, and by [Q, Lemma 3.1.4 (1) and Lemma 3.1.6 (2)] the triple $f \\otimes f \\otimes f$ has a non-zero $\\mathrm{GL}_2$-invariant trilinear form at each of these primes. So the sign test fails at every prime dividing $N$. This is an issue with the proof, not a proof that the cycle has infinite order. The same problem for $C^A_{217}$ was reported in the catalogue (version 3).",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-295",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^A_{295}$",
      "equation": "x^{3} z - x^{2} y^{2} - x^{2} z^{2} + x y^{3} - x y^{2} z + 2 x y z^{2} - x z^{3} - y^{3} z + 3 y^{2} z^{2} - y z^{3} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 295 = 5 \\cdot 59$: it is dominated by $X_1(295)$ and its Jacobian is a factor of $J_0(295)^{\\mathrm{new}}$. It is called $C^A_{295}$ in [QZ23] and $C^B_{295}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: sign test at the primes $5$, $59$ [QZ23, (4.1)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to one Galois orbit of dimension 3, the newform orbit <a href=\"https://www.lmfdb.org/ModularForm/GL2/Q/holomorphic/295/2/a/b/\">295.2.a.b</a> (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_5 = w_{59} = +1$.",
      "notes": "The automorphism group is trivial by [QZ23, Theorem 4.3.1 (2)], since $\\mathrm{End}(\\mathrm{Jac}(C))_{\\mathbb{Q}}$ is a totally real cubic field [QZ23, Lemma 4.3.2]. <b>Warning: the published argument does not apply as stated.</b> The proof of [QZ23, Theorem 4.3.1] needs, for every triple of newforms $f_1, f_2, f_3$ occurring in $\\mathrm{Jac}(C)$, a prime $p \\mid N$ where the product of their Atkin–Lehner signs is $-1$. Here every newform has Atkin–Lehner sign $+1$ at every prime $p \\,\\|\\, N$, so its local component there is $\\mathrm{St} \\otimes (-1)$, and by [Q, Lemma 3.1.4 (1) and Lemma 3.1.6 (2)] the triple $f \\otimes f \\otimes f$ has a non-zero $\\mathrm{GL}_2$-invariant trilinear form at each of these primes. So the sign test fails at every prime dividing $N$. This is an issue with the proof, not a proof that the cycle has infinite order. The same problem for $C^A_{217}$ was reported in the catalogue (version 3).",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-329",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^C_{329}$",
      "equation": "x^{3} z - x^{2} y^{2} + x y^{3} + x y z^{2} + x z^{3} - y^{3} z + 2 y z^{3} + z^{4} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 329 = 7 \\cdot 47$: it is dominated by $X_1(329)$ and its Jacobian is a factor of $J_0(329)^{\\mathrm{new}}$. It is called $C^C_{329}$ in [QZ23] and $C^D_{329}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: sign test at the primes $7$, $47$ [QZ23, (4.1)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to one Galois orbit of dimension 3, with $\\mathrm{tr}\\,a_2 = -1$, $\\mathrm{tr}\\,a_3 = -2$, $\\mathrm{tr}\\,a_5 = -2$ (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_7 = w_{47} = +1$.",
      "notes": "The automorphism group is trivial by [QZ23, Theorem 4.3.1 (2)], since $\\mathrm{End}(\\mathrm{Jac}(C))_{\\mathbb{Q}}$ is a totally real cubic field [QZ23, Lemma 4.3.2]. <b>Warning: the published argument does not apply as stated.</b> The proof of [QZ23, Theorem 4.3.1] needs, for every triple of newforms $f_1, f_2, f_3$ occurring in $\\mathrm{Jac}(C)$, a prime $p \\mid N$ where the product of their Atkin–Lehner signs is $-1$. Here every newform has Atkin–Lehner sign $+1$ at every prime $p \\,\\|\\, N$, so its local component there is $\\mathrm{St} \\otimes (-1)$, and by [Q, Lemma 3.1.4 (1) and Lemma 3.1.6 (2)] the triple $f \\otimes f \\otimes f$ has a non-zero $\\mathrm{GL}_2$-invariant trilinear form at each of these primes. So the sign test fails at every prime dividing $N$. This is an issue with the proof, not a proof that the cycle has infinite order. The same problem for $C^A_{217}$ was reported in the catalogue (version 3).",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-475",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^E_{475}$",
      "equation": "x^{3} z - x^{2} y^{2} - 5 x^{2} z^{2} - x y^{3} + x y^{2} z + 17 x y z^{2} + 14 x z^{3} - 2 y^{4} - 14 y^{3} z - 35 y^{2} z^{2} - 35 y z^{3} - 12 z^{4} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 475 = 5^2 \\cdot 19$: it is dominated by $X_1(475)$ and its Jacobian is a factor of $J_0(475)^{\\mathrm{new}}$. It is called $C^E_{475}$ in [QZ23] and $C^D_{475}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: sign test at the prime $19$ only [QZ23, (4.2)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to one Galois orbit of dimension 3, with $\\mathrm{tr}\\,a_2 = -4$, $\\mathrm{tr}\\,a_3 = -2$, $\\mathrm{tr}\\,a_7 = 0$ (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_{25} = w_{19} = +1$.",
      "notes": "The automorphism group is trivial by [QZ23, Theorem 4.3.1 (2)], since $\\mathrm{End}(\\mathrm{Jac}(C))_{\\mathbb{Q}}$ is a totally real cubic field [QZ23, Lemma 4.3.2]. <b>Warning: the published argument does not apply as stated.</b> The proof of [QZ23, Theorem 4.3.1] needs, for every triple of newforms $f_1, f_2, f_3$ occurring in $\\mathrm{Jac}(C)$, a prime $p \\mid N$ where the product of their Atkin–Lehner signs is $-1$. Here every newform has Atkin–Lehner sign $+1$ at every prime $p \\,\\|\\, N$, so its local component there is $\\mathrm{St} \\otimes (-1)$, and by [Q, Lemma 3.1.4 (1) and Lemma 3.1.6 (2)] the triple $f \\otimes f \\otimes f$ has a non-zero $\\mathrm{GL}_2$-invariant trilinear form at each of these primes. So the sign test fails at the prime exactly dividing $N$, which is the only prime [QZ23] checks for this curve. This is an issue with the proof, not a proof that the cycle has infinite order. The same problem for $C^A_{217}$ was reported in the catalogue (version 3).",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-1175",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^D_{1175}$",
      "equation": "x^{3} z - x^{2} y^{2} + x^{2} z^{2} + x y^{3} - 2 x y^{2} z + 2 x y z^{2} - x z^{3} + y^{4} - 2 y^{3} z + y^{2} z^{2} + y z^{3} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 1175 = 5^2 \\cdot 47$: it is dominated by $X_1(1175)$ and its Jacobian is a factor of $J_0(1175)^{\\mathrm{new}}$. It is called $C^D_{1175}$ in [QZ23] and $C^E_{1175}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: sign test at the prime $47$ only [QZ23, (4.2)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to one Galois orbit of dimension 3, with $\\mathrm{tr}\\,a_{11} = -3$, $\\mathrm{tr}\\,a_{17} = -3$, $\\mathrm{tr}\\,a_{19} = -6$ (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_{25} = w_{47} = +1$.",
      "notes": "The automorphism group is trivial by [QZ23, Theorem 4.3.1 (2)], since $\\mathrm{End}(\\mathrm{Jac}(C))_{\\mathbb{Q}}$ is a totally real cubic field [QZ23, Lemma 4.3.2]. <b>Warning: the published argument does not apply as stated.</b> The proof of [QZ23, Theorem 4.3.1] needs, for every triple of newforms $f_1, f_2, f_3$ occurring in $\\mathrm{Jac}(C)$, a prime $p \\mid N$ where the product of their Atkin–Lehner signs is $-1$. Here every newform has Atkin–Lehner sign $+1$ at every prime $p \\,\\|\\, N$, so its local component there is $\\mathrm{St} \\otimes (-1)$, and by [Q, Lemma 3.1.4 (1) and Lemma 3.1.6 (2)] the triple $f \\otimes f \\otimes f$ has a non-zero $\\mathrm{GL}_2$-invariant trilinear form at each of these primes. So the sign test fails at the prime exactly dividing $N$, which is the only prime [QZ23] checks for this curve. This is an issue with the proof, not a proof that the cycle has infinite order. The same problem for $C^A_{217}$ was reported in the catalogue (version 3).",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "modular-quartic-459",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The modular {{plane-quartic|plane quartic}} $C^{B,I}_{459}$",
      "equation": "x^{3} z - x^{2} z^{2} - x y^{3} + 5 x y z^{2} - x z^{3} + y^{4} + 2 y^{3} z - y^{2} z^{2} - 2 y z^{3} = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "chow",
      "criterion": "Qiu–Zhang (Shimura curves)",
      "intro": "A smooth plane quartic over $\\mathbb{Q}$ which is a new modular curve of level $N = 459 = 3^3 \\cdot 17$: it is dominated by $X_1(459)$ and its Jacobian is a factor of $J_0(459)^{\\mathrm{new}}$. It is called $C^{B,I}_{459}$ in [QZ23] and $C^{B,K}_{459}$ in the arXiv version of [GJO].",
      "model": "Model from [GJO, Table 1]. Checked on this site that it is smooth (the partial derivatives have no common zero over $\\overline{\\mathbb{Q}}$) and that its point counts modulo small primes match the newforms below.",
      "nonhyp": {
        "proved": true,
        "how": "It is a smooth plane quartic, so it is canonically embedded and not hyperelliptic (<a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>)."
      },
      "proof": "[QZ23, Theorem 4.3.1 (1)] states that the Ceresa cycle vanishes, via the vanishing of invariant trilinear forms on the automorphic representations occurring in $H^1(C)$: Prasad's criterion at $p = 3$, checked with Sage [QZ23, (4.3)].",
      "methods": [
        "Modular curves",
        "Trilinear forms on automorphic representations",
        "Atkin–Lehner signs"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2023",
      "computation": "$\\mathrm{Jac}(C)$ is isogenous over $\\mathbb{Q}$ to the abelian variety attached to an elliptic curve $E$ of conductor $459$ with $a_2 = -2$, $a_5 = -4$, $a_7 = 1$, and a Galois orbit of dimension 2 with $\\mathrm{tr}\\,a_2 = 1$, $\\mathrm{tr}\\,a_5 = -3$, $\\mathrm{tr}\\,a_7 = -3$ (identified by counting points). Atkin–Lehner eigenvalues, computed with PARI/GP: $w_{27} = w_{17} = +1$ on both factors.",
      "verified": "Automorphism group: [QZ23, Theorem 4.3.1 (3)] gives $|\\mathrm{Aut}(C)| \\le 2$. Checked on this site that $C$ has no involution: an involution would act on $\\mathrm{Jac}(C) \\sim E \\times A$ through $\\mathrm{End}(\\mathrm{Jac}(C)) $, which is defined over $\\mathbb{Q}$, so it would be a linear involution of $\\mathbb{P}^2$ defined over $\\mathbb{Q}$ preserving the quartic; there is none modulo $p = 5, 7, 11, 13, 19, 23, 29$.",
      "notes": "Vanishing at $p = 3$ is decided in [QZ23] by Prasad's criterion with a Sage computation, not by the Atkin–Lehner sign test, so the warning on the other five curves of [QZ23, Theorem 4.3.1] does not apply to this one as stated; it has not been rechecked here.",
      "references": [
        "QZ23",
        "GJO",
        "Q"
      ],
      "seed": true
    },
    {
      "id": "g9-quotient-g5-28",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 5 quotient of the genus 9 curve, with automorphism group $[32,28]$",
      "description": "Quotient of the genus 9 curve by an involution, with automorphism group $[32,28]$",
      "genus": 5,
      "field": "$\\mathbb{Q}$",
      "gap": [
        32,
        28
      ],
      "signature": null,
      "status": "chow",
      "criterion": "Quotient of the genus 9 curve",
      "parent": {
        "id": "genus9-cyclic-quartic",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model is cut out by $3$ quadrics in $\\mathbb{P}^4$ (see the equation section); a hyperelliptic curve of genus $5$ would satisfy $6$. Computed on this site, in agreement with the Magma computation of the site maintainers."
      },
      "proof": "The Ceresa cycle of the genus 9 curve vanishes, and vanishing passes to the quotient by pushforward. The quotient does not satisfy the invariant criteria itself: $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1\\bigr)^{\\mathrm{Aut}} = 4$.",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site with SymPy and NumPy: genus $5$ from a basis of holomorphic differentials, the $3$ canonical quadrics, and the automorphism group, of order $32$: $16$ automorphisms are visible on the model (the $\\mu_4$-action on $y$ and lifts of Möbius maps of $x$), and the other $16$ are lifts of automorphisms of the Picard curve below. On the holomorphic differentials, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1\\bigr)^{\\mathrm{Aut}} = 4$. This agrees with the Magma computation of the site maintainers (automorphism group $[32,28]$, over $\\mathbb{Q}(\\zeta_{12})$ and $\\mathbb{Q}(\\zeta_{24})$).",
      "notes": "Like the genus 3 quotient of the Fricke–Macbeath curve, an example where the cycle vanishes although no invariant criterion applies to the curve itself. The signature of $C \\to C/\\mathrm{Aut}(C)$ is not recorded.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "equation": "y^4 = x\\,(x^2+3)^2\\,(x^2-6x-3)",
      "model": "It is the quotient of the genus 9 curve $v^4 = q(u)\\,u^2(u^4-1)^2$ with $q = u^4 + 2\\sqrt{-3}\\,u^2 + 1$ by the involution $(u,v) \\mapsto (-u,v)$, which has no fixed points. With $X = u^2$ the quotient is $v^4 = X(X^2-1)^2(X^2+2\\sqrt{-3}\\,X+1)$. Over $\\overline{\\mathbb{Q}}$ the substitution $X = -\\sqrt{-3}\\,x/3$, followed by a scaling of $v$, turns this into the model above; so the curve is defined over $\\mathbb{Q}$. Canonical model in $\\mathbb{P}^4$: $x_1^2 = x_0(3x_2 + x_4)$, $x_3^2 = x_2x_4$, $x_0^2 = x_3x_4 - 3x_2x_3 - 6x_2x_4$, where $x_0, \\dots, x_4$ are the differentials $\\frac{dT}{y}$, $\\frac{(x^2+3)\\,dT}{y^2}$, $\\frac{(x^2+3)\\,dT}{y^3}$, $\\frac{x(x^2+3)\\,dT}{y^3}$, $\\frac{x^2(x^2+3)\\,dT}{y^3}$."
    },
    {
      "id": "g9-quotient-g5-27",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 5 quotient of the genus 9 curve, with automorphism group $C_2^2 \\wr C_2$",
      "description": "Quotient of the genus 9 curve by an involution, with automorphism group $C_2^2 \\wr C_2$",
      "genus": 5,
      "field": "$\\mathbb{Q}$",
      "gap": [
        32,
        27
      ],
      "signature": [
        2,
        2,
        2,
        4
      ],
      "status": "chow",
      "criterion": "Quotient of the genus 9 curve",
      "parent": {
        "id": "genus9-cyclic-quartic",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model is cut out by $3$ quadrics in $\\mathbb{P}^4$ (see the equation section); a hyperelliptic curve of genus $5$ would satisfy $6$. Computed on this site, in agreement with the Magma computation of the site maintainers."
      },
      "proof": "The Ceresa cycle of the genus 9 curve vanishes, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>).",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site with SymPy: genus $5$ and the $3$ canonical quadrics. It is the other genus 5 quotient: the curve above, $y^4 = x(x^2+3)^2(x^2-6x-3)$, has automorphism group of order $32$ with $4$-dimensional invariants in $\\bigwedge^3 H^1$, so it is the $[32,28]$ quotient, and this one is the $C_2^2 \\wr C_2$ quotient. Magma computation of the site maintainers: automorphism group $C_2^2 \\wr C_2$ and $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1_{\\mathrm{dR}}\\bigr)^{\\mathrm{Aut}} = 0$, over $\\mathbb{Q}(\\zeta_{12})$ and $\\mathbb{Q}(\\zeta_{24})$.",
      "notes": "A member of the <a href=\"example.html?id=family-g5\">one-parameter family of genus 5</a> with automorphism group $C_2^2 \\wr C_2$, with parameter $s = e^{i\\pi/6}$, and so a <a href=\"example.html?id=humbert\">Humbert curve</a>; see the relations below. The signature $(0;2,2,2,4)$ is the one of the family, since its automorphism group is also $C_2^2 \\wr C_2$.",
      "references": [
        "LS24",
        "QZ24",
        "Lat23"
      ],
      "seed": true,
      "equation": "y^4 = x^3\\,(x^2+3)^2\\,(x^2-6x-3)",
      "model": "It is the quotient of the genus 9 curve $v^4 = q(u)\\,u^2(u^4-1)^2$ with $q = u^4 + 2\\sqrt{-3}\\,u^2 + 1$ by the involution $(u,v) \\mapsto (-u,-v)$, which has no fixed points. With $X = u^2$ and $V = uv$ the quotient is $V^4 = X^3(X^2-1)^2(X^2+2\\sqrt{-3}\\,X+1)$. Over $\\overline{\\mathbb{Q}}$ the substitution $X = -\\sqrt{-3}\\,x/3$, followed by a scaling of $V$, turns this into the model above; so the curve is defined over $\\mathbb{Q}$. Canonical model in $\\mathbb{P}^4$: $x_1x_3 = x_0x_4$, $x_2^2 = x_1x_4 + 3x_0x_3$, $x_0x_1 = x_4^2 - 6x_3x_4 - 3x_3^2$, where $x_0, \\dots, x_4$ are the differentials $\\frac{dT}{y}$, $\\frac{x\\,dT}{y}$, $\\frac{x(x^2+3)\\,dT}{y^2}$, $\\frac{x^2(x^2+3)\\,dT}{y^3}$, $\\frac{x^3(x^2+3)\\,dT}{y^3}$.",
      "relations": [
        {
          "id": "family-g5",
          "relation": "Member of",
          "how": "Computed on this site: the net of the $3$ canonical quadrics above is simultaneously diagonalisable (its discriminant, a plane quintic, is a union of $5$ lines, and in the basis of their $5$ vertices all three quadrics are diagonal), so the curve is a Humbert curve; its $5$ branch points are Möbius-equivalent to $0, \\pm 1, \\pm s$ with $s = e^{i\\pi/6}$, that is $s^2 + s^{-2} = 1$. Checked numerically to $60$ digits."
        },
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "Computed on this site: the net of the $3$ canonical quadrics above is simultaneously diagonalisable (its discriminant, a plane quintic, is a union of $5$ lines, and in the basis of their $5$ vertices all three quadrics are diagonal), so the curve is a Humbert curve; its $5$ branch points are Möbius-equivalent to $0, \\pm 1, \\pm s$ with $s = e^{i\\pi/6}$, that is $s^2 + s^{-2} = 1$. Checked numerically to $60$ digits."
        }
      ],
      "group": "C_2^2 \\wr C_2",
      "proofs": [
        {
          "criterion": "Qiu–Zhang",
          "status": "chow",
          "credit": "C. Qiu and W. Zhang",
          "year": "2022",
          "text": "It is a member of the <a href=\"example.html?id=family-g5\">one-parameter family</a> with group $C_2^2 \\wr C_2$ ($s = e^{i\\pi/6}$), and so a <a href=\"example.html?id=humbert\">Humbert curve</a> (see the relations below). For every Humbert curve the base group $C_2^4$ has no invariants in $H^1(C)^{\\otimes 3}$ (see the Humbert curves page), so $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)} = 0$ and the Qiu–Zhang criterion applies. In particular $H^3(J)^{\\mathrm{Aut}(C)} = \\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 0$, so the curve also satisfies criterion (A) of [LS24]; this agrees with the Magma computation $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1_{\\mathrm{dR}}\\bigr)^{\\mathrm{Aut}} = 0$ of the site maintainers."
        },
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "It is a member of the <a href=\"example.html?id=family-g5\">one-parameter family</a> with group $C_2^2 \\wr C_2$ ($s = e^{i\\pi/6}$), and so a <a href=\"example.html?id=humbert\">Humbert curve</a> (see the relations below). Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ]
    },
    {
      "id": "xh-40",
      "added": "2026-12-07",
      "type": "curve",
      "dimension": 0,
      "name": "The modular curve $X_H(40)$, $H = \\{d \\equiv \\pm 1 \\bmod 5\\}$",
      "intro": "The modular curve $X_H(40) = X(\\Gamma_H)$ with $\\Gamma_H = \\{\\gamma \\in \\Gamma_0(40) : d \\equiv \\pm 1 \\bmod 5\\} = \\Gamma_0(8) \\cap \\pm\\Gamma_1(5)$: it parametrises elliptic curves with a cyclic subgroup of order $8$ and a point of order $5$ up to sign. Here $H = \\{1, 9, 11, 19, 21, 29, 31, 39\\} \\subset (\\mathbb{Z}/40)^\\times$ is the kernel of the quadratic character $(\\frac{5}{\\cdot})$. It is a Humbert curve, found on this site by a search of the genus $5$ curves $X_H(N)$.",
      "genus": 5,
      "gonality": {
        "value": 4,
        "how": "$\\mathrm{Aut}(C)$ contains $C_2^4$, and a curve of genus $5$ with an action of $C_2^4$ is a Humbert curve, so its canonical model is an intersection of three quadrics; hence it is not trigonal (Enriques–Petri), and every curve of genus $5$ has gonality at most $4$"
      },
      "field": "$\\mathbb{Q}$",
      "gap": [
        32,
        27
      ],
      "signature": [
        2,
        2,
        2,
        4
      ],
      "group": "C_2^2 \\wr C_2",
      "status": "chow",
      "criterion": "Qiu–Zhang",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model is cut out by $3$ quadrics in $\\mathbb{P}^4$ (see the equation section); a hyperelliptic curve of genus $5$ would satisfy $6$."
      },
      "proof": "It is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and for every Humbert curve $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{C_2^4} = 0$ (see the Humbert curves page), so $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)} = 0$ and the Qiu–Zhang criterion applies.",
      "methods": [
        "Modular forms",
        "Canonical models",
        "Invariant trilinear forms on $H^1(C)$"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "equation": "x_2^2 = x_0^2 + 4x_1^2, \\quad x_3^2 + x_3x_4 = 4x_0^2, \\quad 4x_3^2 + x_4^2 = 16x_0^2 + 64x_1^2 \\quad \\subset \\mathbb{P}^4",
      "model": "Canonical model computed on this site with PARI/GP. The space $S_2(\\Gamma_H)$ is the sum of $S_2(40, \\chi)$ over the even characters $\\chi$ trivial on $H$, and has dimension $5$; the coordinates are the basis with integer $q$-expansions $x_0 = q - 2q^3 - q^5 + 2q^7 + q^9 + \\cdots$, $x_1 = x_0(q^2)$, $x_2 = q + q^5 - 4q^7 - 3q^9 + 4q^{11} + \\cdots$, $x_3 = 2q - 2q^5 - 2q^9 - 8q^{11} + \\cdots$, $x_4 = -8q^3 + 8q^5 + 8q^7 + \\cdots$, and the three quadrics are the relations among them, checked to precision $q^{700}$, beyond the Sturm bound. On $x_3, x_4$ the pencil diagonalises over $\\mathbb{Q}(\\sqrt{5})$, which gives the diagonal (Humbert) form.",
      "verified": "Computed on this site with PARI/GP and mpmath: the discriminant of the net of quadrics is a union of $5$ lines, and in the basis of their $5$ vertices all three quadrics are diagonal, so the curve is a Humbert curve. Its branch points are Möbius-equivalent to $0, \\pm 1, \\pm\\sqrt{5}$, a set with exactly one nontrivial Möbius symmetry, so $|\\mathrm{Aut}(C)| = 16 \\cdot 2 = 32$, the group is $C_2^2 \\wr C_2$ and the signature is $(0;2,2,2,4)$. The $j$-invariants of its five elliptic quotients are $55296/5$, $2048$, $2048$, $16384/5$, $16384/5$; no other Humbert curve in the catalogue has these.",
      "notes": "In the same search, $X_H(48)$ with $H = \\{d \\equiv \\pm 1 \\bmod 12\\}$ is also a Humbert curve, but it is isomorphic over $\\mathbb{C}$ to <a href=\"example.html?id=wiman-96\">$X_0(72)$</a> (the branch points are Möbius-equivalent). No other genus $5$ curve $X_H(N)$ with $\\Gamma_1(N) \\subseteq \\Gamma_H \\subsetneq \\Gamma_0(N)$ is a Humbert curve.",
      "references": [
        "QZ24",
        "Lat23"
      ],
      "seed": true,
      "proofs": [
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "It is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "relations": [
        {
          "id": "family-g5",
          "relation": "Member of",
          "how": "Its branch points are Möbius-equivalent to $0, \\pm 1, \\pm s$ with $s = \\sqrt{5}$."
        },
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "Its canonical net of quadrics is simultaneously diagonalisable over $\\mathbb{Q}(\\sqrt{5})$."
        }
      ]
    },
    {
      "added": "2026-12-07",
      "type": "curve",
      "dimension": 0,
      "genus": 4,
      "gap": [
        10,
        1
      ],
      "signature": [
        2,
        2,
        5,
        5
      ],
      "seed": true,
      "parent": {
        "id": "ls-d15-60",
        "relation": "Quotient of"
      },
      "id": "ls-d15-60-q-d5",
      "name": "A genus 4 quotient of the $S_3 \\times D_5$ curve of genus 8, with $D_5$ symmetry",
      "description": "Quotient of the genus 8 curve with group $S_3 \\times D_5$ by the involution $x \\mapsto 1/x$; the member $t = 2$ of the $D_5$ family",
      "equation": "y^5 = \\frac{x+1}{x-1}\\Bigl(\\frac{x+2}{x-2}\\Bigr)^{2}",
      "field": "$\\mathbb{Q}$",
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "It is the member $t = 2$ of the <a href=\"example.html?id=ls-d5\">one-parameter family with $D_5$ symmetry</a> (see the relations below), for which criterion (B) applies and the case of the {{hodge-conjecture|Hodge conjecture}} it needs is known [LS24, Example 3.8]. So the cycle is torsion in the {{griffiths-group|Griffiths group}}, unconditionally.",
      "proofs": [
        {
          "criterion": "Quotient of the genus 8 curve",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "",
          "year": "",
          "text": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>)."
        }
      ],
      "methods": [
        "Specialisation of a family",
        "Pushforward along a quotient map"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by $\\sigma: x \\mapsto 1/x$. The quotient by $C_5 = \\langle y \\mapsto \\zeta_{5}\\,y\\rangle$ is the line with coordinate $q = (y^5/u)^2/v^3$ (so $v = q^3$), and $\\sigma$ acts on it by $q \\mapsto -1/q$ (checked numerically). On the curve $Y^5 = u$ over the $q$-line, branched at $q^3 = \\pm i$, the quotient by $\\sigma$ has coordinate $s = q - 1/q$: the points with $q^3 = i$ not fixed by $\\sigma$ give $s = \\pm i$ (exponent $1$), and the fixed points $q = \\pm i$ give $s = \\pm 2i$ (exponent $2$). With $x = s/i$ this is the curve above.",
      "verified": "Computed on this site: genus $4$, the residual action of $D_5$ has signature $(2,2,5,5)$ with the order-$5$ branch points in different conjugacy classes (the passport of the $D_5$ family), and $\\mathrm{Aut} = D_5$, with invariants $A = 4$ and $B = 0$: criterion (B) applies and criterion (A) does not.",
      "notes": "Its automorphism group is exactly $D_5$. Computed numerically on this site: the canonical model lies on a smooth quadric, so the curve is a curve of bidegree $(3,3)$ in $\\mathbb{P}^1 \\times \\mathbb{P}^1$. An automorphism preserving the two rulings is a pair of Möbius transformations preserving the $12$ branch points of each projection and the curve; we found all of them. No automorphism swaps the rulings, since the two projections have different ramification (one has five points of total ramification, the other twelve simple branch points). This gives $10$ automorphisms, the residual action of $D_5$. Criterion (A) does not apply: with the full automorphism group, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$, so the methods available give torsion in the Griffiths group only.",
      "references": [
        "LS24"
      ],
      "relations": [
        {
          "id": "ls-d5",
          "relation": "Member of",
          "how": "Computed on this site: the residual $D_5$-action has the signature $(2,2,5,5)$ and the passport of the family, and the branch points of the quotient by $C_5$ are $\\pm 1$ (exponent $1$) and $\\pm 2$ (exponent $2$), so it is the member $t = 2$ (equivalently $t = \\pm 2, \\pm\\frac12$)."
        }
      ],
      "group": "D_5",
      "notA": "Here $G = D_{5}$ and $V = H^0(C,\\Omega^1) = \\rho_1 \\oplus \\rho_2$. Then $\\rho_1 \\otimes \\rho_2 = \\rho_3 \\oplus \\rho_1 \\cong \\rho_2 \\oplus \\rho_1 = V$ lies in $\\bigwedge^2 V$. So $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2$ and $A = 4$. This holds for every member of the $D_5$ family."
    },
    {
      "added": "2026-12-07",
      "type": "curve",
      "dimension": 0,
      "genus": 4,
      "gap": [
        6,
        1
      ],
      "signature": [
        2,
        2,
        3,
        3,
        3
      ],
      "seed": true,
      "parent": {
        "id": "ls-d15-60",
        "relation": "Quotient of"
      },
      "id": "ls-d15-60-q-s3",
      "name": "A genus 4 quotient of the $S_3 \\times D_5$ curve of genus 8, with $S_3$ symmetry",
      "description": "Quotient of the genus 8 curve with group $S_3 \\times D_5$ by the involution $x \\mapsto -1/x$; a cyclic trigonal curve",
      "equation": "y^3 = (x^2+x-1)(x+2)\\,(x^2-x-1)^2(x-2)^2",
      "field": "$\\mathbb{Q}$",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "It is a member of the <a href=\"example.html?id=ls-trigonal-g4\">three-parameter family of cyclic trigonal curves</a> (see the relations below), for which criterion (B) applies [LS24, Example 3.5]. So the cycle is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}.",
      "proofs": [
        {
          "criterion": "Quotient of the genus 8 curve",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "",
          "year": "",
          "text": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>)."
        }
      ],
      "methods": [
        "Specialisation of a family",
        "Pushforward along a quotient map"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by $h: x \\mapsto -1/x$. The quotient by $C_3 = \\langle y \\mapsto \\zeta_3\\,y\\rangle$ is the line with coordinate $p = (y^3/v)^2/u$ (so $u = p^5$), and $h$ acts on it by $p \\mapsto -1/p$ (checked numerically). On the curve $Y^3 = v$ over the $p$-line, branched at $p^5 = i$ (exponent $1$) and $p^5 = -i$ (exponent $2$), the quotient by $h$ has coordinate $s = (p - 1/p)/i$. The non-fixed branch points give $s = \\varphi^{-1}, -\\varphi$ (exponent $1$) and $s = \\varphi, -\\varphi^{-1}$ (exponent $2$), with $\\varphi = \\frac{1+\\sqrt5}{2}$; the fixed points $p = -i$ and $p = i$ give $s = -2$ (exponent $1$) and $s = 2$ (exponent $2$). With $x = s$ this is the curve above.",
      "verified": "Computed on this site: genus $4$, the residual action of $S_3$ has signature $(2,2,3,3,3)$ with invariants $A = 4$, $B = 0$ (and $\\mathrm{Aut} = S_3$, so criterion (B) applies and criterion (A) does not), and its subgroup $C_3$ has quotient $\\mathbb{P}^1$ with $6$ branch points, exponents $(1,1,1,2,2,2)$.",
      "notes": "Its automorphism group is exactly $S_3$. Computed numerically on this site: the canonical model lies on a smooth quadric, so the curve is a curve of bidegree $(3,3)$ in $\\mathbb{P}^1 \\times \\mathbb{P}^1$. An automorphism preserving the two rulings is a pair of Möbius transformations preserving the $12$ branch points of each projection and the curve; we found all of them. No automorphism swaps the rulings, since the two projections have different ramification (one is the cyclic trigonal map, with six points of total ramification, the other has twelve simple branch points). This gives $6$ automorphisms, the residual action of $S_3$. Criterion (A) does not apply: with the full automorphism group, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$, so the methods available give torsion in the Griffiths group only.",
      "references": [
        "LS24"
      ],
      "relations": [
        {
          "id": "ls-trigonal-g4",
          "relation": "Member of",
          "how": "Computed on this site: it is cyclic trigonal, $y^3 = f(x)$ with three simple and three double roots, which is the passport of the family (move the three double roots to $0$, $1$ and $\\infty$)."
        }
      ],
      "group": "S_3",
      "notA": "Here $G = S_3$ and $V = H^0(C,\\Omega^1) = \\rho \\oplus \\rho$, with $\\rho$ the $2$-dimensional representation (computed on this site). Then $\\bigwedge^2 V = \\bigwedge^2\\rho \\oplus \\bigwedge^2\\rho \\oplus (\\rho \\otimes \\rho)$ and $\\rho \\otimes \\rho = 1 \\oplus \\varepsilon \\oplus \\rho$, so $\\rho$ occurs once in $\\bigwedge^2 V$: $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 2 \\cdot 1 = 2$ and $A = 4$."
    },
    {
      "added": "2026-12-07",
      "type": "curve",
      "dimension": 0,
      "genus": 4,
      "gap": [
        2,
        1
      ],
      "signature": [
        2,
        2
      ],
      "seed": true,
      "parent": {
        "id": "ls-d15-60",
        "relation": "Quotient of"
      },
      "id": "ls-d15-60-q-c2",
      "name": "A genus 4 quotient of the $S_3 \\times D_5$ curve of genus 8, by a reflection of $D_{15}$",
      "description": "Quotient of the genus 8 curve with group $S_3 \\times D_5$ by the involution $x \\mapsto -x$",
      "field": "$\\mathbb{Q}$",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Quotient of the genus 8 curve",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>).",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "",
      "year": "",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by the reflection $\\tau: (x, y) \\mapsto (-x, 1/y)$ of $D_{15}$. The quotient by $C_3 = \\langle y \\mapsto \\zeta_3\\,y\\rangle$ is the line with coordinate $p = (y^3/v)^2/u$, and the curve is $\\beta^3 = v$ over it, with $\\beta = y/p$ and $v = i\\,\\frac{p^5 - i}{p^5 + i}$. The reflection $\\tau$ acts by $p \\mapsto 1/p$ and $\\beta \\mapsto 1/\\beta$, so $x = p + 1/p$ and $y = \\beta + 1/\\beta$ are invariant. Since $\\beta^3 + \\beta^{-3} = v + 1/v = 4/(p^5 + p^{-5})$, and $z^n + z^{-n}$ is the Dickson polynomial $D_n(z + 1/z)$ ($D_3(y) = y^3 - 3y$, $D_5(x) = x^5 - 5x^3 + 5x$), they satisfy $D_5(x)\\,D_3(y) = 4$. The map to the $x$-line has degree $3$ and $y$ satisfies an irreducible cubic over $\\mathbb{C}(x)$, so this is the quotient. Checked numerically (the relation holds to $10^{-13}$ on the genus 8 curve). The residual involution is $(x, y) \\mapsto (-x, -y)$.",
      "verified": "Computed on this site: genus $4$; $\\mathrm{Aut} = C_2$ with quotient of genus $2$, and its invariants are $A = 28$, $B = 2$, so neither criterion (A) nor (B) applies directly. The equation was checked numerically.",
      "notes": "Its automorphism group is exactly $C_2$, generated by $(x,y) \\mapsto (-x,-y)$, with quotient of genus $2$. Computed numerically on this site: the canonical model lies on a smooth quadric, so the curve is a curve of bidegree $(3,3)$ in $\\mathbb{P}^1 \\times \\mathbb{P}^1$. An automorphism preserving the two rulings is a pair of Möbius transformations preserving the $12$ branch points of each projection and the curve; we found all of them. No automorphism swaps the rulings, since the two projections have different ramification (one is the map to the $x$-line, with five points of total ramification, the other has twelve simple branch points). This gives $2$ automorphisms. Criterion (A) does not apply: with the full automorphism group, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 28$, and criterion (B) does not apply either ($B = 2$); the vanishing comes from the genus 8 curve.",
      "references": [
        "LS24"
      ],
      "group": "C_2",
      "orbitGenus": 2,
      "equation": "(x^5 - 5x^3 + 5x)(y^3 - 3y) = 4"
    },
    {
      "id": "ls-d9-72-q-g3",
      "added": "2026-12-08",
      "type": "curve",
      "dimension": 0,
      "name": "The genus 3 quotient of the $[72,15]$ curve of genus 6",
      "description": "Quotient of the genus 6 curve with automorphism group $[72,15]$ by an involution; a plane quartic over $\\mathbb{Q}$",
      "equation": "2z^4 - z^2(x+3y)^2 + 3xy(x^2+y^2) = 0",
      "genus": 3,
      "field": "$\\mathbb{Q}$",
      "gap": [
        2,
        1
      ],
      "group": "C_2",
      "signature": [
        2,
        2,
        2,
        2
      ],
      "orbitGenus": 1,
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Quotient of the genus 6 curve",
      "parent": {
        "id": "ls-d9-72",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "Its canonical image is the smooth plane quartic above, and lies on no conic (the $6$ products of the $3$ invariant differentials are linearly independent). Computed numerically on this site."
      },
      "proof": "The Ceresa cycle of <a href=\"example.html?id=ls-d9-72\">the genus 6 curve with automorphism group $[72,15]$</a> is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}}, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>).",
      "methods": [
        "Pushforward along a quotient map",
        "Specialisation of a family"
      ],
      "credit": "",
      "year": "",
      "model": "Write the genus 6 curve as $y^2 = f_1f_2$, $z_1^2 = f_0f_1$, $z_2^2 = f_0f_2$ with $f_j = x^3 - \\omega^j$ and $z_1z_2 = f_0\\,y$ (its model over $\\mathbb{Q}$ uses $y$ and $z_1 + z_2$). Its automorphism group $[72,15]$ has, up to conjugacy, only one subgroup whose quotient has genus at least $3$: the subgroup generated by the involution $\\sigma: (x, y, z_1, z_2) \\mapsto \\bigl(1/x,\\ -y/x^3,\\ c\\,z_2/x^3,\\ z_1/(c\\,x^3)\\bigr)$ with $c = e^{i\\pi/3}$, a lift of the reflection $x \\mapsto 1/x$, and the quotient has genus $3$ (the involutions of the normal subgroup $C_2 \\times C_2$ have quotients of genus $2$, the curves $y^2 = f_if_j$). The $\\sigma$-invariant differentials are $\\omega_1 = (1+x)\\frac{dx}{y}$, $\\omega_2 = \\frac{dx}{z_1} - c^{-1}\\frac{x\\,dx}{z_2}$, $\\omega_3 = \\frac{x\\,dx}{z_1} - c^{-1}\\frac{dx}{z_2}$. In the coordinates $x = \\omega_2 + \\omega_3$, $y = \\frac{i}{\\sqrt3}(\\omega_2 - \\omega_3)$, $z = e^{-i\\pi/6}\\,\\omega_1$ the canonical image is the quartic above; the coefficients were found numerically and the relation holds to $10^{-15}$ on the genus 6 curve.",
      "verified": "Computed on this site: genus $3$ (holomorphic Lefschetz formula, for each of the three refined passports of $[72,15]$), non-hyperelliptic, and the quartic equation. The automorphism group is $C_2$, generated by $(x, y, z) \\mapsto (-x, -y, z)$: of the projective maps that permute the $24$ flexes, only the identity and this one preserve the quartic. Its quotient is the genus $1$ curve $C/\\langle \\sigma, \\kappa \\rangle$, with $\\kappa$ the involution $z_i \\mapsto -z_i$. For $\\mathrm{Aut} = C_2$, $A = 12$ and $B = 1$, so neither criterion (A) nor (B) applies directly.",
      "notes": "The only non-hyperelliptic quotient of the genus 6 curve: its other quotients of positive genus are the genus 2 curves $y^2 = f_if_j$.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "relations": [
        {
          "id": "ls-trivial-aut",
          "relation": "Member of",
          "how": "Laga–Shnidman construct this family as the quotients $C_t/\\tau$ of the <a href=\"example.html?id=ls-d9\">$D_9$ family</a> by the reflection $\\tau: (x,y) \\mapsto (-x, y^{-1})$, with $u = (t-1)/(t+1)$ [LS24, Theorem 3.11]. The genus 6 curve is a member of the $D_9$ family, and in its automorphism group $[72,15]$ the reflection $\\tau$ is conjugate to $\\sigma$ (the other involutions, those of $C_2 \\times C_2$, have quotients of genus $2$), so this curve is a member, with $u = 2\\sqrt{-2}$ (or its conjugate $u = -2\\sqrt{-2}$). Checked numerically on this site: a projective transformation taking the flexes of one quartic to those of the other maps the quartic above onto $X_u$ exactly for $u = \\pm 2\\sqrt{-2}$; this agrees with $t = -\\frac{7 + 4\\sqrt{-2}}{9}$ for the genus 6 curve."
        }
      ],
      "proofs": [
        {
          "criterion": "Laga–Shnidman (B)",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "J. Laga and A. Shnidman",
          "year": "2024",
          "text": "It is the member $u = 2\\sqrt{-2}$ of the <a href=\"example.html?id=ls-trivial-aut\">family of plane quartics with trivial automorphism group</a> (see the relations below), whose Ceresa cycle is torsion in the {{griffiths-group|Griffiths group}}, assuming the {{hodge-conjecture|Hodge conjecture}} [LS24, Theorem 3.11]."
        }
      ]
    }
  ],
  "references": {
    "BDDS26": {
      "text": "T. Bhatnagar, S. Devadas, T. D'Nelly-Warady and P. Srinivasan, Covers of curves, Ceresa cycles, and unlikely intersections.",
      "url": "https://arxiv.org/abs/2603.01445"
    },
    "LR25": {
      "text": "E. Lupoian and J. Rawson, Ceresa cycles of X_0(N).",
      "url": "https://arxiv.org/abs/2501.14060"
    },
    "Zha10": {
      "text": "S.-W. Zhang, Gross–Schoen cycles and dualising sheaves, Invent. Math. 179 (2010), 1–73.",
      "url": "https://doi.org/10.1007/s00222-009-0209-3"
    },
    "Bea21": {
      "text": "A. Beauville, A non-hyperelliptic curve with torsion Ceresa class, C. R. Math. Acad. Sci. Paris 359 (2021).",
      "url": "https://www.numdam.org/articles/10.5802/crmath.226/"
    },
    "Mac65": {
      "text": "A. M. Macbeath, On a curve of genus 7, Proc. London Math. Soc. (3) 15 (1965), 527–542.",
      "url": "https://doi.org/10.1112/plms/s3-15.1.527"
    },
    "BGG93": {
      "text": "E. Bujalance, J. M. Gamboa and G. Gromadzki, The full automorphism groups of hyperelliptic Riemann surfaces, Manuscripta Math. 79 (1993), 267–282.",
      "url": "https://link.springer.com/article/10.1007/BF02568345"
    },
    "BLLS": {
      "text": "D. Bisogno, W. Li, D. Litt and P. Srinivasan, Group-theoretic Johnson classes and a non-hyperelliptic curve with torsion Ceresa class.",
      "url": "https://epiga.episciences.org/11131"
    },
    "BS23": {
      "text": "A. Beauville and C. Schoen, A non-hyperelliptic curve with torsion Ceresa cycle modulo algebraic equivalence, IMRN (2023).",
      "url": "https://academic.oup.com/imrn/article-abstract/2023/5/3671/6462322"
    },
    "ELS24": {
      "text": "J. Ellenberg, A. Logan and P. Srinivasan, Certifying nontriviality of Ceresa classes of curves.",
      "url": "https://arxiv.org/abs/2412.02015"
    },
    "GJO": {
      "text": "E. González-Jiménez and R. Oyono, Non-hyperelliptic modular curves of genus 3, J. Number Theory 130 (2010), 862–878.",
      "url": "https://arxiv.org/abs/2602.17167"
    },
    "Har77": {
      "text": "R. Hartshorne, Algebraic Geometry, Graduate Texts in Mathematics 52, Springer, 1977.",
      "url": "https://link.springer.com/book/10.1007/978-1-4757-3849-0"
    },
    "Rot02": {
      "text": "V. Rotger, On the group of automorphisms of Shimura curves and applications, Compositio Math. 131 (2002), 1–13.",
      "url": "https://arxiv.org/abs/math/0206101"
    },
    "Lat23": {
      "text": "R. Laterveer, On the tautological ring of Humbert curves, Manuscripta Math. 172 (2023).",
      "url": "https://arxiv.org/abs/2211.15291"
    },
    "LiSh22": {
      "text": "D. T.-B. G. Lilienfeldt and A. Shnidman, Experiments with Ceresa classes of cyclic Fermat quotients.",
      "url": "https://arxiv.org/abs/2112.00520"
    },
    "LS23": {
      "text": "J. Laga and A. Shnidman, Ceresa cycles of bielliptic Picard curves.",
      "url": "https://arxiv.org/abs/2312.12965"
    },
    "LS24": {
      "text": "J. Laga and A. Shnidman, Vanishing criteria for Ceresa cycles, Compositio Math. 161 (2025).",
      "url": "https://arxiv.org/abs/2406.03891"
    },
    "Q": {
      "text": "C. Qiu, Finiteness properties for Shimura curves and modified diagonal cycles. arXiv:2310.20600, version 3 (December 2026); numbering as in this version.",
      "url": "https://arxiv.org/abs/2310.20600"
    },
    "Ogg74": {
      "text": "A. P. Ogg, Hyperelliptic modular curves, Bull. Soc. Math. France 102 (1974), 449–462.",
      "url": "https://www.numdam.org/item/10.24033/bsmf.1789.pdf"
    },
    "QZ23": {
      "text": "C. Qiu and W. Zhang, Vanishing results for the modified diagonal cycles II: Shimura curves.",
      "url": "https://arxiv.org/abs/2310.19707"
    },
    "QZ24": {
      "text": "C. Qiu and W. Zhang, Vanishing results in Chow groups for the modified diagonal cycles, Tunisian J. Math. 6 (2024).",
      "url": "https://arxiv.org/abs/2209.09736"
    },
    "EN25": {
      "text": "P. Eskandari and Y. Nemoto, The modified diagonal cycles of hypergeometric curves.",
      "url": "https://arxiv.org/abs/2508.06008"
    },
    "Shn": {
      "text": "A. Shnidman, VaNTAGe seminar slides.",
      "url": "https://math.mit.edu/~drew/vantage/ShnidmanSlides.pdf"
    },
    "TV18": {
      "text": "J. Top and C. Verschoor, Counting points on the Fricke–Macbeath curve over finite fields, J. Théor. Nombres Bordeaux 30 (2018).",
      "url": "https://jtnb.centre-mersenne.org/articles/10.5802/jtnb.1019/"
    },
    "PS25": {
      "text": "O. Padurariu and F. Saia, Shimura curve Atkin–Lehner quotients of genus at most two.",
      "url": "https://arxiv.org/abs/2509.25368"
    },
    "Swi16": {
      "text": "D. Swinarski, Equations of Riemann surfaces with automorphisms, arXiv:1607.04778 (2016).",
      "url": "https://arxiv.org/abs/1607.04778"
    }
  }
};
