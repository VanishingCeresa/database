// Definitions shown in the gray boxes that open when a term is clicked.
// Content is HTML with TeX ($...$, every backslash doubled). {{id|text}} links to another definition.

window.CERESA_KNOWLS = {
  "ceresa-cycle": {
    "title": "Ceresa cycle",
    "content": "For a curve $C$ of genus $g \\ge 2$ with Jacobian $J_C$ and an arbitrary degree-one divisor $e$, we have an Abel–Jacobi map $\\iota_e \\colon C \\to J_C$, $x \\mapsto [x] - e$. The Ceresa cycle is defined by $$\\kappa_{C,e} = [\\iota_e(C)] - (-1)^*[\\iota_e(C)] \\in \\mathrm{CH}_1(J_C).$$ It is homologically trivial, and does not depend on the choice of $e$ modulo algebraic equivalence."
  },
  "griffiths-group": {
    "title": "Griffiths group",
    "content": "$\\mathrm{Gr}_k(X)$ is the group of homologically trivial $k$-cycles modulo algebraic equivalence. Griffiths showed it can be non-zero (even infinitely generated, by Clemens). The image $\\bar\\kappa(C)$ of the {{ceresa-cycle|Ceresa cycle}} lives in $\\mathrm{Gr}_1(J_C)\\otimes\\mathbb{Q}$."
  },
  "canonical-divisor": {
    "title": "Canonical divisor",
    "content": "$K_C$ is the divisor class of the sheaf of differentials $\\Omega^1_C$, of degree $2g-2$. The class $\\xi = K_C/(2g-2)$ is the natural degree-one base point for the {{ceresa-cycle|Ceresa cycle}}."
  },
  "signature": {
    "title": "Signature",
    "content": "Let $C$ be a curve of genus $g \\ge 2$ with automorphism group $G = \\mathrm{Aut}(C)$. The signature $[h;\\, e_1, \\dots, e_r]$ describes the quotient map $C \\to C/G$: $h$ is the genus of $C/G$, and $e_1, \\dots, e_r$ are the orders of its branch points, that is, the orders of the stabilisers in $G$ of the points of $C$ above them. They satisfy the Riemann–Hurwitz formula $$2g - 2 = |G|\\Bigl(2h - 2 + \\sum_{i=1}^{r}\\Bigl(1 - \\frac{1}{e_i}\\Bigr)\\Bigr).$$ For example, a {{hurwitz-curve|Hurwitz curve}} has signature $[0;\\, 2, 3, 7]$. When $G$ is trivial, $C/G = C$ and there are no branch points: the signature is $[g;\\, -]$. For a family, it is the signature of the general member."
  },
  "picard-curve": {
    "title": "Picard curve",
    "content": "A curve of genus 3 with model $y^3 = f(x)$, $f$ of degree 4 without repeated roots. It is a non-hyperelliptic {{plane-quartic|plane quartic}} with an automorphism $y \\mapsto \\zeta_3 y$ of order 3."
  },
  "bielliptic": {
    "title": "Bielliptic curve",
    "content": "A curve admitting a degree-2 map to an elliptic curve. For {{picard-curve|Picard curves}} $y^3 = x^4 + ax^2 + c$, the involution $x \\mapsto -x$ gives such a map."
  },
  "plane-quartic": {
    "title": "Plane quartic",
    "content": "A smooth curve of degree 4 in $\\mathbb{P}^2$. It has genus 3 and is canonically embedded; every non-hyperelliptic genus-3 curve arises this way."
  },
  "hurwitz-curve": {
    "title": "Hurwitz curve",
    "content": "A curve of genus $g \\ge 2$ whose automorphism group attains the Hurwitz bound $84(g-1)$. Examples: the Klein quartic ($g=3$) and the Fricke–Macbeath curve ($g = 7$)."
  },
  "intermediate-jacobian": {
    "title": "Intermediate Jacobian",
    "content": "Griffiths' complex torus $J^k(X) = H^{2k-1}(X,\\mathbb{C}) / (F^k + H^{2k-1}(X,\\mathbb{Z}))$. The Abel–Jacobi map sends homologically trivial codimension-$k$ cycles to $J^k(X)$."
  },
  "very-general": {
    "title": "Very general",
    "content": "A property holds for a very general point of a variety if it holds outside a countable union of proper closed subvarieties (stronger than \"general\", which allows one proper closed subset)."
  },
  "moduli-space": {
    "title": "Moduli space $\\mathcal{M}_g$",
    "content": "The coarse moduli space of smooth projective curves of genus $g$, of dimension $3g - 3$ for $g \\ge 2$. The vanishing loci $V^{\\mathrm{rat}}_g \\subseteq V^{\\mathrm{alg}}_g$ are subsets of $\\mathcal{M}_g$."
  },
  "limit-curve": {
    "title": "Limit of a family",
    "content": "Let $F$ be a family of curves in the {{moduli-space|moduli space}} $\\mathcal{M}_g$, and $\\overline{F}$ its closure in $\\mathcal{M}_g$. A limit of $F$ is a smooth curve in $\\overline{F}$ that is not a member of $F$: the members of the family tend to it when the parameters tend to an excluded value. The family is closed when there is none. Singular limits are not counted."
  },
  "shimura-curve": {
    "title": "Shimura curve",
    "content": "A curve uniformised by the upper half-plane modulo an arithmetic group coming from a quaternion algebra over a totally real field. Modular curves are the split case."
  }
};
