---
course: PP419
topic: 2
title: "Randomised Experiments — Condensed Note"
type: condensed-note
tags:
  - pp419
  - experiments
  - rct
  - power
  - mde
  - condensed-notes
aliases:
  - "PP419 T2 Condensed"
  - "Topic 2 Experiments One-Pager"
---

# PP419 Topic 2: Randomised Experiments (Condensed)

> **Full note:** [[PP419_T2_Experiments]] · **Hub:** [[PP419 T02 - Experiments (RCTs)]]
> **Big picture:** Random assignment creates comparable groups *at the moment of assignment*—nothing more (**1**).
>
> - Practical designs and randomisation level trade off power, spillovers, and politics (**2**).
> - **Power, MDE, and clustering** decide whether you can detect real effects (**3–4**).
> - Everything after assignment is about protecting comparability against **non-compliance, attrition, spillovers, and observer effects** (**5**) and knowing whether results **travel/scale** (**6**).
>
> **Notation trap:** Course uses $T_i$ = assigned/offered, $D_i$ = actually treated (Toolkit uses $Z$ for assignment, $T$ for treatment).

---

## 1. Random Assignment, Validity & Baselines

### 3-step proof difference-in-means is causal

$$Y_i = \alpha + \beta D_i + \varepsilon_i$$

1. Add and subtract $E[Y_{0i}\mid D_i=1]$:

   $$
   \begin{aligned}
   &E[Y_i\mid D=1] \\
   &- E[Y_i\mid D=0] \\
   &= \text{TOT} + (E[Y_{0i}\mid D=1] \\
   &\qquad - E[Y_{0i}\mid D=0])
   \end{aligned}
   $$

2. Random assignment $\implies D_i \perp (Y_{1i}, Y_{0i})$ *in expectation* $\implies$ selection bias on **levels** $= 0$ (removes OVB for all measured and unmeasured factors simultaneously).
3. The same independence implies $E[Y_{1i}-Y_{0i}\mid D=1] = E[Y_{1i}-Y_{0i}]$, removing selection on **gains** (so TOT = ATE under full compliance).

### What randomisation does *not* give you

- Exact balance in small finite samples (holds *in expectation*).
- **SUTVA (no interference)**—an extra assumption.
- **Partial effects:** captures *total* effect including behavioural responses (e.g., parents buying fewer books when schools get free textbooks—right for policy prediction, tricky for welfare).
- **External validity:**
  - *Random assignment* $\to$ internal validity; *random sampling* $\to$ external validity.
  - E.g., volunteer STAR schools = sample ATE, not population ATE.

### Baseline surveys & balance tests

Collected to:

1. **Verify randomisation:** expect ~5% false positives by chance; $1-0.95^5\approx 23\%$ chance of $\ge 1$ sig. across 5 tests—complement with joint test.
2. **Improve precision** (not bias!): Required $N$ shrinks to $\approx N(1-R^2)$; pre-specify 1–2 strong baseline predictors like baseline outcome; watch small-sample bias & never add post-treatment bad controls.
3. **Pre-plan heterogeneity.**
4. **Check attrition** (leavers vs. stayers).

---

## 2. Experimental Designs, Stratification & Level

### Multi-arm / cross-cutting (factorial)

- **Use:** Test synergies: $Y = \beta_0+\beta_1 A+\beta_2 B+\beta_3(A\times B)+\varepsilon$.
- **Watch out:**
  - **4-cell interaction SE = $2\times$ two-arm SE** (same $N$; single arm vs. control is $\sqrt{2}\times$).
  - Bundles (e.g., PROGRESA) can't separate parts.

### Phase-in (stepped wedge)

- **Use:** Random roll-out order when everyone must eventually receive treatment.
- **Watch out:**
  - **No long-run effects** after last wave enters.
  - **Anticipation bias** (delaying investment inflates effect, early prep shrinks it).
  - Gap must exceed time-to-effect.

### Oversubscription

- **Use:** Lottery among applicants when demand $>$ supply (high take-up, tracks long run).
- **Watch out:**
  - Losers have less incentive to answer surveys (**control attrition**).
  - Applies to *applicants* (fine for voluntary policy).

### Within-group

- **Use:** Random *part* of each site treated (e.g., Balsakhi: grade 3 vs. 4 per school).
- **Watch out:**
  - Compare treated G3 vs. control G3 *across* schools (not G3 vs. G4 within school).
  - Risk: **spillovers / resource diversion**.

### Encouragement

- **Use:** Can't restrict access; randomise a nudge (e.g., info letter, Duflo & Saez).
- **Watch out:** **Imperfect compliance built in** $\to$ needs IV; low take-up destroys power.

### Stratification (blocking)

- Randomise *within* blocks (e.g., baseline score band, gender).
- Balances the *actual sample*, cuts SEs, and requires **block dummies** in the regression.
- With **unequal treatment shares across blocks**, plain diff-in-means is *biased*—must include the full set of block dummies (and interactions if shares vary by interaction).

### Level of randomisation

- Statistics pushes **down** (smallest unit = more independent coin flips).
- Practicality pushes **up** due to:
  1. **Spillovers** (decisive—"Berlin Wall")
  2. Fixed costs
  3. Monitoring/preventing slippage
  4. Resentment
- *Changing the level changes the question* (pupil tablet vs. school-wide tablet programme).

---

## 3. Standard Errors, Power & Minimum Detectable Effect (MDE)

### SE of diff-in-means

$$se(\hat\beta) = \sqrt{\frac{1}{P(1-P)} \cdot \frac{\sigma^2}{N}}$$

Equal split ($P=0.5$) minimises SE. Imbalance penalty:

- $P=70\% \to 1.19\times N$
- $P=80\% \to 1.56\times N$
- $P=90\% \to 2.78\times N$

### Type I vs. Type II & Power

- $\alpha$ = Type I (false positive, usually 5%). **Power $\kappa = 1 - \text{Type II}$** (usually 80–90%).
- On the two-curve diagram, $\alpha$ sets cut-offs on the *null* curve ($\pm 1.96\cdot se$); **power is the tail area under the *true-effect* curve** (sitting right at $1.96\cdot se$ gives only **50%** power!).
- Low-power significant hits suffer the *winner's curse* (exaggerated estimates).

### MDE & Sample Size

*Notation trap: $t_\alpha$ is **two-tailed** [$1.96$ at 5%]; $t_{1-\kappa}$ is **one-tailed** [$0.84$ at 80%, $1.28$ at 90%], so $t_{1-\kappa}+t_\alpha = 2.8$ for 80%/5%.*

$$\text{MDE} = (t_{1-\kappa}+t_\alpha)\sqrt{\frac{1}{P(1-P)}\cdot\frac{\sigma^2}{N}}$$

$$N = \frac{(t_{1-\kappa}+t_\alpha)^2}{P(1-P)}\cdot\frac{\sigma^2}{\text{MDE}^2}$$

**SD shortcut** (80% power, 5% two-sided, 50/50): $\text{MDE}_{SD} = 5.6/\sqrt{N}$

- $N=100 \to 0.56$ SD
- $N=400 \to 0.28$ SD
- $N=784 \to 0.20$ SD

**Key ratios:**

- Double $N \to$ MDE drops to 71%.
- **Half MDE $\to 4\times N$**.
- Double $\sigma^2 \to 2\times N$.
- 80%$\to$90% power $\to +\tfrac{1}{3}N$.
- 5%$\to$1% sig. $\to +\tfrac{1}{2}N$.

**Cheap-policy paradox:** Very cheap interventions often need *larger* $N$, because even tiny effects are cost-effective!

### Unequal costs/variances

- Choose $P$ via $P/(1-P) = \sqrt{c_c/c_t}$.
- E.g., $c_c=£10, c_t=£40 \implies P=1/3$, ~10% cheaper than 50/50 for same power; so $P \le 50\%$ holds whenever costs/variances are equal *or* treatment costs more, the usual case—Ex03 Q8.
- Put more units in the *noisier* arm if variances differ.
- With two arms sharing a control, make control larger ($\approx \sqrt{2}\approx 1.4\times$ each arm).

---

## 4. Clustering & Compounding Complications

### Clustered trial ($J$ clusters of size $n$)

$$Y_{ij} = \alpha + \beta T_j + v_j + \varepsilon_{ij}$$

- **ICC** $\rho = \tau^2/(\tau^2+\sigma^2)$ (test scores typically $\rho \in [0.2, 0.6]$).
- **Design effect (SE ratio):** $D = \sqrt{1 + (n-1)\rho}$; variance inflates by $D^2 = 1 + (n-1)\rho$ *(specify SE vs. variance ratio—texts differ!)*.
- **More clusters beat bigger clusters:** $se^2 \propto \frac{1}{J}(\tau^2 + \sigma^2/n)$. Adding $n$ hits floor $\tau^2/J$. Never add *cluster fixed effects*—they absorb $T_j$!

### Cluster SE inference

- Cluster at assignment level.
- Unreliable below **~50 clusters** $\to$ use **randomisation inference**, permuting treatment labels across clusters (e.g., Cambodia 12 districts).

### Compounding sample size hits

E.g., MDE = 0.2 SD, $n=25$, $\rho=0.10$, 10% attrition, 80% take-up:

1. Individual: $784$ pupils
2. Clustering ($\times 3.4$): $2{,}666$
3. 10% attrition ($\div 0.9$): $2{,}962$
4. 80% take-up ($\div 0.8^2$): **$4{,}628$ pupils (~185 schools)**

*Imperfect take-up multiplies $N$ by $1/(c-s)^2$: 80% $\to 1.56\times$, 50% $\to 4\times$, 20% $\to 25\times$.*

### Multiple hypothesis testing

- 10 independent true nulls at 5% give ~40% chance of $\ge 1$ false positive.
- Pre-specify primary outcomes, use a **standardised index**, or Bonferroni.
- For heterogeneity, test the **interaction $\delta$** directly—never claim difference because one split is sig. and the other isn't.

---

## 5. Non-Compliance, Attrition, Spillovers & Observer Effects

### Non-compliance (ITT vs. IV/LATE)

Analyse *as assigned*—dropping non-compliers is the **gold medal mistake** (restores selection bias; can flip sign).

- **ITT** ($Y_i = \alpha + \beta T_i + \varepsilon_i$): Always valid for the *offer*.
- **Wald/IV** $= \text{ITT} / (\bar D_1 - \bar D_0)$: recovers **LATE** (compliers) under **4 assumptions** *(slides group 2 & 3 under **"exogeneity"** alongside **"relevance"**)*:
  1. Relevance ($F>10$)
  2. Independence (from RCT)
  3. **Exclusion restriction** (*untestable, not guaranteed by RCT*)
  4. Monotonicity (no defiers)
- **One-sided ($\pi_{AT}=0$):** LATE = TOT.
- **Two-sided ($\pi_{AT}>0$):** LATE $\neq$ TOT (*low take-up = many never-takers, NOT always-takers!*).
- **Low take-up magnifies exclusion bias:** Direct effect $\delta$ on never-takers adds $(\pi_{NT}/\pi_C)\delta$ bias (e.g., 20% compliers, $\delta=1 \implies$ bias $= 4$).

### Attrition (missing outcomes — "the devil")

- Unlike non-compliance, **even ITT is biased** unless attrition is random.
- *Equal attrition rates are not enough* (treated could leave cured, controls worse).
- Dropping the bottom 10% of treated raises the mean by ~0.2 SD (= STAR's entire effect!).

*Order of remedies:*

1. Prevent/track/admin data
2. Report rates by arm
3. Check baseline observables (leavers vs. stayers)
4. Intensive random follow-up or **bounds** (**Manski** worst/best-case; **Lee** bounds trim extra responders under monotonicity)

*Attrition as a treatment effect:* Colombia vouchers induced weaker students to sit exams $\to$ average scores *understate* voucher gains.

### Spillovers & SUTVA

*(Assuming positive true effect; flip if negative)*

| Spillover | Consequence |
|---|---|
| Helps controls | **ITT & IV understated** |
| Hurts controls (e.g., job displacement) | **ITT & IV overstated** |
| Helps non-takers inside treatment arm | **ITT valid, IV overstated** (e.g., Balsakhi, deworming) |

*Measurement designs:*

- Higher-level clustering
- **Two-stage saturation** (Duflo & Saez: $A-C$ total, $B-C$ pure spillover)
- Exposure density (Miguel & Kremer)
- Baseline networks

### Hawthorne & John Henry effects

- Hawthorne = *treated* alter behaviour from being watched (often overstates).
- John Henry = *controls* compensate/compete (often understates).
- Remedies: equal attention, **attention-only arm** (SEED marketing arm), longer follow-up (Duflo & Hanna cameras held $>1$ yr).

---

## 6. External Validity, Scaling Up & Key Papers

### General equilibrium (GE) effects

*4-question check:*

1. Zero-sum/beating others (CV workshops)?
2. Scarce inputs (good tutors)?
3. Moves prices (subsidies)?
4. Institutional responses (Colombia vouchers: top kids leaving public schools widens gap—vouchers look *better* the more harm they cause)?

Remedy: randomise at **market level** (towns).

### Other scaling threats

- **Gold plating** (over-resourced pilots)
- Convenience samples
- Context differences (Mumbai vs. Vadodara Balsakhi differed *only in language*—otherwise very similar—because >80% of Mumbai pupils already mastered those language skills)

Generalise via replication + **theory** (Ecuador transfer worked among families *mistakenly* thinking it was conditional).

### Key papers

| Paper / Study | Core design & key empirical takeaway |
|---|---|
| **Project STAR (Krueger 1999)** | Small (~15) vs. regular (~22) vs. reg+aide. Kindergarten: **+13.9 pts (~0.19 SD, $t=5.66$)**; free-lunch interaction $\delta=-0.48$ (SE 4.74, ns). Balanced covariates; Table I broader attrition unequal ($p=.02$). |
| **Balsakhi (Banerjee et al. 2007)** | Within-school grade 3 vs. 4 remedial tutor (~20% pulled out). Blocked on language, gender mix, baseline. Pupil-level IV fails (class spillovers). |
| **Deworming (Miguel & Kremer 2004)** | 75 Kenyan schools, 3-wave phase-in (**1998, 1999, 2001**). Strong externalities $\to$ school-level clustering & exposure-density design. |
| **Duflo & Saez (2003)** | Two-stage dept + individual encouragement (benefits info session). Attendance **19% vs. 6%** (letter vs. none; dept-level 21% vs. 5%). |
| **SEED (Ashraf et al. 2006)** | Commitment savings (1/2), **marketing-only attention arm** (1/4), pure control (1/4) — isolates Hawthorne/attention. |
| **Colombia vouchers (Angrist et al.)** | Oversubscription + admin exam register; differential exam-taking understates scores; public-school GE question. |
| **PROGRESA (Mexico)** | 506 communities phased in; bundled cash+school+health (can't separate parts); anticipation risk; widely replicated. |
| **Cambodia health (Bloom et al. 2006)** | 12 districts; early evals dropped 3/8 treated (gold medal mistake); later analysed as assigned with **randomisation inference**. |

---

## 7. Exam Toolkit: Diagnostic Order

**5-step diagnostic order for any RCT flaw:**

1. Breaks assigned T vs. C comparison? (*both ITT & IV biased*: spillovers to controls, non-random attrition, failed randomisation)
2. Breaks $T \to D \to Y$ link? (*ITT valid, IV biased*: direct offer effect, non-taker spillovers)
3. Changes *who* you learn about? (always-takers: LATE $\neq$ TOT; volunteers: external validity)
4. Part of policy effect itself? (not a flaw: behavioural adjustment)
5. Precision only? (random attrition, low take-up, few clusters).
- **Related notes:** [[PP419_T1_Causal-Inference]] · [[PP419_T3_Difference-in-Differences]] · [[PP419_T4_Synthetic-Controls]] · [[PP419_T5_Regression-Discontinuity]] · [[PP419_T6_Non-Standard-Standard-Errors]] · [[PP419_T7_Calibration]].
