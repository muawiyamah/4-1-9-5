# PP419 review cards

Each card is a Q line (front) and an A line (rear). Edit here, then run `node tools/build.js`.

## Topic 1

Q: What are potential outcomes, and what is the fundamental problem?
A: Every unit has $Y_{1i}$ (with treatment) and $Y_{0i}$ (without). You never observe both for the same unit.

Q: Define selection bias.
A: $E[Y_{0i} \mid D_i=1] - E[Y_{0i} \mid D_i=0]$: the gap there would have been even *without* treatment.

Q: Decompose the naive comparison.
A: Naive = TOT + selection bias.

Q: What sign is selection bias?
A: Positive if participants would have had a *higher* $Y$ without treatment, so the naive gap exceeds TOT. Negative if lower.

Q: Omitted variable bias: formula and conditions?
A: Bias = $\beta_2 \times cov(x_1,x_2)/var(x_1)$. The omitted variable must affect $Y$ **and** be correlated with $X$.

Q: What is a bad control?
A: Something treatment could have changed (often on the path $X \to Z \to Y$). Holding it fixed adds bias. More data does not help.

Q: ATE, TOT and ATU: who is averaged over?
A: Everyone; the treated; the untreated. ATE = $p$ TOT + $(1-p)$ ATU.

Q: ITT versus TOT?
A: ITT is the effect of being *offered*. With no controls treated and no direct offer effect on decliners, TOT = ITT / take-up. Divide, don't multiply.

Q: Wald estimator and the group it describes?
A: LATE = ITT / take-up gap. It is the effect for compliers.

Q: Four IV conditions?
A: Relevance, independence, exclusion restriction (untestable), monotonicity (no defiers).

Q: When does LATE equal TOT?
A: When there are no always-takers (and no defiers).

Q: Effect of random measurement error in $X$ versus in $Y$?
A: In $X$: attenuation towards zero. In $Y$: no bias, only larger standard errors.

## Topic 2

Q: What does random assignment buy you, and what not?
A: Comparable groups *in expectation* at assignment. Not exact balance, no spillovers (SUTVA) or external validity.

Q: Why collect a baseline?
A: Check balance, gain precision (not remove bias), pre-plan heterogeneity and check attrition.

Q: When is stratification used, and what must the regression include?
A: Randomise within blocks to balance the sample and cut SEs. Include block dummies.

Q: MDE formula?
A: $(t_{1-\kappa}+t_\alpha)\sqrt{\frac{1}{P(1-P)}\frac{\sigma^2}{N}}$. At 80% power and 5% two-sided the multiplier is 2.8.

Q: How does $N$ change if you want to halve the MDE?
A: Multiply $N$ by four.

Q: Design effect with clusters of size $n$?
A: SE ratio $\sqrt{1+(n-1)\rho}$; variance ratio $1+(n-1)\rho$. More clusters beat bigger clusters.

Q: Imperfect take-up and sample size?
A: Multiply $N$ by $1/(c-s)^2$, where $c-s$ is the take-up gap. 50% take-up gap means four times the sample.

Q: Non-compliers: what is the gold medal mistake?
A: Dropping them or comparing as treated. Analyse as assigned (ITT), then use IV for LATE.

Q: Why is attrition worse than non-compliance?
A: Non-random attrition biases even ITT. Equal attrition rates are not enough.

Q: Spillovers that help controls: what happens to ITT? (positive effect)
A: Understated (IV too). If they hurt controls, overstated.

Q: Hawthorne versus John Henry?
A: Hawthorne: the *treated* change behaviour from being watched. John Henry: *controls* compete or compensate.

Q: Name the scaling-up threats.
A: General equilibrium effects, gold plating, convenience samples and context differences.

## Topic 3

Q: DiD estimator?
A: (Treated post minus pre) minus (control post minus pre). In a regression, the coefficient on treated × after.

Q: State parallel trends.
A: Without treatment, the treated would have *changed* by as much as the controls. About changes, not levels.

Q: Other two identifying assumptions?
A: No anticipation and no contamination (SUTVA).

Q: What breaks parallel trends?
A: Something that changes over time **and** hits the groups differently. Say what, when and why uneven.

Q: What do flat pre-trends show?
A: They *support* parallel trends, never prove it. Insignificant is not zero.

Q: Why does functional form matter?
A: Parallel trends in levels is not parallel trends in logs or growth rates.

Q: When use DDD, and what must the regression include?
A: When an unaffected subgroup shares the confounder. All three singles and all three pairs.

Q: Confounded versus contaminated?
A: Confounded: something else differs across groups. Contaminated: the treatment reaches controls.

Q: Why can staggered TWFE fail even with parallel trends?
A: Already-treated units serve as controls; with changing effects this can flip the sign.

Q: Fix for serial correlation?
A: Cluster by unit (needs about 50 clusters).

Q: Redding and Sturm (2008): design and headline?
A: West German border cities versus others around division. Growth 0.75 percentage points a year lower; small cities hit more.

Q: Order for critiquing a DiD?
A: Estimand and timing, equation, parallel trends and biggest threat, evidence, anticipation and contamination, timing and clustering, verdict.

## Topic 4

Q: When use synthetic control?
A: One treated unit, similar untreated donors, many pre-treatment periods and a large effect relative to noise.

Q: Key difference from DiD?
A: DiD differences out permanent level gaps; synthetic control does not, so it must match level **and** path.

Q: Constraints on donor weights and why?
A: Non-negative and sum to one: no hidden extrapolation.

Q: $W$ versus $V$?
A: $W$ weights donors (who is in the synthetic unit). $V$ weights predictors (what similar means).

Q: Donor pool exclusions?
A: Similar treatment, spillovers, big idiosyncratic shocks, very different units.

Q: Why do clustered SEs fail here?
A: One treated unit: they are badly biased downward. More controls do not help.

Q: Placebo p-value?
A: Share of all units (incl. treated) with post/pre RMSPE ratio at least as large as the treated unit's. Minimum $1/(J+1)$.

Q: In-space versus in-time placebo?
A: Fake unit (gives a p-value) versus fake date (tests overfitting, no p-value).

Q: Sign of spillover bias?
A: Spillover to donors with the same sign as the effect: understated. Opposite sign: overstated.

Q: California Prop 99 headline?
A: About 24 fewer packs per person a year after ten years.

Q: West German reunification headline?
A: About 1,600 dollars a year lower GDP per head on average, 1990–2003.

## Topic 5

Q: Intuition for RD?
A: Right at an arbitrary cutoff, which side you land on is almost luck.

Q: Identifying assumption?
A: Treatment is the only thing that jumps at the cutoff; potential outcomes are continuous there.

Q: Sharp RD regression?
A: $Y_i=\alpha+\tau D_i+\beta(R_i-c)+\gamma D_i(R_i-c)+\varepsilon_i$, where $\tau$ is the jump.

Q: Fuzzy RD estimator?
A: Jump in outcome divided by jump in treatment probability: $\lambda=\rho/\phi$.

Q: Whom does fuzzy RD describe?
A: Compliers near the cutoff (doubly local).

Q: Four threats?
A: Another policy at the cutoff, manipulation, another jumping determinant and (fuzzy only) eligibility changing behaviour.

Q: Manipulation versus non-compliance?
A: Manipulation bends the running variable and breaks RD. Non-compliance bends treatment status and calls for fuzzy RD.

Q: Diagnostic checks?
A: McCrary density, baseline covariates, placebo cutoffs, placebo time or place, institutional rules. They support, never prove.

Q: Bandwidth trade-off?
A: Wider: lower variance but more bias, as a line fits curvature worse. Narrower: the reverse.

Q: Why avoid high-order polynomials?
A: They are unstable at the boundary and depend on distant data. Use local linear.

Q: *Elite Illusion* and *Going NUTS* results?
A: Better peers: about zero effect on maths. Objective 1 funds: GDP per head growth up 1.6 percentage points a year, no clear jobs effect.

## Topic 6

Q: Do heteroskedasticity or correlated errors bias $\hat\beta$?
A: No. They break the standard errors.

Q: What do robust and clustered SEs allow?
A: Robust: unequal variances. Clustered: also any correlation within a cluster, none across.

Q: Direction of bias with positive correlation?
A: SEs too small, so spurious significance.

Q: Moulton factor?
A: True variance = OLS variance × $[1+(n-1)\rho]$. Take the square root for the SE.

Q: Why is DiD especially exposed?
A: Long panels, persistent outcomes and persistent treatment.

Q: Bertrand, Duflo and Mullainathan: headline?
A: Fake laws came out "significant" far above 5% of the time (44% even with state-year clustering). Clustering by state: 6.3%.

Q: Why does state-year clustering fail?
A: Serial correlation runs across years within a state.

Q: Few clusters versus few treated clusters?
A: Few clusters: collapse, randomisation inference or wild bootstrap. Few treated: synthetic control with placebos.

Q: Conditions for clustered SEs?
A: Independence across clusters, about 50 clusters and, for DiD, enough treated ones.

Q: Do fixed effects replace clustering?
A: No. They remove constant unit traits and common shocks, not persistent local shocks.

Q: Does the block bootstrap fix few clusters?
A: No. It works with about 50.

## Topic 7

Q: Four steps of calibration?
A: Choose a model, set key parameters from outside, fit the rest to baseline data, change policy and re-solve.

Q: What does an exact baseline fit prove?
A: Nothing. Look at untargeted moments and sensitivity analysis.

Q: Substitution elasticity: Leontief, Cobb-Douglas, CES?
A: 0, 1 and a chosen $\sigma$.

Q: What stays constant under Leontief and under Cobb-Douglas?
A: Leontief: physical proportions. Cobb-Douglas: expenditure shares.

Q: How do you calibrate $\alpha$ and $A$ in $Y=AK^\alpha L^{1-\alpha}$?
A: $\alpha$ is capital's share of factor spending. $A=Y/(K^\alpha L^{1-\alpha})$ needs quantities and output.

Q: Own-price elasticity under Cobb-Douglas?
A: Exactly minus one.

Q: Lucas (1990) puzzle?
A: With identical technology, returns to capital in India should be about 58 times US returns.

Q: Lucas's two fixes and the results?
A: Human capital: about 5. Add spillovers: about 1.04.

Q: Why did Redding and Sturm add a model?
A: To test the mechanism, quantify control contamination and run counterfactuals.

Q: Kehoe and Kehoe model: functional forms?
A: Cobb-Douglas utility; Leontief intermediates with Cobb-Douglas value added.

Q: Six questions to critique a CGE?
A: Generic results? Source of elasticities? Sensitivity? Untargeted validation? Omissions? Hidden barriers?
