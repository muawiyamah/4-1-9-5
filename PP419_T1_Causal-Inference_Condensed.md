---
course: PP419
topic: 1
title: "Causal Inference — Condensed Note"
type: condensed-note
tags:
  - pp419
  - causal-inference
  - treatment-effects
  - selection-bias
  - condensed-notes
aliases:
  - "PP419 T1 Condensed"
  - "Topic 1 Causal Inference One-Pager"
---

# PP419 Topic 1: Causal Inference (Condensed)

> **Full note:** [[PP419_T1_Causal-Inference]] · **Hub:** [[PP419 T01 - Causal Inference]]
> **Big picture:** Causal inference compares what happened with what *would have* happened otherwise (**1**). Naive comparisons mix the true effect with **selection bias** (**2**). Controls help only for observed confounders—and **bad controls** add bias (**3**). Even with no bias, different designs recover **different estimands** (ATE, TOT, ATU, ITT, LATE) (**4–6**), and **internal validity** does not guarantee **external validity** (**7**).
> **Notation (PP419 vs. PP455):** $Y_{1i}, Y_{0i}$ (was $Y_i^T, Y_i^C$); $\Delta_i$ (was $\tau_i$); $\text{TOT}$ (was $\text{ATET}$); $\text{ATU}$ (was $\text{ATEU}$). Define symbols on first use.

---

## 1. Potential Outcomes & the Fundamental Problem

- **Potential outcomes:** Every unit $i$ has *both* $Y_{1i}$ (outcome *with* treatment $D_i=1$) and $Y_{0i}$ (*without*, $D_i=0$). The subscript denotes the **scenario**, not the group ($Y_1 \neq$ "treated people").
- **Individual effect & heterogeneity:** $\Delta_i = Y_{1i} - Y_{0i}$ compares a person with *themselves*. Gains vary across people (lecture cinema analogy)—if $\Delta_i$ were constant, $\text{ATE} = \text{TOT} = \text{LATE}$.
- **Switching equation:** $Y_i = D_i Y_{1i} + (1 - D_i) Y_{0i}$. Treatment *reveals* one outcome; it never creates or deletes the other.
- **Fundamental problem:** You never observe both $Y_{1i}$ and $Y_{0i}$ simultaneously. Bigger samples or fancier instruments cannot observe a counterfactual directly—they estimate the *average* counterfactual using a credible control group.
- **Why not before vs. after?** "Before" is the past; the counterfactual is the *present* with one thing changed (ageing, experience, macro trends move outcomes independently).

---

## 2. Selection Bias & Randomisation

- **Definition:** The outcome gap that would have existed *even without treatment*: $E[Y_{0i}\mid D_i=1] - E[Y_{0i}\mid D_i=0]$. Always say **"would have been ... *without*"**, never "was ... *before*".
- **Decomposition** *(add & subtract $E[Y_{0i}\mid D_i=1]$)*:
$$\underbrace{E[Y_{1i}\mid D_i=1] - E[Y_{0i}\mid D_i=0]}_{\text{Naive comparison}} = \underbrace{E[Y_{1i}\mid D_i=1] - E[Y_{0i}\mid D_i=1]}_{\text{TOT}} + \underbrace{E[Y_{0i}\mid D_i=1] - E[Y_{0i}\mid D_i=0]}_{\text{Selection bias}}$$
- **Four-cell view:** Seen cells are $E[Y_1\mid D=1]$ and $E[Y_0\mid D=0]$. Hidden counterfactuals are $E[Y_0\mid D=1]$ and $E[Y_1\mid D=0]$. Moving *across a row* = treatment effect (TOT or ATU); moving *down the $Y_0$ column* = selection bias; moving *diagonally* = naive comparison.
- **Sign rule:** Ask whether participants would have had a *higher* or *lower* $Y$ without treatment. Higher $\implies$ **positive bias** (naive $>$ TOT). State the outcome first: positive bias *flatters* job interviews, but makes *hospital death rates* look worse.
- **Why you can't "subtract out" bias:** $E[Y_0\mid D=1]$ is unobserved, so bias must be removed by **research design**.
- **How randomisation fixes it:** A coin flip makes $D$ independent of $(Y_0, Y_1)$, setting bias $= 0$ (and with full compliance, TOT = ATE). Limits: holds *on average* (small samples can be unlucky) and protects *only* what was randomised (offered vs. not offered).

---

## 3. Confounders, OVB & Bad Controls

- **Confounder:** A variable affecting *both* $D$ and $Y$. Controlling compares units with the same $Z$, removing bias only from *observed* confounders.
- **Omitted Variable Bias (OVB):** True model $y = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + u$; omitting $x_2$ yields:
$$\operatorname{plim}\hat\beta_1 = \beta_1 + \underbrace{\beta_2}_{(a)} \times \underbrace{\frac{\operatorname{cov}(x_1, x_2)}{\sigma^2_{x_1}}}_{(b)}$$
  - **Both (a) and (b) must be non-zero.** Sign = $\text{sign}(a) \times \text{sign}(b)$. Naming an omitted variable requires *both* stories (why it affects $Y$ and why it correlates with $X$).
  - For binary $D$, $(b) = \bar{x}_2^{D=1} - \bar{x}_2^{D=0}$, so $\text{selection bias} = \beta_2(\bar{x}_2^{D=1} - \bar{x}_2^{D=0})$. Design breaks (b); more data just gives a more precise wrong answer.
- **Kitchen-sink regression:** Adding everything creates (1) *lost precision* (degrees of freedom; not bias) and (2) **bad controls** (adds *bias*).
- **Bad control:** A variable plausibly **on the causal path** ($X \to Z \to Y$) or anything treatment could have changed. Holding $Z$ fixed strips out part of the effect and changes the estimand (e.g., education $\to$ sector $\to$ wages: controlling for sector kills the wage gain). Even if $Z$ doesn't affect $Y$, conditioning on a post-treatment $Z$ can induce bias if unobserved factors drive both $Z$ and $Y$.
- **Two-question control test:** (Q1) Does omitting $Z$ cause bias? (Q2) Could treatment change $Z$?
  - **(Y, N)** = good control (pre-treatment/fixed baseline) · **(N, Y)** = bad control · **(Y, Y)** = dilemma (e.g., *avg days missed* in a summer camp—state both biases) · **(N, N)** = not needed for bias, but **improves precision** if it predicts $Y$ (only costs df if unrelated to $Y$; see T2 §1).
- **Bad control vs. multicollinearity:** Multicollinearity = correlated regressors $\to$ *imprecise* (visible in data; more data helps). Bad control = post-treatment regressor $\to$ *biased* (needs judgement; more data does not help).
- **Controls in RCTs:** Not needed for unbiasedness. Show the plain difference first; add only *baseline* (pre-treatment) controls.

---

## 4. Estimands: ATE, TOT & ATU

*(Estimand = true population target; estimator = method; estimate = number.)*

| Estimand | Formula | Plain meaning | Policy match |
|---|---|---|---|
| **ATE** | $E[Y_{1i} - Y_{0i}]$ | Average gain across *everyone* | Universal policy (mandatory seatbelts, school-leaving age) |
| **ITT** | $E[Y_i\mid T_i=1] - E[Y_i\mid T_i=0]$ | Average effect of *being offered* treatment | Voluntary policy (official Ex01 Q4 answer: combines effectiveness & reach) |
| **TOT** | $E[Y_{1i} - Y_{0i}\mid D_i=1]$ | Average gain among *takers* | Whether the treatment works for actual users |
| **ATU** | $E[Y_{1i} - Y_{0i}\mid D_i=0]$ | Average gain among *non-takers* | Extending a voluntary scheme to non-users |

- **Why TOT $\neq$ ATE:** Heterogeneity in **gains** ($\Delta_i$), *not* levels ($Y_0$). TOT $>$ ATE if people self-select into gains; TOT $<$ ATE if anxious/advantaged people sign up despite little left to gain. High baseline ($Y_0$) explains *selection bias*, not TOT vs. ATE—unless tied to a *gain* mechanism.
- **Independent concepts:** Selection bias is about *levels* ($Y_0$, removed by design). TOT vs. ATE is about *gains* ($\Delta_i$, two different true parameters; **randomising with full compliance makes them equal**, as in §2, whereas partial compliance or non-random take-up keeps them distinct). All 4 sign combinations are possible.
- **Blending formula** ($p$ = share taking treatment):
$$\text{ATE} = p \cdot \text{TOT} + (1 - p) \cdot \text{ATU} = \text{ATU} + p\,(\text{TOT} - \text{ATU})$$
  - Scaling a voluntary pilot to compulsory adds **non-takers (ATU)**, not TOT. Compulsory vs. voluntary changes the population average by $(1-p)\cdot \text{ATU}$; compulsory vs. nothing gives **ATE**.
  - **What moves TOT?** Only a different *average gain among takers* (or a better treatment), not simply more takers with the same gain.
  - **Naive vs. ATE:** $\text{Naive} = \text{ATE} + \text{selection bias} + (1-p)(\text{TOT} - \text{ATU})$.

---

## 5. Intention to Treat (ITT) & Partial Compliance

- **Offer ($T_i$) vs. take-up ($D_i$):** $T_i$ is randomised/assigned; $D_i$ is what people actually do.
- **ITT:** Average effect of **being offered** treatment across everyone offered (averaging in zeros for decliners). It combines *effectiveness* and *reach*—high TOT with tiny ITT is still a policy failure.
  - Representations: $E[Y\mid T=1] - E[Y\mid T=0]$, or $\hat\beta$ from $Y_i = \alpha + \beta T_i + \varepsilon_i$ *(always note whether subscripts mean $T$ or $D$)*.
- **Gold medal mistake:** Comparing *attendees* (self-selected subset of $T=1$) with *not-offered* ($T=0$). Selection bias returns immediately—randomisation protects **only** $T=1$ vs. $T=0$.
- **One-sided non-compliance (no controls treated):**
$$\text{TOT} = \frac{\text{ITT}}{p} \quad \text{if decliners' effect} = 0$$
  - Sense check: **divide, don't multiply** ($|\text{TOT}| \ge |\text{ITT}|$ holds *only* if the offer does not affect decliners; with spillovers or direct offer effects, ITT can exceed TOT).
  - Fails if (1) **direct effect of the offer** (e.g., LSE offer letter boosts confidence—ITT survives, $\text{ITT}/p$ overstates TOT) or (2) **spillovers** (e.g., Balsakhi tutoring: non-tutored pupils gain when weakest leave—if spillovers reach controls, even ITT fails).

---

## 6. LATE, Principal Strata & IV Conditions

| Type | If $T=1$ | If $T=0$ | Role |
|---|---|---|---|
| **Compliers** | $D=1$ | $D=0$ | Only group moved by offer; drive LATE |
| **Always-takers** | $D=1$ | $D=1$ | Treated regardless (note: defined by behaviour *without* offer) |
| **Never-takers** | $D=0$ | $D=0$ | Untreated regardless (dilute ITT; do **not** break LATE = TOT) |
| **Defiers** | $D=0$ | $D=1$ | Ruled out by **monotonicity** |

- **Wald / IV estimator:**
$$\text{LATE} = \frac{\text{ITT}}{\text{take-up gap}} = \frac{E[Y\mid T=1] - E[Y\mid T=0]}{E[D\mid T=1] - E[D\mid T=0]}$$
  - Denominator = **first stage** = share of compliers. Larger gap $\implies$ *smaller* LATE for a fixed ITT (same gain shared over more compliers). Gap $= 0$ $\implies$ **undefined** (not zero!). Tiny gap $\implies$ **weak first stage** (e.g., 0.5 pp direct effect / 0.02 gap = 25 pp bias).
- **Four IV conditions** *(slides group 2 & 3 under **"exogeneity"** alongside **"relevance"**)*: (1) **Relevance** (testable first stage); (2) **Independence** (guaranteed by randomisation); (3) **Exclusion restriction** ($T$ affects $Y$ *only through* $D$—*not* guaranteed by randomisation and *untestable*); (4) **Monotonicity** (no defiers).
- **When LATE = TOT:** **No always-takers** (no controls treated) and no defiers.
- **Four reasons TOT can't be recovered even with a random offer:** (1) $D$ unrecorded; (2) weak first stage; (3) exclusion fails; (4) always-takers exist (gives valid LATE, not TOT).
- **Drawbacks of LATE:** Often don't know *who* compliers are or how *representative* they are. Use "complier" strictly in IV sense (*treated because of offer*), not loosely for volunteers.
- **When estimands coincide:** Full compliance $\implies \text{ATE}=\text{TOT}=\text{LATE}=\text{ITT}$. Constant $\Delta_i$ or take-up unrelated to gains $\implies \text{ATE}=\text{TOT}=\text{LATE} \neq \text{ITT}$ (dilution still separates ITT).

---

## 7. Other Threats & Causal Inference vs. Forecasting

- **Measurement error:** *Systematic* error biases in any direction. *Random* error in $X$ ($x^*=x+\phi$) puts $\phi$ into both regressor and error, causing **attenuation bias**—pulls **towards zero** (not "downwards": $-10 \to -8$): $\operatorname{plim}\hat\beta_1 = \beta_1 \cdot \sigma^2_x / (\sigma^2_x + \sigma^2_\phi)$. Random error in $Y$ adds **no bias**, only larger SEs.
- **Simultaneity / reverse causality:** $X \leftrightarrow Y$ (e.g., fiscal spending in a recession, police & crime) creates $\operatorname{cov}(x,u)\neq 0$. Controls do not cut the feedback loop; you need exogenous variation in $X$.
- **Unifying rule:** OVB/selection, error in $X$, and simultaneity all cause $\operatorname{cov}(x,\text{error})\neq 0$. Never just say "endogenous"—name *which* mechanism and tell the story.
- **Internal vs. external validity:** *Selection bias* hurts internal validity (RCT **fixes** it). *Selected sample* (e.g., drug trials excluding over-60s; STAR volunteering schools) hurts external validity (RCT **does not fix** it). Results fail to travel due to: (1) different people, (2) different place/time, (3) different take-up (moves ITT), (4) **scale / general equilibrium effects** (teacher scarcity, lost competitive edge).
- **Causal inference vs. forecasting:**
  - *Causal:* "If I *change* $X$, what happens to $Y$?" Needs credible counterfactual; $R^2$ is irrelevant (STAR has low $R^2$ and is still causal); main risk = **bias**.
  - *Forecasting / ML:* "What *will* happen?" Needs stable patterns; $R^2$ is essential; main risk = **noise / overfitting**. ML predicts well (bail, policing) but doesn't test whether *acting* on predictions improves outcomes—pair prediction with an RCT.

---

## 8. Exam Toolkit: How to Answer & Common Slips

- **Question-type templates** *(~12 min for 10 marks; words first, formulas support)*:
  - *"Discuss this statement":* Define terms $\to$ what's right & when $\to$ what's wrong + mechanism $\to$ clear verdict.
  - *"Is controlling for Z good?":* Bias if omitted $\to$ could $X$ change $Z$ & does $Z$ affect $Y$ $\to$ verdict (admit ambiguity).
  - *"Which effect does this estimate?":* Name & define $\to$ who's averaged over $\to$ why not the others $\to$ policy limit.
  - *"Why might this comparison mislead?":* Who selects in $\to$ how they'd do *without* treatment $\to$ sign bias & direction.
- **Fast error-check before moving on:**
  - Never treat `TOT < ATE` as "negative bias" (levels vs. gains).
  - Never explain `TOT < ATE` with a high baseline $Y_0$ unless you link it to a *gain* mechanism.
  - Always say **"would have ... without"**, not **"was ... before"**.
  - Never define TOT as "takers minus non-takers"—it's takers minus *the same takers without it*.
  - Always divide (not multiply) to go from ITT to TOT; write the take-up gap on its own line first (don't slip 0.3 → 0.03).
  - Bigger take-up gap = *smaller* LATE; zero gap = *undefined* (not zero).
  - Compulsory rollout pulls in non-takers (**ATU**); compulsory vs. nothing gives **ATE**.
  - Say "gain" or "treatment effect", not "marginal effect".
- **Related notes:** [[PP419_T2_Experiments]] · [[PP419_T3_Difference-in-Differences]] · [[PP419_T4_Synthetic-Controls]] · [[PP419_T5_Regression-Discontinuity]] · [[PP419_T6_Non-Standard-Standard-Errors]] · [[PP419_T7_Calibration]].
