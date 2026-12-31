---
course: PP419
topic: 3
title: "Difference-in-Differences — Condensed Note"
type: condensed-note
tags:
  - pp419
  - difference-in-differences
  - event-studies
  - parallel-trends
  - ddd
  - condensed-notes
aliases:
  - "PP419 T3 Condensed"
  - "Topic 3 DiD One-Pager"
---

# PP419 Topic 3: Difference-in-Differences (Condensed)

> **Full note:** [[PP419_T3_Difference-in-Differences]] · **Hub:** [[PP419 T03 - Difference-in-Differences]]
> **Big picture:** When randomisation is impossible, DiD compares how treated and control groups *change* over time (**1**). It works only under **parallel trends** plus no anticipation and no contamination (**2**). Pre-trends, matching, and DDD help address specific threats (**3–4**). **Redding & Sturm (2008)** is the capstone (**5**). Staggered timing breaks TWFE when effects are heterogeneous, and serial correlation breaks unclustered SEs (**6**).

---

## 1. Core Idea, Estimand & Equivalence

- **Why naive comparisons fail:** *Before–after* (treated only) mixes treatment with common time trends. *After-only* (treated vs. control) mixes treatment with pre-existing level differences (can flip sign).
- **What the two differences remove:**
  - *First difference (post − pre, within group):* removes time-invariant unit traits.
  - *Second difference (treated change − control change):* removes time-varying shocks hitting both groups equally.
  - *What survives:* anything that **changes over time AND differs across groups** (the effect *plus* any confounder with that pattern).
- **Estimand:** $\text{TOT} = E[Y_{1,post} - Y_{0,post}\mid T=1]$—average effect on *actually treated* units in post-treatment periods.
- **2×2 calculation & regression:**
$$\hat\beta_{DD} = (\bar y_t^{Post} - \bar y_t^{Pre}) - (\bar y_c^{Post} - \bar y_c^{Pre}), \qquad Y_{it} = \beta_0 + \beta_1 T_i + \beta_2 A_t + \beta_3(T_i \times A_t) + u_{it}$$
  - $\beta_0$ = control/pre mean; $\beta_1$ = pre-treatment level gap (non-zero is fine); $\beta_2$ = control change (counterfactual); **$\beta_3$ = DiD estimate**. Regression adds SEs, multi-period dynamics, and controls.
- **TWFE equivalence:** $Y_{it} = \alpha_i + \delta_t + \gamma D_{it} + u_{it}$ gives the **exact same point estimate** as 2×2 means, dummy regression, or time dummies—*provided*: (1) balanced panel, (2) no extra controls, (3) common treatment timing. Only SEs change (FE shrinks residuals but eats df). Unchanged $\hat\gamma$ does **not** mean FE removed bias or made parallel trends more plausible.

---

## 2. Identifying Assumptions & Functional Form

$$\text{DiD} = \text{TOT} + \underbrace{E[Y_{0,post}-Y_{0,pre}\mid T=1] - E[Y_{0,post}-Y_{0,pre}\mid T=0]}_{\text{bias}}$$

1. **No anticipation:** Treated pre-period reflects untreated $Y_{0,pre}$. If behaviour shifts near announcement (e.g., buying homes near a planned line), date treatment from announcement.
2. **No contamination (SUTVA):** Control post-period reflects untreated $Y_{0,post}$.
3. **Parallel trends (PT):** Without treatment, treated would have *changed* by the same amount as controls. It is a **counterfactual** about the *post* period, about **changes (not levels)**, and controls need **not** be flat.
- **What breaks PT vs. doesn't:** Fixed group gaps = fine. Common shocks hitting both equally = fine. **Time-varying AND group-differing** (including a common shock with *uneven* impact, e.g., coal decline) = breaks PT.
  - *Template to name a violation:* say **what** changed, **when**, and **why it hit one group more**.
- **Functional form matters:** PT in levels $\neq$ PT in logs or growth rates. E.g., youth unemployment 30%→20% vs. older 10%→5%: in pp, DiD $= -5$ (youth gained *more*); in logs, $\ln(20/30)-\ln(5/10) = +0.29$ (youth gained *less*). With growth rates, PT means the *gap in growth rates* would have stayed constant.

---

## 3. Pre-Trends, Event Studies, Shocks & Matching

- **Pre-trends & event studies:** Plot group averages or run $Y_{it} = \alpha_i + \delta_t + \sum_{k\neq -1}\gamma_k(T_i \times 1[\text{period}_t=k]) + u_{it}$ ($k=-1$ omitted base = 0, no CI).
  - Pre-trends are close to *necessary* but **never sufficient**—they miss new shocks arriving at treatment. Say pre-trends **"support"** PT, never "prove" or "satisfy".
  - *Cautions:* (1) visual "beauty contest"; (2) **insignificant $\neq$ zero** (low power hides big trends—check CIs); (3) **base period matters** (picking one unusual pre-period shifts every coefficient).
  - *Placebos:* Test fake place (**exclude truly treated units**!) or fake date (pre-data only). Want ~0, insignificant.
- **Signing bias from concurrent shocks:** *(Hits treated more + raises $Y$ $\to$ too high; hits treated more + lowers $Y$ $\to$ too low; flip signs for shocks hitting controls more.)* Always state effect on **magnitude** (*overstated/understated*), not just "goes up". For growth rates, bombed cities start smaller so rebuilding creates a *higher* growth rate.
- **Matching + DiD:** Matching sits "in the machine room" purely to *pick controls* (e.g., Euclidean distance $\sum_k (X_{ik}-X_{jk})^2$ on scaled **pre-treatment** characteristics); **DiD identifies the effect** (unobserved *fixed* gaps still difference out). **Never match or control on post-treatment variables** (bad controls). Propensity scores make no sense when treatment is fixed by geography. Safer control option: **pre-treatment characteristic × time dummies** (absorbs one confounder without bad-control bias, though costly in df).

---

## 4. Triple Differences (DDD) & Spillovers

- **DDD ("repair shop" for DiD):** If an unaffected subgroup in the same treated area experienced the confounder *but not* the treatment:
$$\text{DDD} = \text{DiD}_{\text{affected subgroup}} - \text{DiD}_{\text{unaffected subgroup}}$$
  - *Two assumptions:* (1) **treatment affects only one subgroup**; (2) **confounder affects both equally** (parallel trends in *gaps*).
  - *Stacked regression* (e.g., nursing tuition fee cut + new campuses in 2016: $P=1$ treated province, $A=1$ after, $N=1$ nursing): $Y = \beta_0 + \beta_1 P + \beta_2 A + \beta_3 N + \beta_4(P\times A) + \beta_5(P\times N) + \beta_6(A\times N) + \beta_7(P\times A\times N) + u$. $\beta_4$ = confounder/campuses (non-nursing DiD); **$\beta_7$ = DDD** (fee cut). **Must include all 3 singles and 3 pairs**—omitting a lower-order term pushes it directly into $\beta_7$.
  - *Units matter:* Equal % rise is often more plausible than equal headcount if groups differ in size.
- **Confounded $\neq$ Contaminated (spillovers):**
  - *Confounded:* something *other than treatment* differs across groups (PT fails).
  - *Contaminated:* *treatment itself* reaches controls. In a tram-street model ($g$ trend, $a$ own effect, $s$ spillover): $\text{DiD} = (g+a)-(g+s) = a-s$, while total effect is $a+s$.
    - **Relocation ($s<0$):** DiD is **too big** vs. total (double-counts movers).
    - **Leakage ($s>0$):** DiD is **too small** vs. total (subtracts neighbour's gain).
  - *Fixes:* drop nearby controls, estimate by distance rings, label effect *relative*, or use larger units (cities/regions) to internalise relocation.

---

## 5. Capstone Case: Redding & Sturm (2008), *AER*

- **Question & mechanism:** Do places prosper from market access? German division cut West German border cities off from the East → lost customers/goods → lower real wages → workers migrate west → cheaper housing restores real-wage equilibrium, leaving border cities **permanently smaller**. Two predictions: (1) border cities shrink relatively; (2) **small cities shrink more** (smaller internal market).
- **Design:** **119 West German cities** (20 treated $<75$ km from border, 99 control), **7 growth periods** (1919–25, 1925–33, 1933–39; 1950–60, 1960–70, 1970–80, 1980–88) = **833 obs**. Outcome: annualised population growth (`%`/yr). Sample rule: $>20{,}000$ in **1919** (pre-treatment, avoiding survivor bias). Dropped: 1939–50 (war), West Berlin, 3 Saarland cities. Clustered SEs by city.
- **Regression:** $gpop_{it} = \beta_0 + \beta_1 B_i + \beta_2(B_i \times D_t) + \delta_t + u_{it}$ ($\delta_t$ absorbs $D_t$).
- **Headline results:**
  - Border × division: **−0.746 pp/yr** (SE 0.182, 1%); pre-war border gap: **0.129** (SE 0.139, $t \approx 0.93$).
  - By decade: **−1.249** (1950–60), **−0.699** (1960–70), **−0.640** (1970–80), **−0.397** (1980–88). *(Common timing → exact mean = −0.746!)*
  - By distance: 0–25 km **−0.702**, 25–50 km **−0.783**, 50–75 km **−0.620**, 75–100 km **+0.399 (ns)**—effect vanishes past 75 km; 0–25 km slightly muted by heavy border subsidies (**lower bound**).
  - By size: **small −1.097** (1%) vs. **large −0.384** (ns)—matches theory.
- **Five rival explanations checked:**
  1. *Industrial structure:* 1-to-1 matching on 1939 traits (28 sectors **−0.888**; + controls 100–175 km **−0.782**).
  2. *War destruction:* rubble/head × year (**−0.737**); dwellings destroyed × year (**−0.656**, ~12% smaller).
  3. *Refugees:* 1961 share × year (**−0.678**)—border had +5 pp more refugees, which slowed 1950s growth (−0.056), making baseline slightly too negative.
  4. *Western integration:* <75 km of *western* border × division = **0.032 (ns)**; timing also wrong (effect largest in 1950s).
  5. *Fear of war (unobserved):* city size (wars hit *big* cities, data show *small* lost most), massive retaliation doctrine, 1954 polls (only 3% cited fear), Fulda Gap check, and East Germany check (≈0). *(Course's under-65 vs. over-65 pensioner DDD fails because retirees also suffer closures/house prices and may fear war more.)*
- **Reunification (1990):** Border cities grew **0.477 pp/yr slower *during division* (1950–88) than after reunification (1992–2002)** (SE 0.156, 1%)—a **partial recovery** (vs. 1980–88 only: −0.127, ns). Smaller rebound because East was poorer/smaller, subsidies ended by 1994, and business links take time.
- **Key caveats:** Pre-war sub-periods move around (using *only* 1933–39 as base overstates damage and ruins pre-trends); only 20 treated cities; estimate is **relative** (controls also lost East access + gained migrants → calibration in [[PP419_T7_Calibration]] handles aggregate effect).

---

## 6. Staggered Adoption & Standard Errors

- **Staggered treatment + heterogeneous effects = biased TWFE, *even if PT holds*:**
  - *Dynamic event study:* $Y_{it} = \alpha_i + \delta_t + \sum_{k\neq -1}\gamma_k 1[\text{rel. time}_{it}=k] + u_{it}$. **Keep calendar-year dummies $\delta_t$**—otherwise a macro shock (e.g., 1980 recession) hits different $k$s for different cohorts and masquerades as dynamics/pre-trends.
  - **Forbidden comparison:** TWFE uses **already-treated units as controls** for late adopters (worst in **static** event studies, though also affects dynamic ones). If the earlier effect is *still growing*, subtracting it makes the estimate too small—and can **flip the sign** (e.g., true effects 1, 4, 1 [ATT = 2] yield OLS **−0.5**). Constant effects over time avoid sign flips (though cross-unit heterogeneity still gives odd weights).
  - **Remedy:** Imputation/robust estimators (**Borusyak, Jaravel & Spiess 2024**)—fit unit/time FEs on *untreated* obs only. They remove forbidden comparisons; they do **not** relax PT. Slides note **"the jury is still out"** on how much they differ empirically (Sturm still views plain OLS on staggered designs as wrong). *Common timing (like Redding & Sturm) has no already-treated controls, so TWFE is safe on this point.*
- **Serial correlation & clustering (Bertrand, Duflo & Mullainathan 2004):** Long panels + serially correlated outcomes + rarely changing $D_{it}$ cause unclustered SEs to reject fake US state laws **up to 45%** of the time at the 5% level.
  - **Fix:** Cluster by unit (allows arbitrary within-unit correlation + heteroskedasticity; needs **~50 clusters** and independence across clusters). Go higher (e.g., borough) only if shared shocks are likely *and* ~50 clusters remain.
  - **Few treated clusters (Conley & Taber 2011):** With 1 treated + 49 controls, clustered SEs are **biased downward** badly → move to [[PP419_T4_Synthetic-Controls]].

---

## 7. Exam Toolkit: How to Judge a DiD & Common Pitfalls

- **Fast critique order:** (1) Question, estimand (TOT), groups & start date; (2) equation + define DiD coef; (3) PT *in setting's words* + single biggest violation (what, when, why uneven + magnitude bias direction); (4) evidence aimed at that threat (pre-trends, matching, × time dummies, placebos, DDD); (5) anticipation & contamination; (6) common vs. staggered timing + clustering (~50 clusters, # treated); (7) verdict *with "because"*.
- **Wording & precision traps:**
  - Say pre-trends **"support"** PT (never "prove"/"satisfy"); say **"0.75 percentage points per year lower"** (never "0.75%"); say **"relative to controls"** (never aggregate effect without checking spillovers).
  - Reserve **"contaminated"** for treatment reaching controls—not general confounding.
  - Poor controls **bias**, they don't "dilute". "National shock so FE absorbs it" works *only* if impact is equal across all groups.
  - Never drop calendar-year dummies $\delta_t$ when using relative-time dummies.
- **Related notes:** [[PP419_T1_Causal-Inference]] · [[PP419_T2_Experiments]] · [[PP419_T4_Synthetic-Controls]] · [[PP419_T5_Regression-Discontinuity]] · [[PP419_T6_Non-Standard-Standard-Errors]] · [[PP419_T7_Calibration]] · [[PP419_T3_Exam-Bank]].
