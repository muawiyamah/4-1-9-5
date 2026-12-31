---
course: PP419
topic: 4
title: "Synthetic Controls — Condensed Note"
type: condensed-note
tags:
  - pp419
  - synthetic-control
  - diff-in-diff
  - placebo-inference
  - condensed-notes
aliases:
  - "PP419 T4 Condensed"
  - "Topic 4 Synthetic Controls One-Pager"
---

# PP419 Topic 4: Synthetic Controls (Condensed)

> **Full note:** [[PP419_T4_Synthetic-Controls]] · **Hub:** [[PP419 T04 - Synthetic Controls]]
> **Big picture:** When a policy hits **one unit** and no single comparison is good enough, **build** a counterfactual as a weighted average of untreated **donors** (**1–2**). Choose donor weights ($W$) to match predictors weighted by importance ($V$) (**3**), check the pre-treatment fit and overfitting (**4**), and run **in-space placebos** because clustered SEs fail with one treated unit (**5**). Apply to California Prop 99 and West German reunification (**6**).

---

## 1. Core Idea & Identifying Assumption

- **When to reach for it:** One treated unit (or a few analysed separately), similar untreated units, **many pre-treatment periods**, and an effect large relative to normal noise. First used by Abadie & Gardeazabal (2003, Basque conflict); popularised by ADH (2010, California).
- **Why simpler approaches fail:** *Before–after* mixes policy with existing trends. *One comparison unit* (e.g., West Germany vs. Austria) is imprecise and open to cherry-picking. *DiD vs. all untreated* often has diverging pre-trends—and clustered SEs fail with 1 treated unit.
- **Estimand & identifying assumption:** Estimates **TOT** for **one** unit, period by period—which makes **external validity especially weak** (one place, one period, often an unusual event): $\alpha_{1t} = Y_{1t}(1) - Y_{1t}(0)$, via $\hat\alpha_{1t} = Y_{1t} - \sum_{j=2}^{J+1} w_j^* Y_{jt}$ ($w_j^*$ **frozen** from pre-treatment data). Assumes:
$$Y_{1t}(0) \approx \sum_{j=2}^{J+1} w_j^* Y_{jt} \quad \text{for } t > T_0$$
  *(About post-treatment years, so never directly testable.)*
- **Bridge from DiD:** Synthetic control is DiD with a *constructed* control group. Key difference: **DiD subtracts permanent level gaps; SC subtracts nothing**—so SC must match both **level and path** pre-treatment.

---

## 2. Donor Pool Cleaning (Most Important Judgement)

- **Four exclusion rules** (ADH 2015; "donor pool cleaning"):
  1. Units receiving the same or a similar treatment.
  2. Units affected indirectly (**spillovers**, e.g., disrupted trade neighbours).
  3. Units with big idiosyncratic shocks during the study period.
  4. Units very different from the treated unit (can match by fluke, diverge later).
- **Pool-size trade-off:** More donors = easier match + more placebos, *but* higher overfitting risk and less comparable units. Quality comes first.
- **Stay inside one country when possible:** Because SC subtracts no permanent gaps, cross-border institutional differences are harder to match (CA uses US states, not Canadian provinces).

---

## 3. Weights: $W$ (Donors) vs. $V$ (Predictors)

$$\min_W \; \sum_{m=1}^{k} v_m \left(X_{1m} - X_{0m}W\right)^2 \quad \text{s.t. } w_j \ge 0, \;\; \sum_{j=2}^{J+1} w_j = 1$$

- **$W$ (donor weights) — "who is in the SC?":**
  - Constraints force a **genuine average** inside the donors' **convex hull**. If the treated unit lies outside (e.g., West Germany had lowest inflation: 2.6 vs. 3.5 synthetic), a pre-treatment gap remains.
  - **Why no negative weights?** Regression allows weights $<0$ or $>1$, which is hidden **extrapolation** outside the data (ADH 2015 show implied regression weights for WG include Greece −0.09, Portugal −0.08, Italy −0.05, Spain −0.01). SC makes poor fit **visible**.
  - **Interpolation bias:** Being inside the hull isn't enough if donors are far apart and the relationship is curved—keep only *similar* donors.
  - **Extreme treated unit (e.g., Luxembourg):** Switch from *levels* to **growth rates** (easier to match, but stronger assumption that units of different sizes grow alike).
  - **Sparsity:** Typically only a handful of donors get positive weight (5 in both CA and WG), giving transparency.
- **$V$ (predictor weights) — "what does similar mean?":**
  - Helper weights that affect the result *only through $W$*—changing $V$ can even flip the sign of the estimate.
  - **Predictors:** Choose variables with economic justification predicting the *future path* (no statistical test picks them). **Past outcomes** are legitimate pre-treatment predictors and capture unobserved drivers (valid only with a **long** pre-period).
  - **Nested optimisation (two meanings of "fit"):** *Inner step:* given $V$, choose $W$ to minimise **characteristic ($X$)** mismatch. *Outer step:* choose $V$ whose $W$ minimises **outcome ($Y$) path** mismatch (measured by **RMSPE**).
  - **Three ways to set $V$:** (1) equal/manual (standardise scales first; good check); (2) minimise full pre-treatment RMSPE (ADH 2010); (3) **cross-validation** (ADH 2015: train $W$ on 1971–80, pick $V$ minimising validation RMSPE on **1981–90**, then re-estimate $W$ on 1981–90).
- **Non-uniqueness:** Neither $W$ nor $V$ need be unique if multiple mixes fit equally well.

---

## 4. Pre-Treatment Fit, Overfitting & Robustness

- **Why level fit matters:** If synthetic is 3 below pre-treatment and 10 below post-treatment, SC reports **10** (DiD would report 7).
- **Persuasive vs. mechanical fit:** Long co-movement (~20–30 yrs) is persuasive, *but* unlike DiD the algorithm **chose weights to create the fit**.
- **Overfitting:** Enough donors + predictors match noise as well as signal; noise doesn't repeat post-treatment. Worse with short pre-periods, large dissimilar pools, or too many past outcomes/irrelevant predictors. Mitigated by: long pre-period, clean donors, cross-validation, and **in-time placebos**.
- **Standard robustness checks:**
  - **In-time placebo:** Fake treatment *earlier* on the real treated unit (e.g., WG in 1975). Directly tests out-of-sample overfitting—gives **no p-value**.
  - **Predictor balance table:** No formal balance test (1 vs. 1), and balance is *constructed* rather than random.
  - **Leave-one-out:** Re-estimate dropping each positively weighted donor one at a time.
  - **Fewer donors:** Check top 4, 3, 2, 1 donors (simplicity vs. fit).
- **Don't use SC** if pre-treatment fit is poor or pre-period is short.

---

## 5. Inference: Why Clustered SEs Fail & Placebos

- **Clustered SEs fail with 1 treated unit:** Biased **downward** badly (Conley & Taber 2011)—adding more *control* units does **not** fix it. SC has no analytical SE formula and **does not produce a confidence interval** (report a placebo p-value).
- **In-space placebo (fake *unit*):** Rerun SC on every untreated donor pretending it was treated at the true date.
  - **Spaghetti graph:** Plots all gaps together. Dropping poorly fitted placebos (e.g., pre-MSPE $> 2\times$ CA's leaves 19 → CA 1/20 = 5%) uses an *arbitrary* cutoff.
  - **RMSPE ratio (avoids dropping donors):** $\text{ratio} = \text{RMSPE}_{post} / \text{RMSPE}_{pre}$. Poorly fitted placebos have large errors in *both* periods → modest ratio.
  - **Exact placebo p-value:**
$$p = \frac{\#\{\text{units with ratio} \ge \text{treated unit's ratio (incl. itself)}\}}{J+1}$$
  - *Meaning:* Probability of a ratio at least this large if one unit were relabelled treated at random (**not** probability the effect is zero).
  - **Floor:** Cannot fall below **$1/(J+1)$** (applies *only* if treated ranks 1st!). Need $J \ge 19$ for 5%, $J \ge 99$ for 1%. With WG ($J=16$), min $p = 1/17 \approx 0.059$.

| | In-space placebo | In-time placebo |
|---|---|---|
| What is faked? | Which **unit** is treated | **When** treatment occurs |
| Tests | Noise vs. untreated donors | Overfitting / prediction |
| Gives p-value? | **Yes** | **No** |
| Rules out concurrent shock? | **No** | **No** |

- **Threats to flag:** Concurrent shocks hitting treated unit differently; **spillovers** (*always state channel, sign of spillover, sign of bias*—same sign as true effect = **understated**, opposite sign = **overstated**; $\hat\alpha = \alpha - \sum_j w_j s_j$); **anticipation** (date from announcement, e.g., Wall fell Nov 1989 vs. Oct 1990 reunification); long horizons (donors drift/get treated); **researcher discretion** (sample, donors, predictors, $V$ chosen ex post).

---

## 6. Two Capstone Empirical Cases

| Feature | California Prop 99 — ADH (2010) | West Germany Reunification — ADH (2015) |
|---|---|---|
| **Treatment & period** | **1989**: +25¢/pack tax + campaigns + ~140 local clean-air rules (bundle); 1970–2000 | **1990**: reunification (WG ~3× East GDP/cap); 1960–2003 |
| **Outcome** | Annual cigarette **sales**/person (tax records; sales $\neq$ smoking) | GDP/capita, PPP US\$ *(printed paper: 2002 \$; current \$ `[outside]` erratum)* |
| **Donor pool** | **38 US states** (dropped 4 own programmes + 7 big tax rises $\ge$50¢ + DC) | **16 OECD countries** (dropped LU, IS, TR, CA, FI, SE, IE) |
| **Predictors / $V$** | 7 (log GDP/cap, age 15–24, price, beer, sales 1975/80/88); min pre-RMSPE | 6 (CV 1971–80 $\to$ 1981–90): GDP **0.442**, inv. **0.245**, trade **0.134**, school **0.107**, inflation **0.072**, industry **0.001** |
| **Donor weights ($W$)** | UT **0.334**, NV **0.234**, MT **0.199**, CO **0.164**, CT **0.069** | AT **0.42**, US **0.22**, JP **0.16**, CH **0.11**, NL **0.09** |
| **Pre-treatment fit** | 1988 sales: CA **90.1**, synth **91.6**, avg control **114.2** *(log GDP gap: 10.08 vs. 9.86, low $V$)* | 30 yrs nearly identical. Table 2 (pop-weighted OECD): GDP **15,809** / **15,802** / **15,038** *(`[outside]` erratum; printed PDF: 8,021.1)*; inflation **2.6** / **3.5** / **5.7** *(`[outside]` erratum; printed PDF: 7.4; outside hull)* |
| **Effect** | After 10 yrs: **~24 fewer packs/person/yr** (~27% of 1988; paper avg 1989–2000 ~20) | 1990–2003 avg: **~\$1,600/yr** (~8% of 1990, nominal caveat); **2003: synth ~12% above actual** (~11% loss vs. counterfactual) |
| **Inference & checks** | Pre-MSPE $\le 2\times$: **1/20 = 5%**. Ratio ~130 `[outside]`: **1/39 ≈ 2.6%**. *Spillover:* NV (23% wt) cross-border buying $\to$ fall **overstated**. | In-time (1975): flat. Ratio ~16: **1/17 ≈ 0.059** (floor!). Leave-one-out w/o US drops to **~\$630/yr (7% in 2003)**. *Spillover:* AT+CH+NL = **62% wt**; Bundesbank hike slows neighbours $\to$ damage **understated**. |
| **Key caveats** | Bundle treatment; stops in 2000 (other states adopt policies); cross-border sales. | Mechanisms: rates, taxes, diverted investment, migration. 12% is ~2× 2008 crisis (thinly discussed); stops in 2003 while gap still grows. |

---

## 7. Exam Toolkit: How to Write, Compare & Common Traps

- **SC vs. DiD vs. Matching + DiD:** *DiD* = several treated, equal weights, permanent gaps differenced out, clustered SEs. *Matching + DiD* = several treated, 1 closest match each, permanent gaps differenced out, clustered SEs. *SC* = 1 treated, weighted avg ($w_j\ge 0$, $\sum w_j=1$), **must match level**, placebo p-value. (With 1 donor weighted 1, SC uses the same comparison unit as 1-to-1 DiD, but **still does not subtract the level gap**; all equal = DiD average.)
- **Writing an SC implementation answer:** (1) Why SC suits (1 treated, no good single match); (2) donor pool (name units, exclusions & why); (3) 2–3 predictors with reasons + past outcomes; (4) explain $W$ and $V$ in words; (5) post-treatment gap (comment in order: pre-fit $\to$ separation $\to$ evolution $\to$ units & % base); (6) assumption + biggest threat; (7) in-space placebos & p-value.
- **High-yield exam traps:**
  - Never confuse **$W$ (donors)** with **$V$ (predictors)**.
  - **In-time placebos** give *no p-value*; **$1/(J+1)$** applies *only* if treated ranks 1st.
  - Good pre-fit *supports* (never *proves*) the counterfactual—it is partly mechanical.
  - More control units **never** fix clustered SEs with 1 treated unit.
  - SC estimates **TOT** (for one unit), *not* ATE. Always give **channel + spillover sign + bias direction**.
- **Related notes:** [[PP419_T3_Difference-in-Differences]] · [[PP419_T6_Non-Standard-Standard-Errors]] · [[PP419_T1_Causal-Inference]] · [[PP419_T2_Experiments]] · [[PP419_T5_Regression-Discontinuity]] · [[PP419_T4_Past-Papers]].
