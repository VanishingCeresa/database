// All the examples and references. This is the only file to edit when adding an example.
//
// Each example:
//   id          short name used in the page address (example.html?id=...); never change it once published
//   added       date the example was added, "YYYY-MM-DD"; it carries a NEW badge for 3 months
//   type        "curve" or "family"
//   name, equation (TeX) or description (plain text)    shown on the example's own page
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
//               (the catalogue shows its code, QZ, LS(A), ...: for a new criterion, add one to CRITERION_CODES in assets/site.js)
//   topDown     when it is decided by the top-down criterion: the id, in data/useful-curves.js, of the curve that covers it.
//               The "Decided by" column then links to that curve
//   parent      when the example is obtained from another one: { "id": "fricke-macbeath", "relation": "Quotient of" }.
//               The "Decided by" column then links to that example
//   relations   optional further relations, same form as parent plus "how", e.g. a curve that is also a quotient
//               of another example: [{ "id": "...", "relation": "Quotient of", "how": "..." }]. "how" is a short
//               justification kept in this file only: the page just says "This curve is a quotient of ..."
//   bottomUp    when it is decided by the bottom-up criterion ("criterion": "Bottom-up criterion"): the id of the curve that it covers
//   limits      for a family: the smooth curves (or families) that its closure in the moduli space M_g adds, that is, the limits
//               of its members that are not members: [{ "id": "...", "how": "..." }]. "how" is kept in this file only.
//               [] means that the family is closed in M_g. Leave it out when the closure is not known
//   criterionUrl  optional link for "Decided by", e.g. "criteria.html#qiu-zhang"
//   provedBy    optional references shown in "Proved by" instead of credit and year, e.g. "[QZ24], [BLLS]"
//   proofs      optional further proofs of vanishing, besides proof/criterion/credit/year:
//               [{ "criterion", "status", "credit", "year", "text" }], with "via": "<id>" for a proof by quotient. List every genuinely different proof,
//               but not one that obviously follows from another (e.g. Qiu–Zhang implies Laga–Shnidman (A)).
//               Two entries for the same curve should be merged into one entry, with relations and proofs.
//   nonhyp      { proved: true, how: "why the curve is not hyperelliptic" }
//   jacobian    when known: { decomposition, text }. decomposition is TeX without the $ signs, e.g. "J_C \\sim E^7", up to isogeny
//               over the algebraic closure (leave it out if J_C is simple or only its endomorphisms are known); text explains the
//               factors. For a family, that of the general member
//   locus       for a family: { group, statement, source } saying exactly which members are torsion (or that none are)
//   chowLocus   for a family known only in the Griffiths group ("griffiths" or "conditional"): what is known about the members
//               whose Ceresa cycle is torsion in the Chow group. The section "Chow vanishing locus" shows locus, then chowLocus,
//               then the members in the catalogue with status "chow", which are found from the relations
//   verified    what was recomputed on this site
//   intro       optional opening paragraph of the example's own page (otherwise built from name and description)
//   model       optional: where the equation comes from and what was checked about it
//   proof, methods, computation, credit, year, notes, references     shown on the example's own page
//   seed        true = not yet checked against the references; delete once checked
//
// The label is built automatically as genus.dimension.letter, e.g. 3.0.a. The letters a, b, c, ... distinguish
// the examples with the same genus and dimension, in the order of this file. Add new examples at the end so that
// existing labels do not change.
// To override it for one example, add  "label": "..."  to that example.
//
// Notation, the same on every page: C is the curve of the page and J_C its Jacobian; \widetilde{C} is a curve that covers C; t is the
// parameter of a one-parameter family (u when t is already used for a family covering it); \zeta_n = e^{2\pi i/n}; signatures are
// written [0;2,3,12]; a group without a symbol is written by its GAP id [n,k]; \cong is isomorphism and \sim isogeny.
//
// TeX goes between $...$ and every backslash is doubled: "$\\mathbb{Z}/9$".
// {{id|text}} makes "text" open the definition "id" from data/knowls.js.

window.CERESA_EXAMPLES = {
  "updated": "2027-01-01",
  "examples": [
    {
      "id": "beauville-picard",
      "type": "curve",
      "dimension": 0,
      "name": "Beauville's {{picard-curve|Picard curve}}",
      "equation": "y^3 = x^4 + x",
      "jacobian": {
        "text": "$J_C$ is simple, with complex multiplication by $\\mathbb{Q}(\\zeta_9)$. The automorphism $(x,y) \\mapsto (\\zeta_9^3x, \\zeta_9y)$ acts on $\\frac{dx}{y^2}, \\frac{dx}{y}, \\frac{x\\,dx}{y^2}$ by $\\zeta_9, \\zeta_9^2, \\zeta_9^4$, and the CM type $\\{1,2,4\\}$ is not induced from a proper subfield."
      },
      "genus": 3,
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
      "proof": "Beauville showed that the image under the complex Abel–Jacobi map is torsion, and Beauville–Schoen proved that the cycle is torsion modulo algebraic equivalence. Torsion in the Chow group follows from Laga–Shnidman's criterion (A), since $H^3(J_C)^{\\mathrm{Aut}(C)} = 0$.",
      "methods": [
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J_C)$",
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
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_9$, signature $[0;3,9,9]$: $A=0$, and non-hyperelliptic.",
      "proofs": [
        {
          "criterion": "Laga–Shnidman, Theorem C",
          "status": "chow",
          "credit": "J. Laga and A. Shnidman",
          "year": "2024",
          "text": "It is a {{picard-curve|Picard curve}} with $f = x^4 + x$, so $I = 0$, $J = -27$, $\\mathrm{disc}(f) = -27$ and $P_f = (0, -27)$ on $v^2 = 4u^3 + 729$. A point with $u = 0$ on $v^2 = 4u^3 + k$ has order $3$, so the cycle is torsion by [LS24, Theorem C] (checked on this site)."
        }
      ],
      "relations": [
        {
          "id": "picard-family",
          "relation": "Member of",
          "how": "It is the member $a = c = 0$, $b = 1$."
        },
        {
          "id": "picard-torsion-family",
          "relation": "Member of",
          "how": "It is the member $t = \\pm\\sqrt{-3}$: the equation becomes $y^3 = x^4 \\mp 96\\sqrt{-3}\\,x$, isomorphic to $y^3 = x^4 + x$ after scaling."
        }
      ]
    },
    {
      "id": "picard-48",
      "type": "curve",
      "dimension": 0,
      "name": "The curve $y^4 = x^3 - 1$",
      "equation": "y^4 = x^3 - 1",
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1^2",
        "text": "Here $E_0 : u^2 = x^3 - 1$ (with $u = y^2$) has $j = 0$ and $E_1$ has $j = 1728$. The automorphism $(x,y) \\mapsto (\\zeta_{12}^4x, \\zeta_{12}^3y)$ acts on the two other differentials $\\frac{dx}{y^3}, \\frac{x\\,dx}{y^3}$ by $\\zeta_{12}^7, \\zeta_{12}^{11}$, a CM type induced from $\\mathbb{Q}(i)$."
      },
      "genus": 3,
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
      "verified": "Recomputed on this site with ceresa_check.py: already the subgroup $C_{12}$ with signature $[0;3,4,12]$ gives $A=0$, and non-hyperelliptic.",
      "relations": [
        {
          "id": "genus9-cyclic-quartic",
          "relation": "Quotient of",
          "how": "It is the quotient by the normal Klein four-subgroup, the only non-hyperelliptic one among the $8$ quotients of genus $3$. A Magma computation by the site maintainers gives a model which, after a translation, is $X^4 = Y^3 - \\tfrac{64}{9}\\sqrt{-3}$; this is isomorphic to $y^4 = x^3 - 1$."
        },
        {
          "id": "g9-quotient-g5-28",
          "relation": "Quotient of",
          "how": "It is the quotient by the fixed-point-free involution $(x,y) \\mapsto (-3/x,\\,-3y/x^2)$. In the invariant functions $u = x - 3/x - 2$ and $z = y/x$ it is $z^4 = u^3 - 64$, which is isomorphic to $y^4 = x^3 - 1$ over $\\mathbb{Q}(\\sqrt{2})$."
        },
        {
          "id": "bielliptic-picard",
          "relation": "Member of",
          "how": "As $y^3 = x^4 + 1$ it is the member $t = 0$."
        },
        {
          "id": "picard-family",
          "relation": "Member of",
          "how": "As $y^3 = x^4 + 1$ it is a Picard curve."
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
          "text": "Earlier, as the cyclic Fermat quotient $D^{12}$, the cycle was shown to be torsion in the Griffiths group [LiSh22]."
        }
      ]
    },
    {
      "id": "fm-quotient",
      "type": "curve",
      "dimension": 0,
      "name": "The genus 3 quotient of the Fricke–Macbeath curve",
      "description": "Quotient of the Fricke–Macbeath curve by an involution",
      "equation": "3x^4 - 2x^3y - 4x^3z + x^2y^2 - 4x^2yz + 2x^2z^2 - xy^3 - 4xyz^2 - 4xz^3 + 2y^2z^2 - 2yz^3 + 4z^4 = 0",
      "model": "Computed on this site, starting from Brock's model $1 + 7xy + 21x^2y^2 + 35x^3y^3 + 28x^4y^4 + 2x^7 + 2y^7 = 0$ of the <a href=\"example.html?id=fricke-macbeath\">Fricke–Macbeath curve</a>. All involutions of $\\mathrm{PSL}_2(\\mathbb{F}_8)$ are conjugate, so the quotient may be taken by the swap $(x,y) \\mapsto (y,x)$. In $s = x + y$, $p = xy$ the quotient is the plane curve of degree $7$ $$1 + 7p + 21p^2 + 35p^3 + 28p^4 + 2(s^7 - 7s^5p + 14s^3p^2 - 7sp^3) = 0.$$ The holomorphic forms on the Fricke–Macbeath curve are $Q\\,dx/F_y$ with $Q$ an adjoint polynomial of degree $\\le 5$ (vanishing at the $14$ nodes); since the swap maps $dx/F_y$ to $-dx/F_y$, the invariant forms are those with $Q(y,x) = -Q(x,y)$, a space of dimension $3$ with basis $(x - y)A$, $(x - y)B$, $(x - y)C$, where $A = 1 + 3p + 4p^2$, $B = s + ps + 2(s^4 - 3s^2p + p^2)$, $C = s^2 - p - s^3 + 2sp + 2p(s^2 - p)$. So $(A : B : C)$ is the canonical map of the quotient, and the quartic above, in the coordinates $x, y, z$ of $\\mathbb{P}^2$, is the relation satisfied by $x = A$, $y = B$, $z = C$; checked with SymPy that it vanishes identically on the degree $7$ model. No conic passes through the image, so the quotient is not hyperelliptic and the quartic is its canonical model.",
      "jacobian": {
        "decomposition": "J_C \\sim E^3",
        "text": "Here $E : y^2 = x^3 - x^2 - 2x + 1$, with $j = 1792$, conductor $196$ and no complex multiplication. The three elliptic quotients of $C$ by its involutions have this $j$-invariant [ELS24]."
      },
      "genus": 3,
      "gap": [
        4,
        2
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^2",
      "status": "chow",
      "criterion": "Quotient of the Fricke–Macbeath curve",
      "nonhyp": {
        "proved": true,
        "how": "Shown by Top–Verschoor, as cited in [QZ24, Cor. 3.3.2]."
      },
      "proof": "The Ceresa cycle of the Fricke–Macbeath curve vanishes, and vanishing passes to the quotient by pushforward. The quotient does not satisfy the Qiu–Zhang criterion itself: its invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ are non-zero.",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = C_2^2$ and its signature, from all projective symmetries of the quartic, found numerically from its $24$ flexes. It comes from the centraliser $C_2^3$ of the involution in $\\mathrm{PSL}_2(\\mathbb{F}_8)$.",
      "notes": "An example where the cycle vanishes although the criterion does not apply. [QZ24, Cor. 3.3.2, Lemma 3.3.3]",
      "references": [
        "QZ24",
        "TV18",
        "ELS24"
      ],
      "seed": true,
      "parent": {
        "id": "fricke-macbeath",
        "relation": "Quotient of"
      },
      "relations": [
        {
          "id": "fm-etale-g5",
          "relation": "Quotient of",
          "how": "It is the quotient by the fixed-point-free involution $x_i \\mapsto -x_i$ ($i = 2, 3, 4$) (checked on this site, numerically and modulo $29$, $43$ and $71$, by comparing invariants of the two quartics)."
        }
      ]
    },
    {
      "id": "picard-family",
      "limits": [],
      "type": "family",
      "dimension": 2,
      "name": "{{picard-curve|Picard curves}}",
      "equation": "y^3 = x^4 + a x^2 + b x + c",
      "jacobian": {
        "text": "For the general member $J_C$ is simple, with $\\mathrm{End}^0(J_C) = \\mathbb{Q}(\\zeta_3)$. Already Beauville's curve $y^3 = x^4 + x$ has a simple Jacobian. Special members can have a decomposable Jacobian, such as the <a href=\"example.html?id=bielliptic-picard\">bielliptic Picard curves</a>."
      },
      "genus": 3,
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
      "proof": "Criterion (B) applies because $H^0(J_C,\\Omega^3)^{\\mathrm{Aut}(C)} = 0$, and the case of the Hodge conjecture it needs was proved by Schoen, so the result is unconditional. For a general Picard curve the cycle is not torsion in the Chow group.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$",
        "A known case of the Hodge conjecture"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "references": [
        "LS24"
      ],
      "seed": true,
      "notes": "The group and signature are those of the general member.",
      "locus": {
        "group": "Chow group",
        "statement": "For $C_f\\colon y^3 = f(x) = x^4+ax^2+bx+c$, the Ceresa cycle is torsion in the Chow group if and only if the point $$P_f = \\bigl(a^2+12c,\\ 72ac-2a^3-27b^2\\bigr)$$ is a torsion point of the elliptic curve $E_f\\colon y^2 = 4x^3 - 27\\,\\mathrm{disc}(f)$.",
        "source": "[LS24, Theorem C]"
      },
      "chowLocus": "The locus is a countably infinite disjoint union of rational curves in $\\mathcal{M}_3$, one for each non-zero torsion point of $y^2 = 4x^3 - 27$ up to the action of $\\mu_{12}$ [LS24, Theorem D]. The points of order $3$ with $x = 0$ give the <a href=\"example.html?id=picard-torsion-family\">family $y^3 = x^4 - 6(t^2+3)x^2 + 8t(t^2-9)x - 3(t^2+3)^2$</a>, which contains <a href=\"example.html?id=beauville-picard\">Beauville's curve</a>.",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_3$, signature $[0;3,3,3,3,3]$: $A=2$ and $B=0$, so (B) applies and (A) does not.",
      "parameters": [
        "a",
        "b",
        "c"
      ],
      "notA": "The automorphism $\\sigma: y \\mapsto \\zeta_3 y$ acts on the basis $\\frac{dx}{y^2}, \\frac{x\\,dx}{y^2}, \\frac{dx}{y}$ of $H^0(C,\\Omega^1)$ by $\\zeta_3^{-2}, \\zeta_3^{-2}, \\zeta_3^{-1}$. Since $\\zeta_3^{-2}\\cdot\\zeta_3^{-2} = \\zeta_3^{-1}$, the class $\\frac{dx}{y^2} \\wedge \\frac{x\\,dx}{y^2} \\otimes \\overline{\\frac{dx}{y}}$ and its complex conjugate are invariant in $H^3(J_C)$: they have Hodge types $(2,1)$ and $(1,2)$, so $A = 2$, while there is no invariant of type $[0;3,0]$, so $B = 0$."
    },
    {
      "id": "bielliptic-picard",
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "{{bielliptic|Bielliptic}} Picard curves",
      "equation": "y^3 = x^4 + 2t\\,x^2 + 1",
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A",
        "text": "Here $E$ is the quotient of $C$ by $x \\mapsto -x$, with equation $y^3 = u^2 + 2tu + 1$ and $j(E) = 0$, and $A$ is the Prym variety of $C \\to E$, an abelian surface whose geometric endomorphism algebra contains the quaternion algebra of discriminant $6$; for the general member $A$ is simple [LS23, §3]."
      },
      "genus": 3,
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
      "proof": "These are Picard curves, so the cycle is torsion in the Griffiths group. In the Chow group, the motive that controls the cycle is the $\\mathfrak{h}^1$ of an elliptic curve, which turns the question into one about a point.",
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
      "notes": "The group and signature are those of the general member. The family is closed in $\\mathcal{M}_3$: a smooth limit keeps the action of $C_6$, so it is again $y^3 = x^4 + ax^2 + c$; the discriminant $16c(a^2-4c)^2$ is non-zero, so $c \\ne 0$, and scaling gives the member $t = \\frac{a}{2\\sqrt{c}}$ (computed on this site).",
      "locus": {
        "group": "Chow group",
        "statement": "The Ceresa cycle of $C_t\\colon y^3 = x^4+2tx^2+1$ is torsion in the Chow group if and only if $$Q_t = \\bigl(\\sqrt[3]{t^2-1},\\ t\\bigr)$$ is a torsion point of the elliptic curve $y^2 = x^3+1$.",
        "source": "[LS23, Theorem 1.1]"
      },
      "chowLocus": "There are infinitely many such $t$, all of them algebraic, and the order of the Ceresa cycle is unbounded [LS23, Theorem 1.3]. For $t \\in \\mathbb{Q}$ the cycle is torsion only for $t = 0$, the curve <a href=\"example.html?id=picard-48\">$y^3 = x^4 + 1$</a>, and $t = \\pm3$, the curve <a href=\"example.html?id=bielliptic-t3\">$y^3 = x^4 + 6x^2 + 1$</a> [LS23, Corollary 1.2]. One more torsion member can be defined over $\\mathbb{Q}$: $t = \\pm\\sqrt{-3}$, with model $y^3 = x^4 + 6x^2 - 3$.",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_6$, signature $[0;2,3,3,6]$: $A=2$ and $B=0$.",
      "parameters": [
        "t"
      ],
      "notA": "A generator of $G = C_6$ acts on $H^0(C,\\Omega^1)$ with eigenvalues $\\zeta_6, \\zeta_6^4, \\zeta_6^5$ ($\\zeta_6 = e^{2\\pi i/6}$, up to the choice of generator). Since $\\zeta_6 \\cdot \\zeta_6^4 = \\zeta_6^5$, the wedge of the first two forms tensored with the conjugate of the third is an invariant class of type $[0;2,1]$, and with its conjugate this gives $A = 2$. The product of all three eigenvalues is $\\zeta_6^{10} \\ne 1$, so $B = 0$.",
      "relations": [
        {
          "id": "picard-family",
          "relation": "Member of",
          "how": "It is the subfamily $b = 0$, after scaling $x$ and $y$."
        }
      ]
    },
    {
      "id": "bring",
      "type": "curve",
      "dimension": 0,
      "name": "Bring's curve",
      "equation": "\\textstyle\\sum_{i=0}^{4} x_i = \\sum_{i=0}^{4} x_i^2 = \\sum_{i=0}^{4} x_i^3 = 0 \\quad \\subset \\mathbb{P}^4",
      "jacobian": {
        "decomposition": "J_C \\sim E^4",
        "text": "Here $j(E) = -\\frac{25}{2}$, and $E$ has no complex multiplication. $H^0(C,\\Omega^1)$ is an irreducible representation of $S_5$ defined over $\\mathbb{Q}$, which gives a fourth power; $j(E)$ was checked on this site by comparing the numbers of points modulo several primes."
      },
      "genus": 4,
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
          "how": "It is the member $t = \\pm i$. There the branch points $-1, -i, 1, i$ of the quotient by $C_5$, with exponents $1, 2, 4, 3$, form a square, and the rotation $x \\mapsto ix$ multiplies the exponents by $2$. The normaliser of a $5$-cycle in $S_5$ gives the same configuration for Bring's curve, and a cyclic cover of $\\mathbb{P}^1$ is determined by its branch points and exponents."
        }
      ],
      "verified": "Recomputed on this site with ceresa_check.py: $G=S_5$, signature $[0;2,4,5]$: $A=0$, and non-hyperelliptic.",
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
      "jacobian": {
        "decomposition": "J_C \\sim E^4",
        "text": "Here $E$ is the elliptic curve 54.a, with $j = \\frac{9261}{8}$ and no complex multiplication. It is the case $t = -1$ of the decomposition for the <a href=\"example.html?id=family-g4\">one-parameter family with $S_3 \\times S_3$ symmetry</a>, where the two elliptic curves coincide."
      },
      "genus": 4,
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
        "how": "The function $x$ has degree $3$ on $C$, since $C$ is given by $y^3 = h(x)$. The genus is $4 \\ge 3$, so $C$ is not hyperelliptic by <a href=\"non-hyperelliptic.html#trigonal-prop\">Proposition 4</a>."
      },
      "proof": "The invariants $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)}$ vanish, by a character-table computation, so the Qiu–Zhang criterion applies.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Character tables"
      ],
      "credit": "C. Qiu and W. Zhang",
      "year": "2022",
      "notes": "[QZ24, §4.1.3]. It is also a geometric component of the Shimura curve $Y_0^{54}(1)$ of [Q, §3.1], for the quaternion algebra over $\\mathbb{Q}$ ramified at $2$ and $3$ (see the second proof). Its Jacobian is isogenous over $\\overline{\\mathbb{Q}}$ to $E^4$, with $E$ the elliptic curve 54.a (without CM): for the model above, $\\#C(\\mathbb{F}_p) = p + 1 - 4a_p(54.2.\\mathrm{a.a})$ for all $21$ primes $p \\equiv 1 \\pmod 3$ below $200$ (checked on this site).",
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
          "text": "Let $B$ be the quaternion algebra over $\\mathbb{Q}$ ramified at $2$ and $3$, and $Y_0^{54}(1)$ the Shimura curve with level $\\mathcal{O}_{B_2}^\\times$ at $2$ and $1 + \\mathfrak{m}_{B_3}^2$ at $3$. Qiu shows that $Y_0^{54}(1)$ is auto-critical [Q, Theorem 4.4.1 (1.a), $A = 3^3 \\cdot 2$, $N = 1$], so the Ceresa cycle of each of its geometric components vanishes [Q, Lemma 3.3.1]. Each component is isomorphic to this curve (computed on this site). By [Q, (3.3)], $Y_0^{54}(1)_{\\mathbb{C}}$ has two components. The representations occurring are the transfers of the newforms 54.2.a.a and 54.2.a.b, each supercuspidal of conductor $3$ at $3$ with a $4$-dimensional transfer to $B_3^\\times$, so by [Q, (3.7)] the genus is $2 \\cdot 4 = 8$ and each component has genus $4$. This agrees with Riemann–Hurwitz for the cover of $Y_0^{6}(1) \\cong \\mathbb{P}^1$, which has group of order $36$ and branch points of orders $2, 2, 3, 3$. The stabiliser of a component acts through $B_3^\\times/\\mathbb{Q}_3^\\times(1 + \\mathfrak{m}_{B_3}^2) \\cong \\mathbb{F}_9 \\rtimes D_4 \\cong S_3 \\wr C_2 = [72,40]$, which has no elements of order $12$ and only normal elements of order $3$, so Riemann–Hurwitz forces signature $[0;2,4,6]$. The $144$ generating vectors of type $[0;2,4,6]$ of this group form a single orbit under its automorphism group, of order $144$, so there is only one curve with such an action, and it is this one. The point counts in the notes confirm this."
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $S_3 \\times S_3$ symmetry",
      "genus": 4,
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
      "group": "S_3 \\times S_3",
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
      "notes": "The equation is the model given in [Shn]. Equations are not computed in [QZ24, §4.2.1]. <b>Other models</b> (computed on this site). (1) The family is the subfamily $C_\\lambda : y^3 = x^2(x-1)^2\\bigl(x^3 - \\lambda x^2 + (\\lambda-3)x + 1\\bigr)$ of the <a href=\"example.html?id=ls-trigonal-g4\">three-parameter family</a>; write $f$ for its cubic factor. (2) It is the family of hypergeometric curves $X_{3,\\mu} : (x^3-1)(y^3-1) = \\mu$ of Asakura–Otsubo, $\\mu \\ne 0, 1, \\infty$ [EN25]: with $Y = y(x^3-1)$ this is $Y^3 = (x^3-1)^2\\bigl(x^3-(1-\\mu)\\bigr)$. Rescaling $x$ by a cube root of $-t$ turns the equation above into $X_{3,\\mu}$ with $\\mu = 1 + 1/t^2$. The Möbius map $m(x) = \\frac{\\zeta_3^2 x + \\zeta_3}{x + \\zeta_3}$, $\\zeta_3 = e^{2\\pi i/3}$, sends $0, 1, \\infty$ to $1, \\zeta_3, \\zeta_3^2$, conjugates $\\bar\\sigma(x) = \\frac{1}{1-x}$ to $x \\mapsto \\zeta_3 x$, and sends the roots of $f$ to the cube roots of $\\frac{\\lambda - 3\\zeta_3 - 3}{\\lambda + 3\\zeta_3}$; since a cyclic triple cover of $\\mathbb{P}^1$ is determined by its branch points and exponents, $C_\\lambda \\cong X_{3,\\mu}$ with $\\mu = \\frac{3\\sqrt{-3}}{\\lambda + 3\\zeta_3}$. The discriminant of $f$ is $(\\lambda^2 - 3\\lambda + 9)^2$, and its zeros $\\lambda = -3\\zeta_3, -3\\zeta_3^2$ correspond to $\\mu = \\infty, 1$, so the smooth members match exactly. Point counts over $\\mathbb{F}_p$ for the primes $p \\equiv 1 \\pmod 3$ below $75$ agree with these isomorphisms up to cubic twists.",
      "references": [
        "QZ24",
        "Shn",
        "EN25"
      ],
      "seed": true,
      "equation": "y^3 = (x^3+t)^2\\,(t x^3 - 1)",
      "jacobian": {
        "decomposition": "J_C \\sim E_1^2 \\times E_2^2",
        "text": "Here $j(E_1) = \\frac{27(8t^2-1)^3}{t^2(t^2+1)^3}$ and $j(E_2) = \\frac{27t^2(8-t^2)^3}{(t^2+1)^3}$, that is, $E_2$ is $E_1$ with $1/t$ in place of $t$. In the model $(X^3-1)(Y^3-1) = \\mu$ of the notes, the quotients by $(X,Y) \\mapsto (\\zeta_3X, \\zeta_3^{\\mp1}Y)$ are two curves of genus $2$ whose Jacobians are isogenous to $E_1^2$ and $E_2^2$. Computed on this site, and checked against the numbers of points modulo several primes."
      },
      "verified": "Recomputed on this site with ceresa_check.py: $G=S_3\\times S_3$, signature $[0;2,2,2,3]$: $A=0$, and non-hyperelliptic.",
      "parameters": [
        "t"
      ],
      "relations": [
        {
          "id": "ls-trigonal-g4",
          "relation": "Member of",
          "how": "It is the subfamily $C_\\lambda : y^3 = x^2(x-1)^2\\bigl(x^3 - \\lambda x^2 + (\\lambda-3)x + 1\\bigr)$, whose members have an extra automorphism of order $3$: the map $x \\mapsto \\frac{1}{1-x}$ cycles the branch points $0, 1, \\infty$ and also permutes the other three. The isomorphism with the equation above is in the notes."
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
          "text": "$\\mathrm{Aut}(C)$ contains $C_2^4$. A curve of genus $5$ with an action of $C_2^4$ has signature $[0;2,2,2,2,2]$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "equation": "x_0^2 + x_1^2 + x_2^2 + x_3^2 + x_4^2 = 0, \\quad x_0^2 + \\zeta_5\\,x_1^2 + \\zeta_5^2x_2^2 + \\zeta_5^3x_3^2 + \\zeta_5^4x_4^2 = 0, \\quad \\zeta_5^4x_0^2 + \\zeta_5^3x_1^2 + \\zeta_5^2x_2^2 + \\zeta_5\\,x_3^2 + x_4^2 = 0 \\quad \\subset \\mathbb{P}^4",
      "model": "Here $\\zeta_5 = e^{2\\pi i/5}$. Wiman's model, as given in [Swi16, §4.3, Genus 5, Locus 2], where the automorphism group is generated by $(x_0, \\dots, x_4) \\mapsto (-x_3, x_2, x_1, -x_0, -x_4)$ and $(x_0, \\dots, x_4) \\mapsto (-x_0, x_4, -x_3, x_2, -x_1)$; the sign changes of the coordinates form the normal subgroup $C_2^4$. The quadrics are $\\sum_k \\zeta_5^{mk} x_k^2$ for $m = 0, 1, -1$, so $C$ is the <a href=\"example.html?id=humbert\">Humbert curve</a> $x_k^2 = \\zeta_5^{2k}U + \\zeta_5^{-2k}V$, and $C \\to C/C_2^4 \\cong \\mathbb{P}^1$ is branched over $U/V = -\\zeta_5^k$, the vertices of a regular pentagon, whose symmetry group $D_5$ lifts to $C$. Since the fifth roots of unity form a divisor defined over $\\mathbb{Q}$, the curve is defined over $\\mathbb{Q}$. A model over $\\mathbb{Q}$: write $X = X_0 + X_1t + X_2t^2 + X_3t^3 + X_4t^4$ in $\\mathbb{Q}[t]/(t^5 - 1)$ and ask that $X^2$ have no terms in $t^2, t^3, t^4$, that is, $X_1^2 + 2X_0X_2 + 2X_3X_4 = X_4^2 + 2X_0X_3 + 2X_1X_2 = X_2^2 + 2X_0X_4 + 2X_1X_3 = 0$. Checked on this site with SymPy: this model is smooth, and $x_k = \\zeta_5^k \\sum_j X_j \\zeta_5^{jk}$ carries the ideal of Wiman's model onto it; the two maps above preserve Wiman's ideal.",
      "jacobian": {
        "decomposition": "J_C \\sim E^5",
        "text": "Here $j(E) = 2048$. As for every <a href=\"example.html?id=humbert\">Humbert curve</a>, $J_C$ is isogenous to the product of the five elliptic curves branched over four of the five branch points; these are the vertices of a regular pentagon, so the five curves are isomorphic."
      },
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
      "notes": "Qiu shows that among the curves $X_0(N)$ the only non-hyperelliptic ones with vanishing Ceresa cycle are $X_0(54)$ and $X_0(72)$ [Q, Theorem 4.2.1]. A geometric component $X$ of the modular curve $Y(8,3) = Y(\\Gamma_0(8) \\cap \\Gamma(3))$ has genus $5$ and $\\mathrm{Aut}(X) \\cong \\mathrm{GL}_2(\\mathbb{Z}/4)$, acting with signature $[0;2,4,6]$ [Q, Ex. 4.5.5]. This curve is $X_0(72)$ over $\\mathbb{C}$: a curve with an action of this group with this signature is unique, since the $96$ generating vectors of type $[0;2,4,6]$ in $\\mathrm{GL}_2(\\mathbb{Z}/4)$ form a single orbit under $\\mathrm{Aut}(\\mathrm{GL}_2(\\mathbb{Z}/4))$, which has order $96$ (checked on this site). Earlier versions of [Q] gave genus $4$ and automorphism group $S_4$ for this component; version 3 corrects this.",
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
          "text": "$\\mathrm{Aut}(C) \\cong \\mathrm{GL}_2(\\mathbb{Z}/4)$ contains $C_2^4$, the kernel of reduction modulo $2$. A curve of genus $5$ with an action of $C_2^4$ has signature $[0;2,2,2,2,2]$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "intro": "The classical modular curve $X_0(72)$, of genus $5$ [Q, Ex. 4.2.4]. It is also one of Wiman's two curves of genus $5$ with a large automorphism group, here $\\mathrm{GL}_2(\\mathbb{Z}/4)$ of order $96$, studied in [QZ24, §4.1.5]. Over $\\mathbb{C}$ it is also a geometric component of the modular curve $Y(8,3)$ [Q, Ex. 4.5.5] (see the notes), and the modular curve $X_H(48) = X(\\Gamma_H)$, with $\\Gamma_H = \\{\\gamma \\in \\Gamma_0(48) : d \\equiv \\pm 1 \\bmod 12\\}$ and $H = \\{1, 11, 13, 23, 25, 35, 37, 47\\} \\subset (\\mathbb{Z}/48)^\\times$, the kernel of the quadratic character $(\\frac{12}{\\cdot})$; see the equation section.",
      "equation": "x_0x_3 = x_1^2 - x_2^2, \\quad x_1^2 + x_2^2 = x_4^2, \\quad x_3^2 + 2x_4^2 = 3x_0^2 \\quad \\subset \\mathbb{P}^4",
      "model": "Canonical model computed on this site with PARI/GP. With the newforms $f_{72}$, $f_{36}$, $f_{24}$ of levels $72$, $36$, $24$ (LMFDB 72.2.a.a, 36.2.a.a, 24.2.a.a), the coordinates are the basis $x_0 = f_{72}(q)$, $x_1 = f_{36}(q)$, $x_2 = 2f_{36}(q^2)$, $x_3 = f_{24}(q) - 3f_{24}(q^3)$, $x_4 = f_{24}(q) + 3f_{24}(q^3)$ of $S_2(\\Gamma_0(72))$, and the three quadrics are the relations among them, checked to precision $q^{400}$, beyond the Sturm bound. A complete intersection of three quadrics in $\\mathbb{P}^4$ has degree $8 = 2g-2$, so this is the whole canonical curve. Over $\\mathbb{Q}(\\sqrt{-3})$, with $u, v = x_3 \\pm \\sqrt{-3}\\,x_0$, the equations become diagonal: $u^2 - v^2 = 4\\sqrt{-3}\\,(x_1^2 - x_2^2)$, $x_1^2 + x_2^2 = x_4^2$, $u^2 + v^2 + 4x_4^2 = 0$, so $X_0(72)$ is a Humbert curve. The modular curve $X_H(48)$: computed on this site in the same way from the basis of $S_2(\\Gamma_H)$ with integer $q$-expansions $x_0 = q - q^3 - 2q^5 + q^9 + 4q^{11} + \\cdots$, $x_1 = x_0(q^2)$, $x_2 = q + q^3 - 2q^5 + q^9 - 4q^{11} + \\cdots$, $x_3 = 2q - 6q^9 - 4q^{13} + \\cdots$, $x_4 = -6q^3 + 12q^7 + \\cdots$ (precision $q^{900}$), its canonical model is $x_2^2 = x_0^2 + 4x_1^2$, $x_3x_4 = -12x_1^2$, $x_4^2 - 3x_3^2 = -12x_0^2 - 24x_1^2$. It is also a Humbert curve, and its five branch points are Möbius-equivalent to those of $X_0(72)$ (the $j$-invariants of the five elliptic quotients are $0, 0, 2048/3, 2048/3, 2048/3$ for both), so the two curves are isomorphic over $\\mathbb{C}$. Whether they are isomorphic over $\\mathbb{Q}$ is not checked here.",
      "jacobian": {
        "decomposition": "J_C \\sim E^3 \\times E_0^2",
        "text": "Over $\\mathbb{Q}$, $J_C$ is isogenous to $E_{24}^2 \\times E_{36}^2 \\times E_{72}$, with $E_N$ the elliptic curve $N$.a. Over $\\overline{\\mathbb{Q}}$ the curve $E_{72}$ is isogenous to $E = E_{24}$, since the two are quadratic twists up to isogeny, and $E_0 = E_{36}$ has $j = 0$."
      },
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $C_2^2 \\wr C_2$ symmetry",
      "description": "Curves with a $C_2^2 \\wr C_2$-action of signature $[0;2,2,2,4]$",
      "genus": 5,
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
      "notes": "The equation above was not in [QZ24, §4.2.2]; it is computed on this site, as explained under the equation. Members in the catalogue: the modular curve $X_H(40)$ ($t = \\sqrt{5}$) and a genus 5 quotient of the genus 9 curve ($t = \\zeta_{12}$).",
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
          "text": "$\\mathrm{Aut}(C) \\cong C_2^2 \\wr C_2$ contains $C_2^4$. A curve of genus $5$ with an action of $C_2^4$ has signature $[0;2,2,2,2,2]$ for it, by Riemann–Hurwitz, so it is a <a href=\"example.html?id=humbert\">Humbert curve</a>, and Humbert curves have torsion Ceresa cycle [Lat23]."
        }
      ],
      "equation": "x_1^2 + x_2^2 = 2x_0^2, \\quad x_3^2 + x_4^2 = 2x_0^2, \\quad t\\,(x_2^2 - x_1^2) = x_4^2 - x_3^2 \\quad \\subset \\mathbb{P}^4",
      "parameters": [
        "t"
      ],
      "model": "Computed on this site. A curve of genus $5$ with an action of $C_2^2 \\wr C_2$ is a <a href=\"example.html?id=humbert\">Humbert curve</a> for the base group $C_2^4$, so it is $x_k^2 = \\ell_k(U,V)$, $k = 0, \\dots, 4$, and $C \\to C/C_2^4 \\cong \\mathbb{P}^1$ is branched over the $5$ zeros of the $\\ell_k$. The remaining involution acts on $\\mathbb{P}^1$ preserving these $5$ points, so it fixes one of them and swaps the other two pairs; moving its fixed points to $0$ and $\\infty$, the branch points are $0, \\pm 1, \\pm t$, and $\\ell_0 = U$, $\\ell_{1,2} = U \\mp V$, $\\ell_{3,4} = U \\mp sV$ give the equations above. Conversely, for every $t$ with $t^2 \\neq 0, 1$ the involution $x_1 \\leftrightarrow x_2$, $x_3 \\leftrightarrow x_4$ together with the sign changes of the coordinates generates $(C_2^5/\\langle -1 \\rangle) \\rtimes C_2 \\cong C_2^2 \\wr C_2$: as a module over the swap, $C_2^5/\\langle -1 \\rangle$ is the sum of two regular representations. The parameters $t$, $-t$, $1/t$, $-1/t$ give isomorphic curves. Members with more symmetric branch points have a larger automorphism group. The family is closed in $\\mathcal{M}_5$: a smooth limit keeps the action of $C_2^2 \\wr C_2$, so by the first part of this argument it is again a member.",
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1^2 \\times E_2^2",
        "text": "Here $E_0, E_1, E_2$ are the double covers of $\\mathbb{P}^1$ branched at $\\{\\pm1, \\pm t\\}$, $\\{0, 1, \\pm t\\}$ and $\\{0, \\pm1, t\\}$, with $$j(E_0) = \\frac{16(t^4+14t^2+1)^3}{t^2(t^2-1)^4}, \\qquad j(E_1) = \\frac{64(t^2+3)^3}{(t^2-1)^2}, \\qquad j(E_2) = \\frac{64(3t^2+1)^3}{t^2(t^2-1)^2}.$$ It is the decomposition of a <a href=\"example.html?id=humbert\">Humbert curve</a>, for the branch points $0, \\pm1, \\pm t$."
      },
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
      "name": "The Fricke–Macbeath curve",
      "description": "The unique Hurwitz curve of genus 7",
      "intro": "The Fricke–Macbeath curve is the unique {{hurwitz-curve|Hurwitz curve}} of genus $7$. It was discovered by Fricke and studied by Macbeath [Mac65].",
      "equation": "1 + 7xy + 21x^2y^2 + 35x^3y^3 + 28x^4y^4 + 2x^7 + 2y^7 = 0",
      "model": "Model attributed to Brock in [TV18, p. 119].",
      "jacobian": {
        "decomposition": "J_C \\sim E^7",
        "text": "$E : y^2 = x^3 - x^2 - 2x + 1$, with no complex multiplication."
      },
      "genus": 7,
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
      "criterionUrl": "criteria.html#qiu-zhang",
      "nonhyp": {
        "proved": true,
        "how": "The Fricke–Macbeath curve is a {{hurwitz-curve|Hurwitz curve}}, so it is not hyperelliptic by <a href=\"non-hyperelliptic.html#qz-cor-3-1-2\">Corollary 2</a>."
      },
      "proof": "$H^1(C)$ is twice a cuspidal representation of $\\mathrm{PGL}_2(\\mathbb{F}_8)$, and its triple tensor power has no invariants (also found by Bisogno–Li–Litt–Srinivasan). The Qiu–Zhang criterion gives vanishing of the Ceresa cycle.",
      "methods": [
        "Invariant trilinear forms on $H^1(C)$",
        "Representations of $\\mathrm{PGL}_2(\\mathbb{F}_q)$"
      ],
      "credit": "C. Qiu and W. Zhang; D. Bisogno, W. Li, D. Litt and P. Srinivasan",
      "provedBy": "[QZ24], [BLLS]",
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
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1^2 \\times E^6",
        "text": "Here $j(E_0) = 0$, $j(E_1) = 1728$ and $j(E) = -2848 + 544\\sqrt{-3}$; $E$ has no complex multiplication and is $2$-isogenous to its conjugate. $E_0$ is the quotient $y^2 = x^4 + 2\\sqrt{-3}\\,x^2 + 1$. The complement is decomposed by the group $C_2^2$ of automorphisms lifting $x \\mapsto -x$ and $x \\mapsto 1/x$: the invariant part is $E_1^2$, which comes from the <a href=\"example.html?id=picard-48\">quotient $y^4 = x^3 - 1$</a>, and the parts of the three non-trivial characters are permuted by an automorphism of order $3$, each isogenous to $E^2$. Computed on this site."
      },
      "genus": 9,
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
      "proof": "The character of $G = \\mathrm{Aut}(C)$ on $V = H^0(C,\\Omega^1)$ is found by the Chevalley–Weil formula, and for $W = V \\oplus V^\\vee$ the trivial representation does not occur in $\\bigwedge^3 W$. So $H^3(J_C)^{G} = 0$ and Laga–Shnidman's criterion (A) applies. The curve was found by running the criterion over a database of curves with non-trivial automorphism group, of genus up to 48.",
      "methods": [
        "Chevalley–Weil formula",
        "Invariants of $\\mathrm{Aut}(C)$ on $\\bigwedge^3 H^1(C)$",
        "Database search"
      ],
      "credit": "",
      "year": "",
      "notes": "The curve is the normalisation of the affine plane curve above, equivalently of $y^4 = x^{14} + 2s x^{12} - x^{10} - 4s x^8 - x^6 + 2s x^4 + x^2$ with $s = \\sqrt{-3}$. It has the highest genus among the known examples. It lies in the LMFDB family <a href=\"https://www.lmfdb.org/HigherGenus/C/Aut/9.192-194.0.2-3-12.6.1\">9.192-194.0.2-3-12.6.1</a>. A Magma computation by the site maintainers confirms that the normalisation has genus $9$ and, over $\\mathbb{Q}(\\zeta_{12})$, automorphism group $[192,194]$; the model comes from a cyclic subgroup $H \\cong C_4$ with $C/H \\cong \\mathbb{P}^1$, $N_G(H)/H \\cong A_4$ and branch signature $2^6 4^4$.",
      "references": [
        "LS24",
        "QZ24"
      ],
      "seed": true,
      "computation": "In Magma's generators of $G = [192,194]$, take $a_0 = G_1 G_4$, $a_1 = G_2$ and $a_\\infty = G_1 G_2^2 G_4$. Then $\\chi_V = \\chi_5 + \\chi_8 + \\chi_{17}$.",
      "verified": "Recomputed on this site with ceresa_check.py: the subgroup $C_4\\times A_4$ with signature $[0;3,4,12]$ gives $B=0$ but $A=4$, so the full group $[192,194]$ is needed for criterion (A). The full group was not recomputed here."
    },
    {
      "id": "picard-torsion-family",
      "type": "family",
      "dimension": 1,
      "name": "A family of Picard curves over $\\mathbb{Q}$ with torsion Ceresa cycle",
      "equation": "y^3 = x^4 - 6(t^2+3)\\,x^2 + 8t(t^2-9)\\,x - 3(t^2+3)^2",
      "model": "The parameter satisfies $t \\ne \\pm 1$. The members are exactly the Picard curves $y^3 = x^4+ax^2+bx+c$ with $a^2+12c = 0$: this locus is determined by the ratio $a^3/b^2$, which is $-\\frac{27(t^2+3)^3}{8t^2(t^2-9)^2}$ here and takes every value, and the value $-\\frac{27}{8}$ of the singular curves only for $t = \\pm 1, \\infty$. A general member occurs for six values of $t$. A simpler equation is $y^3 = x^4 - 12x^2 + sx - 12$, $s^2 \\ne 512$, which gives all the members except <a href=\"example.html?id=beauville-picard\">$y^3 = x^4 + x$</a>, its limit for $s \\to \\infty$; the two are related by $s^2 = \\frac{512\\,t^2(t^2-9)^2}{(t^2+3)^3}$ (computed on this site).",
      "limits": [],
      "jacobian": {
        "text": "For the general member $J_C$ is simple. Checked on this site: for the member $y^3 = x^4 - 12x^2 + x - 12$ the characteristic polynomial of Frobenius at $7$ is irreducible, and no ratio of two of its roots is a root of unity other than $1$, so already the reduction modulo $7$ is geometrically simple."
      },
      "genus": 3,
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
      "verified": "Checked on this site: here $a = -6(t^2+3)$, $b = 8t(t^2-9)$ and $c = -3(t^2+3)^2$, so $a^2+12c = 0$ and $P_f = \\bigl(0,\\ 46656(t^2-1)^2\\bigr)$; the discriminant is $-80621568\\,(t^2-1)^4$. A point with $x=0$ on $y^2=4x^3+k$ is a 3-torsion point.",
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
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A",
        "text": "Here $E : y^3 = u^2 + 6u + 1$ has $j = 0$, and $A$ is an abelian surface whose geometric endomorphism algebra contains the quaternion algebra of discriminant $6$, as for every <a href=\"example.html?id=bielliptic-picard\">bielliptic Picard curve</a> [LS23, §3]."
      },
      "genus": 3,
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
      "limits": [
        {
          "id": "beauville-picard",
          "how": "For u -> 0 and u -> infinity (formulas in chowLocus)."
        }
      ],
      "type": "family",
      "dimension": 1,
      "name": "A family of plane quartics with trivial automorphism group",
      "equation": "y^4 = xy^3 + u\\,x^3 + 3y^2 - 2u\\,x - u\\,y - 1",
      "genus": 3,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "parent": {
        "id": "ls-d9",
        "relation": "Quotient of",
        "how": "The member $u = (t-1)/(t+1)$ is the quotient of the member $t$ by the reflection $(x,y) \\mapsto (-x, y^{-1})$ [LS24, Theorem 3.11]."
      },
      "nonhyp": {
        "proved": true,
        "how": "For $u \\ne 0, \\pm 1$ the quartic is smooth (checked on this site), and a smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Let $\\widetilde{C}_t$ be the member of the <a href=\"example.html?id=ls-d9\">$D_9$ family</a> with parameter $t$, and $\\tau(x,y) = (-x, y^{-1})$. The family satisfies criterion (B), so the Ceresa cycle of $\\widetilde{C}_t$ is torsion modulo algebraic equivalence, assuming the Hodge conjecture. The curve above is the quotient $\\widetilde{C}_t/\\tau$ for $u = (t-1)/(t+1)$, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>) [LS24, Theorem 3.11]. The general member itself has no automorphisms.",
      "chowLocus": "No member is known to be in the locus, and no criterion is known. The closure of the family in $\\mathcal{M}_3$ contains one curve that is: for $u \\to 0$ and for $u \\to \\infty$ the members tend to <a href=\"example.html?id=beauville-picard\">Beauville's Picard curve</a>, whose Ceresa cycle is torsion in the Chow group. Indeed, write the equation as $y^4 = xy^3 + ux^3z + 3y^2z^2 - 2uxz^3 - uyz^3 - z^4$. For $u \\to 0$, replacing $(x,y)$ by $(u^{-1/3}x, u^{1/9}y)$ gives in the limit $xy^3 = z^4 - x^3z$; for $u \\to \\infty$, replacing $(x,z)$ by $(u^{-2/9}x, u^{-1/3}z)$ gives $y^4 + yz^3 = x^3z$ (computed on this site).",
      "methods": [
        "Criterion (B) applied through a cover",
        "Pushforward along a quotient map"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "model": "It is the canonical model of $\\widetilde{C}_t/\\tau$, where $\\widetilde{C}_t : y^9 = \\frac{x+1}{x-1}\\bigl(\\frac{x+t}{x-t}\\bigr)^3$ is the member of the <a href=\"example.html?id=ls-d9\">$D_9$ family</a> with parameter $t$, $\\tau(x,y) = (-x, y^{-1})$ and $u = \\frac{t-1}{t+1}$. Put $w = y(x-1)(x-t)$ and $Q = (x^2-1)(x^2-t^2)$, so that $w^9 = (x+1)(x-1)^8(x+t)^3(x-t)^6$ and $\\tau^*w = Q/w$. The forms $\\omega_j = A_j(x)\\frac{dx}{w^j}$ with $A_1 = 1$, $A_2 = (x-1)(x-t)$, $A_4 = (x-1)^3(x+t)(x-t)^2$ are holomorphic on $\\widetilde{C}_t$, and $$\\eta_j = \\omega_j + \\tau^*\\omega_j = \\Bigl(\\frac{A_j(x)}{w^j} - \\frac{A_j(-x)\\,w^j}{Q^j}\\Bigr)dx, \\qquad j = 1, 2, 4,$$ are a basis of $H^0(\\widetilde{C}_t/\\tau, \\Omega^1)$: they are $\\tau$-invariant, they are independent because they lie in different sums of eigenspaces of $\\mu_9$, and the quotient has genus $3$. In the coordinates $(X:Y:Z) = (\\eta_1:\\eta_2:\\eta_4)$ they satisfy $$Y^4 - XY^3 - uX^3Z - 3Y^2Z^2 + 2uXZ^3 + uYZ^3 + Z^4 = 0,$$ which is the equation above for $Z = 1$. This quartic is smooth, hence irreducible, so the canonical image is not a conic; it is the whole quartic, and $\\widetilde{C}_t/\\tau$ is isomorphic to it.",
      "jacobian": {
        "text": "For the general member $J_C$ is simple, with real multiplication: $\\mathrm{End}^0(J_C) = \\mathbb{Q}(\\zeta_9 + \\zeta_9^{-1})$ [LS24, Remark 3.12]."
      },
      "verified": "The quartic relation between $\\eta_1, \\eta_2, \\eta_4$ was checked by exact computation with SymPy: after reduction by the equation for $w^9$, the coefficients of $1, w, \\dots, w^8$ are all zero as rational functions of $x$ and $t$. The quartic is singular only for $u = 0, \\pm 1$ (Gröbner bases in the three affine charts).",
      "notes": "The parameters $t \\ne 0, \\pm 1$ of the $D_9$ family correspond to $u \\ne 0, \\pm 1$: the excluded values $t = 0, 1, \\infty$ go to $u = -1, 0, 1$, and $t = -1$ goes to $u = \\infty$. Replacing $t$ by $1/t$ replaces $u$ by $-u$, and $(X:Y:Z) \\mapsto (-X:-Y:Z)$ is an isomorphism between the two quartics. The endomorphism algebra of the Jacobian of the general member is $\\mathbb{Q}(\\zeta_9 + \\zeta_9^{-1})$ [LS24, Remark 3.12]. A genus 4 analogue is mentioned in [LS24].",
      "references": [
        "LS24"
      ],
      "seed": true,
      "parameters": [
        "u"
      ],
      "notA": "The automorphism group of the general member is trivial, so $H^3(J_C)^{\\mathrm{Aut}(C)} = H^3(J_C) = \\bigwedge^3 H^1(C)$, which has dimension $20$."
    },
    {
      "id": "lefschetz-15",
      "type": "curve",
      "dimension": 0,
      "name": "The curve $y^3 = x^5 + 1$",
      "equation": "y^3 = x^5 + 1",
      "jacobian": {
        "text": "$J_C$ is simple, with complex multiplication by $\\mathbb{Q}(\\zeta_{15})$. The automorphism $(x,y) \\mapsto (\\zeta_{15}^{-3}x, \\zeta_{15}^{-5}y)$ acts on $\\frac{x^2dx}{y^2}, \\frac{dx}{y}, \\frac{x\\,dx}{y^2}, \\frac{dx}{y^2}$ by $\\zeta_{15}, \\zeta_{15}^2, \\zeta_{15}^4, \\zeta_{15}^7$, and the CM type $\\{1,2,4,7\\}$ is not induced from a proper subfield."
      },
      "genus": 4,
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
      "proof": "$H^3(J_C)^{\\mathrm{Aut}(C)} = 0$, so criterion (A) applies [LS24, Example 3.2]. Earlier, Lilienfeldt–Shnidman had shown that the image under the Abel–Jacobi map is torsion.",
      "methods": [
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J_C)$",
        "Cyclic Fermat quotients"
      ],
      "credit": "D. Lilienfeldt and A. Shnidman; J. Laga and A. Shnidman",
      "year": "2021–2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_{15}$, signature $[0;3,5,15]$: $A=0$ for all eight refined passports, and non-hyperelliptic.",
      "notes": "Called $D^{15}$ in [LiSh22].",
      "references": [
        "LS24",
        "LiSh22"
      ],
      "seed": true
    },
    {
      "id": "ls-trigonal-g4",
      "limits": [],
      "type": "family",
      "dimension": 3,
      "name": "A three-parameter family of cyclic trigonal curves",
      "equation": "y^3 = x^2(x-1)^2\\,(x^3+ax^2+bx+c)",
      "jacobian": {
        "text": "For the general member $J_C$ is simple, and $\\mathbb{Q}(\\zeta_3)$ acts on it with signature $(2,2)$. Checked on this site: for some members modulo $7$ and $13$ the characteristic polynomial of Frobenius is irreducible and no ratio of two of its roots is a root of unity other than $1$, so the reduction is geometrically simple."
      },
      "genus": 4,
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
      "proof": "$H^0(J_C,\\Omega^3)^{\\mathrm{Aut}(C)}=0$ for the general member, so criterion (B) applies. The case of the Hodge conjecture needed is for $J_C\\times A$, of dimension 8 [LS24, Example 3.5].",
      "chowLocus": "The Ceresa cycle is torsion in the Chow group on the curve $(a,b,c) = (-\\lambda, \\lambda-3, 1)$ of the parameter space: these members form the <a href=\"example.html?id=family-g4\">one-parameter family with $S_3 \\times S_3$ symmetry</a>, to which the Qiu–Zhang criterion applies [QZ24, §4.2.1]. No criterion is known for the other members; [LS24, §3] ask for one.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_3$ with six branch points has two refined passports. One has $B=0$ (this family) and the other $B=1$; both have $A=8$.",
      "references": [
        "LS24",
        "QZ24"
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_5$ symmetry",
      "equation": "y^5 = \\frac{x+1}{x-1}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{2}",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A = \\mathrm{Jac}(C/\\tau)$, with $\\tau(x,y) = (-x,y^{-1})$, is an abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt5)$ [LS24, Example 3.8]. For the general member $A$ is simple (checked on this site modulo $61$)."
      },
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
      "group": "D_5",
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "No member is hyperelliptic. Let $\\sigma(x,y) = (x,\\zeta_5y)$. Its fixed points are the $4$ points above $x = \\pm1, \\pm t$, and it acts on the tangent lines there by four different roots of unity, since the exponents $-1, 1, -2, 2$ of the equation at these points are distinct modulo $5$. Suppose that $C$ is hyperelliptic, with involution $\\iota$. Then $\\iota$ commutes with $\\sigma$, so it permutes these $4$ points and preserves the action of $\\sigma$ on the tangent lines; hence it fixes each of them. So they have $4$ different images in $C/\\langle\\iota\\rangle \\cong \\mathbb{P}^1$, all fixed by the automorphism of order $5$ induced by $\\sigma$. But a non-trivial automorphism of $\\mathbb{P}^1$ has at most $2$ fixed points. [LS24] check by specialising that the general member is not hyperelliptic."
      },
      "proof": "Criterion (B) applies, and the case of the Hodge conjecture it needs, for products of abelian surfaces, is known. So the result is unconditional [LS24, Example 3.8].",
      "chowLocus": "The members $t = \\pm i$ are isomorphic to <a href=\"example.html?id=bring\">Bring's curve</a>, whose Ceresa cycle is torsion in the Chow group. No criterion is known for the other members; [LS24, §3] ask for one.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_5$, signature $[0;2,2,5,5]$: $B=0$ and $A=4$.",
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
      "limits": [],
      "type": "family",
      "dimension": 2,
      "name": "Humbert curves",
      "equation": "\\textstyle\\sum_{i=0}^{4} x_i^2 = \\sum_{i=0}^{4} a_i x_i^2 = \\sum_{i=0}^{4} a_i^2 x_i^2 = 0 \\quad \\subset \\mathbb{P}^4",
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1 \\times E_2 \\times E_3 \\times E_4",
        "text": "Here $E_k : y^2 = \\prod_{i \\ne k}(x - a_i)$ is the double cover of $\\mathbb{P}^1$ branched at the four $a_i$ with $i \\ne k$. The group $C_2^4$ acts on $H^0(C,\\Omega^1)$ through five different characters $\\chi_k$ (see the second proof below), and $E_k$ is the quotient of $C$ by the kernel of $\\chi_k$."
      },
      "genus": 5,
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
      "verified": "Recomputed on this site with ceresa_check.py: $G=C_2^4$, signature $[0;2,2,2,2,2]$: $A=0$, and non-hyperelliptic.",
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
          "text": "Write $C$ as $x_k^2 = \\ell_k(U,V)$, $k = 0, \\dots, 4$, with $W \\cong C_2^4$ acting by sign changes of the coordinates (modulo the overall sign); the characters of $W$ are the even subsets $S \\subseteq \\{0, \\dots, 4\\}$, $\\varepsilon \\mapsto \\prod_{k \\in S} \\varepsilon_k$. With $t = U/V$, the differentials $\\omega_k = x_k\\,dt/(x_0x_1x_2x_3x_4)$ are holomorphic and form a basis of $H^0(C, \\Omega^1)$, and $\\varepsilon$ multiplies $\\omega_k$ by $\\varepsilon_k \\prod_j \\varepsilon_j$: its character is $\\chi_k = \\{0, \\dots, 4\\} \\smallsetminus \\{k\\}$. So $H^1(C) = \\bigoplus_k V_k$, where $W$ acts on the $2$-dimensional $V_k = H^1(E_k)$ by the real character $\\chi_k$. On $V_a \\otimes V_b \\otimes V_c$, $W$ acts by $\\chi_a\\chi_b\\chi_c$: this is $\\chi_c \\neq 1$ if $a = b$ (and similarly for the other repetitions), and the $2$-element set $\\{0, \\dots, 4\\} \\smallsetminus \\{a, b, c\\}$, also nontrivial, if $a, b, c$ are distinct. Hence $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{C_2^4} = 0$, so $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)} = 0$ for every Humbert curve, and the Qiu–Zhang criterion gives the vanishing of the Ceresa cycle in the Chow group. Since $H^3(J_C) = \\bigwedge^3 H^1(C) \\subseteq H^1(C)^{\\otimes 3}$, criterion (A) of [LS24] applies as well. Agrees with ceresa_check.py ($G = C_2^4$, signature $[0;2,2,2,2,2]$: no invariants on $\\bigwedge^3 H^1(C)$)."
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_{12}$ symmetry",
      "equation": "y^{12} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{4}",
      "jacobian": {
        "decomposition": "J_C \\sim E^2 \\times A^2",
        "text": "Here $\\mathrm{Jac}(C/\\tau) \\sim E \\times A$, with $\\tau(x,y) = (-x,y^{-1})$. $E$ is an elliptic curve with $j(E) = \\frac{27(t^2-1)(9-t^2)^3}{t^6}$, and $A$ is an abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt3)$, simple for the general member. $E^2$ and $A^2$ are the parts of $J_C$ on which $(x,y) \\mapsto (x,\\zeta_{12}y)$ acts with order $6$ and $12$. Computed on this site."
      },
      "genus": 6,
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
      "chowLocus": "So the locus is empty.",
      "proof": "The family satisfies the hypothesis of criterion (B) [LS24, Example 3.9], so the cycle is torsion in the Griffiths group assuming the Hodge conjecture.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$",
        "Relative canonical shadow"
      ],
      "credit": "J. Laga and A. Shnidman; T. Bhatnagar, S. Devadas, T. D'Nelly-Warady and P. Srinivasan",
      "year": "2024–2026",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_{12}$, signature $[0;2,2,3,4]$: $B=0$ and $A=4$, and non-hyperelliptic.",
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_9$ symmetry",
      "equation": "y^{9} = \\frac{x+1}{x-1}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{3}",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A = \\mathrm{Jac}(C/\\tau)$, with $\\tau(x,y) = (-x,y^{-1})$, is the Jacobian of a member of the <a href=\"example.html?id=ls-trivial-aut\">family of plane quartics with trivial automorphism group</a>. It is an abelian threefold with real multiplication by $\\mathbb{Q}(\\zeta_9+\\zeta_9^{-1})$, simple for the general member [LS24, Remark 3.12]."
      },
      "genus": 6,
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
      "chowLocus": "No member is known to be in the locus, and no criterion is known; [LS24, §3] ask for one. If the cycle of $C_t$ is torsion in the Chow group, then so is that of its quotient of genus $3$ in the <a href=\"example.html?id=ls-trivial-aut\">family of plane quartics with trivial automorphism group</a>.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_9$, signature $[0;2,2,3,9]$: $B=0$ and $A=6$, and non-hyperelliptic.",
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
      "limits": [],
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family with $D_{15}$ symmetry",
      "equation": "y^{15} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+t}{x-t}\\Bigr)^{5}",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A = \\mathrm{Jac}(C/\\tau)$, with $\\tau(x,y) = (-x,y^{-1})$, is the Jacobian of a <a href=\"example.html?id=ls-d15-reflection-g4\">genus 4 quotient</a>. It is an abelian fourfold with real multiplication by $\\mathbb{Q}(\\zeta_{15}+\\zeta_{15}^{-1})$ [LS24, Remark 3.12], simple for the general member (checked on this site modulo $151$)."
      },
      "genus": 8,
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
      "chowLocus": "No member is known to be in the locus, and no criterion is known; [LS24, §3] ask for one. If the cycle of $C_t$ is torsion in the Chow group, then so is that of its <a href=\"example.html?id=ls-d15-reflection-g4\">quotient of genus 4</a>.",
      "methods": [
        "Invariant holomorphic 3-forms on $J_C$"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Recomputed on this site with ceresa_check.py: $G=D_{15}$, signature $[0;2,2,3,5]$: $B=0$ and $A=8$, and non-hyperelliptic.",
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
      "proof": "It is a member of the $D_9$ family, which satisfies criterion (B) [LS24, Example 3.10]. So the cycle is torsion in the Griffiths group, assuming the Hodge conjecture.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) with group $[72,15]$ and signature $[0;2,4,9]$. In the $D_9$ family $y^{9} = \\frac{x+1}{x-1}\\bigl(\\frac{x+t}{x-t}\\bigr)^{3}$ it is the member $t = -\\frac{7 + 4\\sqrt{-2}}{9}$ (up to $t \\mapsto -t, 1/t, \\bar t$), computed on this site: the quotient by $C_9 = \\langle$a lift of $x \\mapsto \\zeta_9 x\\rangle$ maps to the line $X = x^9$ with degree $4$, as $c\\,w^3 (w-a)/(w-b)$ in a coordinate $w$ with the two points of order $3$ at $0, \\infty$; since it is a square up to a constant over $X = 1$, $b = -a/8$, so the cross-ratio of the points of order $9$ and $3$ is $-8 = \\bigl(\\frac{1-t}{1+t}\\bigr)^2$.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "notA": "Here $G = [72,15] = ((C_2 \\times C_2) \\rtimes C_9) \\rtimes C_2$ with signature $[0;2,4,9]$, and $V = H^0(C,\\Omega^1)$ is irreducible of dimension $6$ (its restriction to the subgroup $D_9$ is $\\rho_1 \\oplus \\rho_2 \\oplus \\rho_4$, as for the $D_9$ family). The $15$-dimensional representation $\\bigwedge^2 V$ contains $V$ exactly once, so $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 1$ and $A = 2$; and $B = 0$. Computed on this site (group from GAP, character table and the action on $V$ by the holomorphic Lefschetz formula), for each of the three refined passports.",
      "verified": "Computed on this site: with the full automorphism group, $A = 2$ and $B = 0$.",
      "model": "Derived on this site from the group $G = ((C_2 \\times C_2) \\rtimes C_9) \\rtimes C_2$ and its signature $[0;2,4,9]$. The normal subgroup $K = C_2 \\times C_2$ has $C/K = \\mathbb{P}^1$, on which $G/K = D_9$ acts by $x \\mapsto \\zeta_9 x$, $x \\mapsto 1/x$; the cover $C \\to C/K$ is branched only over the $9$ points $x^9 = 1$ (the images of the points with stabiliser $C_4$), and since $C_9$ permutes the three involutions of $K$ cyclically, the involution over $\\zeta_9^k$ depends only on $k \\bmod 3$. With $f_j = x^3 - \\zeta_3^j$ ($\\zeta_3 = e^{2\\pi i/3}$) the curve is the $C_2 \\times C_2$-cover $y_1^2 = f_1 f_2$, $y_2^2 = f_0 f_2$ of the $x$-line, a union of three genus $2$ curves in the sense that $g = 2 + 2 + 2 = 6$. Since $f_1 f_2 = x^6 + x^3 + 1$ and $f_1 + f_2 = 2x^3 + 1$, the functions $y = \\sqrt{f_1 f_2}$ and $z = \\sqrt{f_0 f_1} + \\sqrt{f_0 f_2}$ give the model above over $\\mathbb{Q}$. As a check: $2x^3 + 1 + 2y$ has norm $(2x^3+1)^2 - 4(x^6+x^3+1) = -3$, so the double cover $z^2 = (x^3-1)(2x^3+1+2y)$ of the genus $2$ curve is branched exactly at the $6$ zeros of $x^3 - 1$, and has genus $6$.",
      "jacobian": {
        "decomposition": "J_C \\sim E^6",
        "text": "Here $E : v^2 = (u+2)(u^3-3u+1)$, with $j(E) = 790272$, or the curve $3$-isogenous to it with $j = 6912$; there is no complex multiplication. $J_C$ is isogenous to the cube of the Jacobian of the genus $2$ quotient $y^2 = x^6+x^3+1$, since the three such quotients are permuted by an automorphism of order $9$, and this Jacobian is isogenous to $E^2$, with $u = x + 1/x$. Computed on this site."
      }
    },
    {
      "id": "ls-d12-48",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The member of the $D_{12}$ family with automorphism group $[48,15]$",
      "equation": "y^{12} = \\Bigl(\\frac{x+1}{x-1}\\Bigr)^{3}\\Bigl(\\frac{x+i}{x-i}\\Bigr)^{4}",
      "model": "It is the member $t = i$ of the <a href=\"example.html?id=ls-d12\">$D_{12}$ family</a> (computed on this site). On the line $u = x^2$ the quotient by $D_{12}$ is branched at $u = 0, \\infty$ (order $2$), $u = 1$ (order $4$) and $u = t^2$ (order $3$). An automorphism group of order $48$ with signature $[0;2,6,8]$ needs an involution of this line swapping $0$ and $\\infty$ and fixing $1$ and $t^2$, so it is $u \\mapsto 1/u$ and $t^2 = -1$. For $t = i$ the involution $x \\mapsto 1/x$ lifts: it changes the exponents $(3,4)$ to $(3,-4) \\equiv 5\\cdot(3,4) \\pmod{12}$, which defines the same cover. The parameters $t = i$ and $t = -i$ give isomorphic curves.",
      "jacobian": {
        "decomposition": "J_C \\sim E^2 \\times A^2",
        "text": "Here $j(E) = 54000$, so $E$ has complex multiplication and is isogenous to the curve with $j = 0$. $A$ is a simple abelian surface with quaternionic multiplication by the algebra of discriminant $6$ over $\\mathbb{Q}$. It is the decomposition of the <a href=\"example.html?id=ls-d12\">$D_{12}$ family</a> for $t = i$; the $16$-dimensional algebra spanned by $\\mathrm{Aut}(C)$ on the part $A^2$ is $M_2$ of this quaternion algebra. Computed on this site."
      },
      "description": "Special member of the one-parameter $D_{12}$ family whose automorphism group has order 48",
      "genus": 6,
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
      "proof": "It is a member of the $D_{12}$ family, which satisfies criterion (B) [LS24, Example 3.9]. So the cycle is torsion in the Griffiths group, assuming the Hodge conjecture.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) with group $[48,15]$ and signature $[0;2,6,8]$. Every smooth member of this family, so also this curve, has Ceresa cycle of infinite order in the Chow group [BDDS26, Theorem 3].",
      "references": [
        "LS24",
        "BDDS26"
      ],
      "seed": true,
      "notA": "Here $G = [48,15] = (C_3 \\times D_4) \\rtimes C_2$ with signature $[0;2,6,8]$, and $V = H^0(C,\\Omega^1) = W \\oplus U$ with $W$ irreducible of dimension $2$ (with non-real character) and $U$ irreducible of dimension $4$. Then $\\bigwedge^2 V = \\bigwedge^2 W \\oplus \\bigwedge^2 U \\oplus (W \\otimes U)$, and $U$ occurs exactly once, in $W \\otimes U$; so $\\dim \\mathrm{Hom}_G\\bigl(V, \\textstyle\\bigwedge^2 V\\bigr) = 1$ and $A = 2$, while $B = 0$. Computed on this site (group from GAP), for each of the four refined passports. This agrees with [BDDS26, Theorem 3]: the Ceresa cycle of every smooth member of the $D_{12}$ family has infinite order in the Chow group, so criterion (A) could not apply.",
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
      "jacobian": {
        "decomposition": "J_C \\sim A^4",
        "text": "Here $A$ is a simple abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt5)$, the Jacobian of the genus $2$ quotient by $(x,y) \\mapsto (-x,y^{-1})$ of the <a href=\"example.html?id=ls-d15-60-q-d5\">genus 4 quotient with $D_5$ symmetry</a>. Computed on this site from the representation of $S_3 \\times D_5$ on $H^0(C,\\Omega^1)$."
      },
      "genus": 8,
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
      "proof": "It is a member of the $D_{15}$ family, which satisfies criterion (B) [LS24, Example 3.10]. So the cycle is torsion in the Griffiths group, assuming the Hodge conjecture.",
      "methods": [
        "Specialisation of a family"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "notes": "Listed in the catalogue (version 3) with group $[60,8]$ and signature $[0;2,6,10]$. The parameter is $t = i$ (computed on this site). On the line $z = x^2$ the $D_{15}$-quotient is branched at $z = 0, \\infty$ (order $2$), $z = 1$ (order $5$) and $z = t^2$ (order $3$). An automorphism of order $60$ with signature $[0;2,6,10]$ needs an involution of this line swapping $0$ and $\\infty$ and fixing $1$ and $t^2$, so it is $z \\mapsto 1/z$ and $t^2 = -1$. For $t = i$ the involution $x \\mapsto 1/x$ lifts: it changes the exponents $(3,5)$ to $(3,-5) \\equiv 11\\cdot(3,5) \\pmod{15}$, which defines the same cover. The quotient by $z \\mapsto 1/z$, with $w = z + 1/z$, is branched at $w = \\infty$ (order $2$), $w = -2$ (order $6$) and $w = 2$ (order $10$).",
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
      "name": "The Shimura curve $X_0^{210}(1)$",
      "description": "Shimura curve of discriminant $210 = 2\\cdot3\\cdot5\\cdot7$ and level 1",
      "genus": 5,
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
        "how": "Following [Q, Ex. 4.3.2]. Let $W \\cong C_2^4$ be the group of Atkin–Lehner involutions, one for each divisor of $210 = 2\\cdot3\\cdot5\\cdot7$, so $W \\subseteq \\mathrm{Aut}(C)$. By [Rot02, Prop. 1], $\\mathrm{Aut}(C) \\cong C_2^s$ is an elementary abelian $2$-group, so $s \\ge 4$. If $s > 4$, then $|\\mathrm{Aut}(C)| \\ge 32 > 16 = 4(g-1)$, so $C$ has a large automorphism group; but none of the genus $5$ curves with a large automorphism group has $\\mathrm{Aut}(C) \\cong C_2^s$ with $s > 4$ (see the classification cited in [Q]). Hence $\\mathrm{Aut}(C) = W \\cong C_2^4$. By the LMFDB, the only curves of genus $5$ with this automorphism group are the Humbert curves, so $C$ is a Humbert curve. Its canonical model is then a smooth complete intersection of three diagonal quadrics in $\\mathbb{P}^4$, so $C$ is canonically embedded and therefore non-hyperelliptic.<br><br>A direct argument: if $C$ were hyperelliptic, with hyperelliptic involution $\\iota$, then $W/(W \\cap \\langle\\iota\\rangle)$, an elementary abelian group of order at least $8$, would embed in $\\mathrm{Aut}(C)/\\langle\\iota\\rangle \\subset \\mathrm{PGL}_2(\\mathbb{C})$. But the finite subgroups of $\\mathrm{PGL}_2(\\mathbb{C})$ (cyclic, dihedral, $A_4$, $S_4$, $A_5$) contain no $C_2^3$."
      },
      "proof": "Qiu shows $\\mathrm{Aut}(C) = C_2^4$, so $C$ is a Humbert curve; Humbert curves have torsion Ceresa cycle by [Lat23] [Q, Ex. 4.3.2].",
      "methods": [
        "Automorphism groups",
        "Tautological ring"
      ],
      "credit": "C. Qiu",
      "year": "2023–2025",
      "verified": "Signature computed on this site: $C_2^4$ acting in genus 5 forces the signature $[0;2,2,2,2,2]$ by Riemann–Hurwitz (a quotient of genus 1 would need one branch point, impossible for an abelian group).",
      "notes": "Here $S_B = \\{2,3,5,7\\}$ in the notation of [Q], where the curve is written $Y_0(1)$.",
      "references": [
        "PS25",
        "Rot02",
        "Q",
        "Lat23"
      ],
      "seed": true,
      "equation": "x_2^2 = 28\\,x_0^2 - 3\\,x_1^2, \\quad x_3^2 = 5\\,x_1^2 - 4\\,x_0^2, \\quad x_4^2 = 8\\,x_1^2 - 75\\,x_0^2 \\quad \\subset \\mathbb{P}^4",
      "model": "A Humbert model over $\\mathbb{Q}$. The Atkin–Lehner involutions $w_{30}, w_{105}, w_{42}, w_{70}, w_{210}$ change the sign of $x_0, x_1, x_2, x_3, x_4$ respectively, and the other involutions are products of these (for instance $w_2 = w_{105}w_{210}$). The map $C \\to C/W \\cong \\mathbb{P}^1$, $(x_0^2 : x_1^2)$, is branched over $x_0^2/x_1^2 = 0, \\infty, 3/28, 5/4, 8/75$. The curve has no real points: $x_2^2 \\ge 0$ and $x_4^2 \\ge 0$ give $\\tfrac{75}{8}x_0^2 \\le x_1^2 \\le \\tfrac{28}{3}x_0^2$, so $x_0 = x_1 = 0$. Computed on this site from the models in [PS25] of the four non-elliptic genus $1$ quotients $X_0^{210}(1)/\\langle w_m\\rangle$, $m = 30, 42, 70, 105$, as for $X_0^{330}(1)$: the $j$-invariants of their Jacobians determine the five branch points, and their models over $\\mathbb{Q}$ determine the coefficients (both uniquely). For each of the four $m$, the quotient of this model by $w_m$ is isomorphic over $\\mathbb{Q}$ to the model $y^2 = f(x)$ of [PS25].",
      "jacobian": {
        "decomposition": "J_C \\sim E_1 \\times E_2 \\times E_3 \\times E_4 \\times E_5",
        "text": "Over $\\mathbb{Q}$ the factors are the five isogeny classes 210.a, …, 210.e of elliptic curves of conductor $210$. By the Jacquet–Langlands correspondence $J_C$ is isogenous to the new part of $J_0(210)$. Checked on this site: the five elliptic quotients of the Humbert model above have, up to quadratic twist, conductor $210$."
      }
    },
    {
      "id": "shimura-330",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "The Shimura curve $X_0^{330}(1)$",
      "description": "Shimura curve of discriminant $330 = 2\\cdot3\\cdot5\\cdot11$ and level 1",
      "genus": 5,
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
        "how": "Following [Q, Ex. 4.3.2]. Let $W \\cong C_2^4$ be the group of Atkin–Lehner involutions, one for each divisor of $330 = 2\\cdot3\\cdot5\\cdot11$, so $W \\subseteq \\mathrm{Aut}(C)$. By [Rot02, Prop. 1], $\\mathrm{Aut}(C) \\cong C_2^s$ is an elementary abelian $2$-group, so $s \\ge 4$. If $s > 4$, then $|\\mathrm{Aut}(C)| \\ge 32 > 16 = 4(g-1)$, so $C$ has a large automorphism group; but none of the genus $5$ curves with a large automorphism group has $\\mathrm{Aut}(C) \\cong C_2^s$ with $s > 4$ (see the classification cited in [Q]). Hence $\\mathrm{Aut}(C) = W \\cong C_2^4$. By the LMFDB, the only curves of genus $5$ with this automorphism group are the Humbert curves, so $C$ is a Humbert curve. Its canonical model is then a smooth complete intersection of three diagonal quadrics in $\\mathbb{P}^4$, so $C$ is canonically embedded and therefore non-hyperelliptic.<br><br>A direct argument: if $C$ were hyperelliptic, with hyperelliptic involution $\\iota$, then $W/(W \\cap \\langle\\iota\\rangle)$, an elementary abelian group of order at least $8$, would embed in $\\mathrm{Aut}(C)/\\langle\\iota\\rangle \\subset \\mathrm{PGL}_2(\\mathbb{C})$. But the finite subgroups of $\\mathrm{PGL}_2(\\mathbb{C})$ (cyclic, dihedral, $A_4$, $S_4$, $A_5$) contain no $C_2^3$."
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
      "model": "A Humbert model over $\\mathbb{Q}$. The Atkin–Lehner involutions $w_3, w_{22}, w_{33}, w_{165}, w_{330}$ change the sign of $x_0, x_1, x_2, x_3, x_4$ respectively, and the other involutions are products of these (for instance $w_2 = w_{165}w_{330}$). The map $C \\to C/W \\cong \\mathbb{P}^1$, $(x_0^2 : x_1^2)$, is branched over $x_0^2/x_1^2 = 0, \\infty, -1, 64/11, 243/32$. The curve has no real points, as $x_4^2 = 32x_0^2 - 243x_1^2$ and $9x_3^2 = 64x_1^2 - 11x_0^2$ cannot both be non-negative unless $x_0 = x_1 = 0$. Checked on this site against the models in [PS25] of the four non-elliptic genus $1$ quotients $X_0^{330}(1)/\\langle w_m\\rangle$, $m = 3, 22, 33, 165$: the $j$-invariants of their Jacobians determine the five branch points, and their models over $\\mathbb{Q}$ determine the coefficients; for each of the four $m$, the quotient of this model by $w_m$ is isomorphic over $\\mathbb{Q}$ to the model $y^2 = f(x)$ of [PS25]. An equivalent model with smaller coefficients, also checked against [PS25]: $x_{330}^2 = 8x_{33}^2 - 11x_{22}^2$, $x_3^2 = 25x_{33}^2 - 4x_{22}^2$, $x_{165}^2 = 12x_{22}^2 - 11x_{33}^2$, where $x_m$ is the coordinate changed by $w_m$.",
      "jacobian": {
        "decomposition": "J_C \\sim E_1 \\times E_2 \\times E_3 \\times E_4 \\times E_5",
        "text": "Over $\\mathbb{Q}$ the factors are the five isogeny classes 330.a, …, 330.e of elliptic curves of conductor $330$. By the Jacquet–Langlands correspondence $J_C$ is isogenous to the new part of $J_0(330)$. Checked on this site: the five elliptic quotients of the Humbert model above have, up to quadratic twist, conductor $330$."
      }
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
      "jacobian": {
        "decomposition": "J_C \\sim E_0^2 \\times E^2",
        "text": "Over $\\mathbb{Q}$, $J_C$ is isogenous to $E_{27a}^2 \\times E_{54a} \\times E_{54b}$. Over $\\overline{\\mathbb{Q}}$, $E_{54a}$ and $E_{54b}$ are twists of the same curve $E$, with $j = \\frac{9261}{8}$ and no complex multiplication, and $E_0 = E_{27a}$ has $j = 0$."
      },
      "genus": 4,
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
      "group": "S_3 \\times S_3",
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
      "notes": "<b>Automorphism group.</b> Computed on this site: $\\mathrm{Aut}(C) = S_3 \\times S_3$, of order $36$ and signature $[0;2,2,2,3]$. In the coordinate $u = \\frac{x-3}{x}$ on the $x$-line, with $x = x_1/x_3$ and $y = x_2/x_3$, the curve is $u^3y^3 + u^3 - y^3 + 8 = 0$; it is cyclic trigonal in two ways, by $u$ and by $y$. The automorphisms are generated by multiplying $u$ or $y$ by a cube root of unity, by $(u,y) \\mapsto (-2/u, -2/y)$ and by $(u,y) \\mapsto (-y,-u)$. A curve of genus $4$ has at most two maps of degree $3$ to $\\mathbb{P}^1$, and $18$ automorphisms preserve each of these two, so there are no others; confirmed by exact computation modulo several primes. [Q, Ex. 4.2.3] states $\\mathrm{Aut}(X_0(54)_{\\mathbb{C}}) \\cong C_6 \\times S_3$, but that is the automorphism group of $y^3 = x^6 - 1$, which is not $X_0(54)$ (see above).",
      "references": [
        "Q",
        "Ogg74",
        "QZ24",
        "EN25"
      ],
      "relations": [
        {
          "id": "family-g4",
          "relation": "Member of",
          "how": "It is the member $t = \\pm\\frac{\\sqrt2}{4}$. With $X = 1 - \\frac{3x_3}{x_1}$ and $Y = -\\frac{x_2}{x_3}$, the canonical model above becomes $(X^3-1)(Y^3-1) = 9$, which is the member $\\mu = 1 + 1/t^2 = 9$ of the model $(X^3-1)(Y^3-1) = \\mu$ of the family."
        }
      ],
      "proofs": [
        {
          "criterion": "Qiu–Zhang",
          "status": "chow",
          "credit": "C. Qiu and W. Zhang",
          "year": "2022",
          "text": "It is a member of the <a href=\"example.html?id=family-g4\">one-parameter family with $S_3 \\times S_3$ symmetry</a> (see the relations below). For every member, $H^1(C)^{\\otimes 3}$ has no invariants under $S_3 \\times S_3$, so the Qiu–Zhang criterion applies [QZ24, §4.2.1]."
        },
        {
          "criterion": "Eskandari–Nemoto",
          "status": "chow",
          "credit": "P. Eskandari and Y. Nemoto",
          "year": "2025",
          "text": "With $X = 1 - \\frac{3x_3}{x_1}$ and $Y = -\\frac{x_2}{x_3}$, the canonical model above becomes the hypergeometric curve $X_{3,\\mu} : (X^3-1)(Y^3-1) = \\mu$ with $\\mu = 9$, and the Ceresa cycle of $X_{3,\\mu}$ is torsion in the Chow group for every $\\mu \\ne 0, 1, \\infty$ [EN25, Theorem 1.2]."
        }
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
      "gap": [
        32,
        28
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
      "proof": "The Ceresa cycle of the genus 9 curve vanishes, and vanishing passes to the quotient by pushforward. The quotient does not satisfy the invariant criteria itself: $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$.",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site with SymPy and NumPy: genus $5$ from a basis of holomorphic differentials, the $3$ canonical quadrics, and the automorphism group, of order $32$: $16$ automorphisms are visible on the model (the $\\mu_4$-action on $y$ and lifts of Möbius maps of $x$), and the other $16$ are lifts of automorphisms of the Picard curve below. On the holomorphic differentials, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$. This agrees with the Magma computation of the site maintainers (automorphism group $[32,28]$, over $\\mathbb{Q}(\\zeta_{12})$ and $\\mathbb{Q}(\\zeta_{24})$). The signature $[0;2,2,2,4]$ was computed from the fixed points of the $32$ automorphisms, modulo the primes $193$ and $313$.",
      "notes": "Like the genus 3 quotient of the Fricke–Macbeath curve, an example where the cycle vanishes although no invariant criterion applies to the curve itself.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "equation": "y^4 = x\\,(x^2+3)^2\\,(x^2-6x-3)",
      "model": "It is the quotient of the genus 9 curve $v^4 = q(u)\\,u^2(u^4-1)^2$ with $q = u^4 + 2\\sqrt{-3}\\,u^2 + 1$ by the involution $(u,v) \\mapsto (-u,v)$, which has no fixed points. With $X = u^2$ the quotient is $v^4 = X(X^2-1)^2(X^2+2\\sqrt{-3}\\,X+1)$. Over $\\overline{\\mathbb{Q}}$ the substitution $X = -\\sqrt{-3}\\,x/3$, followed by a scaling of $v$, turns this into the model above; so the curve is defined over $\\mathbb{Q}$. Canonical model in $\\mathbb{P}^4$: $x_1^2 = x_0(3x_2 + x_4)$, $x_3^2 = x_2x_4$, $x_0^2 = x_3x_4 - 3x_2x_3 - 6x_2x_4$, where $x_0, \\dots, x_4$ are the differentials $\\frac{dx}{y}$, $\\frac{(x^2+3)\\,dx}{y^2}$, $\\frac{(x^2+3)\\,dx}{y^3}$, $\\frac{x(x^2+3)\\,dx}{y^3}$, $\\frac{x^2(x^2+3)\\,dx}{y^3}$.",
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1^2 \\times E^2",
        "text": "Here $j(E_0) = 0$, $j(E_1) = 1728$ and $j(E) = -2848 + 544\\sqrt{-3}$, as for the <a href=\"example.html?id=genus9-cyclic-quartic\">genus 9 curve</a>. The factor $E_0 \\times E_1^2$ comes from the étale double cover of the <a href=\"example.html?id=picard-48\">curve $y^4 = x^3 - 1$</a>, and $E^2$ is its Prym variety. Computed on this site."
      }
    },
    {
      "id": "g9-quotient-g5-27",
      "added": "2026-12-06",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 5 quotient of the genus 9 curve, with automorphism group $C_2^2 \\wr C_2$",
      "description": "Quotient of the genus 9 curve by an involution, with automorphism group $C_2^2 \\wr C_2$",
      "genus": 5,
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
      "verified": "Computed on this site with SymPy: genus $5$ and the $3$ canonical quadrics. It is the other genus 5 quotient: the curve above, $y^4 = x(x^2+3)^2(x^2-6x-3)$, has automorphism group of order $32$ with $4$-dimensional invariants in $\\bigwedge^3 H^1(C)$, so it is the $[32,28]$ quotient, and this one is the $C_2^2 \\wr C_2$ quotient. Magma computation of the site maintainers: automorphism group $C_2^2 \\wr C_2$ and $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 0$, over $\\mathbb{Q}(\\zeta_{12})$ and $\\mathbb{Q}(\\zeta_{24})$.",
      "notes": "A member of the <a href=\"example.html?id=family-g5\">one-parameter family of genus 5</a> with automorphism group $C_2^2 \\wr C_2$, with parameter $t = \\zeta_{12}$, and so a <a href=\"example.html?id=humbert\">Humbert curve</a>; see the relations below. The signature $[0;2,2,2,4]$ is the one of the family, since its automorphism group is also $C_2^2 \\wr C_2$.",
      "references": [
        "LS24",
        "QZ24",
        "Lat23"
      ],
      "seed": true,
      "equation": "y^4 = x^3\\,(x^2+3)^2\\,(x^2-6x-3)",
      "model": "It is the quotient of the genus 9 curve $v^4 = q(u)\\,u^2(u^4-1)^2$ with $q = u^4 + 2\\sqrt{-3}\\,u^2 + 1$ by the involution $(u,v) \\mapsto (-u,-v)$, which has no fixed points. With $X = u^2$ and $V = uv$ the quotient is $V^4 = X^3(X^2-1)^2(X^2+2\\sqrt{-3}\\,X+1)$. Over $\\overline{\\mathbb{Q}}$ the substitution $X = -\\sqrt{-3}\\,x/3$, followed by a scaling of $V$, turns this into the model above; so the curve is defined over $\\mathbb{Q}$. Canonical model in $\\mathbb{P}^4$: $x_1x_3 = x_0x_4$, $x_2^2 = x_1x_4 + 3x_0x_3$, $x_0x_1 = x_4^2 - 6x_3x_4 - 3x_3^2$, where $x_0, \\dots, x_4$ are the differentials $\\frac{dx}{y}$, $\\frac{x\\,dx}{y}$, $\\frac{x(x^2+3)\\,dx}{y^2}$, $\\frac{x^2(x^2+3)\\,dx}{y^3}$, $\\frac{x^3(x^2+3)\\,dx}{y^3}$.",
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E^4",
        "text": "Here $E_0$ has $j = 54000$, so it has complex multiplication and is isogenous to the curve with $j = 0$, and $j(E) = -2848 + 544\\sqrt{-3}$, without complex multiplication. The five elliptic curves of this <a href=\"example.html?id=humbert\">Humbert curve</a> have these $j$-invariants, with $-2848 \\pm 544\\sqrt{-3}$ twice each, and the two conjugate curves are $2$-isogenous. Computed on this site."
      },
      "relations": [
        {
          "id": "family-g5",
          "relation": "Member of",
          "how": "It is the member $t = \\zeta_{12}$: as a Humbert curve, its $5$ branch points are Möbius-equivalent to $0, \\pm 1, \\pm t$ (checked numerically)."
        },
        {
          "id": "humbert",
          "relation": "Member of",
          "how": "It is a Humbert curve because its $3$ canonical quadrics are simultaneously diagonalisable."
        }
      ],
      "group": "C_2^2 \\wr C_2",
      "proofs": [
        {
          "criterion": "Qiu–Zhang",
          "status": "chow",
          "credit": "C. Qiu and W. Zhang",
          "year": "2022",
          "text": "It is a member of the <a href=\"example.html?id=family-g5\">one-parameter family</a> with group $C_2^2 \\wr C_2$ ($t = \\zeta_{12}$), and so a <a href=\"example.html?id=humbert\">Humbert curve</a> (see the relations below). For every Humbert curve the base group $C_2^4$ has no invariants in $H^1(C)^{\\otimes 3}$ (see the Humbert curves page), so $\\bigl(H^1(C)^{\\otimes 3}\\bigr)^{\\mathrm{Aut}(C)} = 0$ and the Qiu–Zhang criterion applies. In particular $H^3(J_C)^{\\mathrm{Aut}(C)} = \\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 0$, so the curve also satisfies criterion (A) of [LS24]; this agrees with the Magma computation $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 0$ of the site maintainers."
        },
        {
          "criterion": "Laterveer",
          "status": "chow",
          "credit": "R. Laterveer",
          "year": "2022",
          "text": "It is a member of the <a href=\"example.html?id=family-g5\">one-parameter family</a> with group $C_2^2 \\wr C_2$ ($t = \\zeta_{12}$), and so a <a href=\"example.html?id=humbert\">Humbert curve</a> (see the relations below). Humbert curves have torsion Ceresa cycle [Lat23]."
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
      "jacobian": {
        "decomposition": "J_C \\sim E_0 \\times E_1^2 \\times E_2^2",
        "text": "Here $j(E_0) = \\frac{55296}{5}$, $j(E_1) = 2048$ and $j(E_2) = \\frac{16384}{5}$: the decomposition of a <a href=\"example.html?id=humbert\">Humbert curve</a> with branch points $0, \\pm1, \\pm\\sqrt5$."
      },
      "verified": "Computed on this site with PARI/GP and mpmath: the discriminant of the net of quadrics is a union of $5$ lines, and in the basis of their $5$ vertices all three quadrics are diagonal, so the curve is a Humbert curve. Its branch points are Möbius-equivalent to $0, \\pm 1, \\pm\\sqrt{5}$, a set with exactly one nontrivial Möbius symmetry, so $|\\mathrm{Aut}(C)| = 16 \\cdot 2 = 32$, the group is $C_2^2 \\wr C_2$ and the signature is $[0;2,2,2,4]$. The $j$-invariants of its five elliptic quotients are $55296/5$, $2048$, $2048$, $16384/5$, $16384/5$; no other Humbert curve in the catalogue has these.",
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
          "how": "Its branch points are Möbius-equivalent to $0, \\pm 1, \\pm t$ with $t = \\sqrt{5}$."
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
      "status": "griffiths",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "It is the member $t = 2$ of the <a href=\"example.html?id=ls-d5\">one-parameter family with $D_5$ symmetry</a> (see the relations below), for which criterion (B) applies and the case of the Hodge conjecture it needs is known [LS24, Example 3.8]. So the cycle is torsion in the Griffiths group, unconditionally.",
      "proofs": [
        {
          "criterion": "Quotient of the genus 8 curve",
          "via": "ls-d15-60",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "",
          "year": "",
          "text": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the Griffiths group, assuming the Hodge conjecture, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>)."
        }
      ],
      "methods": [
        "Specialisation of a family",
        "Pushforward along a quotient map"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by $\\sigma: x \\mapsto 1/x$. The quotient by $C_5 = \\langle y \\mapsto \\zeta_{5}\\,y\\rangle$ is the line with coordinate $q = (y^5/u)^2/v^3$ (so $v = q^3$), and $\\sigma$ acts on it by $q \\mapsto -1/q$ (checked numerically). On the curve $Y^5 = u$ over the $q$-line, branched at $q^3 = \\pm i$, the quotient by $\\sigma$ has coordinate $s = q - 1/q$: the points with $q^3 = i$ not fixed by $\\sigma$ give $s = \\pm i$ (exponent $1$), and the fixed points $q = \\pm i$ give $s = \\pm 2i$ (exponent $2$). With $x = s/i$ this is the curve above.",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A = \\mathrm{Jac}(C/\\tau)$, with $\\tau(x,y) = (-x,y^{-1})$, is an abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt5)$, as for every member of the <a href=\"example.html?id=ls-d5\">$D_5$ family</a>. It is simple (checked on this site modulo $61$)."
      },
      "verified": "Computed on this site: genus $4$, the residual action of $D_5$ has signature $[0;2,2,5,5]$ with the order-$5$ branch points in different conjugacy classes (the passport of the $D_5$ family), and $\\mathrm{Aut}(C) = D_5$, with invariants $A = 4$ and $B = 0$: criterion (B) applies and criterion (A) does not.",
      "notes": "Its automorphism group is exactly $D_5$. Computed numerically on this site: the canonical model lies on a smooth quadric, so the curve is a curve of bidegree $(3,3)$ in $\\mathbb{P}^1 \\times \\mathbb{P}^1$. An automorphism preserving the two rulings is a pair of Möbius transformations preserving the $12$ branch points of each projection and the curve; we found all of them. No automorphism swaps the rulings, since the two projections have different ramification (one has five points of total ramification, the other twelve simple branch points). This gives $10$ automorphisms, the residual action of $D_5$. Criterion (A) does not apply: with the full automorphism group, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$, so the methods available give torsion in the Griffiths group only.",
      "references": [
        "LS24"
      ],
      "relations": [
        {
          "id": "ls-d5",
          "relation": "Member of",
          "how": "It is the member $t = 2$. The residual $D_5$-action has the signature and passport of the family, and the quotient by $C_5$ is branched at $\\pm 1$ (exponent $1$) and $\\pm 2$ (exponent $2$)."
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
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Laga–Shnidman (B)",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "It is a member of the <a href=\"example.html?id=ls-trigonal-g4\">three-parameter family of cyclic trigonal curves</a> (see the relations below), for which criterion (B) applies [LS24, Example 3.5]. So the cycle is torsion in the Griffiths group, assuming the Hodge conjecture.",
      "proofs": [
        {
          "criterion": "Quotient of the genus 8 curve",
          "via": "ls-d15-60",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "",
          "year": "",
          "text": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the Griffiths group, assuming the Hodge conjecture, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>)."
        }
      ],
      "methods": [
        "Specialisation of a family",
        "Pushforward along a quotient map"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by $h: x \\mapsto -1/x$. The quotient by $C_3 = \\langle y \\mapsto \\zeta_3\\,y\\rangle$ is the line with coordinate $p = (y^3/v)^2/u$ (so $u = p^5$), and $h$ acts on it by $p \\mapsto -1/p$ (checked numerically). On the curve $Y^3 = v$ over the $p$-line, branched at $p^5 = i$ (exponent $1$) and $p^5 = -i$ (exponent $2$), the quotient by $h$ has coordinate $s = (p - 1/p)/i$. The non-fixed branch points give $s = \\varphi^{-1}, -\\varphi$ (exponent $1$) and $s = \\varphi, -\\varphi^{-1}$ (exponent $2$), with $\\varphi = \\frac{1+\\sqrt5}{2}$; the fixed points $p = -i$ and $p = i$ give $s = -2$ (exponent $1$) and $s = 2$ (exponent $2$). With $x = s$ this is the curve above.",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A$ is the simple abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt5)$ for which the Jacobian of the <a href=\"example.html?id=ls-d15-60\">genus 8 curve</a> is isogenous to $A^4$."
      },
      "verified": "Computed on this site: genus $4$, the residual action of $S_3$ has signature $[0;2,2,3,3,3]$ with invariants $A = 4$, $B = 0$ (and $\\mathrm{Aut}(C) = S_3$, so criterion (B) applies and criterion (A) does not), and its subgroup $C_3$ has quotient $\\mathbb{P}^1$ with $6$ branch points, exponents $(1,1,1,2,2,2)$.",
      "notes": "Its automorphism group is exactly $S_3$. Computed numerically on this site: the canonical model lies on a smooth quadric, so the curve is a curve of bidegree $(3,3)$ in $\\mathbb{P}^1 \\times \\mathbb{P}^1$. An automorphism preserving the two rulings is a pair of Möbius transformations preserving the $12$ branch points of each projection and the curve; we found all of them. No automorphism swaps the rulings, since the two projections have different ramification (one is the cyclic trigonal map, with six points of total ramification, the other has twelve simple branch points). This gives $6$ automorphisms, the residual action of $S_3$. Criterion (A) does not apply: with the full automorphism group, $\\dim\\bigl(\\textstyle\\bigwedge^3 H^1(C)\\bigr)^{\\mathrm{Aut}(C)} = 4$, so the methods available give torsion in the Griffiths group only.",
      "references": [
        "LS24"
      ],
      "relations": [
        {
          "id": "ls-trigonal-g4",
          "relation": "Member of",
          "how": "It is cyclic trigonal, $y^3 = f(x)$ with three simple and three double roots. Moving the double roots to $0$, $1$ and $\\infty$ gives the form of the family."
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
      "status": "conditional",
      "conjecture": "Hodge conjecture",
      "criterion": "Quotient of the genus 8 curve",
      "nonhyp": {
        "proved": true,
        "how": "Its canonical model in $\\mathbb{P}^3$ lies on exactly one quadric; a hyperelliptic curve of genus $4$ would lie on three. Computed numerically on this site from the invariant differentials of the genus 8 curve (the $10$ products of $4$ invariant forms have rank $9$; the next singular value is below $10^{-15}$)."
      },
      "proof": "The Ceresa cycle of <a href=\"example.html?id=ls-d15-60\">the genus 8 curve with automorphism group $S_3 \\times D_5$</a> is torsion in the Griffiths group, assuming the Hodge conjecture, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>).",
      "methods": [
        "Pushforward along a quotient map"
      ],
      "credit": "",
      "year": "",
      "model": "Write the genus 8 curve as $y^{15} = u^3v^5$ with $u = \\frac{x+1}{x-1}$, $v = \\frac{x+i}{x-i}$. Its automorphism group $S_3 \\times D_5$ has three classes of involutions, of sizes $15$, $5$ and $3$; they act on $x$ by $x \\mapsto -x$, $x \\mapsto -1/x$ and $x \\mapsto 1/x$, and each quotient has genus $4$ (no other subgroup gives genus $\\ge 3$). This one is the quotient by the reflection $\\tau: (x, y) \\mapsto (-x, 1/y)$ of $D_{15}$. The quotient by $C_3 = \\langle y \\mapsto \\zeta_3\\,y\\rangle$ is the line with coordinate $p = (y^3/v)^2/u$, and the curve is $\\beta^3 = v$ over it, with $\\beta = y/p$ and $v = i\\,\\frac{p^5 - i}{p^5 + i}$. The reflection $\\tau$ acts by $p \\mapsto 1/p$ and $\\beta \\mapsto 1/\\beta$, so $x = p + 1/p$ and $y = \\beta + 1/\\beta$ are invariant. Since $\\beta^3 + \\beta^{-3} = v + 1/v = 4/(p^5 + p^{-5})$, and $z^n + z^{-n}$ is the Dickson polynomial $D_n(z + 1/z)$ ($D_3(y) = y^3 - 3y$, $D_5(x) = x^5 - 5x^3 + 5x$), they satisfy $D_5(x)\\,D_3(y) = 4$. The map to the $x$-line has degree $3$ and $y$ satisfies an irreducible cubic over $\\mathbb{C}(x)$, so this is the quotient. Checked numerically (the relation holds to $10^{-13}$ on the genus 8 curve). The residual involution is $(x, y) \\mapsto (-x, -y)$.",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A$ is the simple abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt5)$ for which the Jacobian of the <a href=\"example.html?id=ls-d15-60\">genus 8 curve</a> is isogenous to $A^4$."
      },
      "verified": "Computed on this site: genus $4$; $\\mathrm{Aut}(C) = C_2$ with quotient of genus $2$, and its invariants are $A = 28$, $B = 2$, so neither criterion (A) nor (B) applies directly. The equation was checked numerically.",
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
      "proof": "The Ceresa cycle of <a href=\"example.html?id=ls-d9-72\">the genus 6 curve with automorphism group $[72,15]$</a> is torsion in the Griffiths group, assuming the Hodge conjecture, and vanishing passes to the quotient by pushforward (see <a href=\"criteria.html#quotients\">Quotients</a>).",
      "methods": [
        "Pushforward along a quotient map",
        "Specialisation of a family"
      ],
      "credit": "",
      "year": "",
      "model": "Write the genus 6 curve as $y^2 = f_1f_2$, $z_1^2 = f_0f_1$, $z_2^2 = f_0f_2$ with $f_j = x^3 - \\zeta_3^j$ and $z_1z_2 = f_0\\,y$ (its model over $\\mathbb{Q}$ uses $y$ and $z_1 + z_2$). Its automorphism group $[72,15]$ has, up to conjugacy, only one subgroup whose quotient has genus at least $3$: the subgroup generated by the involution $\\sigma: (x, y, z_1, z_2) \\mapsto \\bigl(1/x,\\ -y/x^3,\\ c\\,z_2/x^3,\\ z_1/(c\\,x^3)\\bigr)$ with $c = e^{i\\pi/3}$, a lift of the reflection $x \\mapsto 1/x$, and the quotient has genus $3$ (the involutions of the normal subgroup $C_2 \\times C_2$ have quotients of genus $2$, the curves $y^2 = f_if_j$). The $\\sigma$-invariant differentials are $\\omega_1 = (1+x)\\frac{dx}{y}$, $\\omega_2 = \\frac{dx}{z_1} - c^{-1}\\frac{x\\,dx}{z_2}$, $\\omega_3 = \\frac{x\\,dx}{z_1} - c^{-1}\\frac{dx}{z_2}$. In the coordinates $x = \\omega_2 + \\omega_3$, $y = \\frac{i}{\\sqrt3}(\\omega_2 - \\omega_3)$, $z = e^{-i\\pi/6}\\,\\omega_1$ the canonical image is the quartic above; the coefficients were found numerically and the relation holds to $10^{-15}$ on the genus 6 curve.",
      "jacobian": {
        "decomposition": "J_C \\sim E^3",
        "text": "Here $j(E) = 790272$, or $6912$ for a $3$-isogenous curve, as for the <a href=\"example.html?id=ls-d9-72\">genus 6 curve</a>, whose Jacobian is isogenous to $E^6$."
      },
      "verified": "Computed on this site: genus $3$ (holomorphic Lefschetz formula, for each of the three refined passports of $[72,15]$), non-hyperelliptic, and the quartic equation. The automorphism group is $C_2$, generated by $(x, y, z) \\mapsto (-x, -y, z)$: of the projective maps that permute the $24$ flexes, only the identity and this one preserve the quartic. Its quotient is the genus $1$ curve $C/\\langle \\sigma, \\kappa \\rangle$, with $\\kappa$ the involution $z_i \\mapsto -z_i$. For $\\mathrm{Aut}(C) = C_2$, $A = 12$ and $B = 1$, so neither criterion (A) nor (B) applies directly.",
      "notes": "The only non-hyperelliptic quotient of the genus 6 curve: its other quotients of positive genus are the genus 2 curves $y^2 = f_if_j$.",
      "references": [
        "LS24"
      ],
      "seed": true,
      "relations": [
        {
          "id": "ls-trivial-aut",
          "relation": "Member of",
          "how": "It is the member $u = \\pm 2\\sqrt{-2}$. The family consists of the quotients of the <a href=\"example.html?id=ls-d9\">$D_9$ family</a> by the reflection $(x,y) \\mapsto (-x, y^{-1})$ [LS24, Theorem 3.11]; the genus 6 curve belongs to the $D_9$ family, and this is its quotient by a conjugate of that reflection. The value of $u$ was found numerically, by matching the flexes of the two quartics; it agrees with $u = (t-1)/(t+1)$ for the value $t = -\\frac{7+4\\sqrt{-2}}{9}$ of the genus 6 curve, which gives $u = -2\\sqrt{-2}$."
        }
      ],
      "proofs": [
        {
          "criterion": "Laga–Shnidman (B)",
          "status": "conditional",
          "conjecture": "Hodge conjecture",
          "credit": "J. Laga and A. Shnidman",
          "year": "2024",
          "text": "It is the member $u = 2\\sqrt{-2}$ of the <a href=\"example.html?id=ls-trivial-aut\">family of plane quartics with trivial automorphism group</a> (see the relations below), whose Ceresa cycle is torsion in the Griffiths group, assuming the Hodge conjecture [LS24, Theorem 3.11]."
        }
      ]
    },
    {
      "id": "g6-sporadic-g19",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 6 curve with $S_3$ symmetry, covered by a curve of genus 19",
      "equation": "y^3 = \\frac{(x-\\zeta_3)(x^3+\\zeta_3^2)}{(x-\\zeta_3^2)(x^3+\\zeta_3)}",
      "model": "Here $\\zeta_3 = e^{2\\pi i/3}$.",
      "jacobian": {
        "decomposition": "J_C \\sim A^2",
        "text": "Here $A$ is the Jacobian of the <a href=\"example.html?id=g6c-quotient-g3\">genus 3 quotient</a> by $(x,y) \\mapsto (1/x,1/y)$, an abelian threefold with real multiplication by $\\mathbb{Q}(\\zeta_9+\\zeta_9^{-1})$ and no complex multiplication."
      },
      "genus": 6,
      "gap": [
        6,
        1
      ],
      "signature": [
        2,
        2,
        3,
        3,
        3,
        3
      ],
      "group": "S_3",
      "status": "griffiths",
      "criterion": "Top-down criterion",
      "topDown": "g19-triple-cover",
      "nonhyp": {
        "proved": true,
        "how": "The function $x$ has degree $3$ on $C$, since $C$ is given by $y^3 = h(x)$. The genus is $6 \\ge 3$, so $C$ is not hyperelliptic by <a href=\"non-hyperelliptic.html#trigonal-prop\">Proposition 4</a>."
      },
      "proof": "Let $\\widetilde{C} \\to C$ be the cyclic triple cover defined by the additional equation $u^3 = x^3-1$: <a href=\"useful-curve.html?id=g19-triple-cover\">T.19.0.a</a>, a curve of genus $19$ with $162$ automorphisms. Write $J_C$ and $J_{\\widetilde{C}}$ for the Jacobians of $C$ and $\\widetilde{C}$. The image of $H^0(J_{\\widetilde{C}},\\Omega^3)^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^0(J_C,\\Omega^3)$ is $0$, so the Griffiths version of the <a href=\"criteria.html#top-down-griffiths\">top-down criterion</a> applies. The case of the Hodge conjecture it needs is known: $J_C$ is isogenous to $A^2$, where $A$ is an abelian threefold with real multiplication by the cubic field $\\mathbb{Q}(\\zeta_9)^+$ and no complex multiplication, the case needed is for a power of $A$, and the Hodge classes on the powers of $A$ are generated by divisor classes [Rib83]. The version of the criterion for the Chow group does not apply to this cover: the image of $H^3(J_{\\widetilde{C}})^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^3(J_C)$ has dimension $12$.",
      "methods": [
        "Automorphisms of a cover of genus 19",
        "A known case of the Hodge conjecture"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = S_3$, generated by $y \\mapsto \\zeta_3 y$ and $(x,y) \\mapsto (1/x,1/y)$. The trigonal map $x$ is unique since $g \\ge 5$, and $x \\mapsto 1/x$ is the only non-trivial Möbius map compatible with its $8$ branch points; so there are no other automorphisms. The images above and the decomposition of $J_C$ were computed from the action of the automorphism group of the cover on $H^1$. $A$ has no complex multiplication, since the Frobenius elements at primes above $19$, $37$ and $73$ generate different fields.",
      "notes": "Added from the catalogue of recorded curve models, label G.6.c, as a sporadic quotient of a genus 19 curve.",
      "references": [
        "Rib83"
      ],
      "seed": true
    },
    {
      "id": "ciani-chow",
      "limits": [],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family of Ciani quartics",
      "equation": "2x^4 + 2(t-1)x^2y^2 + 2(t+1)x^2z^2 - (t+1)y^4 + 4y^2z^2 + (t-1)z^4 = 0",
      "jacobian": {
        "decomposition": "J_C \\sim E_1 \\times E_2 \\times E_3",
        "text": "Here $E_1, E_2, E_3$ are the Jacobians of the quotients of $C$ by the sign changes of $x$, $y$ and $z$, which have genus $1$."
      },
      "genus": 3,
      "gap": [
        4,
        2
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^2",
      "status": "chow",
      "criterion": "Top-down criterion",
      "topDown": "g9-sg96-227",
      "parameters": [
        "t"
      ],
      "nonhyp": {
        "proved": true,
        "how": "Every member is a smooth plane quartic, so it is canonically embedded and not hyperelliptic. Indeed, the equation is $Q(x^2,y^2,z^2) = 0$ for a quadratic form $Q$, and such a quartic is smooth exactly when the conic $Q = 0$ is smooth, is not tangent to a coordinate line and does not pass through a coordinate point. The determinant of $Q$ is $8(t^2-1)$, its three principal $2 \\times 2$ minors are all $-(t^2+3)$, and its diagonal entries are $2$, $-(t+1)$, $t-1$; none of them is zero when $(t^2-1)(t^2+3) \\ne 0$."
      },
      "proof": "The member $t$ is the quotient of a <a href=\"useful-curve.html?id=g9-sg96-227\">curve $\\widetilde{C}$ of genus $9$</a> with automorphism group $[96,227]$ by an involution. The image of $H^3(J_{\\widetilde{C}})^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^3(J_C)$ is $0$, so the Ceresa cycle of $C$ is torsion in the Chow group by the <a href=\"criteria.html#top-down-chow\">top-down criterion</a>. This holds for every member.",
      "methods": [
        "Top-down criterion",
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J_C)$"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: The general member has $\\mathrm{Aut}(C) = C_2^2$, the sign changes of the coordinates: for $t = 7/3$ and $t = -13/5$ there are no other automorphisms (all projective symmetries of the quartic, found numerically from its $24$ flexes). Special members may have more.",
      "notes": "Added from the catalogue of recorded curve models, label C.3.c. Parameter restriction: $(t^2-1)(t^2+3) \\ne 0$. It is called the Chow-torsion Ciani pencil in the model index.",
      "references": [],
      "seed": true,
      "relations": [
        {
          "id": "ciani-etale-g5",
          "relation": "Quotient of",
          "how": "Each member is the quotient of a member of that family by the fixed-point-free involution $x_i \\mapsto -x_i$ ($i = 2, 3, 4$)."
        }
      ]
    },
    {
      "id": "ciani-etale-g5",
      "limits": [],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 1,
      "name": "Étale double covers of a one-parameter family of Ciani quartics",
      "equation": "x_2^2 = 6x_0^2 + 2(t+3)x_0x_1 + (t+1)x_1^2, \\quad x_3^2 = 2x_0^2 + 2(t+3)x_0x_1 + 3(t+1)x_1^2, \\quad x_4^2 = -2x_0^2 - 2(t-1)x_0x_1 + (t+1)x_1^2 \\quad \\subset \\mathbb{P}^4",
      "model": "Write the equations as $x_{i+1}^2 = q_i(x_0,x_1)$, $i = 1, 2, 3$. The member $t$ of the <a href=\"example.html?id=ciani-chow\">family of Ciani quartics</a> is $Q(x^2,y^2,z^2) = 0$ for a quadratic form $Q$, and $(q_1 : q_2 : q_3)$ parametrises the conic $Q = 0$, starting from its point $(-1:1:-1)$. So $(x_0 : \\dots : x_4) \\mapsto (x_2 : x_3 : x_4)$ is an étale double cover of the Ciani quartic. The parametrisation was computed on this site; the model index only describes the construction.",
      "jacobian": {
        "decomposition": "J_C \\sim E_1 \\times E_2 \\times E_3 \\times \\mathrm{Jac}(H)",
        "text": "Write the equations as $x_{i+1}^2 = q_i(x_0,x_1)$. The $E_i$ are the elliptic curves $w^2 = q_jq_k$ with $\\{i,j,k\\} = \\{1,2,3\\}$, whose product is isogenous to the Jacobian of the <a href=\"example.html?id=ciani-chow\">Ciani quartic</a> covered by $C$, and $H$ is the curve $w^2 = q_1q_2q_3$ of genus $2$."
      },
      "genus": 5,
      "gap": [
        8,
        5
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^3",
      "status": "chow",
      "criterion": "Bottom-up criterion",
      "bottomUp": "ciani-chow",
      "nonhyp": {
        "proved": true,
        "how": "Every member is a smooth complete intersection of three quadrics in $\\mathbb{P}^4$, so it is canonically embedded and not hyperelliptic by <a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>. Indeed, for equations $x_{i+1}^2 = q_i(x_0,x_1)$ the intersection is smooth exactly when the $6$ zeros of $q_1q_2q_3$ on $\\mathbb{P}^1$ are distinct. The discriminants of the $q_i$ are all $4(t^2+3)$, and their resultants in pairs are constant multiples of products of $t-1$ and $t+1$, so this holds when $(t^2-1)(t^2+3) \\ne 0$."
      },
      "proof": "The <a href=\"criteria.html#bottom-up-chow\">bottom-up criterion</a> applies to the étale double cover $\\pi \\colon C \\to D$ of the <a href=\"example.html?id=ciani-chow\">Ciani quartic</a> $D = C/\\langle\\iota\\rangle$, where $\\iota$ changes the signs of $x_2, x_3, x_4$. (a) Let $G = C_2^3 \\subseteq \\mathrm{Aut}(C)$ be the group of sign changes of $x_2, x_3, x_4$. As $C$ is canonically embedded, $H^0(C,\\Omega^1)$ has basis $x_j\\,\\omega$, $j = 0, \\dots, 4$, where $\\omega$ is multiplied by the product of the three signs. So, with $\\chi_i$ the character giving the sign of $x_i$, $$H^0(C,\\Omega^1) = (\\chi_2\\chi_3\\chi_4)^{\\oplus 2} \\oplus \\chi_3\\chi_4 \\oplus \\chi_2\\chi_4 \\oplus \\chi_2\\chi_3,$$ and $H^1(C)$ is twice this representation. The only way to get the trivial character as a product of three of these is $\\chi_3\\chi_4 \\cdot \\chi_2\\chi_4 \\cdot \\chi_2\\chi_3$, so $H^3(J_C)^G = \\bigl(\\bigwedge^3 H^1(C)\\bigr)^G$ has dimension $2^3 = 8$ and comes from the part of $H^1(C)$ where $\\iota$ acts trivially, which is $\\pi^*H^1(D)$. Hence $H^3(J_C)^{\\mathrm{Aut}(C)} \\subseteq \\pi^*H^3(J_D)$. (b<sub>1</sub>) The Ceresa cycle of $D$ is torsion in the Chow group. (b<sub>2</sub>) Since $\\pi$ is étale of degree $2$, $K_C = \\pi^*K_D$, so $\\pi_*(K_C/8) = 2K_D/8 = K_D/4$. This holds for every member.",
      "methods": [
        "Bottom-up criterion",
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J_C)$"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: the general member has $\\mathrm{Aut}(C) = C_2^3$, the sign changes of $x_2, x_3, x_4$; the quotient is the line with coordinates $(x_0:x_1)$, branched at the $6$ zeros of $q_1q_2q_3$. Checked by exact computation modulo several primes for two members. Special members may have more.",
      "notes": "Added from the catalogue of recorded curve models, label C.5.d. Parameter restriction: $(t^2-1)(t^2+3) \\ne 0$.",
      "references": [],
      "seed": true,
      "parameters": [
        "t"
      ]
    },
    {
      "id": "fm-etale-g5",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "An étale double cover of the genus 3 quotient of the Fricke–Macbeath curve",
      "equation": "x_2^2 = (x_0-\\zeta_7 x_1)(x_0-\\zeta_7^3 x_1), \\quad x_3^2 = (x_0-\\zeta_7^2 x_1)(x_0-\\zeta_7^6 x_1), \\quad x_4^2 = (x_0-\\zeta_7^4 x_1)(x_0-\\zeta_7^5 x_1) \\quad \\subset \\mathbb{P}^4",
      "model": "Here $\\zeta_7 = e^{2\\pi i/7}$. The map to the <a href=\"example.html?id=fm-quotient\">genus 3 quotient of the Fricke–Macbeath curve</a> is the quotient by the fixed-point-free involution $x_i \\mapsto -x_i$ ($i = 2, 3, 4$).",
      "jacobian": {
        "decomposition": "J_C \\sim E^3 \\times E_1 \\times E_2",
        "text": "Here $j(E) = 1792$, and $E^3$ is isogenous to the Jacobian of the <a href=\"example.html?id=fm-quotient\">quartic</a> covered by $C$. $E_1 : v^2 = (u+2)(u^3+u^2-2u-1)$ and $E_2 : v^2 = (u-2)(u^3+u^2-2u-1)$, with $j(E_1) = 48384$ and $j(E_2) = 12544$, come from the genus $2$ quotient $w^2 = x^6+x^5+x^4+x^3+x^2+x+1$, with $u = x+1/x$. Computed on this site."
      },
      "genus": 5,
      "gap": [
        8,
        5
      ],
      "signature": [
        2,
        2,
        2,
        2,
        2,
        2
      ],
      "group": "C_2^3",
      "status": "chow",
      "criterion": "Bottom-up criterion",
      "bottomUp": "fm-quotient",
      "nonhyp": {
        "proved": true,
        "how": "The curve is a smooth complete intersection of three quadrics in $\\mathbb{P}^4$, so it is canonically embedded and not hyperelliptic by <a href=\"non-hyperelliptic.html#canonical-prop\">Proposition 3</a>. Indeed, for equations $x_{i+1}^2 = q_i(x_0,x_1)$ the intersection is smooth exactly when the $6$ zeros of $q_1q_2q_3$ on $\\mathbb{P}^1$ are distinct, and here they are $\\zeta_7^k$ for $k = 1, \\dots, 6$."
      },
      "proof": "The <a href=\"criteria.html#bottom-up-chow\">bottom-up criterion</a> applies to the étale double cover $\\pi \\colon C \\to D$ of the <a href=\"example.html?id=fm-quotient\">genus $3$ quotient of the Fricke–Macbeath curve</a> $D = C/\\langle\\iota\\rangle$, where $\\iota$ changes the signs of $x_2, x_3, x_4$. (a) Let $G = C_2^3 \\subseteq \\mathrm{Aut}(C)$ be the group of sign changes of $x_2, x_3, x_4$. As $C$ is canonically embedded, $H^0(C,\\Omega^1)$ has basis $x_j\\,\\omega$, $j = 0, \\dots, 4$, where $\\omega$ is multiplied by the product of the three signs. So, with $\\chi_i$ the character giving the sign of $x_i$, $$H^0(C,\\Omega^1) = (\\chi_2\\chi_3\\chi_4)^{\\oplus 2} \\oplus \\chi_3\\chi_4 \\oplus \\chi_2\\chi_4 \\oplus \\chi_2\\chi_3,$$ and $H^1(C)$ is twice this representation. The only way to get the trivial character as a product of three of these is $\\chi_3\\chi_4 \\cdot \\chi_2\\chi_4 \\cdot \\chi_2\\chi_3$, so $H^3(J_C)^G = \\bigl(\\bigwedge^3 H^1(C)\\bigr)^G$ has dimension $2^3 = 8$ and comes from the part of $H^1(C)$ where $\\iota$ acts trivially, which is $\\pi^*H^1(D)$. Hence $H^3(J_C)^{\\mathrm{Aut}(C)} \\subseteq \\pi^*H^3(J_D)$. (b<sub>1</sub>) The Ceresa cycle of $D$ is torsion in the Chow group, since $D$ is a quotient of the <a href=\"example.html?id=fricke-macbeath\">Fricke–Macbeath curve</a>. (b<sub>2</sub>) Since $\\pi$ is étale of degree $2$, $K_C = \\pi^*K_D$, so $\\pi_*(K_C/8) = 2K_D/8 = K_D/4$.",
      "methods": [
        "Bottom-up criterion",
        "Invariants of $\\mathrm{Aut}(C)$ on $H^3(J_C)$"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = C_2^3$, the sign changes of $x_2, x_3, x_4$; the quotient is the line with coordinates $(x_0:x_1)$, branched at the $6$ points $\\zeta_7^k$, $k = 1, \\dots, 6$. Checked by exact computation modulo several primes.",
      "notes": "Added from the catalogue of recorded curve models, label C.5.e. It is an étale double cover of the Fricke–Macbeath quotient of genus 3.",
      "references": [],
      "seed": true
    },
    {
      "id": "x5a-klein",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 5 curve with $C_2^2$ symmetry, covered by a curve of genus 21",
      "equation": "y^4 - 4\\eta y^2 + 2\\eta^2 = \\frac{w^3 - 2(1+i)w^2 + (i-5)w + 2i - 2}{w(w+1)}, \\quad w = \\frac{2(1-\\sqrt2)\\,x^2}{x^2-1}",
      "model": "Here $\\eta = \\zeta_{16}^7$ and $i = \\zeta_{16}^4$, with $\\zeta_{16} = e^{2\\pi i/16}$, and $w$ is an auxiliary rational function of $x$.",
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A^2",
        "text": "Here $E$ is an elliptic curve and $A$ an abelian surface. It comes from the action on $H^1$ of the automorphism group of the genus 21 curve that covers $C$."
      },
      "genus": 5,
      "gap": [
        4,
        2
      ],
      "signature": [
        2,
        2,
        2,
        2
      ],
      "orbitGenus": 1,
      "group": "C_2^2",
      "status": "griffiths",
      "criterion": "Top-down criterion",
      "topDown": "x21",
      "nonhyp": {
        "proved": true,
        "how": "The quotient of $C$ by the involution $\\sigma(x,y) = (x,-y)$ has genus $1$. Indeed, put $a = \\frac{\\sqrt2}{2} + \\bigl(1 + \\frac{\\sqrt2}{2}\\bigr)i$ and $c = 2(1-\\sqrt2)$. Adding $2\\eta^2$ to both sides, the equation becomes $$(y^2 - 2\\eta)^2 = \\frac{(w-a)^2(w-c)}{w(w+1)} = \\frac{(w-a)^2(x^2-1)}{x^2\\bigl((\\sqrt2-1)^2x^2-1\\bigr)},$$ so the quotient is the curve $s^2 = (x^2-1)\\bigl((\\sqrt2-1)^2x^2-1\\bigr)$, of genus $1$. Hence $\\sigma$ acts on $H^0(C,\\Omega^1)$, of dimension $5$, with eigenvalue $1$ once and $-1$ four times. On a hyperelliptic curve the eigenvalues of an involution would be all equal or alternate, $3$ of one sign and $2$ of the other, so $C$ is not hyperelliptic (<a href=\"non-hyperelliptic.html#tests\">eigenvalue test</a>)."
      },
      "proof": "This curve $C$ is covered, with degree $4$, by <a href=\"useful-curve.html?id=x21\">T.21.0.a</a>, a curve $\\widetilde{C}$ of genus $21$ with $384$ automorphisms, which also covers <a href=\"example.html?id=x5b-cyclic\">the other genus $5$ curve</a> of this kind. Write $J_C$ and $J_{\\widetilde{C}}$ for the Jacobians of $C$ and $\\widetilde{C}$. The image of $H^0(J_{\\widetilde{C}},\\Omega^3)^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^0(J_C,\\Omega^3)$ is $0$, so the Griffiths version of the <a href=\"criteria.html#top-down-griffiths\">top-down criterion</a> applies. The case of the Hodge conjecture it needs is known: $J_C$ is isogenous to $E \\times A^2$, with $E$ an elliptic curve and $A$ an abelian surface, and the case needed is for a product of abelian surfaces and elliptic curves [RM08]. The version of the criterion for the Chow group does not apply to this cover: the image of $H^3(J_{\\widetilde{C}})^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^3(J_C)$ has dimension $4$.",
      "methods": [
        "Automorphisms of a cover of genus 21",
        "A known case of the Hodge conjecture"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = C_2^2$, with quotient of genus $1$. Exact computation modulo several primes, and the net of quadrics containing the canonical curve bounds the order by $4$ over $\\overline{\\mathbb{Q}}$.",
      "notes": "Added from the catalogue of recorded curve models, label G.5.a. It is called $X_{5a}$, the Klein-four target, in the model index. The covering map from <a href=\"useful-curve.html?id=x21\">T.21.0.a</a> is not written explicitly here; what was checked about it is on the page of that curve.",
      "references": [
        "RM08"
      ],
      "seed": true
    },
    {
      "id": "x5b-cyclic",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A genus 5 curve with $C_4$ symmetry, covered by a curve of genus 21",
      "equation": "y^4 = \\frac{(x^2-d^2)(x-r)^2}{x^2(x^2-1)}",
      "model": "Here $d = 1+\\sqrt2$ and $r = \\frac{\\sqrt{2+\\sqrt2}}{2}$.",
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A^2",
        "text": "Here $E$ is an elliptic curve and $A$ an abelian surface. It comes from the action on $H^1$ of the automorphism group of the genus 21 curve that covers $C$."
      },
      "genus": 5,
      "gap": [
        4,
        1
      ],
      "signature": [
        2,
        2,
        4,
        4,
        4,
        4
      ],
      "group": "C_4",
      "status": "griffiths",
      "criterion": "Top-down criterion",
      "topDown": "x21",
      "nonhyp": {
        "proved": true,
        "how": "The quotient of $C$ by the involution $\\sigma(x,y) = (x,-y)$ is the curve $s^2 = (x^2-d^2)(x^2-1)$, with $s = \\frac{x(x^2-1)}{x-r}y^2$, of genus $1$. Hence $\\sigma$ acts on $H^0(C,\\Omega^1)$, of dimension $5$, with eigenvalue $1$ once and $-1$ four times. On a hyperelliptic curve the eigenvalues of an involution would be all equal or alternate, $3$ of one sign and $2$ of the other, so $C$ is not hyperelliptic (<a href=\"non-hyperelliptic.html#tests\">eigenvalue test</a>)."
      },
      "proof": "This curve $C$ is covered, with degree $4$, by <a href=\"useful-curve.html?id=x21\">T.21.0.a</a>, a curve $\\widetilde{C}$ of genus $21$ with $384$ automorphisms, which also covers <a href=\"example.html?id=x5a-klein\">the other genus $5$ curve</a> of this kind. Write $J_C$ and $J_{\\widetilde{C}}$ for the Jacobians of $C$ and $\\widetilde{C}$. The image of $H^0(J_{\\widetilde{C}},\\Omega^3)^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^0(J_C,\\Omega^3)$ is $0$, so the Griffiths version of the <a href=\"criteria.html#top-down-griffiths\">top-down criterion</a> applies. The case of the Hodge conjecture it needs is known: $J_C$ is isogenous to $E \\times A^2$, with $E$ an elliptic curve and $A$ an abelian surface, and the case needed is for a product of abelian surfaces and elliptic curves [RM08]. The version of the criterion for the Chow group does not apply to this cover: the image of $H^3(J_{\\widetilde{C}})^{\\mathrm{Aut}(\\widetilde{C})}$ in $H^3(J_C)$ has dimension $4$.",
      "methods": [
        "Automorphisms of a cover of genus 21",
        "A known case of the Hodge conjecture"
      ],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = C_4$, generated by $y \\mapsto iy$; the quotient is the $x$-line, branched at $\\pm 1, \\pm d$ (order $4$) and $0, r$ (order $2$). Exact computation modulo several primes, and the net of quadrics containing the canonical curve bounds the order by $4$ over $\\overline{\\mathbb{Q}}$.",
      "notes": "Added from the catalogue of recorded curve models, label G.5.b. It is called $X_{5b}$, the cyclic-four target, in the model index. The covering map from <a href=\"useful-curve.html?id=x21\">T.21.0.a</a> is not written explicitly here; what was checked about it is on the page of that curve.",
      "references": [
        "RM08"
      ],
      "seed": true
    },
    {
      "id": "ls-d15-reflection-g4",
      "limits": [
        {
          "id": "lefschetz-15",
          "how": "For t -> 1 and t -> -1 (see chowLocus)."
        }
      ],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 1,
      "name": "The genus 4 quotients of the $D_{15}$ family by a reflection",
      "equation": "(x^5 - 5x^3 + 5x + 2)(y^3 - 3y - 2) = t^2(x^5 - 5x^3 + 5x - 2)(y^3 - 3y + 2)",
      "model": "Computed on this site. The curve is the quotient of the member $\\widetilde{C}_t : y^{15} = \\bigl(\\frac{x+1}{x-1}\\bigr)^3\\bigl(\\frac{x+t}{x-t}\\bigr)^{5}$ of the <a href=\"example.html?id=ls-d15\">$D_{15}$ family</a> by the reflection $\\tau(x,y) = (-x, y^{-1})$. Write $\\widetilde{C}_t$ as $\\alpha^5 = \\frac{u+1}{u-1}$, $\\beta^3 = \\frac{u+t}{u-t}$, where $u$ is the coordinate $x$ of $\\widetilde{C}_t$ and $\\alpha\\beta$ its coordinate $y$. Then $\\tau$ inverts $\\alpha$ and $\\beta$, so $x = \\alpha + \\alpha^{-1}$ and $y = \\beta + \\beta^{-1}$ are functions on the quotient. With $P = \\alpha^5 + \\alpha^{-5} = x^5 - 5x^3 + 5x$ and $R = \\beta^3 + \\beta^{-3} = y^3 - 3y$ one has $\\frac{P+2}{P-2} = u^2$ and $\\frac{R+2}{R-2} = \\frac{u^2}{t^2}$, which gives $(P+2)(R-2) = t^2(P-2)(R+2)$, the equation above. The inverse image of this irreducible curve is the union of $\\widetilde{C}_t$ and $\\widetilde{C}_{-t}$, so the curve is birational to $\\widetilde{C}_t/\\langle\\tau\\rangle$.",
      "jacobian": {
        "text": "$J_C$ is an abelian fourfold with real multiplication by $\\mathbb{Q}(\\zeta_{15}+\\zeta_{15}^{-1})$ [LS24, Remark 3.12]. For the general member it is simple (checked on this site modulo $151$). The Jacobian of the member of the <a href=\"example.html?id=ls-d15\">$D_{15}$ family</a> that covers $C$ is isogenous to $J_C^2$."
      },
      "genus": 4,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "griffiths",
      "criterion": "See notes",
      "parameters": [
        "t"
      ],
      "parent": {
        "id": "ls-d15",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "The equation is irreducible and of degree $3$ in $y$, so the function $x$ has degree $3$ on $C$. The genus is $4 \\ge 3$, so no member is hyperelliptic, by <a href=\"non-hyperelliptic.html#trigonal-prop\">Proposition 4</a>."
      },
      "proof": "Recorded in the model index of curve models (label G.4.c). The proof of torsion is not reproduced here.",
      "chowLocus": "No member is known to be in the locus, and no criterion is known. The closure of the family in $\\mathcal{M}_4$ contains one curve that is: for $t \\to \\pm1$ the members tend to <a href=\"example.html?id=lefschetz-15\">the curve $y^3 = x^5 + 1$</a>. Indeed, near $t = \\pm1$ the cover $\\alpha^5 = \\frac{u+1}{u-1}$, $\\beta^3 = \\frac{u+t}{u-t}$ degenerates to two copies of the curve $\\beta^{\\mp3} = 1 + \\alpha^{-5}$ (after rescaling), joined by rational curves and exchanged by $\\tau$, so the quotient tends to one copy (computed on this site).",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: The general member has trivial automorphism group: checked for $t = 7$ and $t = 12$ by exact computation modulo several primes. Over $\\overline{\\mathbb{Q}}$, an automorphism would act on the line of the degree $3$ map with $5$ points of total ramification, preserving those $5$ points and the $2$ simple branch points, and only the identity does. Special members may have more, such as $t = i$.",
      "notes": "Added from the catalogue of recorded curve models, label G.4.c, where only the quotient construction is given. The parameter satisfies $t \\ne 0, \\pm 1$, and $t$, $-t$ give isomorphic curves. For $t = i$ the equation becomes $(x^5 - 5x^3 + 5x)(y^3 - 3y) = 4$, the <a href=\"example.html?id=ls-d15-60-q-c2\">quotient of the genus 8 curve with group $S_3 \\times D_5$ by a reflection</a>.",
      "references": [
        "LS24"
      ],
      "seed": true
    },
    {
      "id": "ls-d12-reflection-g3",
      "limits": [
        {
          "id": "picard-48",
          "how": "For t -> 1 and t -> -1 (see chowLocus); it is the curve y^3 = x^4 + 1."
        }
      ],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 1,
      "name": "The genus 3 quotients of the $D_{12}$ family by a reflection",
      "equation": "(x^2 - 2)^2(y^3 - 3y - 2) = t^2x^2(x^2 - 4)(y^3 - 3y + 2)",
      "model": "Computed on this site. The curve is the quotient of the member $\\widetilde{C}_t : y^{12} = \\bigl(\\frac{x+1}{x-1}\\bigr)^3\\bigl(\\frac{x+t}{x-t}\\bigr)^{4}$ of the <a href=\"example.html?id=ls-d12\">$D_{12}$ family</a> by the reflection $\\tau(x,y) = (-x, y^{-1})$. Write $\\widetilde{C}_t$ as $\\alpha^4 = \\frac{u+1}{u-1}$, $\\beta^3 = \\frac{u+t}{u-t}$, where $u$ is the coordinate $x$ of $\\widetilde{C}_t$ and $\\alpha\\beta$ its coordinate $y$. Then $\\tau$ inverts $\\alpha$ and $\\beta$, so $x = \\alpha + \\alpha^{-1}$ and $y = \\beta + \\beta^{-1}$ are functions on the quotient. With $P = \\alpha^4 + \\alpha^{-4} = x^4 - 4x^2 + 2$ and $R = \\beta^3 + \\beta^{-3} = y^3 - 3y$ one has $\\frac{P+2}{P-2} = u^2$ and $\\frac{R+2}{R-2} = \\frac{u^2}{t^2}$, which gives $(P+2)(R-2) = t^2(P-2)(R+2)$, the equation above. The inverse image of this irreducible curve is the union of $\\widetilde{C}_t$ and $\\widetilde{C}_{-t}$, so the curve is birational to $\\widetilde{C}_t/\\langle\\tau\\rangle$.",
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A",
        "text": "Here $j(E) = \\frac{27(t^2-1)(9-t^2)^3}{t^6}$, and $A$ is an abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt3)$, simple for the general member. The Jacobian of the member of the <a href=\"example.html?id=ls-d12\">$D_{12}$ family</a> that covers $C$ is isogenous to $E^2 \\times A^2$. Computed on this site."
      },
      "genus": 3,
      "gap": [
        2,
        1
      ],
      "signature": [
        2,
        2,
        2,
        2
      ],
      "orbitGenus": 1,
      "group": "C_2",
      "status": "griffiths",
      "criterion": "See notes",
      "parameters": [
        "t"
      ],
      "parent": {
        "id": "ls-d12",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "The equation is irreducible and of degree $3$ in $y$, so the function $x$ has degree $3$ on $C$. The genus is $3$, so no member is hyperelliptic, by <a href=\"non-hyperelliptic.html#trigonal-prop\">Proposition 4</a>."
      },
      "proof": "Recorded in the model index of curve models (label G.3.c). The proof of torsion is not reproduced here.",
      "chowLocus": "No member is known to be in the locus, and no criterion is known. That the Ceresa cycles of the $D_{12}$ family have infinite order in the Chow group [BDDS26, Theorem 3] says nothing about these quotients. The closure of the family in $\\mathcal{M}_3$ contains one curve in the locus: for $t \\to \\pm1$ the members tend to <a href=\"example.html?id=picard-48\">the curve $y^4 = x^3 - 1$</a>. Indeed, near $t = \\pm1$ the cover $\\alpha^4 = \\frac{u+1}{u-1}$, $\\beta^3 = \\frac{u+t}{u-t}$ degenerates to two copies of the curve $\\beta^{\\mp3} = 1 + \\alpha^{-4}$ (after rescaling), joined by rational curves and exchanged by $\\tau$, so the quotient tends to one copy (computed on this site). The member <a href=\"challenge.html?id=quartic-3\">U.3.0.c</a> is suspected to be in the locus.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: The general member has $\\mathrm{Aut}(C) = C_2$, generated by the image of the central involution of $D_{12}$, with quotient of genus $1$: checked for $t = 7/3$ and $t = -13/5$ on the canonical quartic (all projective symmetries of the quartic, found numerically from its $24$ flexes). Special members may have more.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.c, where only the quotient construction is given. The parameter satisfies $t \\ne 0, \\pm 1$, and $t$, $-t$ give isomorphic curves.",
      "references": [
        "BDDS26"
      ],
      "seed": true
    },
    {
      "id": "dihedral-quotient-g3",
      "limits": [
        {
          "id": "ls-trivial-aut",
          "how": "Every member of that family is a limit: with E : y^2 + (r+s-1)xy - rsy = x^3, T = (0,0), Q = (s,s), let r -> 0 along s = ur^2. Note on the closures of the catalogue families, Theorem 4.1; not recomputed on this site."
        }
      ],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 2,
      "name": "A two-parameter family of genus 3 quotients of cyclic covers of elliptic curves",
      "equation": "y^9 - 9q(x)y^7 + 27q(x)^2y^5 - 30q(x)^3y^3 + 9q(x)^4y = 2a(x)",
      "model": "Here $q(x)$ and $a(x)$ are rational functions given by an elliptic construction: on $E : v^2 = f(x)$ choose a nonzero $T \\in E[3]$ and a point $Q$, put $P = 2T + 3Q$, $B = 2Q$ and choose $F$ with $\\mathrm{div}(F) = 3(P) - 3(-P) - 9(B) + 9(O)$. After rescaling, $F = a(x) + b(x)v$ with $F(x,v)F(x,-v) = q(x)^9$. The curve is the quotient of $w^9 = F$ by $(x,v,w) \\mapsto (x,-v,q(x)/w)$, and $y = w + q(x)/w$. The two parameters are the curve $E$ and the point $Q$. This is not a universal formula for $a$ and $q$, and a universal canonical quartic is not supplied.",
      "jacobian": {
        "text": "$J_C$ is an abelian threefold with real multiplication by $\\mathbb{Q}(\\zeta_9+\\zeta_9^{-1})$. The cover $w^9 = F$ of $E$ is ramified only above $\\pm P$, with index $3$, and has genus $7$. Its Jacobian is isogenous to $E \\times J_C^2$, where $J_C^2$ is the part on which $w \\mapsto \\zeta_9w$ acts with order $9$."
      },
      "genus": 3,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "griffiths",
      "criterion": "See notes",
      "nonhyp": {
        "proved": true,
        "how": "Every member has a map of degree $3$ to $\\mathbb{P}^1$, so it is not hyperelliptic by <a href=\"non-hyperelliptic.html#trigonal-prop\">Proposition 4</a>. Indeed, let $\\widetilde{C} : w^9 = F$ be the cyclic cover of $E$, $\\tau(x,v,w) = (x,-v,q(x)/w)$, so that $C = \\widetilde{C}/\\langle\\tau\\rangle$, and let $E' : u^3 = F$ be the quotient of $\\widetilde{C}$ by the automorphisms of order $3$, with $u = w^3$. The divisor of $F$ is $3D$ with $D = (P) - (-P) - 3(B) + 3(O)$, so $E' \\to E$ is unramified. The sum of $D$ in the group law of $E$ is $2P - 3B = 4T = T \\ne 0$, so $D$ is not principal, $F$ is not a cube, and $E'$ is connected, of genus $1$. Since $\\tau$ acts on $E'$ and sends the differential $dx/v$ to $-dx/v$, the quotient $E'/\\langle\\tau\\rangle$ has genus $0$. The map $C = \\widetilde{C}/\\langle\\tau\\rangle \\to E'/\\langle\\tau\\rangle \\cong \\mathbb{P}^1$ has degree $3$."
      },
      "proof": "Recorded in the model index of curve models (label G.3.d). The proof of torsion is not reproduced here.",
      "chowLocus": "No member is known to be in the locus, and no criterion is known.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: The general member has trivial automorphism group: checked on the canonical quartics of two members, built numerically from the elliptic construction above (all projective symmetries of the quartic, found numerically from its $24$ flexes). Special members may have more.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.d (old G5).",
      "references": [],
      "seed": true
    },
    {
      "id": "sg162-19-quotient",
      "limits": [
        {
          "id": "picard-t0",
          "how": "For t -> 0 and t -> infinity (see chowLocus)."
        }
      ],
      "added": "2026-12-19",
      "type": "family",
      "dimension": 1,
      "name": "A one-parameter family of plane quartics from the group $[162,19]$",
      "equation": "x^4 + (2ty - 2z)x^3 - 3(t^2y^2 + tyz + z^2)x^2 + \\bigl(-t(t^2+3)y^3 + 3t^2y^2z - 3tyz^2 + (3t^2+1)z^3\\bigr)x + t^2(t^2+3)y^4 + 2t(3-2t^2)y^3z - 12t^2y^2z^2 + 2t(3t^2-2)yz^3 + (3t^2+1)z^4 = 0",
      "genus": 3,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "griffiths",
      "criterion": "See notes",
      "parameters": [
        "t"
      ],
      "nonhyp": {
        "proved": true,
        "how": "The members are smooth plane quartics, which are canonically embedded, so they are not hyperelliptic. By a Gröbner basis computation on this site, the quartic is smooth exactly when $t(t^6-1) \\ne 0$."
      },
      "proof": "Recorded in the model index of curve models (label G.3.e). The proof of torsion is not reproduced here.",
      "chowLocus": "No member is known to be in the locus, and no criterion is known. The closure of the family in $\\mathcal{M}_3$ contains one curve that is: for $t \\to 0$ and for $t \\to \\infty$ the members tend to <a href=\"example.html?id=picard-t0\">the Picard curve $T_0 : y^3 = x^4 - 150x^2 - 856x - 1299$</a>, whose Ceresa cycle is torsion in the Chow group [LS24, Theorem C]. For $t \\to 0$ the limit is found by replacing $y$ by $t^{-1/3}y$ in the equation, which gives $x^4 - 2x^3z - 3x^2z^2 + xz^3 + z^4 = 3(x-2z)y^3$ (computed on this site). The member <a href=\"challenge.html?id=quartic-2\">U.3.0.b</a> is suspected to be in the locus.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: The general member has trivial automorphism group: checked for $t = 7/3$ and $t = -13/5$ (all projective symmetries of the quartic, found numerically from its $24$ flexes). Special members may have more.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.e (old G22). It is a canonical model, valid for the values of $t$ for which it is smooth.",
      "references": [
        "LS24"
      ],
      "seed": true
    },
    {
      "id": "s3-quartic-u13",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A plane quartic with $S_3$ symmetry",
      "equation": "x^3z + 2y^3z + 3x^2y^2 + 3xyz^2 - z^4 = 0",
      "jacobian": {
        "decomposition": "J_C \\sim E_1 \\times E_2^2",
        "text": "Here $E_1$, with $j(E_1) = -\\frac{35937}{4}$, is the Jacobian of the quotient of $C$ by $C_3$, and $E_2$ that of the quotient by an involution: $H^0(C,\\Omega^1)$ is the sum of a character and the $2$-dimensional representation of $S_3$. Computed on this site."
      },
      "genus": 3,
      "gap": [
        6,
        1
      ],
      "signature": [
        2,
        2,
        2,
        2,
        3
      ],
      "group": "S_3",
      "status": "griffiths",
      "criterion": "See notes",
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Recorded in the model index of curve models (label G.3.f). The proof of torsion is not reproduced here.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = S_3$ and its signature, from all projective symmetries of the quartic, found numerically from its $24$ flexes.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.f (U13). The criterion that decides it was not given there and is left blank until checked.",
      "references": [],
      "seed": true
    },
    {
      "id": "u14",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A plane quartic with trivial automorphism group",
      "equation": "3x^4 + 3x^3y - 6x^3z - xy^3 - 6xyz^2 - 4xz^3 - y^4 - 2y^3z - 4yz^3 + 4z^4 = 0",
      "genus": 3,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "griffiths",
      "criterion": "See notes",
      "parent": {
        "id": "sg162-19-quotient",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Recorded in the model index of curve models (label G.3.g). The proof of torsion is not reproduced here.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C)$ is trivial, from all projective symmetries of the quartic, found numerically from its $24$ flexes.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.g (U14). The criterion that decides it was not given there and is left blank until checked.",
      "references": [],
      "seed": true
    },
    {
      "id": "els-surviving-g3",
      "added": "2026-12-19",
      "type": "curve",
      "dimension": 0,
      "name": "A plane quartic with $C_2$ symmetry",
      "equation": "16x^3y + 108x^2y^2 + 288xy^3 + 216y^4 - 9x^2z^2 - 48xyz^2 - 54y^2z^2 + 3z^4 = 0",
      "jacobian": {
        "decomposition": "J_C \\sim E \\times A",
        "text": "Here $E$ is the Jacobian of the quotient of $C$ by $z \\mapsto -z$, and $A$ is an abelian surface with real multiplication by $\\mathbb{Q}(\\sqrt3)$, as for every member of the <a href=\"example.html?id=ls-d12-reflection-g3\">family of quotients of the $D_{12}$ family</a>."
      },
      "genus": 3,
      "gap": [
        2,
        1
      ],
      "signature": [
        2,
        2,
        2,
        2
      ],
      "orbitGenus": 1,
      "group": "C_2",
      "status": "griffiths",
      "criterion": "See notes",
      "parent": {
        "id": "ls-d12-reflection-g3",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "Recorded in the model index of curve models (label G.3.h). The proof of torsion is not reproduced here.",
      "methods": [],
      "credit": "",
      "year": "",
      "verified": "Computed on this site: $\\mathrm{Aut}(C) = C_2$, generated by $z \\mapsto -z$, with quotient of genus $1$, from all projective symmetries of the quartic, found numerically from its $24$ flexes.",
      "notes": "Added from the catalogue of recorded curve models, label G.3.h, where it is called ELS-surviving. Its membership in the pencil of reflection quotients of the genus 6 $D_{12}$ family is exact; identification with the genus 326 quotient remains numerical.",
      "references": [],
      "seed": true
    },
    {
      "id": "g6c-quotient-g3",
      "added": "2026-12-24",
      "type": "curve",
      "dimension": 0,
      "name": "The genus 3 quotient of the genus 6 curve with $S_3$ symmetry",
      "equation": "(x^2-y^2)\\bigl(xy+3z(4x+y)\\bigr) = 3z^2\\bigl(3xy+z(4x+y)\\bigr)",
      "genus": 3,
      "gap": [
        1,
        1
      ],
      "signature": [],
      "group": "C_1",
      "status": "griffiths",
      "criterion": "See notes",
      "parent": {
        "id": "g6-sporadic-g19",
        "relation": "Quotient of"
      },
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic. Checked on this site: the Jacobian ideal of the quartic below contains a power of each of $x, y, z$, so it is smooth."
      },
      "proof": "The curve is the quotient of <a href=\"example.html?id=g6-sporadic-g19\">the genus 6 curve</a> $y^3 = \\frac{(x-\\zeta_3)(x^3+\\zeta_3^2)}{(x-\\zeta_3^2)(x^3+\\zeta_3)}$ by the involution $\\sigma : (x,y) \\mapsto (1/x, 1/y)$, so the vanishing of the Ceresa cycle in the Griffiths group recorded for that curve is the one that applies; it is not re-derived here. The automorphism group is trivial (as submitted; also computed on this site, from all projective symmetries of the quartic, found numerically from its $24$ flexes), so none of the criteria that use $\\mathrm{Aut}(C)$ applies directly.",
      "methods": [
        "Quotient of the genus 6 curve with $S_3$ symmetry by $\\sigma$"
      ],
      "model": "Submitted model. Over $\\mathbb{Q}(\\zeta_3)$ the differentials $\\eta_j = \\omega_j + \\sigma^*\\omega_j$ with $\\omega_j = \\frac{x^j\\,y\\,dx}{(x-\\zeta_3)(x^3+\\zeta_3^2)}$, $j = 0,1,2$, span $H^0(C,\\Omega^1)$. In the coordinates $(x_0:x_1:x_2) = (\\eta_0:\\eta_1:\\eta_2)$ the canonical quartic is $x_0^4 - \\zeta_3^2x_0^3x_1 + x_0^3x_2 - 3x_0^2x_1^2 - (2+\\zeta_3)x_0x_1^3 - x_0x_2^3 + (1-\\zeta_3)x_1^3x_2 + 3x_1^2x_2^2 + \\zeta_3 x_1x_2^3 - x_2^4 = 0$. Complex conjugation $\\zeta_3 \\mapsto \\zeta_3^2$ sends this quartic $Q$ to $-Q(x_2,x_1,x_0)$, and with $x = x_0 + x_2$, $y = 2x_1$, $z = (x_0-x_2)/\\sqrt{-3}$ it becomes $\\sqrt{-3}$ times the rational equation $x^3y - xy^3 + 12x^3z + 3x^2yz - 12xy^2z - 3y^3z - 9xyz^2 - 12xz^3 - 3yz^3 = 0$.",
      "jacobian": {
        "text": "$J_C$ is an abelian threefold with real multiplication by $\\mathbb{Q}(\\zeta_9+\\zeta_9^{-1})$ and no complex multiplication. The Jacobian of the <a href=\"example.html?id=g6-sporadic-g19\">genus 6 curve</a> that covers $C$ is isogenous to $J_C^2$."
      },
      "verified": "Recomputed on this site: the factored equation above expands to this quartic; the quartic is smooth over $\\overline{\\mathbb{Q}}$ (Gröbner basis of the Jacobian ideal). Not in the catalogue already: its numbers of points over $\\mathbb{F}_p$ for the primes $5 \\le p \\le 97$ differ from those of every other genus 3 plane quartic over $\\mathbb{Q}$ listed here (the plane quartics with <a href=\"example.html?id=s3-quartic-u13\">$S_3$ symmetry</a>, with <a href=\"example.html?id=u14\">trivial automorphism group</a> and with <a href=\"example.html?id=els-surviving-g3\">$C_2$ symmetry</a>, the Fricke–Macbeath quotient and the genus 3 quotient of the $[72,15]$ curve), and no member with parameter $t$ or $u$ a rational number of height at most 40 of the <a href=\"example.html?id=sg162-19-quotient\">family from the group $[162,19]$</a> or of the family with trivial automorphism group has the same point counts for $p \\le 23$ (this does not exclude members with other parameters).",
      "notes": "Added on 2026-12-24 from a submission with the label G.6.c quotient. The submitter states that $\\mathrm{Aut}(C)$ is trivial and that $C$ is a smooth genus 3 curve over $\\mathbb{Q}$; both were recomputed here. The equations in $(x_0,x_1,x_2)$ were not recomputed here. The Ceresa status is inherited from the parent entry, which is itself unchecked.",
      "references": [],
      "seed": true
    },
    {
      "id": "picard-t0",
      "added": "2027-01-01",
      "type": "curve",
      "dimension": 0,
      "name": "The {{picard-curve|Picard curve}} $T_0$, a limit of the family from the group $[162,19]$",
      "equation": "y^3 = x^4 - 150x^2 - 856x - 1299",
      "model": "The polynomial on the right is $(x+3)(x^3-3x^2-141x-433)$, with discriminant $2^{24}\\cdot 3^6$. Replacing $x$ by $4x+1$ and rescaling $y$ gives the smaller model $y^3 = x^4 + x^3 - 9x^2 - 18x - 9$, isomorphic to it over $\\mathbb{Q}(\\sqrt[3]{2})$. As a limit of the <a href=\"example.html?id=sg162-19-quotient\">family from the group $[162,19]$</a> the curve appears as the plane quartic $3y^3(x-2z) = (x+z)(x^3-3x^2z+z^3)$.",
      "genus": 3,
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
      "parent": {
        "id": "picard-family",
        "relation": "Member of"
      },
      "nonhyp": {
        "proved": true,
        "how": "A smooth plane quartic is canonically embedded, so it is not hyperelliptic."
      },
      "proof": "By Theorem C of Laga–Shnidman, the Ceresa cycle of a Picard curve is torsion exactly when the point $P_f$ is torsion on $E_f$. Here $(a,b,c) = (-150,-856,-1299)$, so $P_f = (6912,\\ 995328)$, which is a point of order $3$ on $E_f : y^2 = 4x^3 - 27\\cdot 2^{24}\\cdot 3^6$.",
      "methods": [
        "Points on an elliptic curve"
      ],
      "credit": "J. Laga and A. Shnidman",
      "year": "2024",
      "verified": "Checked on this site by exact computation: the discriminant, $P_f \\in E_f$ and $2P_f = -P_f$; and that the limits of the <a href=\"example.html?id=sg162-19-quotient\">family from the group $[162,19]$</a> for $t \\to 0$ and $t \\to \\infty$ are two Picard curves with the same invariants $b^2/a^3 = -\\frac{91592}{421875}$ and $c/a^2 = -\\frac{433}{7500}$ as this one, so that all three are isomorphic over $\\overline{\\mathbb{Q}}$.",
      "notes": "Since $a$, $b$ and $c$ are all non-zero, the only automorphisms are the powers of $y \\mapsto \\zeta_3y$: a larger group would require $b = 0$ or $a = c = 0$. Added from the note on the closures of the catalogue families (1 January 2027), where the curve is called $T_0$.",
      "references": [
        "LS24"
      ],
      "seed": true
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
    "Rib83": {
      "text": "K. A. Ribet, Hodge classes on certain types of abelian varieties, Amer. J. Math. 105 (1983), 523–538.",
      "url": "https://doi.org/10.2307/2374267"
    },
    "RM08": {
      "text": "J. J. Ramón Marí, On the Hodge conjecture for products of certain surfaces, Collect. Math. 59 (2008).",
      "url": "https://arxiv.org/abs/math/0505357"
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
