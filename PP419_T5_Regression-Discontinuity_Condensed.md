---
course: PP419
topic: 5
title: "Regression Discontinuity — Condensed Note"
type: condensed-note
tags:
  - pp419
  - regression-discontinuity
  - fuzzy-RD
  - bandwidth
  - condensed-notes
aliases:
  - "PP419 T5 Condensed"
  - "Topic 5 RD One-Pager"
---

# PP419 Topic 5: Regression Discontinuity (Condensed)

> **Full note:** [[PP419_T5_Regression-Discontinuity]] · **Hub:** [[PP419 T05 - Regression Discontinuity]] · **Slides:** [[Topic-05_Regression-Discontinuity]]
> **Big picture:** An arbitrary cutoff turns luck into treatment assignment (**1**). With exact compliance, the jump in outcomes at the cutoff is the causal effect (**1**)—if nothing else jumps there (**2**). With imperfect compliance, use the cutoff as an IV (**3**). Guard against four threats with institutional knowledge and diagnostic checks (**4**), measure the jump locally rather than with high-order polynomials (**5**), and apply everything to *The Elite Illusion* and *Going NUTS* (**6**).

---

## 1. Core Idea & Sharp RD

- **The problem (selection bias):** Comparing all winners and losers of a cutoff rule (e.g., a scholarship for entrance score $\ge 70$) mixes the treatment with underlying ability/motivation.
- **The RD solution:** Far from 70, the test sorts by ability. **Right at 70, it sorts almost by luck** (a lucky guess, a bad night). Those just below show what those just above would have experienced without treatment.
- **Why arbitrary is good:** If there were a deep reason 70 is special, sides might genuinely differ. Arbitrary rules (income thresholds, age limits, sports birthday cutoffs, population funding rules) give cleaner comparisons. *Origin:* Thistlethwaite & Campbell (1960); explosion of use since the early 2000s.
- **Vocabulary:** **Running / forcing variable** ($R_i$ or $x_i$, the score the rule uses); **cutoff** ($c$ or $x_0$, where eligibility switches); **jump** (sudden vertical break at $c$, vs. a gradual slope).

### Sharp RD (exact compliance)
- Probability of treatment jumps **from 0 to 1** at $c$: $D_i = 1$ if $R_i \ge c$, $0$ if $R_i < c$ (or reversed when treatment is *below* $c$).
- **Graph:** Plot $Y_i$ against $R_i$ with a dashed vertical line at $c$ and separate fitted lines on each side. The **slope** is the ordinary link between $R_i$ and $Y_i$; the **vertical gap at $c$** is the causal effect.
- **Regression (OLS):**
$$Y_i = \alpha + \tau D_i + \beta (R_i - c) + \gamma D_i (R_i - c) + \varepsilon_i$$
  - $\alpha$ = height of left line at $c$; $\beta$ = left slope; $\gamma$ = slope difference on the right; **$\tau$ = vertical gap at $c$ (treatment effect)**.
  - **Why include $R_i$?** Without it, you compare average winners to average losers, mixing the jump with the slope.
  - **Why centre at $R_i - c$?** The coefficient on $D_i$ measures the gap where the running variable term equals zero—centring puts zero at the cutoff instead of at $R_i = 0$.
  - **Why allow different slopes ($\gamma$)?** No reason the payoff to $R_i$ is identical on both sides (L8 recommends letting slopes differ even though some slides simplify them out).

---

## 2. Identifying Assumption & Locality

> **Identifying assumption:** Treatment is the **only** thing that jumps at the cutoff. Everything else affecting $Y_i$ changes **smoothly** through it—formally, $E[Y_i(0) \mid R_i = r]$ and $E[Y_i(1) \mid R_i = r]$ are continuous at $r = c$.

- **What it does *not* require:**
  - **Not** that everyone in the sample is alike—people at 90 and 50 can differ hugely, just not *suddenly* at 70.
  - **Not** that other variables don't affect $Y_i$—parental income can matter a lot, as long as it doesn't **jump** at 70.
  - **Not** that the relationship is flat or linear—slopes and curves are fine if modelled properly.
- **RD vs. RCT:** A well-implemented RD can get as close to a (local) causal effect as an RCT, but in an RCT randomisation is *known* by design; in RD it must be *argued* and defended.
- **Why the effect is local:** The gap is read off at one point ($R_i = c$). Distant observations help draw the lines, but the estimate is for people **near $c$**, not the full-population ATE.
  - *Policy relevance:* Great for evaluating a small shift in the cutoff (70 $\to$ 68); risky to extrapolate to universal rollouts (40 or 95).
  - *Lee & Lemieux (2010):* Who lands near $c$ depends on the size of random shocks to $R_i$. Larger noise pulls in people from further away, making the estimate closer to a population effect—but shock size is unobservable.

---

## 3. Fuzzy RD (Imperfect Compliance / IV)

- **What makes it fuzzy:** Treatment probability jumps at $c$, **but not all the way from 0 to 1** (e.g., appeals, refusals). Slides note there are *"probably even more"* fuzzy than sharp applications (in lecture, Sturm said he wasn't sure).
- **Exact parallel to RCTs with imperfect compliance:**

| RCT with imperfect compliance | Fuzzy RD |
|---|---|
| Random offer ($T_i$) | Eligible side of cutoff ($T_i$, $= Z_i$ in IV texts) |
| Actually treated ($D_i$) | Actually treated ($D_i$) |
| ITT (effect of offer) | Jump in outcome at cutoff ($\rho$) |
| Take-up gap | Jump in treatment probability ($\phi$) |

- **Why not compare treated vs. untreated near $c$?** Being *eligible* is near-random; taking treatment is *not* (e.g., determined appellants). Selection bias returns.
- **Two valid estimands:**
  - **Local ITT (reduced form, $\rho$):** Jump in $Y_i$ at $c$, ignoring actual take-up. Unbiased but diluted by non-compliers.
  - **Local treatment effect (IV / Wald, $\lambda$):** Undo the dilution by scaling the outcome jump by the treatment-probability jump:
$$\lambda = \frac{\text{jump in outcome}}{\text{jump in treatment probability}} = \frac{\rho}{\phi}$$
  - Sharp RD is the special case where $\phi = 1$.

- **The three regressions** *(keep $T_i$ = eligible side [$= Z_i$ in IV texts] and $D_i$ = actual treatment distinct; slides mix up $D_i$ between s.6 and s.19)*:
  - **First stage:** $D_i = \alpha_1 + \phi T_i + \beta_1 (R_i - c) + \gamma_1 T_i (R_i - c) + e_i$
  - **Reduced form:** $Y_i = \alpha_0 + \rho T_i + \beta_0 (R_i - c) + \gamma_0 T_i (R_i - c) + u_i$
  - **Second stage:** $Y_i = \alpha_2 + \lambda \hat{D}_i + \beta_2 (R_i - c) + \gamma_2 T_i (R_i - c) + \varepsilon_i$
- **Whose effect is $\lambda$? (LATE vs. TOT)**
  - **Compliers** (switch treatment when crossing $c$) drive the estimate; **always-takers** and **never-takers** behave the same on both sides and add nothing to the jump.
  - Fuzzy RD is **doubly local**: (1) people *near the cutoff*, and (2) *compliers* only.
  - Requires **monotonicity** (no defiers). **LATE = TOT** *only* if there are **no always-takers** (nobody ineligible gets treated).
- **Relevance & weak instruments:** If $\phi$ is tiny, you divide by near-zero and noise explodes. Check the first-stage $F$-statistic on $T_i$ (rule of thumb: $F > 10$).
- **Bottom line:** Fuzziness is **not** a flaw. Non-compliance changes *how* you estimate (IV vs. OLS) and *who* you estimate for (compliers)—it does not break the identifying assumption.

---

## 4. Threats & Diagnostic Checks

### Four threats (first 3 ruin sharp *and* fuzzy; #4 is fuzzy-only)
1. **Another policy shares the cutoff** *(violates exclusion)*: You estimate the *bundle*, not one policy (like giving five medicines at once). Only institutional knowledge reveals this.
2. **Manipulation of the running variable** *(violates independence)*: People influence $R_i$ to pick their side—the #1 design killer. Assess via **incentive**, **precision** (can they target *just* past $c$?), and **timing** (known in advance?). Can be *legal* too: **Eggers et al. (2018)** find bunching above French, Italian, and German municipal population thresholds (e.g., annexations, housing, cheap land by more entrepreneurial mayors).
3. **Another determinant of $Y_i$ jumps at $c$** *(exclusion / independence)*: Unrelated sudden shift at $c$ (e.g., turning 30 changes behaviour independently of a policy at 30).
4. **Eligibility itself changes behaviour** *(fuzzy only; violates exclusion)*: E.g., winning a scholarship and turning it down still boosts confidence and earnings. Cannot arise in sharp RD because everyone eligible is treated.

### Key distinction: non-compliance vs. manipulation

| Dimension | Non-compliance | Manipulation |
|---|---|---|
| What was bent? | **Treatment status** ($D_i$) | **Running variable** ($R_i$) |
| Example | Scores 66, gets scholarship on appeal | Actually 69, pushes score to 70 |
| Selection type | Selection into *treatment* | Selection into *assignment* |
| Is side of cutoff still luck? | Yes | **No** |
| Fix | Use **fuzzy RD** (IV) | **RD fails** (IV cannot rescue a corrupted instrument) |

### Diagnostic checks (support the assumption; none *proves* it)

| Check | What it tests | What it misses |
|---|---|---|
| **Density test (McCrary 2008)** | Formal test for a jump (**bunching**) in the count/density of $R_i$ at $c$. You *want* no jump. | Two-way manipulation that cancels out; other policies. |
| **Baseline covariates** | RD version of a balance table: run RD on pre-determined observables (e.g., parental income). Want zero jump. | Unobserved differences (e.g., motivation). |
| **Placebo cutoffs** | Run RD at a fake cutoff (use **one side only** so the real jump at $c$ doesn't leak in). Want ~0, insignificant. | Other shocks happening at the *true* cutoff. |
| **Placebo time / place** | Test the true cutoff in years/regions without the policy. | Another policy starting at the same moment. |
| **Institutional rules** | Check laws/rules for other policies sharing $c$. | Informal or unrecorded rules. |

- **If the density test clearly fails:** Controlling for covariates only adjusts for observables; changing the window doesn't undo sorting; dropping units at $c$ (**donut RD**) creates selection bias and throws away the best data (useful only as a *robustness check* when manipulation is *not* clearly present).

---

## 5. Estimation: Functional Form, Bandwidth & Inference

- **Why shape matters:** If a smooth curve rises sharply then flattens with *no* true effect, forcing a straight line overshoots at $c$ and **turns curvature into a fake jump**.
- **Parametric / higher-order polynomials (old approach — avoid):** Fits $x + x^2 + \dots + x^p$ over wide data. **Gelman & Imbens (2019)** show they are fragile at the boundary (the *only* place RD cares about): like bending a flexible gym bar in the middle, the ends swing wildly. Estimates depend heavily on distant data and shift across polynomial orders, generating spurious significance.
- **Non-parametric / local linear (modern standard):** Fit a **straight line ($p=1$)** on each side inside a narrow window around $c$ (quadratic $p=2$ as a robustness check). Because any smooth curve looks linear when zoomed in, this avoids global shape assumptions.
- **Three choices in non-parametric RD:**
  1. **Order:** Linear ($p=1$) default; quadratic ($p=2$) for robustness.
  2. **Bandwidth ($h$):** Window $[c-h, c+h]$.
     - **Wider $h$:** More observations $\Rightarrow$ lower variance, **higher bias** (straight line fits curvature worse—*not* because people are "less comparable").
     - **Narrower $h$:** Less bias, **higher variance**.
     - **Data-driven MSE optimal $h^*$:** Minimises $\text{MSE}(\hat\tau_{RD}) = \text{Bias}^2(\hat\tau_{RD}) + \text{Variance}(\hat\tau_{RD})$. Sharper curvature $\Rightarrow$ narrower $h^*$; nearly linear $\Rightarrow$ wider $h^*$.
  3. **Kernel (weights inside $h$):** **Triangular** (linear decay to 0 at edges; most popular), **Epanechnikov** (quadratic decay), **Uniform** (equal weight; safer if units right at $c$ look odd). Results are rarely sensitive to kernel choice.
- **Don't be a "bandwidth slave" (Sturm):** Always inspect the graph—with low curvature, MSE algorithms can pick overly huge windows. Show sensitivity across multiple windows, and **keep $h$ fixed across subsample checks** so you don't confound sample changes with window changes.
- **Bins $\neq$ bandwidth:** Binned dots in RD plots are purely visual summaries (wide bins hide kinks; narrow bins look noisy). Regressions use individual observations.
- **Standard errors:** Precision depends on data **near $c$** (not total $N$); fuzzy RD scales up noise when dividing by $\phi$; cluster when units appear repeatedly ([[PP419_T6_Non-Standard-Standard-Errors]]).

---

## 6. Two Capstone Empirical Papers

| Feature | *The Elite Illusion* — Abdulkadiroğlu, Angrist & Pathak (2014) | *Going NUTS* — Becker, Egger & von Ehrlich (2010) |
|---|---|---|
| **Question** | Do better **peers** at Boston Latin School (BLS) raise maths scores? | Do EU **Objective 1** funds raise regional growth & employment? |
| **Units / Running var** | 7th-grade BLS applicants; entrance exam score relative to cutoff | 674 obs. (NUTS2 regions, 3 periods); GDP/capita vs. EU average (3-yr average) |
| **Cutoff / Treated side** | Exam cutoff; **above** | **Strictly below 75%** of EU average *(note: not $\le 75\%$)* |
| **Why fuzzy?** | Refusals (~0 to >90% enrolment jump; practically no always-takers) | ~7% overall: **35** too rich but funded (deals) + **11** poor but unfunded (data delays) |
| **Instrument $\to$ Treatment** | Above cutoff $\to$ **peer quality** (classmates' 4th-grade maths) | Below 75% $\to$ actually receiving Objective 1 funds |
| **Result** | Peers jump (~0.75 SD, my reading of Fig. 4.8), own maths **~0** $\Rightarrow$ zero peer effect on maths | GDP/capita growth **+1.6 pp/yr** (SE 0.004); employment **+0.004** (SE 0.004, ns; *not* 0.04) |
| **Core RD lessons** | **Exclusion violation bias direction:** BLS also has better teachers $\Rightarrow$ estimate is biased *upward*, yet still zero $\Rightarrow$ strengthens conclusion (unless big-fish-little-pond lowers scores). Scope caveat: high-achieving margin, maths only, grades 7–8. | **Functional form:** 5th-order poly moves 3rd/4th/5th = **0.007 / 0.013 / 0.016**; narrow windows (60–90, 65–85, 70–80%) settle at **0.008–0.011**. **First stage near $c$:** 7% overall flatters the design—exceptions cluster near 75%. **Spillovers:** dropping neighbours (150/200 km) keeps ~0.015; neighbour dummy gives 0.012–0.013 + positive spillover (0.005–0.007) and makes employment significant (0.007–0.009). **Economics:** GDP/cap up + jobs flat = productivity (good), vs. relocation (zero-sum), though capital could still relocate. **€1.20/€1 caveat:** extrapolates beyond $c$, uses 1.6 pp, can't reject €1.00. |

- **Notation & source caveats:** In *Going NUTS*, $\rho$ is the **treatment effect** and $\zeta$ is the **first stage** (whereas in §3 above, $\rho$ is the *reduced form*). *Mastering 'Metrics* ch. 4 is not in the project files—BLS relies on what the slides reproduce.
- **What a modern referee would demand for *Going NUTS*:** McCrary density test (absent in 2010), local linear estimates with MSE bandwidth, covariate checks *with SEs* (especially pre-period growth), explicit first stage near 75%, and proof no other EU policy shares 75%.

---

## 7. Exam Toolkit: How to Judge an RD & Common Pitfalls

### Designing or critiquing an RD (use this order)
- **Step 1 — Set up the design:** Name $R_i$, cutoff $c$, treated side (above vs. below), outcome $Y_i$, and whether compliance is **sharp** or **fuzzy**.
- **Step 2 — Write the estimator:** Include $(R_i - c)$ and allow separate slopes $\gamma$ on each side. If fuzzy, distinguish eligibility ($T_i$, $= Z_i$ in IV texts) from treatment ($D_i$) and state what instruments what.
- **Step 3 — Judge credibility ("Is the comparison fair?"):** State the continuity assumption *in context*, pick the **single most plausible threat** (usually manipulation or a shared cutoff), and match it to its specific check (McCrary, covariates, one-sided placebo, institutional rules). If a threat seems likely, **work out the direction of bias** and whether it strengthens or weakens the author's conclusion.
- **Step 4 — Judge measurement ("Is the jump measured well?"):** Watch for high-order polynomials on wide data, missing bandwidth sensitivity, weak first stage *near $c$* (not just overall compliance), and non-clustered SEs on repeated units.
- **Step 5 — Judge scope ("Does it answer the question?"):** State who the estimate applies to (near $c$, and *compliers* if fuzzy) and whether that matches the policy claim—don't treat "local" as an automatic flaw.

### Sharp vs. Fuzzy at a glance

| Feature | Sharp RD | Fuzzy RD |
|---|---|---|
| Jump in $P(D_i=1)$ at $c$ | From $0$ to $1$ ($\phi = 1$) | Less than $1$ ($0 < \phi < 1$) |
| Estimator | OLS with $(R_i-c)$ and slope interaction | 2SLS / IV with $T_i$ instrumenting $D_i$ ($\lambda = \rho/\phi$) |
| Estimand | Local ATE at $c$ | **Local ITT** ($\rho$, reduced form) or **LATE** ($\lambda$, compliers at $c$; = TOT only with *no always-takers*) |
| Unique threat | — | Eligibility itself changes behaviour (exclusion violation) |
| Precision | Uses observations near $c$ | Noisier (dividing by $\phi < 1$ scales up SEs) |

### High-yield precision traps (easy marks to keep)
- **Wider bandwidth bias:** The formal MSE cost of widening $h$ is that **a straight line fits curvature worse**—not simply that distant people are "less comparable".
- **Overall vs. local compliance:** A low overall exception rate can hide heavy non-compliance right near $c$ (as in *Going NUTS*); always ask for the **first stage near $c$**.
- **Units & wording:** Say **"percentage points"**, not "per cent", for growth-rate jumps (e.g., +1.6 pp in *Going NUTS*). Say **"supports"**, never "proves", for density, covariate, and placebo checks.

> **Related notes:** [[Topic-02_Experiments_Active-Recall]] (ITT/TOT/LATE) · [[PP419_T3_Difference-in-Differences]] (checks don't prove assumptions) · [[PP419_T4_Synthetic-Controls]] (placebos as credibility check vs. p-value) · [[PP419_T6_Non-Standard-Standard-Errors]] (clustering).
