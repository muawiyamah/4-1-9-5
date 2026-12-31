---
course: PP419
topic: 7
title: "Calibration — Condensed Note"
type: condensed-note
tags:
  - pp419
  - calibration
  - cge
  - cobb-douglas
  - leontief
  - ces
  - condensed-notes
aliases:
  - "PP419 T7 Condensed"
  - "Topic 7 Calibration One-Pager"
---

# PP419 Topic 7: Calibration (Condensed)

> **Full note:** [[PP419_T7_Calibration]] · **Hub:** [[PP419 T07 - Calibration]]
> **Big picture:** Write down an economic model, set key parameters from data/literature, choose remaining parameters to reproduce a baseline dataset, then simulate an unobserved policy (**1**). Functional forms (**Cobb-Douglas, Leontief, CES**) silently lock in elasticities and are the exam core (**2**). Three papers show calibration in action: **Lucas (1990)** (**3**), **Redding & Sturm (2008)** (**4**), and **Kehoe & Kehoe (1994a) / NAFTA CGEs** (**5–6**).

---

## 1. The Calibration Recipe & Comparison to Econometrics

- **Four steps:** (1) Choose/build an economic model; (2) set **key structural parameters** (e.g., elasticities) from econometric estimates, direct data averages, or moment matching; (3) choose remaining free parameters so the model reproduces a **baseline dataset** exactly; (4) change a policy parameter and solve for the new counterfactual equilibrium.
- **Calibration vs. structural estimation:** *Calibration* takes key parameters from outside and fits the baseline exactly. *Structural estimation* searches over parameters to bring simulated **moments** as close as possible to data moments (e.g., R&S's 97,336-combination grid).
- **What plays the role of the "identifying assumption"?** (1) The model captures the mechanisms that matter; (2) key parameters are right for this setting; (3) those parameters—and everything unmodelled—stay fixed when policy changes (`[outside]`: the **Lucas critique**).
- **Exact baseline fit proves NOTHING:** Free parameters were chosen to force an exact fit—a bad model fits the baseline equally well. Real evidence comes from **untargeted moments** (data held back from calibration—closest thing to a placebo test) and **sensitivity analysis** `[outside]` (varying key parameters across plausible ranges/CIs, since calibrated results have no default SEs).

| Dimension | Reduced-form design (DiD, RD, RCT) | Calibrated model (CGE / AGE) |
|---|---|---|
| **Question** | What *did* this policy do, to whom? | What *would* this policy do? |
| **Needs** | Comparable past episode + control group | Theory, parameters, one baseline dataset |
| **General equilibrium** | Usually assumed away (no spillovers) | Built in (handles aggregate & welfare effects) |
| **Uncertainty** | Standard errors | None by default; run sensitivity analysis |
| **Typical failure** | Confounding | Answer was assumed in step 1 or 2 |

- **When to calibrate:** Policy hasn't happened yet / no precedent; aggregate economy-wide effects where controls are contaminated (e.g., scaling a DiD to the whole economy); welfare or comparing many policy variants. **Best:** combine both (R&S).

---

## 2. Functional Forms (Exam Core)

| Property | **Leontief** | **Cobb-Douglas** | **CES** `[outside formula]` |
|---|---|---|---|
| **Form** | $\min\left(\frac{x_1}{a_1}, \frac{x_2}{a_2}\right)$ | $x_1^\alpha x_2^{1-\alpha}$ (or $\sum\theta_i\log c_i$) | $\left(\sum_i \theta_i x_i^{\frac{\sigma-1}{\sigma}}\right)^{\frac{\sigma}{\sigma-1}}$ |
| **Substitution elasticity ($\sigma$)** | $0$ | $1$ | $\sigma$ (chosen) |
| **What stays constant?** | **Physical proportions** | **Expenditure shares** | Neither (unless $\sigma=0$ or $1$) |
| **Own-price elasticity** ($s$=share) | $-s$ (between $0$ and $-1$) `[outside]` | **$-1$** | $-[\sigma(1-s)+s]$ `[outside]` |
| **If price rises, share...** | **Rises** | **Unchanged** | Rises if $\sigma<1$; falls if $\sigma>1$ |
| **Calibrate from** | Physical quantities per bundle | Expenditure shares ($p_i x_i / \text{total}$) | Shares **+** outside estimate of $\sigma$ |
| **Trigger words** | "always", "exactly", "no matter the price" | "spends $x\%$ of income", factor payments | "elasticity is not $-1$" |

- **Why Cobb-Douglas exponent = expenditure share:** Consumer FOC gives $p_C C = \alpha I \implies \partial\ln C / \partial\ln p_C = -1$. Producer FOC (competitive markets) gives $rK/Y = \alpha$. Constant shares and unit elasticity are the same fact.
  - **Calibrating $\alpha$ vs. $A$ in $Y = AK^\alpha L^{1-\alpha}$:** $\alpha$ = capital spending / total factor spending (*never* prices alone or quantities alone!). **$A$ cannot be calibrated from factor payments alone**—you need input **quantities** $(K,L)$ and **output** $Y$, giving $A = Y/(K^\alpha L^{1-\alpha})$.
  - **Intensive vs. extensive margin:** Cobb-Douglas can never predict **quitting** (e.g., smoking: $C=0 \implies U=0$).
- **Leontief check:** Coefficients $a_i$ are amounts needed **per unit of the bundle**. Always verify by setting arguments equal (e.g., 3 drivers per bus: $B/1 = D/3 \implies D = 3B$; $\min(B/3, D)$ is upside down!). Multiplying all $a_i$ by $k>0$ leaves behaviour unchanged.
- **One baseline, four models:** Income £3,000, housing £1,000 fits Leontief, CES ($\sigma=0.5$ or $2$), and Cobb-Douglas identically—yet a +20% housing price rise cuts quantity by **−6.3%** (Leontief), **−11.5%** ($\sigma=0.5$), **−16.7%** (CD), or **−26.5%** ($\sigma=2$). *One snapshot pins down shares, not $\sigma$.*
- **Testing Cobb-Douglas with data:** Higher spending share in pricier cities $\implies$ demand is **less elastic** than $-1$ ($\sigma<1$). An estimated elasticity of $-1.5$ (SE $0.3$) has 95% CI $[-2.09, -0.91]$, which **contains $-1$**—doesn't reject CD (though failing to reject $\neq$ proof; CES can match $-1.5$).

---

## 3. Lucas (1990): Why Doesn't Capital Flow to Poor Countries?

- **Setup:** Identical Cobb-Douglas $Y = AK^\beta L^{1-\beta}$ everywhere, competitive markets ($\beta = 0.4$ avg US/India capital share; US output/worker $= 15\times$ India's). Rewrite $r$ in terms of observable $Y/L$:
$$r = \beta A^{1/\beta}\left(\frac{Y}{L}\right)^{\frac{\beta-1}{\beta}} \implies \frac{r_{IN}}{r_{US}} = 15^{\frac{1-0.4}{0.4}} = 15^{1.5} \approx \mathbf{58}$$
  *(In words: with identical technology, the US must have far more capital per worker; diminishing returns imply an extra machine in India should earn ~58× more—yet capital doesn't flood there, so an assumption must be wrong.)*
- **Three versions & fixes:**
  1. **Baseline:** $r_{IN}/r_{US} \approx \mathbf{58}$ (absurd).
  2. **Human capital ($h=5$, Krueger):** 1 US worker = 5 Indian workers $\implies (15/5)^{1.5} = 3^{1.5} \approx \mathbf{5}$ (still huge). *Why $h=15$ fails:* equalising returns via $h$ alone equalises pay per unit of skill, leaving **no economic incentive to migrate**—contradicting reality!
  3. **Human capital spillovers ($y = Ax^\beta h^\gamma$, $\gamma=0.36$ from US 1909–58 growth—untargeted!):** $r_{IN}/r_{US} \approx 5.2/5 \approx \mathbf{1.04}$ (1.22 unrounded). Also solves migration: moving to the US lets an Indian worker gain the US spillover $h^\gamma$.
- **Four weaknesses of 1.04:** (1) Assumes spillovers stop at national borders; (2) rounds $\gamma/\beta = 0.9$ to $1$; (3) inconsistent $\beta$ (0.25 to estimate $\gamma$, 0.4 in returns); (4) old US/Krueger data.
- **Policy implication (aid / free tractors):** If returns are already equal, donating capital lowers $r_{IN}$, causing private capital to leave until returns equalise (**fully offset**). Instead, raise **$h$ or $A$** (or technology-embodied capital) to *pull* private capital in. Capital aid works only if **political risk** keeps returns higher in the poor country (not under colonial monopoly, where the monopolist offsets it).

---

## 4. Redding & Sturm (2008): Calibration Alongside a Natural Experiment

- **Why add a model to a working DiD?** (1) Tests **mechanism** (can market access reproduce the size & pattern?); (2) quantifies **control contamination** (migrants moving to control cities—turns out small); (3) enables **counterfactuals** (other borders/trade costs).
- **Model & two uses:** Fixed city housing stocks (catch-all absorbing all non-market-access reasons a city is large, assumed fixed at division), share $\mu$ on differentiated goods / $1-\mu$ on housing, iceberg cost $T_{ij} = dist_{ij}^\phi$, free migration equalising real wages.
  - *Simulate:* Literature parameters ($\sigma=4, \mu=2/3, \phi=1/3$), housing stocks matched to **1939** populations, prohibitive East–West border $\to$ reproduces pattern (border cities shrink; **small cities lose more** because own market is smaller).
  - *Fit (structural estimation):* Grid search over 97,336 combinations matches DiD closely: small cities **−1.136** vs. DiD **−1.097**; large cities **−0.377** vs. DiD **−0.384** (and tracks untargeted distance decay, correlation 0.885).
- **Identification limit:** Two moments identify only two parameter *combinations*—$(1-\sigma)\phi = -1.6$ and $\sigma(1-\mu) = 1.008$—**not** $\sigma, \mu, \phi$ separately.

---

## 5. Kehoe & Kehoe (1994a) & Critiquing CGE Models (NAFTA)

- **Mexico 1989 static 3-sector CGE (input–output matrix, total 140):**
  - Utility: $U = \sum_{i=1}^6 \theta_i\log(c_i)$ (**Cobb-Douglas**; includes investment goods only to match data in a 1-period model; single **representative consumer** hides distribution/winners vs. losers).
  - Production: $y_j = \min(x_{1j}/a_{1j},\dots,\; \beta_j k_j^{\alpha_j} l_j^{1-\alpha_j})$ (**Leontief** intermediates + **Cobb-Douglas** value added; here $\beta_j$ = TFP scale, $\alpha_j$ = capital share).
  - **Hidden elasticities:** Own-price $-1$ (consumption), $\sigma=0$ (intermediates), $\sigma=1$ (capital–labour)—all assumed by functional form with no evidence.
  - **Calibration mechanics:** Redefine **units** so base prices $= 1$ (values = quantities); fix a **numeraire** ($\sum\theta_i p_i = 1$) since only relative prices are determined. Income $= 13 + 33 - 2 + 7 = \mathbf{51} \implies \theta_1 = 2/51$. Manufactures (output 35): $a_{12}=4/35$, capital exponent $\alpha_2 = 10/(10+4) = \mathbf{5/7}$ (share of *value added*, not total cost!), $\beta_2 = 35/(10^{5/7}4^{2/7})\approx 4.5$, tax $t_2 = 1/35$. Switching to CES ($\sigma=1/2$) means $\theta_i$ are **no longer expenditure shares** ($\theta_1: 2/51 \to 4/727$), yet both fit the same baseline!
  - **Spain EC validation test:** Original 1984–85 model vs. 1985–86 relative consumer prices: correlation **−0.079**; after adding ex-post oil shock & bad harvest: **0.936** (shows *ceteris paribus* nature, but ex-post shocks weren't known in 1985). Static models cannot predict dynamics/capital flows (Spain FDI jumped \$1.5bn $\to$ \$12.8bn/yr).
- **NAFTA (Brown, Deardorff & Stern):** Large gains for Mexico, small positive for US, ~0 for Canada, biggest gains if capital flows into Mexico—*all baked into assumptions* (small joining large; Canada already had 1989 US deal; capital-flow gain assumes Lucas-style pre-existing return barrier).
- **6-question CGE critique:** (1) Which results follow from *any* model of this class? (2) Where are elasticities from (causal, recent, local)? (3) Sensitivity across plausible ranges? (4) Untargeted validation / past reform accuracy? (5) Omissions (dynamics, unemployment, distribution, market power)? (6) Hidden baseline barriers?

---

## 6. Exam Toolkit: Templates, Traps & Mental Arithmetic

- **Calibrate-a-function steps:** (1) Constant **shares** $\to$ Cobb-Douglas; constant **proportions** $\to$ Leontief; (2) write function & define symbols; (3) state property used; (4) compute using **spending** ($p \times q$), not prices; (5) add one line on what the function implies or cannot capture.
- **Test-a-function steps:** State prediction $\to$ compare with evidence *including SE/CI* $\to$ verdict (supports/contradicts/inconclusive) $\to$ direction of fix & alternative function (e.g., CES).
- **High-yield traps:**
  - $\alpha$ is **expenditure share** ($p \times q / \text{total}$), never prices or quantities alone. In K&K, divide by **value added** ($K+L$), not total cost.
  - Cobb-Douglas has substitution elasticity **$+1$** and own-price elasticity **$-1$**—match the sign to the term.
  - Never put **prices** inside a Leontief utility function (prices belong in the budget constraint).
  - "Less elastic" than $-1$ means spending share **rises** with price. **CES weights $\theta_i$ are not expenditure shares.**
  - Scaling a DiD to the whole economy with contaminated controls (e.g., emissions shifting to unregulated firms) $\to$ use a **calibrated model** (like R&S).
- **No-calculator arithmetic:** $15^{1.5} \approx 58$; $3^{1.5} \approx 5.2$; $(1-0.4)/0.4 = 1.5$; 95% CI $\approx \text{est} \pm 2\,\text{SE}$; 20% price rise under CD cuts quantity by $1/1.2 - 1 = -16.7\%$.
- **Related notes:** [[PP419_T3_Difference-in-Differences]] (R&S reduced form) · [[PP419_T1_Causal-Inference]] · [[PP419_T2_Experiments]] (structural models + RCTs).
