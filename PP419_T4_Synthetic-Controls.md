# PP419 Topic 4: Synthetic Controls

> **How this note works:** Part 1 is the notes: read it straight through. Each section opens with a one-line answer to its title. Part 2 is active recall on Part 1. Part 3 is a self-test. Section 16 is reference material, so skip it on a first read.
> **Sources:** Topic 4 slides (cited as "s."), Lecture 6 (Nov 2025 recording), the wrap-up in Lecture 7 (12 Nov 2026), Exercise 6 with its solution and class notes, and Abadie, Diamond & Hainmueller 2015 ("ADH 2015", cited by page).
> **Labels:** [outside] = not in the PP419 materials. [made-up numbers] = an invented illustration. [beyond syllabus] = don't revise it for the exam.

---

# Part 1: Notes

## 1. The big picture: why build a stand-in?

> **In one line:** when a policy hits one place and no other place is a good comparison, we build a comparison out of several places.

### 1.1 The problem

Many important policy questions concern something that happened **once, to one place**. California passed a tobacco law. West Germany reunified with the East. The UK left the EU. The Basque Country suffered decades of terrorism. In each case there is one treated unit, and we want to know what would have happened to it otherwise.

The obvious approaches all struggle:

- **Before and after.** Compare California before and after its law. But smoking was already falling everywhere, so the fall mixes the policy with the existing trend.
- **One comparison unit.** Compare West Germany with Austria. But no single country is a close enough match, and the choice is open to cherry-picking. Sturm's Brexit example: against one set of countries the UK looks good, and against another it looks bad.
- **DiD against the average of all untreated units.** Compare California with the average of the other states. You can run this, but the average often had a different trend beforehand.

### 1.2 The idea

Instead of using one comparison unit, or all of them equally, **build** one. Take a weighted average of untreated units, and choose the weights so that the average closely resembles the treated unit *before* the treatment. That average is the **synthetic control**. The untreated units it is built from are the **donors**.

If synthetic California tracks real California for almost two decades and the two separate just after the law, the gap between them is our estimate of the law's effect.

### 1.3 The two examples used throughout

| | California | West Germany |
|---|---|---|
| Treatment | Proposition 99, a tobacco tax plus anti-smoking campaigns, in force from **1989** | Reunification with the East, **1990** |
| Outcome | Cigarette packs sold per person per year | GDP per capita |
| Data | 1970–2000 | 1960–2003 |
| Donors | 38 US states | 16 OECD countries |
| Paper | ADH (2010), the lecture example | ADH (2015), the essential reading and Exercise 6 |

Abadie & Gardeazabal (2003) used the method first, for the economic cost of the Basque conflict. It took off after the California paper.

### 1.4 When to reach for it

- One treated unit, or a few that you can study one at a time.
- A set of untreated units that are reasonably similar.
- Many periods of data before the treatment.
- An effect likely to be large relative to normal year-to-year noise.

---

## 2. From PP455 to PP419

> **In one line:** synthetic control is DiD with a control group that you build instead of one that you find.

It was not in PP455, but every ingredient was.

| What you know from PP455 | What it becomes here | Section |
|---|---|---|
| Potential outcomes: we never see the treated unit untreated | The synthetic control is an estimate of that missing outcome | 8 |
| DiD: the control group's change stands in for the missing change | The control group is **constructed** to follow the treated unit's past | 3 |
| Parallel trends | A closer match before treatment: the same **level and path**, not only the same trend | 7 |
| Matching each treated unit to a neighbour | Matching the one treated unit to a **mix** of several units | 5 |
| Common support: are there comparable controls? | Can the treated unit be reached by averaging the donors? | 5 |
| Clustered standard errors | They fail with one treated unit. We rerun the method on untreated units instead | 9 |
| ATET | The course calls it **TOT**. Here it is the effect on one unit | 11 |

Two PP455 lessons carry over unchanged:

- Evidence from before the treatment can *support* the identifying assumption but never prove it.
- Another shock at the same time as the treatment is still a serious problem. Synthetic control improves the comparison. It does not remove this threat.

---

## 3. The whole method on one page

> **In one line:** pick donors, mix them to match the past, read the gap afterwards, then check that the gap isn't noise.

Here is California from start to finish. Every later section expands one of these steps.

1. **The question.** California's tobacco law took effect in 1989. How many packs per person would have been sold without it?
2. **Pick the donors (section 4).** Start from the other states and drop those with their own big tobacco policies. That leaves 38.
3. **Find the mix (section 5).** A computer finds the weights that make the average most like California before 1989. The answer: about 33% Utah, 23% Nevada, 20% Montana, 16% Colorado and 7% Connecticut. The other 33 states get about zero.
4. **Decide what "most like" means (section 6).** The computer needs to be told what to compare: income, share of young people, cigarette prices, beer consumption, and cigarette sales in some earlier years. It also needs to know which of these matter most.
5. **Check the match (section 7).** In 1988, sales were 90.1 packs in California, 91.6 in synthetic California, and 114.2 in the average donor state. The mix is close and the plain average is not.
6. **Read the gap (section 8).** Freeze the weights and follow both lines after 1989. After ten years, California sells about 24 packs per person per year fewer than its synthetic version (lecture figure).
7. **Is it noise? (section 9).** Pretend each donor state passed the law instead, and repeat everything. Among the states with a good match, none shows a fall as large as California's.
8. **Could something else explain it? (section 10).** Did anything else hit California in 1989? Did the law affect the donor states too?

> [!important] The assumption everything rests on
> **Without the policy, the treated unit would have kept following its synthetic control.** This is about the years *after* the treatment, so it can never be tested directly.

---

## 4. Who can be a donor?

> **In one line:** only units that were untreated, unaffected and reasonably similar.

The set of units allowed into the mix is the **donor pool**. Choosing it is the most important judgement you make, because the algorithm can only work with what you give it.

### 4.1 Who should be left out

1. **Units that received the same or a similar treatment.** They don't show life without it.
2. **Units affected by the treatment indirectly.** This is a **spillover**, for example a neighbour whose trade was disrupted.
3. **Units that had big shocks of their own** during the study period, if those shocks would not have hit the treated unit.
4. **Units that are very different** from the treated unit. They can match its past by coincidence and then behave quite differently.

These follow ADH 2015 (p. 500). Sturm calls it "donor pool cleaning".

### 4.2 How big should the pool be?

- **More donors** make a good match easier, and give you more untreated units to compare the result with later.
- **More donors** also raise the risk of a match by coincidence, and bring in less comparable units.

Quality comes first. Add donors only if they are plausible comparisons.

### 4.3 Why stay inside one country?

DiD subtracts any permanent difference between units. Synthetic control subtracts nothing. A permanent difference is dealt with only as far as the weights manage to match it, and that is harder across a border.

This is why California's donors are US states and not Canadian provinces: there are enough states already, so there is no reason to add a country difference (Lecture 7). With few domestic donors, similar regions just across a border might still be worth using.

### 4.4 The two course examples

**California: 38 donor states.** Eleven states and Washington DC are left out (ADH 2010):

| Dropped | Reason |
|---|---|
| Massachusetts, Arizona, Oregon, Florida | Started their own tobacco programmes in 1989–2000 |
| Alaska, Hawaii, Maryland, Michigan, New Jersey, New York, Washington | Raised cigarette taxes by 50 cents or more in 1989–2000 |

Sturm's explanation for Alaska and Hawaii is that they are too unusual. The paper's reason is the tax rises [outside]. He adds that results are similar with every state left in.

**West Germany: 16 OECD countries.** Of the other 23 members in 1990, seven are dropped (ADH 2015, footnote 14):

| Dropped | Reason |
|---|---|
| Luxembourg, Iceland | Small, peculiar economies |
| Turkey | Much poorer |
| Canada, Finland, Sweden | Financial and fiscal crises around 1990 |
| Ireland | The Celtic Tiger boom in the 1990s |

Canada, Finland, Sweden and Ireland would have received zero weight anyway, so dropping them changes nothing. The paper does not say this about the other three.

**A fair criticism:** the starting list is a choice too. One could have begun with today's OECD, or with a wider group of countries (Ex 6 solution).

---

## 5. How much of each donor? (W)

> **In one line:** choose the weights that make the average look most like the treated unit before treatment, using a genuine average only.

### 5.1 The idea with one characteristic [made-up numbers]

Two donors have values of 10 and 14. The treated unit is at 12. Half of each donor gives exactly 12. Those two halves are the weights.

With many donors and many characteristics no one can do this by eye, so a computer searches for the best weights.

### 5.2 Writing it down

There are $J+1$ units. Unit $j=1$ is treated. Units $j=2,\dots,J+1$ are the donors, and donor $j$ gets weight $w_j$. The full set of weights is called $W$. A star, $w_j^*$, marks the weights that were finally chosen.

If every characteristic mattered equally, we would solve:

$$\min_W \; \sum_{m=1}^{k} \left(X_{1m} - X_{0m}W\right)^2 \quad \text{subject to } w_j \ge 0, \;\; \sum_{j=2}^{J+1} w_j = 1$$

- $m$ counts the characteristics, from 1 to $k$. These are also called the **predictors**, and all are measured before treatment.
- $X_{1m}$ is the treated unit's value of characteristic $m$.
- $X_{0m}W$ is the synthetic unit's value: the donors' values, averaged using the weights.
- The bracket is the mismatch. It is squared so that misses in either direction count, and large misses count most.

Section 6 adds one thing to this formula: some characteristics matter more than others.

### 5.3 What the two constraints do

The weights must be **non-negative** and must **sum to one**. Together these force the synthetic control to be a genuine average. An average can't be higher than the highest donor or lower than the lowest.

The set of all points you can reach by averaging the donors is their **convex hull**. With one characteristic, it is the range from the lowest donor to the highest. With two, picture the donors as pins on a board: the convex hull is the area inside a rubber band stretched around them.

- **Treated unit inside the hull:** some mix of donors can match it.
- **Treated unit outside the hull:** no mix can, and some gap remains even before treatment.

With donors at 10 and 14, a treated unit at **12** is matched exactly. A treated unit at **16** is out of reach. The best available is all the weight on 14, which leaves a gap of 2.

**A real example.** West Germany had the **lowest inflation** in the sample, so no average of the others can match it: 2.6 against 3.5 for its synthetic version (ADH 2015, Table 2 and p. 503). This does little harm, because inflation is not an important predictor of GDP here. A miss on an important one would be a different matter.

### 5.4 Why not allow negative weights?

The alternative is a regression: relate the outcome to the characteristics using the donors only, then plug in the treated unit's characteristics to predict its untreated outcome. That prediction also turns out to be a weighted average of donor outcomes, with weights that sum to one. But regression weights can be **negative or larger than one**.

For the treated unit at 16, weights of $-0.5$ on the donor at 10 and $1.5$ on the donor at 14 give exactly 16.

That is **extrapolation**: predicting outside the range of anything observed. It relies on the straight-line pattern continuing where there are no data. Worse, regression output doesn't show these weights, so nobody notices. ADH 2015 calculate them for Germany and find negative weights on Greece ($-0.09$), Portugal ($-0.08$), Italy ($-0.05$) and Spain ($-0.01$).

Synthetic control makes failure **visible**. If the treated unit is out of reach, you see a bad match instead of a hidden extrapolation.

### 5.5 Being inside the hull is not enough

Averaging two very **different** donors can match the characteristics but not the behaviour. This is **interpolation bias**.

[made-up numbers] Suppose the outcome is the square of some characteristic. Donors have values 0 and 10, so their outcomes are 0 and 100. The treated unit has value 5, so its outcome is 25. Equal weights match the characteristic perfectly (5), yet the average outcome is 50. The relationship is curved, so the average of the outcomes is not the outcome at the average.

Here you would spot the problem by checking past outcomes. The dangerous case is a mix that fits before treatment, but whose very different donors then react differently afterwards.

The fix is the fourth rule in section 4.1: keep only similar donors, so that you average over a small neighbourhood.

### 5.6 When the treated unit is extreme

Suppose you study Luxembourg, usually the richest country per head in the EU. Every weighted average of other EU countries is poorer, so the match in **levels** will fail.

A partial fix is to model the **growth rate** instead. Luxembourg's growth may be unremarkable even if its income is not.

| | Level | Growth rate |
|---|---|---|
| What must match | Both the level and the growth | Only the growth |
| How easy | Harder | Easier |
| What you are assuming | Similar units would have moved alike | Units of very **different** size or income would have grown alike |

So growth rates buy a better match at the price of a stronger assumption.

### 5.7 Few donors get weight

Usually only a handful of donors end up with positive weights: five in both course examples. This is what tends to happen, not a rule. It is useful, because you can name the donors and argue about whether each is a sensible comparison. A regression does not give you such a list.

---

## 6. What counts as similar? (V)

> **In one line:** V says how much each characteristic matters, and we choose it by how well the result tracks or predicts the outcome.

### 6.1 Why we need a second set of weights

Often no mix matches every characteristic, so the algorithm must know which misses matter most.

Sturm's analogy is finding someone's look-alike. If height matters most, you find one person. If eye colour matters most, you find another. $V$ is the decision about what matters, and $W$ is the person you end up with.

| | $W$ | $V$ |
|---|---|---|
| Attached to | Donor units | Characteristics |
| Question it answers | Who is in the synthetic control, and by how much? | What does "similar" mean? |
| Role | Builds the counterfactual | Helper: affects results only by changing $W$ |

### 6.2 The full formula

$$\min_W \; \sum_{m=1}^{k} v_m \left(X_{1m} - X_{0m}W\right)^2 \quad \text{subject to } w_j \ge 0, \;\; \sum_{j=2}^{J+1} w_j = 1$$

This is the formula from 5.2 with one addition: $v_m$ says how much a mismatch on characteristic $m$ matters. It is equation (2) on s.9 and equation (1) in ADH 2015.

In words: **choose the mix of donors that makes the synthetic unit look as much like the treated unit as possible, giving most attention to the characteristics that matter most.**

### 6.3 Which characteristics to include

Pick variables that should predict the **future path** of the outcome, and be ready to explain why. No statistical test chooses them for you.

The outcome's own level has to match too, but past outcomes largely take care of that (6.4). For the *other* predictors, ask whether a difference could make the two units **drift apart** later. Sturm's California examples:

- **GDP per capita.** Poorer states may be catching up. As incomes rise, people might smoke more, so a poorer control group could trend differently from California.
- **Share aged 15–24.** Young people are more likely to smoke.
- **Retail price of cigarettes.** Prices affect consumption.
- **Beer consumption.** Even Sturm finds this one hard to justify. Possibly drinking and smoking go together.

Two warnings. Irrelevant variables can match by fluke and add noise. And variables on which the treated unit is extreme can't be matched, so including them forces the algorithm into poor compromises.

### 6.4 Using past outcomes as predictors

Most studies also match on some earlier values of the outcome. California uses cigarette sales in 1975, 1980 and 1988, which is three of its seven predictors.

This looks suspicious, but it is legitimate: these values come from before the law, so the law cannot have affected them. It also has a real benefit. Many drivers of smoking are **unobserved**, such as attitudes to health. Two places that share the same smoking path over decades probably share those hidden drivers too (ADH 2015, p. 498). This argument is only convincing with a **long** period before treatment.

### 6.5 V can change the answer [made-up numbers]

The outcome is GDP per capita. The treated country has GDP of 12 and schooling of 50 before treatment.

| | GDP before | Schooling before | GDP after |
|---|---|---|---|
| Donor A | 10 | 50 | 11 |
| Donor B | 14 | 70 | 19 |
| **Treated** | **12** | **50** | **12** |

No mix of A and B matches both characteristics, so the answer depends on $V$:

| What $V$ emphasises | $w_A$, $w_B$ | Synthetic GDP before | Synthetic schooling | Synthetic GDP after | Estimated effect |
|---|---|---|---|---|---|
| Only GDP | 0.50, 0.50 | 12 | 60 | 15 | $-3$ |
| Only schooling | 1, 0 | 10 | 50 | 11 | $+1$ |
| A compromise* | 0.75, 0.25 | 11 | 55 | 13 | $-1$ |

*This row comes from weighting GDP 25 times as heavily as schooling. That sounds extreme, but schooling is measured in bigger numbers, so its misses are bigger too.

Two lessons:

1. **$V$ can change the answer**, even its sign, when no mix fits everything.
2. **No row is safe.** The last two already miss GDP *before* treatment (10 and 11 against 12), so their later gaps can't be read as effects. The first misses schooling by 10, and if schooling drives growth, part of the $-3$ is not the treatment.

One value from before treatment can't settle which row to believe. A long run of them can, which is why the literature chooses $V$ by how well the result tracks or predicts the **outcome**, instead of by taste.

### 6.6 Two meanings of "fit"

The two steps sit one inside the other:

- **Inner step:** for a given $V$, find the $W$ that best matches the **characteristics**. This is the formula in 6.2.
- **Outer step:** choose the $V$ whose $W$ best tracks or predicts the **outcome** before treatment.

When people say "the fit is good", they mean the outcome: the two lines lie on top of each other before treatment.

The usual measure is the **RMSPE** (root mean squared prediction error): the typical size of the gap between the real and synthetic unit. Small means a good fit.

### 6.7 Three ways to choose V

1. **Set it by hand**, for example all $v_m = 1$. This is transparent and makes a good robustness check. Put the predictors on the same scale first, or the one with the biggest numbers dominates.
2. **Fit the whole period before treatment.** Choose the $V$ that gives the lowest RMSPE. This is the approach in ADH (2010).
3. **Cross-validation.** Choose the $V$ that best *predicts* years it was not fitted on. This is the approach in ADH (2015).

**Why bother with cross-validation?** A good fit on the past can be luck, and luck doesn't repeat. With enough donors and characteristics, some mix will track any stretch of history by accident. So hide some of the past, and see which $V$ still does well on the hidden years. It is like judging a student on an unseen paper and not on the one they practised with.

[made-up numbers] Three candidates for $V$, with the typical miss (RMSPE) in each period:

| Candidate $V$ | Miss in training years | Miss in hidden years | Verdict |
|---|---|---|---|
| A: mostly past GDP | 45 | **70** | **Choose this.** It predicts best |
| B: everything equal | 60 | 110 | Worse in both |
| C: mostly inflation and industry share | **30** | 190 | Best on the past, worst at predicting. The fit was luck |

If you judged only on the training years, you would pick C.

**The steps, using Germany** (treatment in 1990, so all of this is before it):

```mermaid
flowchart TD
    A["Pick a candidate V"] --> B["Training period, 1971–80:<br/>find the best W for this V"]
    B --> C["Validation period, 1981–90:<br/>predict GDP per capita,<br/>compute the RMSPE"]
    C -->|"try another V"| A
    C --> D["Keep the V with the<br/>lowest validation RMSPE"]
    D --> E["Re-estimate W with that V,<br/>using 1981–90 predictor data"]
```

The last step updates the donor weights with the most recent predictors, because the aim is now to predict what comes after 1990.

For West Germany the result was: past GDP per capita 0.442, investment rate 0.245, trade openness 0.134, schooling 0.107, inflation 0.072, industry share 0.001. Past GDP matters most for predicting GDP, and industry share is almost irrelevant. ADH report that approach 2 gives almost identical results (footnote 17).

### 6.8 The weights may not be unique

If several mixes fit equally well, neither $W$ nor $V$ has a single right answer (s.24). For $W$ there are standard remedies, such as a penalty for using donors that are unlike the treated unit (ADH 2015, footnote 10). For $V$ it is an open debate. For the exam, know that the problem exists.

---

## 7. Can we trust the match?

> **In one line:** a long, close fit is good evidence, but the algorithm made it, so look for evidence on years it wasn't fitted to.

### 7.1 What we need the match to tell us

Write $Y_{1t}(0)$ for the treated unit's outcome in period $t$ **without** the treatment, and let the first $T_0$ periods be the ones before it. The assumption from section 3 is then:

$$Y_{1t}(0) \approx \sum_{j=2}^{J+1} w_j^* \, Y_{jt} \qquad \text{for } t > T_0$$

It concerns the years after treatment. Everything in this section is indirect evidence for it.

### 7.2 Why the level has to match

The **gap** is the treated unit minus its synthetic control. DiD tolerates a constant gap between the groups, because it subtracts it. Synthetic control does not.

Suppose the synthetic unit is 3 below the treated unit throughout the period before treatment and 10 below afterwards. Synthetic control reports an effect of **10**. DiD on the same two lines would report **7**.

So the two lines have to be close in level before treatment, not only parallel.

### 7.3 Why a long, close fit is persuasive

Abadie's argument, as Sturm presents it: these places have moved together for almost 20 years. If some hidden factor made them different, why did it never show up before, and why should it appear in exactly the year of the policy? A sceptic has to name that factor.

This is strong, but it is an argument about **plausibility**, not proof.

### 7.4 Why the fit is weaker evidence than it looks

In DiD, nobody picked the control group to make the earlier trends parallel, so finding them parallel tells you something. In synthetic control the algorithm **chose the weights to create the fit**. A good match is therefore partly mechanical.

### 7.5 Overfitting

**What it is.** With enough donors and enough matching variables, some combination will track the treated unit's past closely *by chance*. It has matched the noise as well as the signal. The noise does not repeat, so the synthetic control then drifts away, and the drift looks like an effect.

**What makes it worse:** a short period before treatment, a large pool of dissimilar donors, and too many past outcomes or irrelevant predictors.

**What helps:** a long period before treatment, a pool limited to similar units, cross-validation, and the check in 7.6.

### 7.6 The in-time placebo: test it when nothing happened

A **placebo** test applies the method where we know there is no effect. If it finds one anyway, something is wrong.

For the **in-time** placebo, keep the treated unit but pretend that the treatment happened **earlier**, at a date when nothing did.

For Germany the fake date is 1975. The weights are re-estimated using only earlier data, and the synthetic control is then compared with actual West Germany for 1975–90. The two lines stay together. Fake dates of 1970 and 1980 give similar results (footnote 18).

This shows that the method can forecast West Germany for 15 years when nothing happens. It speaks directly to the overfitting worry, because these years were not used in the fitting. (The validation period in 6.7 is weaker evidence, because $V$ was chosen to do well there.)

It does **not** give a p-value. There is one unit and a few overlapping fake dates, so there is no set of comparable placebo effects to rank the real one against.

### 7.7 The predictor table

This compares the treated unit, the synthetic control and the plain donor average. For West Germany:

| | West Germany | Synthetic | OECD average |
|---|---|---|---|
| GDP per capita | 15,808.9 | 15,802.2 | 15,037.8 |
| Trade openness | 56.8 | 56.9 | 35.3 |
| Inflation rate | 2.6 | 3.5 | 5.7 |
| Industry share | 34.5 | 34.4 | 34.2 |
| Schooling | 55.5 | 55.2 | 44.4 |
| Investment rate | 27.0 | 27.0 | 25.7 |

> [!warning] The printed article has different OECD numbers
> The last column was miscalculated in the published paper. It gives 8,021.1 for GDP, and the slides or exercise sheet may too. The figures above come from the authors' erratum [outside]. No other result changes.

The OECD column is a **population-weighted** average of the 16 donors. The synthetic control is clearly closer on trade, inflation and schooling, and slightly closer on GDP.

It resembles a randomisation check in an RCT, but it differs in two ways:

- **What balance means.** In an RCT, balance is evidence that randomisation worked. Here the algorithm produced the balance on purpose.
- **Testing.** An RCT has many units per group, so you can test for differences. Here there is one treated and one synthetic unit, so no test is possible. The third column makes an informal point: the synthetic control is closer than the naive alternative.

### 7.8 Does the result hang on one donor?

**Leave-one-out.** Re-estimate several times, dropping one of the weighted donors each time. If the result depends on a single donor, this reveals it.

**Fewer donors.** Restrict the synthetic control to the best four, three, two or one donors. This shows the trade-off between a simple comparison and a good fit, and it links the method to qualitative case studies.

### 7.9 When not to use the method

ADH 2015 (p. 500) advise against it when the fit before treatment is poor or there are few periods before treatment. Even if every choice is sensible, there is **no guarantee** that a well-fitting synthetic control exists (s.23).

---

## 8. What is the gap, and how do I read it?

> **In one line:** the gap is what happened minus what the frozen mix of donors says would have happened.

### 8.1 What we want

For each period after the treatment:

$$\alpha_{1t} = Y_{1t}(1) - Y_{1t}(0), \qquad t > T_0$$

Here $Y_{1t}(1)$ is the outcome with the treatment. In words: what happened to the treated unit, minus what would have happened without the treatment. We observe $Y_{1t}(1)$. We never observe $Y_{1t}(0)$.

There is a separate effect for every period. That is useful, because effects often build up slowly.

### 8.2 What we calculate

$$\hat{\alpha}_{1t} = Y_{1t} - \sum_{j=2}^{J+1} w_j^* \, Y_{jt}$$

The sum is the synthetic control's outcome: each donor's **actual** outcome in that period, multiplied by its weight. The weights are set using data from before the treatment and then frozen. After the treatment, the synthetic control moves only because the donors move.

### 8.3 Three standard figures

1. **Treated unit against the simple average of the donors.** This is the DiD picture. It usually shows poor trends beforehand and motivates the method.
2. **Treated unit against synthetic control.** Look for two lines on top of each other before treatment and a clear separation after.
3. **The gap between them.** This should hover around zero before treatment. The later values are the estimated effects.

When you describe a figure, comment in this order: the fit before treatment, when the lines separate, how the gap develops, and its size in units and as a percentage.

### 8.4 Say what the percentage is a percentage of

In 2003, synthetic West German GDP per capita was about 12% above **actual** GDP. Measured against the counterfactual, the loss is $0.12/1.12 \approx 11\%$. The difference is small here, but be clear about the base.

---

## 9. Is the gap bigger than noise?

> **In one line:** rerun the method on units that were never treated, and see whether the real gap stands out.

### 9.1 The question

Every place has shocks of its own, so no gap is ever exactly zero. So ask: **how often does this method produce a gap this large when nothing happened?**

Take a donor that was never treated. Pretend that it was treated at the same date, build its synthetic control from the other donors, and record the gap. Do this for every donor. The result is a collection of "effects" that we know are not real. If the treated unit's effect stands out from them, it is unlikely to be ordinary noise.

This is the **in-space** placebo: the *unit* is fake, where the in-time placebo faked the *date*.

Sturm compares it to testing whether a die is fair. You could derive the distribution of the average of ten rolls mathematically. Or you could roll a fair die ten times, over and over, plot the averages, and see whether your suspicious die looks unusual. Placebos are the second approach, except that you only get as many "rolls" as you have donors.

### 9.2 Step by step

1. Set the real treated unit aside, so that its treatment doesn't contaminate the placebo comparisons.
2. Pick a donor and pretend it was treated at the true date.
3. Build its synthetic control from the remaining donors.
4. Record its later gap.
5. Repeat for every donor.
6. Compare the treated unit with the whole set.

Step 1 is the course's version. ADH (2010) instead put California into the pool for the placebo runs [outside].

### 9.3 The spaghetti graph

Plot all the gaps on one chart. Sturm calls this the "spaghetti graph" (his own name for it).

**California.** With all 38 placebos (s.21), several lines are far from zero even *before* the law. The algorithm could not find a good match for those states, so their later gaps are meaningless.

One answer is to drop them. ADH (2010) try several cut-offs. The strictest drops states whose MSPE before the law (the RMSPE squared) is more than twice California's. That leaves 19 placebos (s.22). California's line is the lowest of the 20, so the effect is in the $1/20 = 5\%$ tail.

**The weakness** is that the cut-off is arbitrary. Why twice, and not three times? With another cut-off, the number of placebos changes and so does the p-value.

### 9.4 The RMSPE ratio

The ratio avoids dropping anyone. Compare each unit's typical gap after treatment with its typical gap before:

$$\text{ratio} = \frac{RMSPE_{post}}{RMSPE_{pre}} \qquad\quad RMSPE_{pre} = \left(\frac{1}{T_0}\sum_{t=1}^{T_0}\Big(Y_{1t} - \sum_{j=2}^{J+1} w_j^* Y_{jt}\Big)^2\right)^{1/2}$$

$RMSPE_{post}$ is the same calculation for the periods after treatment.

**The logic.** A large gap after treatment is only informative if the gap was small before. A badly fitted unit has a large gap in both periods, so its ratio tends to be modest. A well-fitted unit with a real effect has a large ratio.

**By hand [made-up numbers].** Gaps before treatment are $1, -2, 2$. Square them ($1, 4, 4$), average (3), take the root: $RMSPE_{pre} \approx 1.73$. Gaps after treatment are $-6, -8$. Squares are 36 and 64, the average is 50, the root is about 7.07. The ratio is $7.07/1.73 \approx 4.1$: the typical gap became about four times larger.

### 9.5 From ratios to a p-value

[made-up numbers]

| Unit | Before | After | Ratio | Rank |
|---|---|---|---|---|
| **Treated** | 2 | 20 | **10** | **1** |
| Donor A | 1 | 3 | 3 | 3 |
| Donor B | 25 | 30 | 1.2 | 4 |
| Donor C | 2 | 8 | 4 | 2 |

Donor B has the largest raw gap (30), but it was always badly matched. On the ratio, the treated unit clearly stands out.

$$p = \frac{\text{number of units with a ratio at least as large as the treated unit's (including itself)}}{J+1} = \frac{1}{4} = 0.25$$

**Germany.** West Germany's ratio is about 16, well above second-placed Norway. It ranks first of 17 countries, so $p = 1/17 \approx 0.059$.

**California.** ADH (2010) report this too, using the MSPE. California's ratio is about 130 and ranks first of 39, so $p = 1/39 \approx 0.026$ [outside]. No cut-off is needed.

**What the p-value means.** If we picked one of the 17 countries at random and called it treated, the chance of a ratio this large would be 5.9%. It is not the probability that reunification had no effect.

### 9.6 The floor on the p-value

The p-value can never be smaller than $1/(J+1)$. With 16 donors, the best possible is 0.059, so the German result could not have been significant at 5% **however large the effect was**. You need at least 19 donors to reach 5% and 99 to reach 1%.

Two further points:

- $1/(J+1)$ applies only when the treated unit ranks **first**. If it ranks third of 50, then $p = 3/50 = 0.06$.
- More donors do not guarantee a smaller p-value, because one of them may outrank the treated unit.

**What you don't get.** ADH 2015 (p. 500) are explicit that the method does not produce a confidence interval. Sturm describes the spread of placebos as an *approximation* to one, which is good intuition. When writing, say "a p-value from the placebo distribution".

### 9.7 The two placebos compared

| | In-space | In-time |
|---|---|---|
| What is fake | The treated **unit** | The treatment **date** |
| Question | Is the effect unusual compared with untreated units? | Does the method predict well when nothing happens? |
| Gives a p-value? | **Yes** | **No** |
| Main worry it addresses | Noise | Overfitting and poor prediction |
| Data needed | Several donors | A long period before treatment |
| Cannot rule out | Another shock to the treated unit at the true date | The same |

### 9.8 Why not just use clustered standard errors?

With one treated unit, even clustered standard errors are **biased downwards** (Conley & Taber 2011, s.19). You would declare effects significant too often. Adding control units does not help, because the problem is the number of **treated** clusters.

Sturm says he has no simple intuition for this. One that may help [outside]: with a single treated unit, the treatment coefficient absorbs that unit's whole before-and-after change, including any noise in it. The treated unit then contributes nothing to the clustered standard error, which is calculated from what the regression leaves unexplained. So the formula misses the main source of uncertainty.

Synthetic control also has no formula for a standard error. The weights come out of a numerical search, and the sample is small by design.

---

## 10. Could something else explain it?

> **In one line:** a large, unusual gap can still be the wrong answer if another shock, a spillover or early reactions got in.

### 10.1 Another shock at the same time

If California had launched an unrelated health campaign in 1989, its effect would be counted as the law's effect.

The shock does not have to hit California alone. It only has to affect the treated unit **differently from its synthetic control**. A pandemic that hits everyone, but some places harder, is enough.

This is the hardest threat to rule out, because neither placebo test detects it. You need knowledge of the setting. Looking at outcomes that the treatment should not affect can help.

### 10.2 Spillovers, and how to sign the bias

This is the threat to know best. If the treatment also changes the donors, the comparison line itself moves.

**The rule:** ask which way the donors were pushed.

- **Same direction as the effect:** the two lines stay closer together, so the size is **understated**.
- **Opposite direction:** the lines are pushed further apart, so the size is **overstated**.

| | Spillover **raises** donors' outcome | Spillover **lowers** donors' outcome |
|---|---|---|
| **True effect is positive** | Understated | Overstated |
| **True effect is negative** | Overstated | Understated |

**Always do three things:** name the channel, sign the spillover, sign the bias.

**Germany worked through.**

- *Channel:* after reunification the Bundesbank raised interest rates to contain inflation. Countries tied to Germany by fixed exchange rates had to follow, which slowed their economies. Austria, Switzerland and the Netherlands also trade heavily with Germany.
- *Sign of the spillover:* negative.
- *Bias:* the true effect is negative too, so synthetic West Germany is too low, the gap is too small, and the damage is **understated**.
- *If instead* the neighbours gained, for example by exporting to a booming East, the damage would be **overstated**.

**The formula.** If the treatment changes donor $j$'s outcome by $s_j$:

$$\hat{\alpha} = \alpha - \sum_j w_j s_j$$

So a spillover matters in proportion to the donor's weight, and donors with zero weight cause no bias in the estimate (ADH 2015, p. 504).

**How big could it be?** Austria (0.42), Switzerland (0.11) and the Netherlands (0.09) together carry 0.62 of the weight. If reunification cut each one's GDP by 2%, the synthetic line would be about $0.62 \times 2\% \approx 1.2\%$ too low. Against an effect of 12%, that is modest. (Calculated here, assuming the donors have similar GDP per capita.)

**Fixes:** drop the exposed donors and re-estimate, or use donors further away. If the estimate barely moves, spillovers are probably minor.

The original stays your **main estimate**, and the version without the exposed donors is a **robustness check**. Report both. (If you know from the start that a donor is badly exposed, leave it out of the pool altogether, as in 4.1.)

The awkward part is that the most similar donors are often the most exposed.

### 10.3 Anticipation, or the wrong start date

If people react before the official date, the "before" data already contain part of the effect. For Germany, the Berlin Wall fell on 9 November 1989 and formal reunification came on 3 October 1990. If responses start early, date the treatment from the announcement and build the weights only on data before that.

### 10.4 The mix stops making sense

A mix that worked in the 1980s must still make sense later. Donors must stay untreated and avoid shocks of their own. This becomes less believable with every year after the treatment.

### 10.5 All the threats in one table

| Threat | How it shows up | What you can do |
|---|---|---|
| Another shock at the same time | Neither placebo shows it | Know the setting. Look at outcomes the treatment should not affect |
| Spillovers | Not visible in the main graph | Drop exposed donors. Sign the bias |
| Anticipation | The gap opens before the official date | Date treatment from the announcement |
| Poor fit before treatment | A visible gap early on | Better donors, growth rates, or don't use the method |
| Overfitting | Good fit, then drift even without treatment | Long period before treatment, similar donors, cross-validation, in-time placebo |
| Donor treated later or hit by its own shock | One donor's path bends | Remove it, or end the sample earlier |
| Long horizon | The effect keeps growing implausibly | Limit the period and justify where you stop |
| Too few donors | A p-value that can't get small | Add comparable donors if they exist |
| Researcher discretion | Results change with the choices made | Report alternatives |

**Researcher discretion.** Someone running a synthetic control has to choose the sample period, the donors, the predictors and $V$. Sturm's view is that it is hard to know how sensitive a result is to these (s.23). An RCT can fix its plan before any data exist. Here the data already exist, so nobody can check whether the choices were made in advance.

---

## 11. Whose effect is it?

> **In one line:** the effect on the one treated unit, which is called the TOT, and nobody else.

### 11.1 Four effects, side by side

These four answer different questions, because they average over different people. Take a job-training offer:

| | Whose effect is it? | In the training example | In synthetic control |
|---|---|---|---|
| **ATE** (average treatment effect) | Everyone, treated or not | The effect if everybody were trained | **No.** We learn nothing about Texas |
| **TOT** (treatment on the treated; ATET in PP455) | Those who were actually treated | The effect on people who did the training | **Yes.** The effect on California, or on West Germany |
| **ITT** (intention to treat) | Everyone who was **offered** it, whether they took it up or not | The effect of sending the offer | **Not useful.** There is no offer that some units decline |
| **LATE** (local average treatment effect) | **Compliers**: those who take it up *because* they were offered it | The effect on people the offer persuaded | **Not useful.** Again, there is no offer or take-up |

**With numbers [made-up numbers].** 100 people are offered training at random and 60 take it. Nobody can get it without an offer. Training raises the takers' weekly pay by £10.

- **ITT:** averaged over all 100 people offered, $0.6 \times 10 = £6$.
- **LATE:** the effect on the compliers, $6 / 0.6 = £10$.
- **TOT:** also £10 here, because everyone who was treated is a complier.
- **ATE:** unknown. It would need the effect on the 40 who said no, and they may be different.

### 11.2 Why synthetic control gives the TOT

One unit is treated, fully, and we estimate what happened to *it*. California may respond differently from Texas, so the estimate is not the ATE. It is a TOT where "the treated" is a single place.

### 11.3 What follows

**External validity** is weak as a result. The estimate describes one place, in one period, that often chose the policy itself. Events such as reunification are also so unusual that it is hard to say where else the result would apply.

**Several treated units.** Build one synthetic control for each, or treat them as a single aggregate (ADH 2015, footnote 3). Leave the other treated units out of each donor pool. Newer methods blend synthetic control with DiD for these cases (s.24). Know that they exist, no more.

---

## 12. How is it different from DiD and matching?

> **In one line:** all three replace a missing counterfactual. They differ in how the comparison is weighted and how noise is judged.

| | DiD | Matching + DiD | Synthetic control | Regression prediction (5.4) |
|---|---|---|---|---|
| Typical number treated | Several | Several | One | One |
| Counterfactual | Average of all controls | Closest match for each treated unit | Weighted average | Weighted average |
| Weights | Equal | All on the match | 0 to 1, sum to 1 | Sum to 1, can be negative |
| Permanent level gap | Removed by differencing | Removed by differencing | **Not subtracted.** The weights must match it | Hidden by extrapolation |
| Inference | Clustered SEs | Clustered SEs | Placebos | Clustered SEs fail with one treated unit |

### 12.1 Against DiD

You **can** run a DiD with one treated unit, and it will give you an estimate. It has two problems:

1. **Credibility.** An average of all controls is often a poor counterfactual, visible as diverging trends beforehand.
2. **Inference.** Clustered standard errors are biased downwards.

Synthetic control improves on both. The weights produce a comparison that tracks the treated unit, and placebos replace the standard errors. The price is that the level has to match, not only the trend (7.2).

### 12.2 Against matching + DiD

**In common:** both improve the control group in a DiD-type setting by using characteristics from before treatment. Both can match on earlier values of the outcome.

**Different:** matching suits many treated units and gives each one a whole neighbour. Synthetic control suits one treated unit and gives it fractions of several. Matching keeps ordinary clustered standard errors, while synthetic control needs placebos.

In Redding & Sturm (2008) there are 20 treated border cities and 99 control cities, so DiD and matching work well there. With only one treated city, synthetic control would be the natural choice.

### 12.3 When the methods meet

- If one donor gets all the weight, synthetic control becomes a one-to-one comparison. ADH note that West Germany against Austria alone comes close to a DiD (footnote 23).
- If all donors get equal weight, the comparison unit is the same simple average that DiD uses.

---

## 13. California in full

*ADH (2010), the lecture example. Section 3 has the short version.*

**The policy.** Voters passed Proposition 99 in 1988, and it took effect in 1989. It added 25 cents of tax per pack, earmarked the revenue for anti-smoking campaigns and health budgets, and set off about 140 local clean-air rules by 2000.

**What the "treatment" is.** All of that together. The method cannot separate the tax from the campaigns or the local rules.

**The outcome.** Annual cigarette **sales** per person, 1970–2000. Sales are recorded for tax purposes in every state every year, while smoking surveys are rare and people under-report. The risk is that sales are not smoking. If Californians buy cigarettes in Nevada, sales fall by more than smoking does.

**Why stop in 2000?** After that, too many other states had their own anti-smoking policies.

**The simple DiD** fails on sight: California was already diverging from the other states before 1988.

**Synthetic California:**

| Utah | Nevada | Montana | Colorado | Connecticut |
|---|---|---|---|---|
| 0.334 | 0.234 | 0.199 | 0.164 | 0.069 |

**The fit.** Cigarette sales in 1988 were 90.1 packs in California, 91.6 in synthetic California and 114.2 in the average control state. The match is close on most predictors but not on income: log GDP per capita is 10.08 in California and 9.86 in its synthetic version, a gap of roughly 25%. The algorithm accepts this because income received a very small predictor weight. Theory put income on the list, and the data then showed that it added little predictive power.

**The result.** After ten years, sales were about **24 packs per person per year** lower than they would have been, nearly 27% of the 1988 level. This is the lecture figure, so it is the one to use in the exam.

The paper's own figures [outside] are close:

| Horizon | Fewer packs per person per year |
|---|---|
| Average over 1989–2000 | Almost 20 (about 25%) |
| 1997 | About 24 |
| 2000 | About 26 |

The effect grows over time, so always give the horizon with the number.

**Significance.** The largest fall of 20 lines, so 5%. On the ratio, first of 39, so 0.026 (section 9.5).

**A point to think about.** Nevada has 23% of the weight and borders California. If Californians shop there, Nevada's sales **rise**, which is the opposite sign to the effect. The fall in California would then be **overstated** (applying the rule in 10.2).

---

## 14. Germany in full

*ADH (2015), the essential reading and Exercise 6.*

**The question.** What did reunification in 1990 do to GDP per capita in **West** Germany? At the time, West German GDP per capita was about three times the East's.

**The design.** One treated country, 16 OECD donors, annual data for 1960–2003. The outcome is GDP per capita in US dollars, adjusted for purchasing power. $V$ is chosen by cross-validation.

**Units.** The article says "2002 US dollars", but the authors' erratum corrects this to **current** dollars, which include inflation [outside]. This matters for some figures and not others:

- **The 12% is safe.** It compares actual and synthetic GDP in the *same* year, so inflation cancels out.
- **The \$1,600 and the 8% need care.** They average dollars from 1990–2003, and the 8% divides that by the 1990 level. Later dollars are worth less than 1990 dollars, so the figure in constant prices could differ. Quote them as the paper's figures.

**Synthetic West Germany, with regression weights for comparison:**

| | Austria | US | Japan | Switzerland | Netherlands | Others |
|---|---|---|---|---|---|---|
| Synthetic control | 0.42 | 0.22 | 0.16 | 0.11 | 0.09 | 0 |
| Regression | 0.26 | 0.13 | 0.19 | 0.05 | 0.14 | Mixed, four negative |

**The fit.** The two lines are almost identical for 30 years.

**The result:**

- For the first two years there was little effect. Synthetic West Germany is even slightly *below* the real one, which fits the idea of an initial demand boom.
- From 1992 the lines separate, and the gap keeps growing.
- Over 1990–2003, GDP per capita was about **\$1,600 a year** lower on average, around 8% of the 1990 level.
- By 2003, synthetic GDP per capita was about **12% above** actual.

**The checks:**

| Check | Finding |
|---|---|
| In-time placebo, 1975 | No visible effect |
| In-space placebos | Largest RMSPE ratio of 17, $p \approx 0.059$ |
| Leave-one-out | Always negative. Smallest without the US: about \$630 a year (3%, same caution as the 8%), and 7% in 2003 |
| Fewer donors | Similar with 4, 3 or 2. Austria alone fits much worse |

**Why might reunification have cost West Germany so much?**

- *Interest rates.* The Bundesbank raised rates to control inflation, which discouraged borrowing and investment.
- *Taxes.* Rebuilding the East was paid for partly by higher taxes, which may have reduced work and investment.
- *Diverted investment.* Money that would have been invested in the West went east.
- *Migration.* Lower-earning workers moving west would pull down the average.

The first two come from the Ex 6 solution, the last two from the class discussion.

**Is 12% believable?** The Ex 6 solution points out that this is about twice the effect of the 2007/08 financial crisis on German GDP per capita, and that the paper hardly discusses the size.

**Why stop in 2003?** The authors say that about a decade is a reasonable limit for prediction. The solution is sceptical. The effect was still growing, so stopping there looks a little like ending the data just as the result becomes implausible.

**Overall judgement:**

| Convincing | Less convincing |
|---|---|
| Close fit over 30 years | 62% of the weight is on neighbouring countries, with no direct spillover check |
| Clean in-time placebo | The size is never put in perspective |
| Ratio far above every other country | The end date is thinly justified |
| Sign survives dropping any donor | The size is sensitive to the US |

---

## 15. Writing it in the exam

### 15.1 If asked how you would implement it

1. State why it suits the setting: one treated unit, no good single comparison.
2. **Donor pool:** name actual units, and say which you would exclude and why.
3. **Predictors:** name two or three, with a reason each. Add past outcomes.
4. **Weights:** explain $W$ and $V$ in words. The formula helps if you have time.
5. **Estimate:** the gap after treatment.
6. **Assumption:** without treatment, the unit would have kept following its synthetic control. Name the biggest threat to it here.
7. **Inference:** in-space placebos and the p-value.

### 15.2 If asked how convincing a study is

1. Is the period before treatment long and the fit close?
2. Which donors carry the weight, and could the treatment have reached them?
3. Did anything else happen at that time that hit the treated unit differently?
4. Is the treatment date right?
5. Is the effect large relative to the placebos?
6. Is the size plausible, and is there a mechanism?

Choose the two or three points that matter most **in that setting**. Sturm's exam advice rewards finding the elephant in the room over listing everything. If the design is good, say so.

### 15.3 Traps

1. Confusing $W$ (donors) with $V$ (characteristics).
2. Saying that in-time placebos give a p-value.
3. Quoting $1/(J+1)$ when the treated unit does not rank first.
4. Saying a good fit **proves** the counterfactual is right.
5. Thinking that more control units fix the clustered standard errors.
6. Calling the estimate an ATE.
7. Mentioning spillovers without a channel or a direction.
8. Describing the method in general without using the setting.

---

## 16. Reference (skip on a first read)

### 16.1 Key papers

| Paper | Question | Why it matters here |
|---|---|---|
| Abadie & Gardeazabal (2003) | Economic cost of the Basque conflict | First use of the method |
| ADH (2010) | California's tobacco law | Main lecture example. Placebo inference, the spaghetti graph and the MSPE ratio |
| **ADH (2015)** | German reunification | **Essential reading.** Cross-validation, comparison with regression, RMSPE ratio |
| Conley & Taber (2011) | Inference with few treated units | Why clustered standard errors fail |
| Redding & Sturm (2008) | German division and border cities | Contrast case with many treated units |
| Abadie (2021) | Survey and practical guidance | Background reading, not used here |

Apart from ADH (2015), these are described from the slides and lectures, except for points marked [outside].

Online: [ADH 2015 erratum](https://economics.mit.edu/sites/default/files/2025-09/Comparative%20Politics%20and%20the%20Synthetic%20Control%20Method%20erratum.pdf), [ADH 2010](https://www.mit.edu/~jhainm/Paper/ccs.pdf).

### 16.2 [beyond syllabus] The formal argument

ADH (2010) [outside] write the untreated outcome as

$$Y_{jt}(0) = \delta_t + \theta_t Z_j + \lambda_t \mu_j + \varepsilon_{jt}$$

where $\mu_j$ is an unobserved trait and $\lambda_t$ is its effect in year $t$. DiD removes $\mu_j$ only if $\lambda_t$ is **constant over time**. Synthetic control allows it to change, because a mix that reproduces a long outcome path must have roughly the right $\mu$. This is the deeper sense in which it goes further than DiD.

### 16.3 Glossary

| Term | Meaning |
|---|---|
| Convex hull | All points reachable by averaging the donors |
| Cross-validation | Choosing $V$ by predictive performance on held-back data |
| Donor pool | Untreated units allowed to receive weight |
| Extrapolation | Predicting outside the range of the donors |
| In-space placebo | Pretending a donor was treated |
| In-time placebo | Pretending the treatment came earlier |
| Interpolation bias | Error from averaging very different donors |
| MSPE, RMSPE | Average squared gap between a unit and its synthetic control, and its square root |
| Overfitting | Matching noise as well as signal |
| Predictors | Characteristics from before treatment, used to judge similarity |
| Spillover | The treatment also changing a donor's outcome |
| Synthetic control | Weighted average of donors standing in for the untreated outcome |
| $V$, $W$ | Weights on characteristics, and weights on donors |

---

# Part 2: Active recall

Answer aloud, then unfold. The number in brackets is the section to reread if you get stuck.

## 17. Recall questions

### 17.1 The idea and the donors

> [!question]- Q1. In what setting is synthetic control useful, and what does it build? (1)
> One unit is treated and no single untreated unit is a good comparison. It builds a weighted average of untreated units that resembles the treated unit before treatment.

> [!question]- Q2. Walk through the whole method using California. (3)
> Pick clean donor states, choose what similar means, find the mix that matches California before 1989, check the match, freeze the weights and read the gap afterwards, compare it with placebo gaps, then ask what else could explain it.

> [!question]- Q3. State the identifying assumption. Why can't it be tested? (3, 7.1)
> Without treatment, the treated unit would have kept following its synthetic control. It concerns the untreated outcome after treatment, which is never observed.

> [!question]- Q4. Which four kinds of unit should be left out of the donor pool? (4.1)
> Those with similar treatments, those exposed to spillovers, those with big shocks of their own, and those very unlike the treated unit.

> [!question]- Q5. Why not use Canadian provinces as donors for California? (4.3)
> Synthetic control doesn't subtract a permanent country difference. The weights would have to match it, which is harder across a border, and there are enough US states already.

### 17.2 Donor weights (W)

> [!question]- Q6. What do the two constraints on $W$ achieve? (5.3)
> The synthetic unit is a true average of the donors, so it stays inside the convex hull and never extrapolates.

> [!question]- Q7. Donors are at 10 and 14, and the treated unit is at 16. What happens, and what would a regression do? (5.3, 5.4)
> Synthetic control puts all the weight on 14 and leaves a visible gap of 2. A regression uses weights of $-0.5$ and $1.5$, hits 16, and hides the extrapolation.

> [!question]- Q8. What is the difference between extrapolation and interpolation bias? (5.4, 5.5)
> Extrapolation predicts outside the donors' range. Interpolation bias arises *inside* it, when very different donors are averaged.

> [!question]- Q9. The treated unit is the most extreme in the pool. What are your options, and what is the cost? (5.6)
> Model the growth rate instead of the level. It fits more easily, but assumes that very different units would have grown alike.

### 17.3 Characteristic weights (V)

> [!question]- Q10. What is the difference between $W$ and $V$? (6.1)
> $W$ weights the donors and builds the counterfactual. $V$ weights the characteristics and only affects how $W$ is chosen.

> [!question]- Q11. Explain the objective function without using symbols. (6.2)
> Choose the mix of donors that makes the squared differences between the treated and synthetic unit's characteristics as small as possible, counting the more important characteristics more heavily.

> [!question]- Q12. Why match on GDP per capita when studying smoking? (6.3)
> States at different income levels may *drift apart*, for example because poorer states are catching up and smoking changes with income. Matching on past smoking takes care of level differences in smoking itself.

> [!question]- Q13. Why is matching on past outcomes legitimate, and what is gained? (6.4)
> They are measured before treatment, so the treatment can't affect them. Matching a long path also captures unobserved drivers of the outcome.

> [!question]- Q14. What are the two meanings of "fit"? (6.6)
> Matching the characteristics, which is how $W$ is found for a given $V$. And tracking the outcome before treatment, which is how $V$ is chosen and what people usually mean by a good fit.

> [!question]- Q15. Describe cross-validation in five steps. (6.7)
> 1. Split the period before treatment into training and validation.
> 2. For a candidate $V$, find the best $W$ in training.
> 3. Predict the outcome in validation and compute the RMSPE.
> 4. Keep the $V$ with the lowest RMSPE.
> 5. Re-estimate $W$ with that $V$ on the later data, because the aim is now to predict what comes next.
>
> **Why do it?** A good fit on the past can be luck, and luck doesn't repeat. Hidden years show which $V$ really predicts.

### 17.4 The match and the gap

> [!question]- Q16. The synthetic unit is 3 below the treated unit before treatment and 10 below after. What do synthetic control and DiD each report? (7.2)
> Synthetic control reports 10. DiD reports 7, because it subtracts the earlier gap.

> [!question]- Q17. Why is a close fit weaker evidence here than parallel earlier trends in DiD? (7.4)
> The algorithm chose the weights to create the fit. Data not used in the fitting are more informative.

> [!question]- Q18. What is overfitting, and what protects against it? (7.5)
> Matching noise that will not repeat. Protection: a long period before treatment, similar donors, cross-validation, an in-time placebo.

> [!question]- Q19. What does the 1975 placebo show, and why does it give no p-value? (7.6)
> The method predicts West Germany well for 15 years in which nothing happened. There is one unit and a few overlapping fake dates, so there is no set of comparable effects to rank against.

> [!question]- Q20. How does the predictor table differ from an RCT balance table? (7.7)
> Balance is produced by the algorithm and is not evidence of randomisation. With one unit on each side, differences can't be tested.

> [!question]- Q21. When should you not use synthetic control? (7.9)
> When the fit before treatment is poor or the period before treatment is short.

> [!question]- Q22. Write the estimator and say it in words. (8.2)
> $\hat{\alpha}_{1t} = Y_{1t} - \sum_j w_j^* Y_{jt}$. The treated unit's outcome minus the weighted average of the donors' outcomes in the same period.

> [!question]- Q23. After the treatment, what makes the synthetic control move? (8.2)
> Only the donors' own outcomes. The weights are fixed using data from before treatment.

### 17.5 Noise

> [!question]- Q24. Describe the in-space placebo in one breath. (9.1, 9.2)
> Leave out the treated unit, pretend each donor in turn was treated, build its synthetic control from the other donors, and see whether the real effect stands out from the placebo effects.

> [!question]- Q25. Why use the RMSPE ratio and not the raw gap? (9.4)
> A unit that never fitted well has a big gap anyway. The ratio asks whether the gap *grew* after treatment. It also avoids dropping units with an arbitrary cut-off.

> [!question]- Q26. Interpret $p = 1/17$ for Germany in words. (9.5)
> If one of the 17 countries were labelled as treated at random, there would be a 5.9% chance of a ratio as large as West Germany's.

> [!question]- Q27. Could the German effect have been significant at 5%? (9.6)
> No. With 16 donors the smallest possible p-value is $1/17 \approx 0.059$. You need at least 19 donors.

> [!question]- Q28. Why doesn't adding control units fix clustered standard errors? (9.8)
> The problem is having only one *treated* cluster.

### 17.6 Threats and comparisons

> [!question]- Q29. Which threat does neither placebo test detect? (10.1)
> Another shock at the same time that affects the treated unit differently from its synthetic control.

> [!question]- Q30. State the rule for signing spillover bias. (10.2)
> Same direction as the effect: understated. Opposite direction: overstated.

> [!question]- Q31. Apply it to Austria after reunification. (10.2)
> Higher German interest rates lowered Austrian GDP. That is the same direction as the effect, so the damage to West Germany is understated.

> [!question]- Q32. Which effect is identified, and what follows for external validity? (11)
> The TOT for one unit. It says little about how others would respond.

> [!question]- Q33. What is the difference between ATE, TOT, ITT and LATE? (11.1)
> **ATE:** the effect on everyone. **TOT:** on those actually treated. **ITT:** on everyone offered, whether or not they took it up. **LATE:** on compliers, who take it up because of the offer. Synthetic control gives the TOT.

> [!question]- Q34. What are the two problems with running DiD when one unit is treated? (12.1)
> The average control is often a poor counterfactual, and clustered standard errors are biased downwards.

> [!question]- Q35. Give one similarity and three differences between synthetic control and matching + DiD. (12.2)
> **Similar:** both use characteristics from before treatment to build a better control group. **Different:** one treated unit vs many; a weighted average vs a whole match; placebos vs clustered standard errors.

### 17.7 Case studies

> [!question]- Q36. State the California result with its units and horizon. (13)
> About 24 fewer packs per person per year after ten years, nearly 27% of the 1988 level (lecture figure). Also correct, from the paper: about 26 fewer by 2000, or almost 20 fewer (about 25%) on average over 1989–2000.

> [!question]- Q37. State the German result two ways. (14)
> About \$1,600 a year lower on average over 1990–2003 (8% of the 1990 level). By 2003, synthetic GDP per capita was about 12% above actual. The 12% is the safer one to quote, because it compares values in the same year.

> [!question]- Q38. Give two mechanisms for the German effect. (14)
> Higher interest rates to contain inflation, and higher taxes to pay for rebuilding the East. Diverted investment and migration are also possible.

> [!question]- Q39. What is the strongest and the weakest part of the German paper? (14)
> **Strongest:** 30 years of close fit backed by a clean in-time placebo. **Weakest:** 62% of the weight is on neighbouring countries, without a direct check for spillovers. Other answers are fine if you can defend them.

---

# Part 3: Self-test

These are practice questions, not past-paper ones. Write short answers before opening section 19.

## 18. Questions

**1.** Treated unit: GDP 12, schooling 50. Donor A: 10 and 40. Donor B: 14 and 60. Donor C: 8 and 70. (a) Find weights that match exactly. (b) The treated unit's GDP is now 15 and nothing else changes. Is an exact match possible?

**2.** Calculate the p-value from RMSPE ratios. Which unit would have misled you if you had used raw gaps?

| Unit | RMSPE before | RMSPE after |
|---|---|---|
| Treated | 0.5 | 6 |
| A | 4 | 10 |
| B | 1 | 3 |
| C | 0.8 | 4 |
| D | 2 | 2 |

**3.** Suppose Johannesburg opens a new bus rapid transit network, and you estimate its effect on the city's employment. Two neighbouring municipalities, Ekurhuleni and Tshwane, together get 50% of the synthetic weight. Some of their firms move to Johannesburg to be near the new lines. Sign the bias and propose a check.

**4.** "Because synthetic West Germany matches West Germany almost perfectly for 30 years, the gap after 1990 must be the causal effect of reunification." Discuss.

**5.** Luxembourg made all public transport free at the start of March 2020. A colleague has annual car-traffic data for 2010–2023 for Luxembourg and 20 other European countries, and wants to use synthetic control. What are the three biggest problems? What is the smallest p-value she could get?

---

## 19. Answers

> [!success]- 1. Weights
> (a) $w_A = 0.5$, $w_B = 0.5$, $w_C = 0$. GDP: $5 + 7 = 12$. Schooling: $20 + 30 = 50$.
> (b) No. The highest donor GDP is 14, so no average can reach 15. The treated unit is outside the convex hull.

> [!success]- 2. RMSPE ratios
> Ratios: Treated 12, A 2.5, B 3, C 5, D 1. The treated unit ranks first of five, so $p = 1/5 = 0.20$.
>
> Unit A would have misled you. Its raw gap is the largest (10), but it never fitted well (4 before).
>
> With four donors, $p$ can't go below 0.20, so this design can't show significance even if the effect is real.

> [!success]- 3. Johannesburg
> The neighbours lose jobs when their firms move. The spillover is **negative** and the effect is **positive**, so the synthetic line is too low and the effect is **overstated**. Part of the "gain" is relocation.
>
> **Check:** drop both municipalities, use metros further away, re-estimate and compare. Also look at employment in the neighbours after the opening.

> [!success]- 4. "Must be the causal effect"
> - **Right:** a close fit over 30 years makes the counterfactual much more plausible. A hidden factor would have had to stay quiet for decades and then appear in 1990.
> - **Wrong:** "must". The assumption is about the path **after** 1990, which is never observed. The fit is also partly mechanical, because the weights target it.
> - **What could still go wrong:** another shock to West Germany around 1990, or spillovers to Austria, Switzerland and the Netherlands.
> - **What helps:** the 1975 placebo and the in-space placebos. Neither rules out a different shock at the same date.

> [!success]- 5. Free transport in Luxembourg
> 1. **Covid-19 arrived in the same month.** Every country was hit, but not equally: lockdowns, home working and cross-border commuting differed. This is the elephant in the room.
> 2. **Luxembourg is extreme** in income and car use [outside], so it probably lies outside the convex hull. Growth rates might help, at a cost.
> 3. **Spillovers.** Many workers commute in from Belgium, France and Germany [outside]. Traffic there could change too, and similar neighbours are likely to get weight.
>
> Also acceptable: only ten years of data before the policy, which is short.
>
> The smallest possible p-value is $1/21 \approx 0.048$.
