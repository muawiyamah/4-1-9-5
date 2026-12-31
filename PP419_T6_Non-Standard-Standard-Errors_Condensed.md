---
course: PP419
topic: 6
title: "Non-Standard Standard Errors — Condensed Note"
type: condensed-note
tags:
  - pp419
  - inference
  - clustering
  - moulton-factor
  - condensed-notes
aliases:
  - "PP419 T6 Condensed"
  - "Topic 6 Standard Errors One-Pager"
---

# PP419 Topic 6: Non-Standard Standard Errors (Condensed)

> **Full note:** [[PP419_T6_Non-Standard-Standard-Errors]] · **Hub:** [[PP419 T06 - Non-Standard Standard Errors]]
> **Big picture:** Heteroskedasticity and correlated errors leave $\hat\beta$ consistent, but break the OLS **standard error** (**1**). Positive correlation biases SEs **downward**—quantified by the **Moulton factor** (**2**) and exposed in DiD by **BDM (2004)** (**3**). **Clustered SEs** are the standard fix (**4**), but fail with **few clusters** or **few treated clusters** (**5**), requiring alternatives like collapsing or **randomisation/placebo inference** (**6**).

---

## 1. The Problem: Heteroskedasticity vs. Correlated Errors

- **What breaks:** Neither heteroskedasticity nor correlated errors biases $\hat\beta$ (it stays consistent; e.g., in Ex08 $\hat\beta = -3.036$ under every SE option). Both make OLS inefficient, but reweighting (FGLS) requires knowing the true error structure—so the real problem is **biased SEs** causing spurious significance.
- **Plain OLS variance:** $\mathrm{var}(\hat\beta) = \frac{1}{\mathrm{var}(X)}\frac{\sigma^2}{N}$, requiring (1) homoskedasticity $\mathrm{var}(\varepsilon_i\mid X_i)=\sigma^2$ and (2) no correlation $\mathrm{cov}(\varepsilon_i,\varepsilon_j)=0$ for $i\neq j$.
- **Error variance–covariance matrix:**

| SE type | Diagonal | Off-diagonal | Notes |
|---|---|---|---|
| **Plain OLS** | All equal | All zero | Fails under both |
| **Huber–White (`robust`)** | Can differ | All zero | Fixes *any* heteroskedasticity; usually close to OLS ("a bit of a non-issue": Ex08 +11%) |
| **Clustered** | Can differ | Anything **within** cluster; zero **across** | Fixes heteroskedasticity + arbitrary within-cluster correlation |

- **Consistency vs. unbiasedness:** Robust and clustered SEs are **consistent** (right as sample / **number of clusters** grows), not necessarily unbiased in small samples.
- **Direction of correlation bias:** **Positive** correlation biases OLS and robust SEs **downward** ($t$-stats too big, spurious significance)—like pasting the same 1,000 rows twice so OLS thinks it has fresh data. **Negative** correlation biases SEs **upward** (e.g., BDM $\rho=-0.4$: 5% test rejects only 0.8%).

---

## 2. The Moulton Factor

- **Error-components model:** $Y_{ig} = \alpha + \beta X_g + u_{ig}$, where $u_{ig} = v_g + \varepsilon_{ig}$ ($\mathrm{var}(v_g)=\tau^2$, $\mathrm{var}(\varepsilon_{ig})=\sigma^2$, $n$ obs per group):
$$\text{true variance} = \text{OLS variance} \times \big[1 + (n-1)\rho\big], \qquad \rho = \frac{\tau^2}{\tau^2 + \sigma^2}$$
- **Variance vs. SE:** $1+(n-1)\rho$ multiplies the **variance** (take the square root $\sqrt{1+(n-1)\rho}$ = Topic 2's **design effect** for the SE). Even a tiny $\rho$ hurts when $n$ is large: $n=50, \rho=0.06 \implies 1+49(0.06)\approx 4 \implies$ SE **doubles**; $n=20, \rho=1 \implies$ effective $N = N/20$.
- **Persistence in $X$ matters too:** When $X$ varies within clusters, the factor is $1 + (n-1)\rho_x\rho_\varepsilon$ (Ex08). If $X$ is assigned at cluster level, $\rho_x=1$ (full Moulton); if $X$ is random within clusters, $\rho_x=0$ (no inflation even if errors correlate). **Both** $X$ and $\varepsilon$ must persist for SEs to explode.
- **Why group dummies don't fix it:** They absorb $v_g$, but if $X_g$ varies only at group level it is perfectly collinear with the dummies so $\beta$ cannot be estimated.
- **Why Moulton is rarely used today:** It assumes **all** within-group correlation comes from one common shock $v_g$, missing messier patterns (study groups, copying, decaying serial shocks). Clustering allows *any* within-group pattern, so it dominates—correlation still matters; we just have a better tool.

---

## 3. Serial Correlation in DiD: Bertrand, Duflo & Mullainathan (2004)

- **Why DiD is especially exposed (3 reinforcing factors):** (1) **long panels** (surveyed papers averaged 16.5 periods), (2) **persistent outcomes** (wages, employment: high $\rho_\varepsilon$), (3) **persistent treatment** (dummy switches on and stays on: high $\rho_x$).
- **Placebo-law experiment:** Real CPS women's log weekly earnings (50 states × 21 years, 1979–99); randomly assign a fake law to 25 states in a random year (1985–95); run TWFE DiD hundreds of times. Target rejection at 5% = **5%**.
- **Findings (rejection of a true null):**
  - Micro data, plain OLS: **67.5%** · Clustered by **state-year**: **44%** · Collapsed to state-year cells, OLS: **43.5%** · **Clustered by state (50 states): 6.3%**. *(Headline: conventional DiD SEs reject up to ~45% of the time.)*
  - *Why state-year clustering fails:* It allows correlation within one state *in the same year*, but serial correlation runs **across years within a state**, which are treated as independent clusters.
  - *Proof serial correlation is the culprit:* Random on/off treatment drops rejection to **5%**; differenced outcome (change in log wage) drops it to **~0%**; AR(1) simulations rise from 5% ($\rho=0$) to 37% ($\rho=0.8$).
- **Fixes across cluster counts (BDM Tables IV–VI, VIII; power at 50 states for 2% effect):**
  - *AR(1) parametric correction:* fails (**24%** at 50 states)—$\rho$ is underestimated in short panels and AR(1) is the wrong form.
  - *Cluster by state:* **6.3%** (50), **5.8%** (20), **8.0%** (10), **11.5%** (6); power **27%**.
  - *Block bootstrap:* **6.5%** (50), **13%** (20), **22.5%** (10), **43.5%** (6); power **26%**—**does not fix few clusters**.
  - *Collapse to pre/post:* **5.3%** (50), **5.0%** (20), **5.3%** (10), **6.8%** (6); power **16%**—survives few states but sacrifices power.

---

## 4. Clustered Standard Errors & Level Choice

- **What they do:** Consistent under **any** within-cluster correlation + heteroskedasticity. Mechanically, they sum (regressor × residual) inside each cluster and measure variation **across** clusters—which is why **number of clusters** drives consistency.
- **Two conditions (+ third for DiD):** (1) **Independent errors across clusters**; (2) **enough clusters** (rule of thumb: **~50** in US-state data—gradual degradation, no cliff); (3) for DiD, **enough treated clusters**.
- **Choosing the level:**
  - *Panel default:* cross-sectional unit over all periods (state, city, firm). *RCT default:* unit of randomisation.
  - *Going higher* (e.g., firm $\to$ city) nests the lower level so it covers **both** serial correlation and shared city shocks—at the cost of **fewer clusters** (stop when too few remain).
  - *Two-way clustering* (Cameron, Gelbach & Miller 2011; e.g., state & year): allows correlation in both dimensions, but needs enough clusters in **both**.
- **Fixed effects $\neq$ clustering:** State FEs remove only *constant* state traits; year FEs remove only *common* shocks. A multi-year local shock (e.g., plant closure) survives both. FEs can move $\hat\beta$; clustering changes **only the SE**.
- **Exercise 8 illustration (Besley, Persson & Sturm 2010; 48 states × 52 yrs):** Tax share on political competition: $\hat\beta = -3.036$ throughout; SE rises from **0.177** (OLS) $\to$ **0.198** (robust) $\to$ **0.590** (state cluster, $3.3\times$; variance $\times 11 \implies 2{,}496$ obs $\approx 225$ effective obs). Year clustering ($\approx 0.21$) misses serial correlation. For **income growth** (a *change*, lower $\rho_\varepsilon$), state clustering raises SE only ~1.5×.

---

## 5. Few Clusters vs. Few Treated Clusters

| Dimension | Few clusters | Few **treated** clusters |
|---|---|---|
| **Example** | 9 regions, 4 treated | 50 states, **1 treated** |
| **What fails** | Large-$G$ asymptotic approximation | Clustered SEs biased **downward** however many controls exist (Conley & Taber 2011) |
| **Why (1 treated)** `[outside]` | — | OLS fits the 1 treated unit's pre–post gap *exactly*, making its residual sum zero and omitting the main source of uncertainty |
| **Fix** | Collapse to pre/post; randomisation inference; wild cluster bootstrap `[outside]` | **Synthetic control with placebo inference** |

- **Severity `[sim]`:** With 50 states / 1 treated (AR(1), $\rho=0.8$), clustered SEs reject a true null **78%** of the time (worse than plain OLS at 39%!).

---

## 6. Alternatives to Clustering

- **Block bootstrap:** Resample *whole clusters* with replacement (preserving serial correlation). Works with ~50 clusters, **fails with few clusters** (22.5% rejection at 10 states).
- **Wild cluster bootstrap `[outside]`** (Cameron, Gelbach & Miller 2008): Keeps clusters fixed, imposes $\beta=0$, multiplies each cluster's residuals by $\pm 1$, recomputes $t$-stat. Helps with **few balanced clusters**, **fails with very few treated clusters**; coarse ($2^G$ patterns).
- **Randomisation / placebo inference:** Re-draw fake treatment assignments across clusters, estimate placebo effects, check if actual sits in the tails.
  - *Pros:* Exact for **any sample size** (e.g., 12 districts); handles within-cluster correlation.
  - *Cons:* Lower power; coarse $p$-values with few assignments; without true randomisation relies on exchangeability `[outside]`.
  - *Where it appears:* Synthetic control's in-space placebos ($p = 1/(J+1)$ if largest: CA 1/39, WG 1/17) and BDM's placebo laws.
- **Collapsing to pre/post:** Two periods per unit eliminates serial correlation. For staggered laws, regress on state + year FEs and compare treated residuals pre vs. post. Works with few states, costs power.
- **Influential observations (Young 2019):** A few high-leverage observations can still distort clustered SEs even with many clusters.

---

## 7. Exam Toolkit: Decision Guide & Traps

- **Which tool when:**
  - *50+ clusters, many treated* $\to$ cluster on unit (or higher if shared shocks & enough higher clusters remain).
  - *~10 balanced clusters* $\to$ collapse to pre/post or randomisation inference (accept lower power).
  - *1 (or few) treated units* $\to$ synthetic control + in-space placebos (clustered SEs fail).
  - *Two-dimensional correlation* $\to$ two-way clustering (needs many clusters in *both* dimensions).
- **High-yield traps:**
  - Clustering **never** changes $\hat\beta$ (only SE) and does **not** always raise SEs (negative correlation lowers them).
  - Never apply the Moulton factor $1+(n-1)\rho$ to the SE without taking the **square root**.
  - `robust` SEs do **not** fix serial correlation; FEs do **not** remove the need to cluster; state-year clustering misses serial correlation across years.
  - Never blur **few clusters** with **few treated clusters**—50 control states do not rescue 1 treated state.
  - **Block bootstrap** does *not* fix few clusters.
- **Related notes:** [[PP419_T2_Experiments]] ($\sqrt{\text{Moulton}}$ = design effect) · [[PP419_T3_Difference-in-Differences]] (PT vs. SEs) · [[PP419_T4_Synthetic-Controls]] (placebo inference) · [[PP419_T5_Regression-Discontinuity]] (NUTS2 clustering).
