---
course: PP419
topic: 3
title: Difference-in-Differences
status: third draft (session examples added)
tags: [PP419, difference-in-differences, event-studies, parallel-trends, DDD]
---

# PP419 Topic 3: Difference-in-Differences

> **How this note works:** each section teaches the material in full, then ends with a short **Check yourself** block. Read first, recall second.
> **Sources:** Topic 3 slides (cited as "s."), Lectures 4 and 5 (22 and 29 Oct 2026), the DDD part of the prior-year lecture (13 Nov 2025), Exercise 5, Redding & Sturm (2008), Topic 6 slides, Bertrand, Duflo & Mullainathan (2004), your PP455 notes. Section 11 comes from our working session.
> **No past-paper questions or solutions are in this file.** They are in [[PP419_T3_Exam-Bank]], so you can use this note for audio without spoiling the papers.
> **Labels:** [outside] = not in the PP419 materials. [PP455] = from last year's note. [my reading] = follows from the material but is not stated in it. [practice] = example written for this note. [beyond syllabus] = optional depth.

---

## 0. The topic at a glance

### 0.1 The argument in eight steps

1. Many policies cannot be randomised, so we look for events that create treated and untreated groups for reasons unrelated to the outcome.
2. The two groups usually differ in *level*, so comparing them afterwards is misleading. The world also changes over time, so comparing before and after is misleading too.
3. DiD combines the two. It takes the treated group's change and subtracts the control group's change.
4. This is causal only if the treated group would have changed by the same amount as the control group without treatment: **parallel trends**.
5. That assumption is about something nobody observes. It cannot be tested, only supported with evidence. Most of a good DiD paper is that evidence.
6. With several periods you can look at pre-trends and trace how effects develop: **event studies**.
7. If units are treated at different times *and* effects vary, the standard regression can be biased even when parallel trends holds.
8. If parallel trends looks doubtful, you can choose better controls (matching), subtract out the confounder (DDD), or use synthetic controls ([[PP419_T4_Synthetic-Controls]]).

### 0.2 What PP419 adds to PP455

| You already have | PP419 adds |
|---|---|
| The 2×2 table and the dummy regression | Four specifications that give the *same* number, and when they stop doing so |
| "Parallel trends can't be tested" | Naming the violation in a *particular* setting and designing evidence against it |
| Pre-trends as a check | Base-period choice can create or hide a pre-trend |
| "TWFE is useful when treatment is staggered" | **Reverse this.** Staggered timing is where static TWFE can be biased |
| "Find a valid control group" | Matching to select one, and controls that are themselves partly treated |
| `robust` standard errors | Clustering by unit, about 50 clusters, and the failure with one treated unit |
| Not covered | Triple differences (DDD) |

---

## 1. Why we need DiD

### 1.1 Life without experiments

Randomisation makes treatment independent of everything else that affects the outcome, so a simple comparison of means is causal. Many questions cannot be studied that way. Nobody will randomly assign term limits to politicians, and randomising zero-tolerance policing across cities would be politically very hard.

The alternative is a **natural experiment** (or quasi-experiment): a real-world event that creates plausibly exogenous variation in who is treated. The course covers four ways of using one: instrumental variables, DiD, synthetic controls and regression discontinuity.

Sturm's way of seeing them is useful. Each method **imitates an experiment and pays for it with an extra assumption**. When you judge a study, ask what the ideal experiment would have been, and what you must believe for this design to stand in for it. For DiD, the price is parallel trends.

### 1.2 Two simple comparisons that fail

Suppose one region cuts bus fares in 2015 and you want the effect on employment. [practice; illustrative numbers]

| Share of adults in work (%) | 2014 | 2016 | Change |
|---|---|---|---|
| Region with cheaper fares | 62 | 66 | **+4** |
| Other regions | 68 | 70 | **+2** |
| Gap | −6 | −4 | **+2** |

**Before–after, treated region only: +4.** This assumes nothing else changed. But employment rose by 2 points in regions with no fare cut, so part of the 4 would have happened anyway.

**Treated against control, afterwards only: −4.** This assumes the regions would have been identical without the policy. But the treated region was already 6 points behind. Read naively, the policy looks harmful.

**DiD: 4 − 2 = +2.** The control group's change is used as the estimate of what would have happened anyway. Notice that the two naive comparisons do not even agree on the sign.

### 1.3 What the two differences remove

- The **first difference** (after minus before, within a group) removes everything about that group that is fixed over time: geography, history, long-standing wealth.
- The **second difference** (treated change minus control change) removes everything that changes over time but hits both groups equally: recessions, inflation, national policy.
- **What survives** is anything that changes over time *and* does so differently in the two groups. That includes the treatment effect. It also includes any confounder with the same pattern, and this is why DiD can fail.
![[Pasted image 20261229224719.png]]



### Check yourself: section 1

> [!question]- **Q1.** What does each of the two differences remove, and what is left?
> The first removes fixed differences between groups. The second removes shocks common to both. What is left is anything time-varying *and* different across groups: the treatment effect plus any confounder of that kind.

> [!question]- **Q2.** In the bus fare example, what would you have to believe for each naive comparison to be causal?
> Before–after: nothing else affecting employment changed between 2014 and 2016. After-only: the regions would have had the same employment rate without the policy. The table contradicts both.

---

## 2. Estimand, estimator and regression

### 2.1 The estimand: TOT

DiD estimates the **effect of treatment on the treated (TOT)**: the average effect for the units that were actually treated, during the post-treatment periods in the data.

$$\text{TOT} = E[Y_{1,post} - Y_{0,post} \mid T=1]$$

Here $Y_{1}$ is the outcome with treatment and $Y_{0}$ the outcome without it. The estimate says nothing directly about what the policy would do to the control group. In Redding & Sturm it is the effect of division on *border cities*, not on German cities in general.

### 2.2 The two-period estimator

$$\hat\beta_{DD} = [\bar y_t^{Post} - \bar y_t^{Pre}] - [\bar y_c^{Post} - \bar y_c^{Pre}]$$

Four averages and three subtractions. No regression is needed, which is why Card & Krueger could present their minimum wage result as a small table.

### 2.3 Where the assumption enters

It is worth seeing exactly where parallel trends does its work. Start from what the four means estimate:

$$\text{DiD} = \big(E[Y_{1,post} \mid T=1] - E[Y_{0,pre} \mid T=1]\big) - \big(E[Y_{0,post} \mid T=0] - E[Y_{0,pre} \mid T=0]\big)$$

Now add and subtract the unobserved counterfactual $E[Y_{0,post} \mid T=1]$ and regroup:

$$\text{DiD} = \text{TOT} + \underbrace{E[Y_{0,post}-Y_{0,pre} \mid T=1] - E[Y_{0,post}-Y_{0,pre} \mid T=0]}_{\text{bias}}$$

The bias term is the difference between how the treated group *would have* changed and how the control group *did* change. Parallel trends says it is zero. You can never compute it, because $E[Y_{0,post} \mid T=1]$ is never observed.

### 2.4 The regression version

$$Y_{it} = \beta_0 + \beta_1 T_i + \beta_2 A_t + \beta_3 (T_i \times A_t) + u_{it}$$

$T_i$ equals 1 for units in the treatment group in *all* periods. $A_t$ equals 1 for *all* units after treatment. Switch the dummies on and off to get the four cell means:

| | Before ($A_t=0$) | After ($A_t=1$) | Change |
|---|---|---|---|
| **Control** ($T_i=0$) | $\beta_0$ | $\beta_0+\beta_2$ | $\beta_2$ |
| **Treated** ($T_i=1$) | $\beta_0+\beta_1$ | $\beta_0+\beta_1+\beta_2+\beta_3$ | $\beta_2+\beta_3$ |
| **Gap** | $\beta_1$ | $\beta_1+\beta_3$ | $\beta_3$ |

How to read each coefficient:

- $\beta_0$: the control group's average before treatment.
- $\beta_1$: the gap between the groups before treatment. A non-zero value is not a problem.
- $\beta_2$: the change in the control group, used as the counterfactual change.
- $\beta_3$: the extra change in the treated group. **This is the DiD estimate.**

**Why use the regression if four means give the same answer?** It produces a standard error, it extends to many periods, it can trace effects over time, and it lets you add interactions and carefully chosen controls.

### 2.5 The fixed-effects version

You can replace the treatment dummy with a separate dummy for every unit, $\alpha_i$, and the after dummy with a dummy for every period, $\delta_t$:

$$Y_{it} = \alpha_i + \delta_t + \gamma D_{it} + u_{it}$$

$D_{it}$ is the old interaction. $T_i$ and $A_t$ can no longer be estimated, because they are perfectly multicollinear with the new dummies. This is the **two-way fixed effects (TWFE)** regression.

#### The surprising result: $\hat\gamma = \hat\beta_3$ exactly

All four of these give the same point estimate, to machine precision:

1. Four group means.
2. Treatment dummy, after dummy and interaction.
3. Time dummies in place of the after dummy.
4. Unit fixed effects in place of the treatment dummy, with either version of the time controls.

**Intuition.** DiD is identified by one thing: how the *average* treated–control gap changes from before to after. Unit fixed effects allow each city its own level, but the average of the treated cities' levels is still removed by the same subtraction. Time dummies allow each year its own shock, but the average over the post-period is still removed. The extra flexibility is orthogonal to the variation that identifies the effect.

#### When the equivalence holds

- The panel is **balanced**: every unit is observed in every period.
- There are **no additional control variables**.
- Treated units are all treated **at the same time**. [my reading: with staggered timing there is no single "after" dummy to replace]

It is *not* because the outcome is a growth rate, which is a tempting wrong answer. It works in levels too. I checked the first two conditions on simulated data: breaking either one makes the four versions diverge.

#### What does change

The **standard error**. Fixed effects soak up variation that would otherwise be in the error term, which lowers it. They also use up degrees of freedom, which raises it. With 119 cities you replace 1 parameter with 118. Which force wins is an empirical matter.

#### What this means for credibility

If the point estimate has not moved, the fixed effects cannot have removed any bias. A paper that adds unit fixed effects to a simple DiD and calls the unchanged coefficient "robust" has shown nothing. **Fixed effects do not make parallel trends more plausible.** The treatment dummy was already removing everything they remove that matters.

#### Then why did Redding & Sturm use time dummies?

For their readers. German fertility fell sharply from the 1960s, and readers would worry that this contaminated the results if time dummies were missing. It is a common shock, so either version handles it. Including the dummies pre-empts a question that would otherwise come up in every seminar.

### Check yourself: section 2

> [!question]- **Q3.** Write the DiD regression and say what each coefficient measures.
> $Y_{it} = \beta_0 + \beta_1 T_i + \beta_2 A_t + \beta_3 (T_i \times A_t) + u_{it}$. In order: control mean before; pre-treatment gap; change in the control group; extra change in the treated group, which is the DiD.

> [!question]- **Q4.** Write DiD as TOT plus bias. What is the bias in words?
> How the treated group would have changed without treatment, minus how the control group actually changed.

> [!question]- **Q5.** Adding city fixed effects leaves $\hat\gamma$ unchanged. Why, under what conditions, and what does it tell you about causality?
> They are orthogonal to the interaction, given a balanced panel, no other controls and common timing. It tells you nothing about causality. Only the standard error changes.

---

## 3. Parallel trends

### 3.1 What it says

> **Parallel trends:** in the absence of treatment, the average outcome in the treated group would have changed by the same amount as in the control group.

Read it slowly, because three things are easy to get wrong:

- It is about a **counterfactual**: the treated group's path *without* treatment, during the treatment period.
- It is about **changes, not levels**. The groups can start far apart.
- The control group **does not have to be stable**. It can boom or collapse, as long as the treated group would have done the same.

Sturm calls it a "pretty heroic" claim. You are asserting that nothing except the policy pushed the two groups apart. The natural reply is "how do you know?", and the rest of the paper is your answer.

### 3.2 What breaks it, and what does not

| Omitted factor | Breaks it? | Why | Redding & Sturm example |
|---|---|---|---|
| Changes over time, same effect on both groups | No | Time dummies absorb it | National fall in fertility |
| Differs across groups, fixed over time | No | Treatment dummy or unit fixed effects absorb it | Some cities having always been richer |
| Changes over time **and** differently across groups | **Yes** | Nothing absorbs it | Coal's decline, *if* border cities had more coal |

**The subtle case is a common shock with uneven effects.** The post-war decline of coal is one national event. If one group has more mining towns, it hits that group harder, and it belongs in the third row. "It happened everywhere" is not a defence unless it also *mattered equally* everywhere.

This gives you a template for any setting. Say **what** changed, **when**, and **why it affected one group more**. If your sentence is missing one of those three parts, you have not yet named a violation.

### 3.3 Levels, logs and growth rates

Parallel trends in one unit of measurement is not parallel trends in another.

**Levels against logs.** [PP455] Youth unemployment falls from 30% to 20%, while older workers' falls from 10% to 5%. In percentage points the DiD is $-10-(-5) = -5$: youth gained more. In logs it is $\ln(20/30)-\ln(5/10) = -0.41+0.69 = +0.29$: youth gained less. The sign flips because the starting levels are so different. You have to argue for the metric that makes equal changes plausible.

**Growth rates.** Redding & Sturm use population *growth* as the outcome. The assumption is then that the **gap in growth rates** would have stayed at its pre-war level. [my reading of their equation] Two things follow:

- A non-zero pre-war gap would not in itself violate the assumption. What would worry you is an *unstable* gap.
- Finding a gap close to zero is stronger evidence, because then the population *levels* were also moving in parallel.

### 3.4 Pre-trends: useful, not conclusive

If you have several periods before treatment, you can check whether the two groups moved together. There are two ways to do it:

1. **Plot it.** Draw both groups' average outcomes over time, usually as an index set to 1 in the first period, or plot the gap between them.
2. **Estimate it.** Interact the treatment dummy with each pre-treatment period. These are placebo effects and should be close to zero (section 6).

**What good pre-trends show.** The two groups responded similarly to whatever happened in those years. This is close to *necessary*. If they were already drifting apart, it is hard to argue they would have stopped.

**What they do not show.** That the groups would have kept moving together during the treatment period. A new shock can arrive at the same time as the treatment. Pre-trends cannot see it, because it had not happened yet.

So the correct wording is that good pre-trends **support** parallel trends, or are **circumstantial evidence** for it. They never "satisfy", "prove" or "confirm" it.

Three further cautions:

- **It is partly a judgement.** Sturm compares it to a beauty contest: people can reasonably disagree about whether a line is flat enough.
- **Insignificant is not the same as zero.** With noisy data, a large pre-trend can be statistically insignificant. Look at the point estimates and the width of the intervals as well as the stars. [outside: often called the low-power problem of pre-trend tests]
- **The choice of base period matters.** See section 4.7.

### 3.5 Anticipation and the treatment date

Treatment often has several possible start dates: announcement, legislation, construction, opening. Each defines a different effect, so you must choose one and defend it.

If people react to the announcement, outcomes move *before* the official start. In an event study this appears as non-zero coefficients just before treatment. It looks like a failed pre-trend, but it may be a **real, early effect**. [PP455] Knowledge of the setting separates the two:

| | Anticipation | Different underlying trends |
|---|---|---|
| When does the gap open? | Around the announcement | Well before anyone knew |
| Is there a reason to act early? | Yes, for example buying a house near a planned line | No |
| What to do | Date treatment from the announcement | Change the control group or the design |

### 3.6 Signing the bias

Saying "there may be bias" is weak. Saying which way it runs is much stronger. You need two links:

1. Did the omitted factor move more in the **treated** group or the **control** group after treatment?
2. Does it **raise** or **lower** the outcome?

| | Raises the outcome | Lowers the outcome |
|---|---|---|
| **Hits the treated group more** | Estimate too high | Estimate too low |
| **Hits the control group more** | Estimate too low | Estimate too high |

If the true effect is negative, "too low" means the damage is **overstated**. Always finish by saying what the bias does to the *size* of the effect, not just its sign.

**Watch for base effects in growth rates.** A bombed city starts the 1950s with a small population, so rebuilding produces a high growth *rate*. Destruction therefore *raises* measured post-war growth, which is the opposite of what most people first guess.

### 3.7 The toolkit for defending parallel trends

| Evidence | What it helps with | What it cannot rule out |
|---|---|---|
| Parallel pre-trends | Long-standing differences in trend | A new shock at the time of treatment |
| Matching or a different control group | Observable differences between groups | Anything unobserved |
| Characteristic × time dummies | One specific, measured confounder | Confounders you did not measure |
| Placebo place or placebo date | The design producing effects from nothing | A confounder found only in the real treated group and period |
| Effect is stronger where theory says it should be | Rival stories that predict a different pattern | Rivals that predict the same pattern |
| Institutional knowledge | Other policies at the same time | What nobody recorded |

No single row is enough. A convincing paper lists the most dangerous rival explanations and matches each one with the row that addresses it. Redding & Sturm do exactly this.

### Check yourself: section 3

> [!question]- **Q6.** State parallel trends in one sentence that could not be misread as a statement about pre-trends.
> Without the treatment, the treated group's average outcome *would have changed over the treatment period* by the same amount as the control group's.

> [!question]- **Q7.** A national recession hits during the treatment period. Is parallel trends violated?
> Only if it affected the two groups differently, for example because one is more exposed to manufacturing. An equal effect is absorbed by the time dummies.

> [!question]- **Q8.** Flat pre-trends for ten years. What have you learned, and what have you not?
> Learned: the groups responded alike to ten years of shocks, which supports the assumption. Not learned: whether something other than the treatment pushed them apart afterwards.

> [!question]- **Q9.** An omitted factor hits the *control* group more and lowers the outcome. The true effect is negative. Is the estimate too large or too small in size?
> The control group's change is too low, so treated minus control is too high, meaning less negative. The damage is **understated**.

---

## 4. Case study: Redding & Sturm (2008)

*The Costs of Remoteness: Evidence from German Division and Reunification*, American Economic Review. This is the course's central DiD paper and returns in [[PP419_T7_Calibration]].

### 4.1 The question and the idea

Do places prosper because they are close to other markets? Rich regions tend to have good market access, but they also tend to have good institutions, climate and history, so a cross-section cannot separate them.

The paper uses a shock that changed market access and little else. After the Second World War, Germany was split almost down the middle. Two states were founded in 1949, and from 1952 the border was physically sealed. A city such as Kassel had been at the centre of an integrated country and was now at its edge.

**The key idea:** every West German city lost trading partners in the east, but cities near the new border lost *more*, because trade falls sharply with distance. Comparing near and far cities, before and after, gives a DiD.

### 4.2 The mechanism

1. The border closes. Firms lose customers and consumers lose access to goods made in the east.
2. Real wages fall in all West German cities, but most in cities close to the border.
3. Workers leave border cities for cities further west.
4. As people leave, housing in border cities becomes cheaper, which offsets the lower wages for those who stay.
5. Migration stops when real wages are equal everywhere again. Border cities are then permanently smaller.

The model makes **two predictions**, and the second does a lot of work later:

- Border cities decline relative to other West German cities.
- The decline is **larger for small cities**. A big city has a large internal market. A small one depends on selling to others. Sturm's analogy: a trade war hurts Belgium far more than the United States.

### 4.3 Why it is a credible natural experiment

- **The border was drawn for military reasons.** It followed occupation zones of roughly equal population, not the prospects of particular cities.
- **Institutions are held constant.** Treated and control cities are in the same country throughout.
- **The shock is large, sudden and long.** Trade across the border went from full integration to almost nothing for 40 years.
- **There are pre-war data**, so pre-trends can be examined.

### 4.4 The data, and why each choice matters

The panel has 119 West German cities. Twenty lie within 75 km of the East–West border and are treated. The other 99 are controls. Growth is measured over seven periods: 1919–25, 1925–33, 1933–39, 1950–60, 1960–70, 1970–80 and 1980–88. That gives $119 \times 7 = 833$ observations.

**Population is the only outcome.** There were no reliable city-level data on GDP, wages or unemployment going back to 1919.

**Cities are chosen by 1919 population (over 20,000), not by recent population.** Recent population is a *post-treatment outcome*. If you selected on 2010 size, border cities that shrank would fall below the threshold and disappear. The surviving border cities would be the ones that did unusually well, and the estimated decline would be too small. **General rule: never select the sample on something the treatment can change.**

**Growth between 1939 and 1950 is dropped.** Those years are neither clearly before nor clearly after treatment, and they are distorted by bombing and refugee movements. The paper reports that including them does not change the results.

**West Berlin and three Saarland cities are excluded.** West Berlin was an island inside East Germany. The Saarland was under French administration for part of the period and its data are poor.

### 4.5 The specification

$$gpop_{it} = \beta_0 + \beta_1 B_i + \beta_2 (B_i \times D_t) + \delta_t + u_{it}$$

- $gpop_{it}$: annualised population growth of city $i$ in period $t$, in per cent.
- $B_i$: 1 if the city is within 75 km of the border.
- $D_t$: 1 during division (1950–88). It does not appear alone, because the time dummies absorb it.
- $\delta_t$: a full set of time dummies.
- $\beta_2$: **the DiD estimate**. Note that it is $\beta_2$ here and $\beta_3$ in the generic regression.
- Standard errors are clustered by city.

### 4.6 Results

#### The picture

The paper plots total population in each group as an index (1919 = 1). Reading off the slides (s.14–15):

- **Before the war** the lines stay close. Border cities slip behind by a little under 0.1 index points in 1933 and have caught up by 1939.
- **After 1950** they separate. The control index climbs from about 1.3 to 1.8 by 1980. The border index rises in the 1950s, then flattens and drifts down.
- **By 1980** the gap is about 0.3 index points, and it stays there.

Most of the gap comes from control cities *growing* while border cities stagnate. Decline here is mainly a failure to grow, which Sturm describes as typical of places hit by a negative shock.

Note that 0.3 is measured in units of *1919 population*. It is not a 30% shortfall.

#### The numbers

| Specification | Estimate (SE) | Significance |
|---|---|---|
| **Border × division** | **−0.746** (0.182) | 1% |
| Border (pre-war gap) | 0.129 (0.139) | None |
| Border × 1950–60 | −1.249 (0.348) | 1% |
| Border × 1960–70 | −0.699 (0.283) | 5% |
| Border × 1970–80 | −0.640 (0.355) | 10% |
| Border × 1980–88 | −0.397 (0.147) | 1% |
| 0–25 km × division | −0.702 (0.257) | 1% |
| 25–50 km × division | −0.783 (0.189) | 1% |
| 50–75 km × division | −0.620 (0.374) | 10% |
| 75–100 km × division | +0.399 (0.341) | None |
| Small cities | −1.097 (0.260) | 1% |
| Large cities | −0.384 (0.252) | None |

#### Reading the headline number

During division, border cities' populations grew about **0.75 percentage points per year** more slowly than other West German cities, relative to the pre-war gap. The paper cumulates this to a relative decline of around one-third over 1950–88. It sounds small per year and is very large over four decades.

#### What the other rows add

**Over time.** The effect is largest in the 1950s and then shrinks, but it is still significant in the 1980s. The adjustment to a spatial shock takes decades, so an evaluation that stopped after five or ten years would miss most of it.

**By distance.** The effect is negative in each band up to 75 km and disappears beyond it. This supports the 75 km cut-off, which would otherwise look arbitrary. The nearest band is slightly *smaller* than the next, though not significantly. The authors suggest this reflects heavy subsidies near the border: about half of regional policy spending in the 1970s and 1980s went to the border region. If the subsidies worked at all, the estimates are a **lower bound** on the damage.

**By city size.** The effect for small cities is nearly three times that for large ones, as the model predicts.

#### Why run the regression when the picture is so clear?

- It provides standard errors.
- It gives every city equal weight. The indices add up populations, so they are dominated by big cities.

It does **not** make the design more causal. Whatever breaks parallel trends in the regression breaks it in the picture too.

### 4.7 The pre-trends, examined critically

The average pre-war gap is small and insignificant: 0.129, with $t \approx 0.93$. But that average hides movement. Border cities grew *more slowly* than controls in the first two pre-war periods and *faster* in 1933–39. The reasons discussed in class include the Depression and the recovery from it, rearmament, and changes in city boundaries.

This matters for the choice of **base period**, the period against which all effects are measured. The paper pools all of 1919–39. Suppose it had used only 1933–39:

- Border cities were then doing unusually well, so every later period looks worse by comparison. The post-war effects would be **overstated**.
- The two earlier periods would also look bad by comparison, producing large and significant **placebo effects**. The event-study graph would appear to show a failed pre-trend.

A small numerical version [practice]: let the treated–control gaps be −0.3, −0.3 and +0.6 before treatment and −0.8 after.

| Base | Effect after treatment | Earlier pre-period coefficients |
|---|---|---|
| Average of all three (= 0) | −0.8 | −0.3, −0.3, +0.6 |
| Last period only (= +0.6) | −1.4 | −0.9, −0.9 |

The data are the same. Only the base has changed. Using one period as the base means trusting that it was a normal one.

There is also a mechanical reason for the pattern. Consecutive growth rates share an endpoint, so if a city's population is temporarily low in 1933, growth looks low before 1933 and high after it. Pooling averages this out.

### 4.8 The rival explanations

The pre-trends are good, but that does not settle the matter. After 1949, something else might have pushed border cities down or interior cities up. The paper takes the main candidates one at a time.

#### Rival 1: industrial structure

**The worry.** Border cities may have specialised in industries that declined after the war, especially coal. They would be "little Detroits", and the border would be irrelevant.

**The test.** Match each border city to the one control city that was most similar in 1939, then re-run the DiD on the 40 cities.

| Matched on | Border × division |
|---|---|
| Population | −0.921 |
| Total employment | −1.000 |
| Employment in 28 sectors | −0.888 |
| 28 sectors, controls 100–175 km from the border | −0.782 |

**The result.** All are significant at 1% and none is smaller than the baseline. If anything, border cities had *healthier* industries than average. The last row also excludes the Ruhr, where almost all West German mining was located.

#### Rival 2: war destruction

**The worry.** Cities that were bombed differently would have rebuilt differently.

**The test.** Add rubble per head, or the share of dwellings destroyed, interacted with every year dummy. This lets destruction affect growth differently in each period without assuming a pattern.

**The result.** −0.737 and −0.656. Border cities had marginally *less* destruction than others, but the difference is not significant. Destruction raised growth in the 1950s, through rebuilding, and had little effect afterwards. (These regressions have slightly fewer observations, because the data are missing for some cities.)

#### Rival 3: refugees

**The worry.** Millions of Germans fled the former eastern territories, and more of them settled near the new border. If they later moved on, border cities would shrink for reasons unrelated to market access.

**The test.** Add the refugee share in 1961 × year dummies.

**The result.** −0.678. This is also a good worked example of signing bias:

- *Link 1:* border cities had a **higher** refugee share, by about 5 percentage points.
- *Link 2:* a higher share predicts **slower** growth in the 1950s (−0.056, significant at 5%), consistent with refugees moving on.
- Positive × negative = negative. The baseline is slightly **too negative**, and controlling for refugees moves it towards zero, from −0.746 to −0.678. The confounder is real but small.

#### Rival 4: Western European integration

**The worry.** Perhaps border cities did not fall behind. Perhaps western cities pulled ahead, because of trade with France, Belgium and the Netherlands.

**The test.** Add a dummy for being within 75 km of the *western* border, interacted with division.

**The result.** The western effect is 0.032 and insignificant, and the main estimate is −0.730. The timing also fits badly: the border effect is strongest in the 1950s, before integration had gone far.

#### Rival 5: fear of another war

**The worry.** People may have left because they did not want to live on the likely front line. This is the hardest rival, because fear is **unobserved** and arises only **after** division. You cannot match on it or control for it.

**The evidence is therefore indirect:**

- **City size (the strongest).** Wars have usually hit big cities hardest, so fear predicts that large cities should lose most. The data show the opposite, which is what market access predicts.
- **Military doctrine.** Under "massive retaliation", any war would have become nuclear and engulfed all of West Germany. Moving 100 km west would not have helped.
- **Opinion polls.** In 1954 only 3% of respondents named fear of war among their main worries.
- **The Fulda Gap.** Border cities nearer the expected invasion route did not decline more than other border cities.
- **East Germany.** The same regression for East German cities gives an effect near zero. There, planners rather than markets allocated resources. So being near the border was not enough by itself to cause decline.

**The general lesson** is the logic of the first point. When you cannot measure a rival explanation, find a prediction on which it *disagrees* with yours, and look at the data there.

### 4.9 What the estimate means, and what it does not

$\hat\beta_2$ is a **relative** effect: border cities compared with other West German cities. It is not the effect of division compared with a world without division, because the control group is not really untreated:

- **Control cities lost market access too**, only less. That makes the gap *understate* the total harm to border cities.
- **People who left border cities moved to control cities**, raising growth there. That makes the gap *overstate* it.

The time dummies also absorb any effect of division shared by all West German cities. DiD cannot recover it. To say anything about absolute or aggregate effects you need a model that describes how people and trade move between cities. That is why the second half of the paper is a calibration.

### 4.10 Reunification: running the experiment backwards

In 1990 the border disappeared, so border cities should recover. Comparing 1980–88 with 1992–2002, they did slightly better after reunification, but the difference is small and insignificant (Border × division = −0.127, SE 0.128).

The authors expected a smaller effect. East Germany was much poorer and smaller than what had been lost in the 1940s, border subsidies were phased out by 1994, and business links take time to rebuild. A weak result in the predicted direction is mild support, not strong confirmation.

### 4.11 Verdict

**Convincing:** the border's location is unrelated to city prospects, pre-war paths are similar on average, the effect fades with distance, and the size pattern fits the theory while contradicting the main unobserved rival.

**Less convincing:** the pre-war sub-periods are uneven, with only 20 treated cities; fear of war is excluded only indirectly; and the controls are partly treated. [my reading]

### Check yourself: section 4

> [!question]- **Q10.** Give the design in one breath: units, treatment, control, outcome, estimand.
> 119 West German cities; 20 within 75 km of the East–West border; 99 others; annualised population growth; the effect of division on border cities relative to other West German cities (a TOT).

> [!question]- **Q11.** Interpret −0.746 in words and units.
> During division, border cities' populations grew about 0.75 percentage points per year more slowly than other West German cities, relative to the pre-war gap.

> [!question]- **Q12.** For each of the five rivals, name the test and what it found.
> Industry: matching, no smaller. War damage: destruction × year, −0.74 and −0.66. Refugees: share × year, −0.68. Western integration: western border × division, near zero. Fear of war: indirect evidence, above all that small cities lost most.

> [!question]- **Q13.** Why can matching not deal with fear of war?
> Matching uses observed, pre-treatment characteristics. Fear is unobserved and arises only after division.

> [!question]- **Q14.** Why would using only 1933–39 as the base make the paper look both stronger and weaker?
> Stronger, because the post-war effects would be larger. Weaker, because the earlier pre-war coefficients would look like a failed pre-trend.

---

## 5. Choosing the control group

### 5.1 What you are looking for

A good control group for DiD has two properties:

1. **Its change is a believable stand-in** for the treated group's counterfactual change. Similar levels are not required. But units that look alike are more likely to respond alike to later shocks, so similarity is still a useful guide.
2. **The treatment does not affect it.** Otherwise its change includes part of the effect you are measuring.

These can conflict. Neighbouring units are usually the most similar and also the most exposed to spillovers.

### 5.2 Matching combined with DiD

#### The idea

You have 20 treated and 99 possible control cities. Nothing obliges you to use all 99. Matching picks the most comparable ones, and then you run an ordinary DiD.

**Keep the two roles separate.** Matching happens "in the machine room" and only *selects the control group*. The causal estimate comes from the DiD. This is different from pure matching, where the comparison of matched levels *is* the estimate and every unobserved level difference is a problem. Here, unobserved *fixed* differences are still removed by differencing.

#### The mechanics

For each treated city $i$ and each candidate $j$, compute the distance across $K$ pre-treatment characteristics:

$$D_{ij} = \sum_{k=1}^{K} (X_{ik} - X_{jk})^2$$

Then choose the candidate with the smallest $D_{ij}$.

**Example.** [practice] A treated city has 4,000 workers in chemicals and 10,000 in metals. Candidate A has 5,000 and 9,000. Candidate B has 4,000 and 14,000. In thousands, $D_A = 1^2 + 1^2 = 2$ and $D_B = 0^2 + 4^2 = 16$, so A is the match. B is identical in one sector but far off in the other, and squaring penalises large misses.

#### The design choices

- **How many matches?** One match per city gives the most similar control group. A second match adds observations and power, but it is by definition less similar. You are trading precision against bias.
- **With or without replacement?** With replacement, two treated cities can share the same control.
- **Which units of measurement?** The distance is sensitive to scale. If one variable is a headcount in the thousands and another is a share between 0 and 1, the share will never matter. Dividing each variable by its standard deviation fixes this.
- **Propensity score?** You can estimate each unit's probability of treatment and match on that. The logic is that two units had the same chance of treatment and only one, by luck, received it. That makes no sense for German cities, whose treatment is fixed by location.

#### What matching cannot do

- It works only on characteristics you **observe**.
- It works only on characteristics measured **before** treatment. Matching on later values would condition on outcomes of the treatment.
- With a **single** pre-period you can match on levels but not on trends. You are then assuming that similar levels imply similar growth.

**A detail in Table 4.** When cities are matched only on population or total employment, the Border coefficient becomes positive and significant (about 0.31 and 0.34), so matched pairs differed in pre-war growth. Matching on 28 sectors brings it back to about 0.08. Similar size did not guarantee similar dynamics, but similar structure did better. [my reading]

### 5.3 Matching with DiD, or synthetic control?

Both improve the comparison group using pre-treatment characteristics, and both can include past values of the outcome.

| | Matching + DiD | Synthetic control |
|---|---|---|
| Number of treated units | Several | Usually one |
| Counterfactual | A best match for each treated unit | A weighted average of several controls |
| Inference | Clustered standard errors | Comparison with placebo effects |
| Judged by | Pre-trends of the matched groups | Fit between the unit and its synthetic version |

### 5.4 When the treatment reaches the control group

Ask what the policy does to the *controls*. There are two cases, and they push in opposite directions.

**Relocation.** The policy moves activity between groups. When border cities lose people, control cities gain them. The gap then counts the same movement twice, once as a loss and once as a gain. As a measure of the total effect, DiD is **too large**.

**Leakage.** The treatment spreads to controls in the same direction. A hand-washing campaign in some villages is copied by neighbouring ones. [practice] The controls improve too, the gap narrows, and DiD is **too small**.

| | Controls move | DiD against total effect |
|---|---|---|
| **Relocation** | Opposite to the treated group | Too large |
| **Leakage** | Same way as the treated group | Too small |

**What you can do:**

- Drop the controls nearest to treated units and see whether the estimate changes.
- Estimate effects by distance ring. If they fade quickly, distant controls are probably unaffected.
- Accept that you are estimating a *relative* effect, and say so.
- For an aggregate effect, use a calibrated model or larger units, such as whole cities or regions, within which the relocation takes place.

**Never scale a relative effect up to the whole economy without this check.** "The treated units fell by 8% and make up half the total, so the total fell by 4%" assumes that the untreated half did not react.

### 5.5 Placebo tests

A placebo asks the design to find an effect where there is none.

- **Placebo place:** pretend an untreated unit was treated.
- **Placebo date:** pretend treatment happened earlier, using only pre-treatment data.

You hope for an estimate that is small and clearly insignificant. A significant placebo effect means the design manufactures effects, which undermines the main result.

**Rule for placebo places: leave out the units that were really treated.** If they stay in the comparison group, their real effect shifts it, and the placebo unit will appear to move in the *opposite* direction.

### 5.6 Which control variables to add

**Do not add anything the treatment can change.** In Redding & Sturm, controlling for post-war wages or house prices would be a mistake. Falling wages and prices are *how* lost market access works, so holding them fixed removes part of the effect. These are **bad controls** ([[PP419_T1_Causal-Inference]]).

**Safer:** a characteristic measured *before* treatment, interacted with time dummies. For example, 1939 coal share × year allows coal cities to follow their own path in every period. Without the interaction it does nothing useful, because fixed differences are already gone.

**The limit:** each characteristic uses one coefficient per period. With 28 sectors, that would absorb almost all the variation. This is why the paper matches on sectors instead of controlling for them.

### Check yourself: section 5

> [!question]- **Q15.** In matching + DiD, which step identifies the causal effect?
> The DiD. Matching only selects the control group.

> [!question]- **Q16.** Two matches per treated unit instead of one: what do you gain and lose?
> More observations and power, but less similar controls.

> [!question]- **Q17.** A new shopping centre raises sales in its district by drawing customers from other districts, which are your controls. Is the DiD too large or too small as a measure of the city-wide effect?
> Too large. This is relocation: controls lose what the treated district gains.

> [!question]- **Q18.** Why add 1939 coal share × year dummies, and not 1939 coal share alone?
> Alone, it is fixed over time, so differencing already removes it. Interacted, it lets coal cities follow a different path.

---

## 6. Event studies

### 6.1 The vocabulary

The terms are used loosely, so pin them down:

- **Staggered treatment** describes the *setting*: different units are treated at different times, and some perhaps never. Example: US states passing a law in different years.
- **Event study** has become a fashionable name for DiD, especially with staggered treatment. Many authors use it for any DiD, so the name does not tell you whether timing is staggered.
- **Static event study:** one treatment dummy, one average effect.
- **Dynamic event study:** a separate effect for each period before and after treatment.

In finance, "event study" means something else: watching a price in a short window around an announcement, with no control group.

### 6.2 Static: one number

$$Y_{it} = \alpha_i + \delta_t + \gamma D_{it} + u_{it}$$

This is the fixed-effects regression from section 2.5. With staggered treatment, $D_{it}$ simply switches from 0 to 1 at different dates for different units. "Static" means the effect is assumed to be one constant, $\gamma$, from the moment treatment begins.

### 6.3 Dynamic: a path

You often want to know whether effects appear at once, build up or fade.

**With common timing this is easy.** Interact the treatment dummy with each period. Redding & Sturm's four decade effects are a dynamic specification.

**With staggered timing you first re-label time** relative to each unit's own treatment date. Suppose California adopts a policy in 1975 and Texas in 1980:

| Calendar year | 1974 | 1975 | 1976 | 1979 | 1980 | 1981 |
|---|---|---|---|---|---|---|
| California | **−1** | **0** | 1 | 4 | 5 | 6 |
| Texas | −6 | −5 | −4 | **−1** | **0** | 1 |

By convention, 0 is the first treated period and −1 the last untreated one. Then estimate one coefficient for each relative period, leaving out −1:

$$Y_{it} = \alpha_i + \delta_t + \sum_{k \neq -1} \gamma_k \, 1[\text{relative time}_{it} = k] + u_{it}$$

(The slides describe this in words; the equation is my notation.)

- $\gamma_k$ for $k \geq 0$: the effect $k$ periods after treatment began.
- $\gamma_k$ for $k \leq -2$: placebo effects, used to assess pre-trends.
- $\gamma_{-1}$ is zero by construction. Everything is measured against it.

**Calendar-time dummies stay in the regression.** You are not moving the data. You are defining new treatment dummies on top of it, so a national shock in 1980 is still absorbed by $\delta_{1980}$.

### 6.4 How to read the graph

Slide 27 shows an example from Schmidheiny & Siegloch (2023): the effect of longer unemployment benefit duration on job search in US states. Read any such graph in this order:

1. **Outcome and units.** Log search intensity, so −0.02 is roughly a 2% fall. The horizontal axis is months relative to the reform.
2. **Base period.** The point at −1 is exactly zero and has no confidence interval, because it is the benchmark and is not estimated.
3. **Pre-periods.** At −3 and −2 the estimates are close to zero and their intervals include it. That supports parallel trends, but modestly: there are only two, and the interval at −3 is wide.
4. **Post-periods.** The effect grows. In months 0 to 2 the intervals still include zero. In months 3 and 4 they do not, and search has fallen by about 3.5 to 4%.
5. **Interpretation.** Longer benefits reduce search, with a delay, perhaps because people take time to learn about the reform. A static estimate would average the early and late months and hide this.

### 6.5 Three practical points

**The base period deserves an argument.** Using −1 is conventional. If that period was unusual, every coefficient shifts, as in section 4.7.

**Long horizons are fragile.** Late adopters are observed for only a few periods after treatment, so the far-right coefficients rest on early adopters alone. Intervals tend to widen, and the *set of units* behind each point changes along the graph. [last point: my reading]

**Treatment can switch off.** If a policy is repealed, you can return the unit to untreated status, or keep it as treated if you think effects linger. That is a judgement about the setting, not a technical rule.

### 6.6 Who is the control group?

With staggered timing, the comparison group includes:

- units that are **never** treated;
- units **not yet** treated;
- in an OLS regression, also units that were **already treated**.

The third group is the problem, and section 7 is about it.

### Check yourself: section 6

> [!question]- **Q19.** What does "static" mean in a static event study?
> One constant effect from the start of treatment onwards. It does not mean that treatment happens at one date.

> [!question]- **Q20.** Why is there no confidence interval at −1?
> It is the omitted base period. All other effects are measured relative to it, so nothing is estimated there.

> [!question]- **Q21.** In a staggered design, how can the regression still include calendar-year dummies?
> Relative time only defines the treatment dummies. Each observation still belongs to a calendar year, and units at different relative times share the same year.

---

## 7. Staggered adoption and heterogeneous effects

### 7.1 The finding

For decades people ran the static regression on staggered policies and assumed it gave an average effect. In the last few years several papers showed that this can be wrong. The result to know is:

> With **staggered treatment** and **heterogeneous treatment effects**, OLS is biased **even if parallel trends holds**.

Both conditions are needed. "Heterogeneous" covers two things: effects that differ across units, and effects that change with time since treatment. Constant, identical effects are hardly ever plausible. Reforms take time to work, and places differ. In practice the question is therefore usually whether timing is staggered.

The bias appears to be worst for static event studies, but it affects dynamic ones as well.

### 7.2 The intuition: forbidden comparisons

Think of OLS as averaging many small 2×2 DiDs. [outside: this decomposition is not in the slides; the "forbidden comparison" idea is in Lecture 5] With staggered timing there are three kinds:

1. **Newly treated against never treated.** Fine.
2. **Early adopters against those not yet treated.** Fine.
3. **Late adopters against those already treated.** Fine *only* if the already-treated group's effect is no longer changing.

The third is the **forbidden comparison**. DiD uses the control group's change as the counterfactual. If those "controls" were treated earlier and their effect is still growing, their change contains *treatment effect*. OLS subtracts it as though it were an underlying trend.

If effects switched on like a light and stayed constant, the already-treated units would have no further change to contaminate the comparison. That is why constant effects make the problem disappear.

### 7.3 A worked example [beyond syllabus]

Two states, three years. Untreated outcomes are zero for both in every year, so parallel trends holds perfectly. The effect is 1 in the first treated year and 4 in the second.

| | Year 1 | Year 2 | Year 3 |
|---|---|---|---|
| **Early** (treated from year 2) | 0 | 1 | 4 |
| **Late** (treated from year 3) | 0 | 0 | 1 |

The true effects are 1, 4 and 1, so the average effect on the treated is **2**. In this case OLS is the average of two comparisons.

**Comparison A: Early against Late, years 1 to 2.** Late is untreated, so this is valid.

$$(1-0) - (0-0) = 1$$

**Comparison B: Late against Early, years 2 to 3.** Early is already treated, and its effect grows from 1 to 4. This is forbidden.

$$(1-0) - (4-1) = -2$$

**The OLS estimate:**

$$\hat\gamma = \frac{1 + (-2)}{2} = -0.5$$

Every true effect is positive, parallel trends holds exactly, and the estimate is **negative**. Repeat it with a constant effect of 2: A gives 2, B gives $(2-0)-(2-2) = 2$, and the average is 2. The bias has gone.

### 7.4 Why Redding & Sturm is safe

Their effects are clearly heterogeneous: by decade, by distance and by city size. But all 20 border cities are treated at once, so there are no already-treated units to act as controls. Heterogeneity then only means that you are estimating an average, and you can see this in Table 2:

$$\frac{-1.249 - 0.699 - 0.640 - 0.397}{4} = -0.746$$

The headline estimate is exactly the average of the four decade effects. [my calculation] The average hides the dynamics but is not distorted by them.

**So heterogeneity alone is not a reason to abandon OLS.** It tells you to report effects by period or by group, not that the average is wrong.

### 7.5 The new estimators

Several papers propose estimators that are robust to heterogeneous effects. The course's reference is **Borusyak, Jaravel & Spiess (2024)**. They all avoid using already-treated units as controls.

Theirs works by imputation [outside]: estimate unit and time effects using only *untreated* observations, use them to predict what each treated observation would have been without treatment, then average the differences.

Two things to keep in mind:

- **They do not relax parallel trends.** They solve a different problem.
- **How much they matter is unsettled.** Sometimes the results are close to OLS and sometimes very different. The slides say "the jury is still out". Sturm's view is that running plain OLS on a staggered design is wrong, even if the correction often turns out to be modest.

### 7.6 Decision rule

```mermaid
flowchart TD
    A[Are treated units treated at different times?] -->|No| B[OLS DiD is fine on this point]
    A -->|Yes| C[Could effects differ across units or over time?]
    C -->|Almost always yes| D[Use a robust estimator and compare it with OLS]
    C -->|No, constant effect| B
    B --> E[Parallel trends still needs defending]
    D --> E
```

### Check yourself: section 7

> [!question]- **Q22.** State the two conditions for the bias, and the assumption that does *not* protect you.
> Staggered timing and heterogeneous effects. Parallel trends does not protect you.

> [!question]- **Q23.** Explain a forbidden comparison in two sentences.
> OLS uses units treated earlier as controls for units treated later. If the earlier units' effects are still changing, that change is wrongly subtracted as if it were the counterfactual trend.

> [!question]- **Q24.** Effects vary a lot across cities, but all were treated in 2010. Do you need a new estimator?
> Not for this reason. OLS gives the average effect on the treated. Report how effects vary, and defend parallel trends.

---

## 8. Triple differences (DDD)

### 8.1 The problem it solves

Sometimes you *know* a simple DiD is contaminated: something else hit the treated places at the same time. If you can find a subgroup in those same places that was hit by the confounder **but not by the treatment**, you can measure the confounder and subtract it.

$$\text{DDD} = \underbrace{\text{DiD for the affected subgroup}}_{\text{treatment + confounder}} - \underbrace{\text{DiD for the unaffected subgroup}}_{\text{confounder only}}$$

Sturm calls it a "repair shop" for DiD. He also warns that many DDD papers are weak, because it is hard to see what is going on and easy to skip over the assumptions.

### 8.2 The two assumptions

1. **The treatment affects only one of the two subgroups.** Otherwise you subtract part of the effect you want.
2. **The confounder affects both subgroups equally.** Otherwise you subtract the wrong amount.

Put together, this is parallel trends in *gaps*: without treatment, the gap between the two subgroups would have changed by the same amount in treated and control places. [my reading] That can hold even when parallel trends fails for each subgroup separately, and this is the point of doing it.

### 8.3 Example 1: fear of war in Redding & Sturm

The course uses this to show the logic *and* how it can fail. The paper itself does not do it.

**The idea.** Suppose people left border cities partly out of fear. Split the population by age:

- **Under 65:** working, so affected by lost market access *and* fear.
- **Over 65:** retired on a fixed pension, so supposedly affected only by fear.

With the lecture's made-up numbers, suppose border cities lose 30% of the young and 5% of the old. The 5% measures fear, so the market-access effect is $-30-(-5) = -25$.

**Why it fails here.** Both assumptions are implausible, and each failure has a direction:

| What goes wrong | Assumption broken | DDD estimate, in size |
|---|---|---|
| Pensioners also suffer: shops and services close, families move away | 1 | Too small |
| Pensioners fear war more, having lived through one | 2 | Too small (a lower bound) |
| Falling house prices attract retirees to border cities | 1 | Too large |

The third is the most interesting. The number of pensioners might *rise*, so their DiD would be positive, and subtracting a positive number makes the estimate more negative. You would also conclude, absurdly, that people liked living near the Iron Curtain.

### 8.4 Example 2: a cleaner case [practice]

In 2016 a province cuts tuition fees for **nursing** degrees. You compare nursing enrolment with other provinces. The confounder is that the province also opened new campuses that year, which raises enrolment in everything.

Use **engineering** enrolment as the unaffected subgroup.

- **Nursing DiD** = fee cut + new campuses.
- **Engineering DiD** = new campuses only.
- **DDD** = fee cut.

**Assumption 1:** the nursing fee cut does not affect engineering enrolment. It could fail if students *switch* from engineering to nursing. Engineering would then fall because of the policy, and DDD would be too large. Always ask whether the two subgroups can substitute for each other.

**Assumption 2:** new campuses raise both by the same amount. It could fail if the campuses mainly offer health courses. DDD would again be too large.

### 8.5 The regression

You run one regression with the data stacked by subgroup, not two separate DiDs, so that you get a standard error for the difference. For the age example, $A_j = 1$ for the under-65 population:

$$\begin{aligned} gpop_{itj} = {} & \beta_0 + \beta_1 B_i + \beta_2 D_t + \beta_3 A_j + \beta_4 (B_i \times D_t) \\ & + \beta_5 (B_i \times A_j) + \beta_6 (A_j \times D_t) + \beta_7 (B_i \times D_t \times A_j) + u_{itj} \end{aligned}$$

| Coefficient | What it captures |
|---|---|
| $\beta_1$ | Border gap before division, for the old |
| $\beta_2$ | Change over time in non-border cities, for the old |
| $\beta_3$ | Young–old gap in non-border cities, before division |
| $\beta_4$ | **The DiD for the old**: the confounder |
| $\beta_5$ | Extra border gap for the young, before division |
| $\beta_6$ | Extra change over time for the young, in non-border cities |
| $\beta_7$ | **The DDD estimate** |

**You need every lower-order term:** three single dummies, three pairs, one triple. Leaving one out loads its variation onto the others and biases them. The prior-year lecture notes that published papers have made this mistake. If you use time dummies, $\beta_2$ drops out.

### 8.6 When you do not need it

- **The shock is common to everyone.** Time dummies already absorb it.
- **The confounder affects only a different subgroup.** Then run an ordinary DiD on the subgroup it misses.
- **You have no subgroup that satisfies both assumptions.** A DDD with implausible assumptions is no improvement on the DiD it was meant to repair.

### Check yourself: section 8

> [!question]- **Q25.** State the two DDD assumptions without mentioning any particular setting.
> The treatment affects only one of the two subgroups. The confounder affects both equally.

> [!question]- **Q26.** In the DDD regression, which coefficient is the estimate, and which one measures the confounder?
> The triple interaction, $\beta_7$. The confounder is $\beta_4$, the DiD for the unaffected group.

> [!question]- **Q27.** The "unaffected" group is in fact harmed a little by the policy, in the same direction as the treated group. What happens to DDD?
> You subtract some of the true effect, so the estimate is too small.

---

## 9. Inference

Section 3 was about bias in the estimate. This section is about whether you can trust its standard error. More in [[PP419_T6_Non-Standard-Standard-Errors]].

### 9.1 Why ordinary standard errors fail

OLS standard errors assume that every observation brings new information. In a panel that is false. If a large plant closes in a city, its growth is low for years, so the errors for that city are correlated over time.

Bertrand, Duflo & Mullainathan (2004) give three reasons why DiD is especially exposed:

1. DiD studies usually have long time series.
2. Typical outcomes, such as wages or employment, are strongly correlated over time.
3. The treatment dummy barely changes within a unit: it is 0 for years, then 1 for years.

These reinforce each other. You believe you have 1,000 observations but have far fewer independent ones, so standard errors are too small and results look significant when they are not.

**Their demonstration is worth remembering.** They assigned *fake* laws to US states at random and estimated their "effects". With conventional standard errors, up to **45%** of these non-existent laws were significant at the 5% level. It should have been 5%.

### 9.2 The solution: cluster by unit

Clustered standard errors allow any pattern of correlation *within* a cluster. In a DiD the default cluster is the cross-sectional unit across all its periods: the city, the state, the firm.

Two conditions are needed:

- **Independence across clusters.** Shocks should not spill from one cluster to another.
- **Enough clusters.** In theory infinitely many, in practice about **50**. Redding & Sturm have 119.

Clustering changes only the standard error, never the point estimate. Heteroskedasticity is handled at the same time.

### 9.3 Which level?

Suppose you have neighbourhoods within boroughs. [practice]

- **Cluster by neighbourhood:** allows correlation over time within a neighbourhood, but assumes neighbourhoods in the same borough are independent.
- **Cluster by borough:** also allows shocks shared across a borough's neighbourhoods. That is more conservative, but leaves fewer clusters.

Go to the higher level if shared shocks are likely *and* you still have around 50 clusters. With 30 boroughs you would be solving one problem by creating another.

### 9.4 Few treated units

Having many clusters in total is not enough. You also need enough **treated** clusters. With one treated unit and 49 controls:

- Clustered standard errors are biased **downward**, often badly.
- You cannot separate the treatment from anything else that happened to that one unit.

The problem is worst with one treated unit and still matters with a handful. Conley & Taber (2011) is the reference on the reading list. The usual answer is [[PP419_T4_Synthetic-Controls]], which builds a better comparison *and* judges significance by comparing the effect with placebo effects for untreated units.

### Check yourself: section 9

> [!question]- **Q28.** Why is DiD especially vulnerable to understated standard errors?
> Long panels, outcomes that are correlated over time, and a treatment dummy that hardly changes within a unit.

> [!question]- **Q29.** Fifty states, one treated, clustered by state. Any problem?
> Yes. There are enough clusters but only one *treated* cluster, so the standard error is biased downward.

---

## 10. Putting it together

### 10.1 A checklist for any DiD

1. **Question and estimand.** Effect of what, on whom, over which period?
2. **Groups and dates.** Who is treated, who is the control, when does treatment start?
3. **Equation.** Define every variable and point to the coefficient.
4. **Parallel trends in this setting's own words.**
5. **The biggest threat.** Time-varying *and* different across groups. Which way does it bias the estimate?
6. **Evidence** aimed at that threat.
7. **Contamination.** Does the policy reach the controls?
8. **Timing.** Staggered or not?
9. **Inference.** Cluster level, number of clusters, number of treated clusters.
10. **Verdict.**

### 10.2 The checklist applied [practice]

*In 2012 a national rail company closes 40 small stations on the same day. Does losing its station make a town shrink?*

**Estimand.** The effect on population growth in the 40 towns, relative to similar towns that kept their stations. A TOT.

**Equation.** $growth_{it} = \beta_0 + \beta_1 Closed_i + \beta_2 (Closed_i \times After_t) + \delta_t + u_{it}$. The effect is $\beta_2$, in percentage points of annual growth.

**Parallel trends.** Without the closures, the gap in population growth between towns that lost stations and towns that kept them would have stayed as it was before 2012.

**Biggest threat: selection.** The company probably closed its least-used stations. Those towns may already have been emptying and would have continued to. That makes the estimate **too negative**, overstating the damage.

**Evidence.** Estimate effects for the years before 2012 and look for a downward drift. Match on earlier growth, size and passenger numbers. Best of all, compare with stations that were *shortlisted* for closure and then reprieved.

**A threat that pre-trends would miss.** The same austerity programme may have closed post offices and clinics in these towns in 2012. Nothing would be visible beforehand. You need institutional knowledge, and you could drop towns that lost other services.

**Contamination.** People may move to the next town that still has a station. That town is in your control group, so this is relocation, and the gap is too large as a measure of the overall effect. Exclude towns within, say, 20 km.

**Timing.** All 40 closed on one day, so there is no staggered-adoption problem, even if effects differ across towns. Had closures been spread over several years, you would want a robust estimator.

**Inference.** Cluster by town. Forty treated towns is comfortable.

**Verdict.** A simple DiD against all other towns would not convince me. A comparison with reprieved stations, with flat pre-trends and nearby towns excluded, could.

### 10.3 In the exam

The exam advice and Lecture 10 give the following guidance:

- There are 100 marks in 120 minutes, so about **1.2 minutes per mark**.
- **Statement questions:** define the key concepts briefly, then say what is right and what is wrong. Some statements are simply true.
- **"Is this a problem?" questions:** decide whether it is large or small and explain why. The explanation earns the marks.
- **"Point out problems" questions:** go for the elephant in the room, not five small points.
- Do not become so sceptical that you cannot say when something is a good idea.

### 10.4 Wording that costs marks

| Avoid | Write |
|---|---|
| "Parallel trends is satisfied" | "The pre-trends support parallel trends" |
| "We test parallel trends" | "We look for indirect evidence" |
| "Growth fell by 0.75%" | "Growth was 0.75 percentage points per year lower" |
| "There may be omitted variables" | "X changed in 2012 and affected treated towns more because…" |
| "Fixed effects make it causal" | "Fixed effects leave the estimate unchanged here" |
| "The policy cut the total by…" | "The policy cut the outcome in treated units *relative to* controls by…" |

---

## 11. Worked through in our session

This section collects the examples we used while working through the topic, with the reasoning each one was for. All settings are invented for practice unless a paper is named. Read it alongside the section given in brackets.

### 11.1 Naming a threat: the BRT corridors (section 3)

**The setting.** A city opens bus rapid transit corridors in 2015. You compare yearly employment in neighbourhoods near and far from them, 2008 to 2022, with neighbourhood and year fixed effects. Pre-trends are flat.

**What a complete answer contains.** Say *what* changed, *when*, and *why it hit the near group differently*. "Something changed in 2015 that affected the two groups differently" is only the definition of a violation. An example names the thing.

**A model answer in outline.** The city hosts a tournament in 2015. Venues and hotels cluster along the corridors, so employment rises more there. Year effects remove only the part common to all neighbourhoods. Neighbourhood effects remove only what is fixed over time. This is neither.

**Different threats call for different evidence:**

| Threat | Would flat pre-trends reveal it? | What helps |
|---|---|---|
| A tournament starting in 2015 | No, it hadn't happened yet | Its effect should fade; sectors it doesn't touch |
| A boom already under way near the corridors | Yes, near areas would already be pulling ahead | Pre-trends |
| A boom that begins in 2015 | No | Better controls, local knowledge |
| Business tax cuts along the corridors, same year | No | A place with BRT but no tax cut |

**Placement is a threat in itself.** If the corridors were routed through areas expected to grow, the treated group was always going to do better. Fixed effects remove the fact that an area is rich, not that it is getting richer faster.

**Is it a confounder or part of the policy?** Roads built *because* the BRT needed them belong to the treatment, and you are estimating the whole package. Roads built independently are a confounder. Say which you think it is.

**Telling two explanations apart.** Find something they predict differently:

- **Over time:** a tournament gives a temporary bump, while better transport should last. The shape is only a clue, since a BRT can also produce a bump and a boom can also last.
- **By sector:** hospitality and construction respond to a tournament. Professional services respond more to access. A useful test sector must be one the rival *doesn't* affect and the treatment *plausibly does*. If neither affects it, finding nothing tells you nothing.

**Choosing better controls.** If the corridors run through business districts, distant suburbs are a poor comparison.

| Controls | Gain | Risk |
|---|---|---|
| Business districts in the same city | Same city-wide shocks, including the tournament | Jobs may move from them to the corridors; few of them |
| Business districts in other cities | Little contamination, larger pool | Their own local shocks |

### 11.2 Confounded or contaminated? (section 5.4)

These two words describe different problems, and mixing them up is an easy way to lose marks.

- **Confounded:** something *other than the treatment* hit the groups differently. Parallel trends fails.
- **Contaminated:** *the treatment itself* reached the control group. The controls no longer show what would have happened anyway.

**The tram street.** A tram stop opens on one street, and the next street is the control. Let $g$ be the change both would have had anyway, $a$ the tram's effect on its own street, and $s$ its effect on the neighbour.

$$\text{DiD} = (g + a) - (g + s) = a - s$$

The common change $g$ cancels. The spillover $s$ does not. The regression reads it as part of the background change and subtracts it. Time effects can't help, because the tram caused it.

If the city wants the total across both streets, the target is $a + s$:

| Story | $s$ | DiD against the total |
|---|---|---|
| Shoppers move from the neighbour | Negative | **Too big**: each mover counts as a gain and a loss |
| Extra visitors reach both streets | Positive | **Too small**: the neighbour's gain is subtracted |

DiD equals the tram's effect on its own street only if $s = 0$, and it equals the total only if $s = 0$. So always ask first **what is being estimated**: the effect on the treated street, or on the whole area.

### 11.3 When every place is treated (section 5)

If all provinces raise the minimum wage on one day, there is no untreated province. Comparing each province with itself before and after is not a DiD, because nothing removes other changes over time.

**The way out is exposure.** Within the same places, some people or firms are barely touched by the policy. Card & Krueger did this as a *secondary* check: New Jersey restaurants already paying \$5 or more served as an alternative control group. The main control was Pennsylvania. [PP455]

**What you must believe.** Without the policy, exposed and unexposed groups would have moved in parallel. A recession that hits low-paid work harder would break this. The unexposed group must also be unaffected, which fails if high-wage employers change their hiring or take on displaced workers.

### 11.4 Which way does staggered bias go? (section 7)

Use a state that adopted in 2005 as a control for one that adopts in 2010. The 2005 state's change includes any *change* in its own policy effect, and that gets subtracted. For a positive effect:

| The earlier state's effect is… | The estimate is… |
|---|---|
| Still growing | Too small, possibly even negative |
| Constant | Not biased by this comparison |
| Fading | Too big |

What matters is whether the effect is still *changing*, not how large it is.

### 11.5 DDD step by step: nursing fees (section 8.4)

**Why DiD fails.** A province cuts nursing fees and opens new campuses in the same year. A DiD on nursing enrolment gives both effects together.

**What the third difference does.** With invented numbers:

| Change in enrolment | This province | Other provinces | DiD |
|---|---|---|---|
| Nursing | +30 | +5 | **25** = fee cut + campuses |
| Non-nursing | +12 | +2 | **10** = campuses |
| **DDD** | | | **15** = fee cut |

Subtract one *DiD* from the other, never one after-period level from another.

**Which shocks still do damage?**

| Shock | Breaks DiD? | Breaks DDD? |
|---|---|---|
| Student numbers rise nationally | No | No |
| New campuses here, all degrees | **Yes** | No |
| An engineering drive in this province only | No, that DiD uses only nurses | **Yes** |

DDD removes some threats and adds a new one. It is worth doing only if the second group is a good one.

**Two ways the fee cut itself can reach non-nursing students.** Other fees rise to pay for it, or students switch into nursing. Either way:

1. Non-nursing enrolment falls because of the policy.
2. The non-nursing DiD is smaller than the campuses' true effect.
3. You subtract too little.
4. The fee cut's effect is **overestimated**.

#### Reading the regression as switches

Each dummy is 1 (on) or 0 (off), and its coefficient is added only when it is on. A product is on only when *all* its dummies are on. A dummy that a term does not mention can take either value.

| Term | On for | Captures |
|---|---|---|
| $P$ | Everything in this province | This province's level |
| $A$ | Everything after the cut | A rise shared by all |
| $N$ | All nursing | Nursing's level |
| $P \times A$ | This province, after, any degree | **The campuses** |
| $P \times N$ | Nursing here, before *and* after | An unusually large nursing school |
| $A \times N$ | Nursing after, any province | A national nursing trend |
| $P \times A \times N$ | Nursing here, after | **The fee cut** |

A pair term is a *leftover*. If this province is 5 above others and nursing is 30 below other degrees, you would predict nursing here to be 100 + 5 − 30 = 75. If it is actually 81, the extra 6 belongs to $P \times N$.

**What happens if you leave one out.** It does not simply go into the error term. Most of it moves into the triple coefficient. In our example the true fee-cut effect was 15:

| Left out | Estimated fee-cut effect |
|---|---|
| Nothing | 15 |
| $P \times N$ (true size 6) | 21 |
| $A \times N$ (true size 5) | 20 |

[my calculation on invented data]

### 11.6 Two links, again: war damage in Redding & Sturm (sections 3.6 and 4.8)

An omitted factor biases a DiD only if it **differs between the groups** *and* **affects the outcome**. Something can matter a great deal and still not be a confounder. Rain that falls equally on both sets of farms does not bias a study of irrigation.

War damage clearly affected growth: heavily destroyed cities grew faster in the 1950s as they rebuilt. But border cities had only marginally *less* destruction than others, and the difference is not significant. So controlling for it barely moves the estimate: −0.746 becomes −0.737 with rubble and −0.656 with destroyed dwellings.

**Why interact destruction with every year dummy?** A plain destruction variable would force the same effect on growth in every period, including the 1920s, before any bombs fell.

**When a rival can't be measured.** Fear of war is unobserved and began only after division, so matching and controls both fail. Look instead for a prediction on which the two stories disagree. Fear says large cities should lose most. Market access says small ones, because they depend more on outside trade. Small cities lost most.

**Why never match on something measured after treatment?** Suppose you matched border cities to controls with a similar *1960* population. Border cities were already smaller because of the border, so you would pick controls that had also grown slowly. That hides part of the effect.

### 11.7 Event-study mechanics (section 6)

**Why leave out one period.** Every observation of a treated unit falls in exactly one relative period, so the full set of dummies adds up to the treatment dummy. The unit fixed effects already contain that. With $n$ periods you can include only $n - 1$, and the omitted one becomes the benchmark.

**Why calendar-year effects stay in.** Relative time re-labels the *treatment dummies*, not the data. A national recession in 1980 happens in 1980 for everyone. Without year effects it would land on a different $\gamma_k$ in each state:

| State adopts in | 1980 is $k =$ | The recession would look like |
|---|---|---|
| 1980 | 0 | An immediate policy effect |
| 1975 | 5 | A delayed policy effect |
| 1990 | −10 | A pre-trend |

### 11.8 Slips to watch for

| Slip | Fix |
|---|---|
| Stating the definition of a violation instead of an example | Name what, when, and why one group more |
| Describing the pre-war pattern when asked for the parallel trends assumption | The assumption is about what *would have happened during* treatment |
| Saying "the estimate goes up" when the effect is negative | Say the damage is **overstated** or **understated** |
| Saying poor controls "dilute" the effect | They bias it, in a direction that depends on how they differ |
| "It is national, so time effects absorb it" | Only if it hits *every group* equally, including nursing and non-nursing |
| Using "contaminated" for any bias | Reserve it for treatment reaching the controls |
| Dropping year effects once time is relative | Keep them |
| Giving a verdict with no reason | Write the "because" every time |

### Check yourself: section 11

> [!question]- **Q30.** A national scholarship for nursing students starts in the same year as the province's fee cut. Which DDD term absorbs it, and why can't $A$ do it?
> $A \times N$: it is on for nursing after the cut in every province. $A$ adds the same amount to all degrees, so it can't raise nursing alone.

> [!question]- **Q31.** What must be true of $s$ for the tram DiD to equal the tram's effect on its own street? And the total effect on both streets?
> $s = 0$ in both cases. DiD gives $a - s$, which equals $a$, or $a + s$, only when there is no spillover.

> [!question]- **Q32.** A factor has a huge effect on the outcome, yet controlling for it leaves the DiD unchanged. How?
> It changed in much the same way in both groups, so the first link is missing.

> [!question]- **Q33.** All 20 provinces raise the minimum wage on the same day. What control group could you use, and what must you believe?
> Workers paid well above the new minimum. Their employment would have moved in parallel with low-paid workers' employment, and the policy does not affect them.

---

## 12. Stata

Variable names are placeholders. I have not run this code on the course dataset.

```stata
* Redding & Sturm set-up. year = end of each growth period
drop if inlist(year, 1950, 1992, 2002)   // war years and post-reunification
gen border   = dist < 75                 // treated group
gen division = year >= 1960              // growth periods during division

* 1. Baseline DiD with time dummies, clustered by city
reg gpop i.border 1.border#1.division i.year, vce(cluster city)
*    Expect about -0.746 on 1.border#1.division

* 2. City fixed effects: same coefficient, different standard error
xtset city year
xtreg gpop 1.border#1.division i.year, fe vce(cluster city)

* 3. Decade effects, then their average (should equal the baseline)
reg gpop i.border 1.border#i(1960 1970 1980 1988).year i.year, vce(cluster city)
lincom (1.border#1960.year + 1.border#1970.year + 1.border#1980.year + 1.border#1988.year)/4

* 4. Is the effect different for small cities? (small = 0/1 by 1919 median)
reg gpop i.small##i.border##i.division i.small#i.year, vce(cluster city)

* 5. Control for a pre-treatment characteristic with its own time path
reg gpop i.border 1.border#1.division i.year c.coal1939#i.year, vce(cluster city)

* 6. DDD, data stacked by age group (young = 0/1)
reg gpop i.border##i.division##i.young, vce(cluster city)
```

The triple interaction in 4 tests whether two effects differ *significantly*. Two separate regressions would not tell you that.

```stata
* Dynamic event study, staggered timing. Base = -1, end periods binned
gen rel   = year - first_treated         // missing if never treated
gen lead3 = rel <= -3
gen lead2 = rel == -2
forvalues k = 0/3 {
    gen lag`k' = rel == `k'
}
gen lag4  = rel >= 4 & !missing(rel)     // Stata treats missing as very large
xtreg y lead3 lead2 lag0-lag4 i.year, fe vce(cluster unit)

* [outside] Borusyak, Jaravel & Spiess. Check the help file for syntax
* ssc install did_imputation
did_imputation y unit year first_treated, horizons(0/4) pretrends(3) autosample
```

**Binning** means grouping everything beyond the last lead or lag into one dummy. Without it, those distant observations would silently join the base period.

---

## 13. Key papers

| Paper | Question and design | Main finding | Why the course uses it |
|---|---|---|---|
| **Redding & Sturm (2008)** | Effect of losing market access. German division, 20 border and 99 other cities, 1919–88 | Border cities grew 0.75 pp a year more slowly; small cities lost most | A simple DiD with a serious defence of parallel trends |
| **Bertrand, Duflo & Mullainathan (2004)** | Are DiD standard errors reliable? Fake laws assigned to US states | Up to 45% false positives at the 5% level | Why we cluster |
| **Schmidheiny & Siegloch (2023)** | Event-study methods; revisits benefit duration and job search | Search falls gradually after benefits are extended | The example graph on s.27 |
| **Borusyak, Jaravel & Spiess (2024)** | Estimation with staggered timing and heterogeneous effects | OLS can be biased; they propose an alternative | The reference for the new estimators |
| **Card & Krueger (1994)** [PP455] | Minimum wage. New Jersey against Pennsylvania | No fall in fast-food employment | The classic 2×2 |

*Mastering 'Metrics* ch. 5, Schmidheiny & Siegloch, Borusyak et al., Freyaldenhoven et al. and Athey & Imbens are **not in the project files**, so I have not read them. What is said about them here comes from the slides and lectures or is marked [outside].

---

## 14. Definitions

| Term | Definition |
|---|---|
| **Natural experiment** | A real-world event that creates plausibly exogenous variation in treatment |
| **Counterfactual** | What would have happened to the treated group without treatment |
| **TOT** | Average effect on the units actually treated |
| **Parallel trends** | Without treatment, both groups' average outcomes would have changed equally |
| **Pre-trends** | How the groups moved relative to each other before treatment |
| **Anticipation** | Responses to a policy before it formally begins |
| **Base period** | The omitted period against which event-study effects are measured |
| **TWFE** | Regression with unit and time fixed effects |
| **Staggered treatment** | Units treated at different times |
| **Static / dynamic event study** | One constant effect / one effect per period relative to treatment |
| **Heterogeneous effects** | Effects that differ across units or over time |
| **Forbidden comparison** | Using already-treated units as controls |
| **Matching + DiD** | Matching selects the controls; DiD estimates the effect |
| **Contamination** | The treatment also changes outcomes in the control group |
| **Bad control** | A variable that the treatment itself changes |
| **Placebo test** | Estimating an "effect" where or when there was no treatment |
| **DDD** | The difference between two DiDs, one of which contains only the confounder |
| **Clustered standard errors** | Standard errors that allow any correlation within a cluster |

---

## 15. Where your sources disagree

Trust the paper over the transcribed class notes.

| Source | Says | Check |
|---|---|---|
| Exercise 5 notes | Border dummy "t-stat = 0.354" | That is the **p-value**. $t = 0.129/0.139 \approx 0.93$ |
| Exercise 5 notes | 1980s effect −0.30 | Table 2: **−0.397** |
| Exercise 5 notes | Robustness check uses 15,000 people in 2002, or a 2010 threshold | Paper: at least **50,000 in 2002** |
| Exercise 5 notes | Effect of refugees on growth is ambiguous | Table 5: **negative in the 1950s**, weakly positive in the 1970s |
| Lecture 5 | Border cities ended up "30% smaller" | The figure shows 0.3 *index points*, which is not a percentage. The paper says "around one-third". Compounding −0.746 pp over 38 years gives about 25% [my calculation]. Lead with the annual figure |
| PP455 note | TWFE is useful when treatment is staggered | Only with constant effects (section 7) |

---

## 16. Links

- [[PP419_T1_Causal-Inference]]: TOT, omitted variable bias, bad controls.
- [[PP419_T2_Experiments]]: what DiD is imitating. A staggered roll-out resembles a phase-in design, but its timing is not random.
- [[PP419_T4_Synthetic-Controls]]: for one treated unit or weak pre-trends.
- [[PP419_T5_Regression-Discontinuity]]: continuity at a threshold instead of parallel trends.
- [[PP419_T6_Non-Standard-Standard-Errors]]: clustering in full.
- [[PP419_T7_Calibration]]: the second half of Redding & Sturm, and aggregate effects.
- [[PP419_T3_Exam-Bank]]: past-paper questions on this topic.
- [[PP455_T4_T5-_DiD]], [[PP455_T3_Panel_FE_Review]]: foundations.

---

## 17. Self-test [practice]

**1.** A city opens bus rapid transit corridors. The share commuting by car falls from 60% to 48% near the corridors and from 50% to 45% elsewhere. (a) Compute and interpret the DiD. (b) What happens if you add neighbourhood fixed effects in a balanced panel? (c) Which of these threatens the design: a national fuel price rise with equal effects everywhere; corridor areas always having been richer; new parking charges in corridor areas at opening?

**2.** The treated–control gap in growth is +0.2, +0.4 and −0.6 in three pre-periods and −1.0 afterwards. Compute the effect using (a) all pre-periods as the base and (b) only the last one. What would (b) do to the graph?

**3.** In which of these is OLS at risk from the problem in section 7? (i) A minimum wage rise hits 20 provinces in 2012. (ii) Provinces adopt in 2005, 2009, 2014 or never, and effects build up. (iii) Fifty districts start a pilot in the same month, with very different effects.

**4.** Employment near new transit corridors rises 6% relative to the rest of the city. The mayor announces that city employment rose because of the corridors. What is the main problem, which way does it push the estimate, and what would you do?

**5.** In 2018 a region introduces free school meals for primary pupils and, in the same year, recruits better teachers for all its schools. You have test scores for primary and secondary pupils there and in other regions, before and after. Set up a DDD, name the coefficient you want, and judge both assumptions.

---

## 18. Self-test answers

> [!success]- **1.**
> (a) $(48-60)-(45-50) = -7$. BRT cut car commuting by 7 **percentage points** near the corridors, if parallel trends holds.
> (b) The estimate is unchanged. The standard error changes.
> (c) Only the parking charges: they vary over time *and* across groups. The fuel price is common and the income gap is fixed. If corridor areas were more car-dependent, the fuel price could have *different* effects and would then be a threat too.

> [!success]- **2.**
> (a) The pre-period average is 0, so the effect is −1.0.
> (b) $-1.0-(-0.6) = -0.4$. The base was an unusually *bad* period, so the effect is understated. The earlier coefficients become +0.8 and +1.0, which looks like a serious pre-trend.

> [!success]- **3.**
> Only (ii): staggered *and* heterogeneous. In (i) and (iii) everyone starts together, so varying effects just mean you estimate an average.

> [!success]- **4.**
> Jobs may have **moved** to the corridors from elsewhere in the city. The controls then lose jobs because of the treatment, so 6% overstates the net gain, which could be zero. Estimate by distance ring and drop nearby controls as a check. For the city-wide effect, use a calibrated model, or whole cities as units with a synthetic control.

> [!success]- **5.**
> Regress scores on region, post and primary dummies, all three pairs, and region × post × primary. The coefficient on the **triple interaction** is the effect of the meals.
> - **Meals affect only primary pupils.** Could fail if families spend the savings on older siblings. The DDD would be too small.
> - **Better teachers help both groups equally.** Could fail if teacher quality matters more at younger ages. The DDD would be too large.
>
> The second is the more serious doubt. Check whether earlier teaching reforms moved both groups' scores equally.
