# Topic 2: Randomised Experiments

> **Sources:** S = lecture slide, L2/L3/L4 = lecture, T = Duflo, Glennerster & Kremer Toolkit (NBER working paper page), Ex = class exercise, PP455 = last year's course. **[outside]** = not from course materials. **[derived]** = my own algebra or illustration built on a course formula.
>
> This note contains **no past-paper questions or solutions**.

---

## 0. Overview

### 0.1 The question the method answers

What is the average causal effect of a treatment, when we can decide by lottery who is offered it?

### 0.2 The thread that ties the topic together

Randomisation gives you two groups that are comparable **at the moment of assignment**. That is all it gives you. Everything afterwards is about whether you keep that comparability, whether you have enough data to see an effect, and whether the answer applies elsewhere.

| Stage | What can go wrong | Section |
|---|---|---|
| Design | Wrong groups, or wrong level of randomisation | 3, 4 |
| Sample size | Too small to detect a real effect | 7 |
| Take-up | People don't do what they were assigned | 8 |
| Follow-up | People disappear from the data | 9 |
| Interaction | The treated affect the untreated | 10 |
| Behaviour | People react to being in an experiment | 11 |
| Use | The result doesn't carry over to the real policy | 12 |

### 0.3 How this goes beyond PP455

PP455 used the RCT mainly as the ideal that other methods imitate, and covered imperfect compliance as an application of IV. PP419 adds:

- the practical **designs** and their trade-offs;
- the **level** of randomisation;
- **power** and the minimum detectable effect, which is the most mathematical part;
- a harder look at when IV **fails inside an experiment**;
- attrition, spillovers and scaling up as separate problems.

---

## 1. Foundations and notation

### 1.1 Potential outcomes

Each person has two potential outcomes: $Y_{1i}$ if treated and $Y_{0i}$ if not. The individual effect is $Y_{1i}-Y_{0i}$. We only ever see one of the two, so individual effects are unobservable. This is the fundamental problem of causal inference. The way round it is to compare **groups** that are alike on average.

### 1.2 Selection bias

Compare people who took a treatment with people who didn't:

$$\underbrace{E[Y_i\mid D_i=1]-E[Y_i\mid D_i=0]}_{\text{what we observe}}=\underbrace{E[Y_{1i}-Y_{0i}\mid D_i=1]}_{\text{TOT}}+\underbrace{E[Y_{0i}\mid D_i=1]-E[Y_{0i}\mid D_i=0]}_{\text{selection bias}}$$

Selection bias is the gap that would have existed **even without the treatment**. LSE graduates might have earned 10% more than non-graduates without the degree, because LSE does not admit at random (L2).

You cannot measure selection bias from your sample. One of its two terms, $E[Y_{0i}\mid D_i=1]$, is what the treated would have had without treatment, which nobody observes. You have to remove it by design (Ex01).

Sturm's preferred framing is **omitted variable bias**: something hiding in $\varepsilon_i$ is correlated with $D_i$. It is the same problem in regression language.

### 1.3 The four treatment effects

**Average treatment effect (ATE).** The average effect across the whole population of interest. It is the right target when a policy hits everyone: compulsory schooling, or a seat belt law (Ex01).

**Treatment on the treated (TOT).** The average effect among those who actually take the treatment. PP455 called this the ATET. It is the right target when you want to know whether the thing itself works for its users.

**Intention to treat (ITT).** The average effect of being *offered* the treatment, averaged over people who take it and people who don't. It is the right target for voluntary programmes, where an offer is all the government controls. An information campaign is the classic case.

**Local average treatment effect (LATE).** The average effect among **compliers**: people whose take-up is changed by the offer. This is what IV estimates. It is the right target when a policy works by moving marginal people into treatment, such as making a service free that others already pay for.

### 1.4 Why TOT and ATE differ

They average over different people. If people know what is good for them, those with the most to gain sign up and TOT > ATE. That is common but not guaranteed. In a voluntary CV workshop, perhaps only people with excellent CVs turn up, and those who need it stay away. Then TOT < ATE.

This is about **heterogeneous effects**, not selection bias. Selection bias is a failure to estimate an effect properly. TOT and ATE would differ even if you estimated both perfectly.

### 1.5 Notation: PP455 to PP419

| Idea | PP455 | PP419 |
|---|---|---|
| Potential outcomes | $Y_i^T,\ Y_i^C$ | $Y_{1i},\ Y_{0i}$ |
| Effect on the treated | ATET | TOT |
| Random assignment (the instrument) | $Z_i$ | $T_i$ |
| Treatment received | $X_i$ or $D_i$ | $D_i$ |

The Toolkit uses $Z$ for assignment and $T$ for treatment received, so its $T$ is the course's $D$. Watch for this when reading.

> **Check yourself:** Define ITT, TOT and LATE in one sentence each. Explain why selection bias can't be measured. Give a case where TOT < ATE.

---

## 2. Why randomisation works

### 2.1 The regression view

$$Y_i=\alpha+\beta D_i+\varepsilon_i$$

OLS gives the causal effect only if $D_i$ is uncorrelated with everything in $\varepsilon_i$. When you draw $D_i$ at random, it is uncorrelated in expectation with **every** omitted variable, because a coin does not know your income, talent or health (L2).

This is stronger than controlling for things. Controls remove bias only from variables you can measure. Randomisation also removes bias from variables you cannot measure, and from ones you never thought of. Sturm's image is Harry Potter's invisibility cloak: put it on and all of them disappear.

**STAR example.** If you compared class sizes across London schools, small classes would probably have richer parents, because private schools have smaller classes. A regression of grades on class size would mix the two effects. In STAR, pupils were randomly assigned to small or regular classes, so parental income, ethnicity and talent are balanced across them.

### 2.2 The selection bias view

Random assignment implies $E[Y_{0i}\mid D_i=1]=E[Y_{0i}\mid D_i=0]$. The selection bias term is zero, and the simple difference in means is causal. With full compliance:

$$\hat\beta=\bar Y_1-\bar Y_0 \quad\longrightarrow\quad \text{ATE}=\text{TOT}=\text{ITT}$$

That is why the basic analysis of an experiment can be done on a calculator. The difficulty is in the design.

### 2.3 "In expectation" matters

Groups are identical only with infinite data. In any real sample they differ a little by chance. In STAR, 47% of pupils in small classes were eligible for free lunch and 48% in regular classes (S29). That is not a failure. The question is whether differences are larger than chance would produce (section 5.2).

### 2.4 What randomisation does not give you

- **No interference is an extra assumption.** The result needs one person's treatment not to affect another's outcome. This is **SUTVA**, the stable unit treatment value assumption (T8). Randomisation does not deliver it.
- **The estimate is a total effect.** It includes every way people adjust. If schools get free textbooks and parents respond by buying fewer books, the estimate includes that response (T8-9). It is the real-world effect of the policy, not the effect of textbooks with all else fixed.
- **It applies to the people you studied.** Whether it travels is a separate question (section 12).

### 2.5 Random assignment versus random sampling

These are constantly confused.

|                                                      | Random assignment        | Non-random take-up       |
| ---------------------------------------------------- | ------------------------ | ------------------------ |
| **Random sample** of the population                  | ATE for the population   | ITT for the population   |
| **Selected sample** (e.g. volunteer schools in STAR) | ATE for that sample only | ITT for that sample only |

Random **assignment** protects **internal** validity. Random **sampling** protects **external** validity (Ex02).

### 2.6 Experiments as the benchmark

Experiments are widely, though not universally, seen as the gold standard. The course treats them as the standard every other method is judged against: DiD, synthetic control and RD all try to imitate an experiment using extra assumptions. The best objection is not that experiments are flawed. It is that many important questions can never be studied with one, and those must not be neglected (L2, S70).

> **Check yourself:** Why is randomisation better than a long list of controls? What does "in expectation" mean here? Which type of validity does random sampling support?

---

## 3. Designing the treatment and control groups

### 3.1 Design is partly political

Almost every field experiment runs through a partner: a government, an NGO or a firm. Partners dislike denying people treatment, and politicians dislike waiting for results. Many designs below exist because they make an experiment **acceptable**, not because they are statistically ideal (L2). NGOs and firms are usually more flexible, while governments offer larger scale and a clearer route into policy (T20-22).

### 3.2 Several treatment arms and cross-cutting designs

An experiment can have several treatment groups sharing one control group. STAR had two arms, small classes and regular classes with a teaching assistant, compared with regular classes.

A **cross-cutting** (factorial) design adds the combination. With treatments A and B there are four cells: A only, B only, both, neither.

$$Y_i=\beta_0+\beta_1A_i+\beta_2B_i+\beta_3(A_i\times B_i)+\varepsilon_i$$

| Cell | Mean outcome |
|---|---|
| Neither | $\beta_0$ |
| A only | $\beta_0+\beta_1$ |
| B only | $\beta_0+\beta_2$ |
| Both | $\beta_0+\beta_1+\beta_2+\beta_3$ |

$\beta_3$ is the **synergy**: how much more the combination does than the sum of its parts. If $\beta_3>0$ the treatments are complements; if $\beta_3<0$ they are substitutes. A teaching assistant might help a lot in a large class but add nothing in a small one, which would show up as $\beta_3<0$.

**Advantages**
- Fixed costs are spread across several questions.
- You learn about interactions.
- Comparing arms built from theory helps explain *why* something works. This is the main reply to the criticism that experiments are "plumbing".

**Disadvantages**
- Each extra arm thins the sample, so power falls. Interactions are especially hard to detect: with four equal cells, the standard error of $\hat\beta_3$ is **twice** that of a simple two-arm comparison using the same total sample [derived].
- Many arms become hard to interpret.

STAR did not test small class *plus* assistant. Sturm's guess is budget: nobody was going to fund both, so the result would not have been usable (L2).

### 3.3 Phase-in designs

Everyone is eventually treated, but the **order** is random. Those waiting are the control group.

| | Period 1 | Period 2 | Period 3 |
|---|---|---|---|
| Wave 1 | Treated | Treated | Treated |
| Wave 2 | Control | Treated | Treated |
| Wave 3 | Control | Control | Treated |

This suits programmes that can't reach everyone at once, such as drilling wells in 500 villages. Since someone must wait, a lottery is a fair way to decide who.

**Advantages**
- Nobody is excluded for good, which removes the biggest political obstacle.
- Controls have a reason to stay in contact, which reduces attrition.

**Disadvantages**
- **No long-run effects.** Once the last wave is treated there is no control group. In the table, the experiment is over at the end of period 2. Collect the key outcome data just before the final wave starts.
- **Anticipation.** Controls may change behaviour because they expect treatment, such as putting off a dentist visit or an investment.
- **Speed.** If waves follow each other faster than the treatment takes to work, you will find nothing (T25-26).

**Course example.** Miguel & Kremer's deworming project phased treatment across 75 Kenyan primary schools, in three groups of 25 that started in 1998, 1999 and 2000 (T25).

### 3.4 Oversubscription

More people apply than there are places, so places are allocated by lottery. The unlucky applicants are the control group.

**Advantages**
- Simple, transparent and visibly fair. It can replace arbitrary eligibility rules that exist only to cut demand.
- Losers may never be treated, so long-run effects can in principle be studied.

**Disadvantages**
- Rejected applicants have little reason to answer your surveys, so attrition may be higher in the control group.
- Results apply to **applicants**. That is a problem if the policy will cover everyone, and exactly right if it will be voluntary (section 12.2).

**Course example.** Secondary school vouchers in Colombia were allocated by lottery among applicants (T24).

### 3.5 Within-group randomisation

Every site gets something, but a random *part* of each site is treated.

**Course example: balsakhi.** Every participating Indian school received a tutor (a *balsakhi*, "child's friend") for pupils who had fallen behind. Some schools were randomly told to use the tutor in grade 3 and others in grade 4.

The control group is easy to miss. You do **not** compare grade 3 with grade 4 inside a school. You compare grade 3s that have a tutor with grade 3s in other schools that don't, and separately the same for grade 4. One design gives two parallel experiments (L2).

**Advantage:** a headteacher who is guaranteed a free tutor is easy to recruit.

**Disadvantage:** treated and control pupils share a building, so contamination is likely. Pupils talk to each other, and the head may divert other resources to the grade that missed out. The Toolkit thinks diversion was unlikely in this case, because schools had few resources to move (T27), but the risk is general.

### 3.6 Encouragement designs

Sometimes you can't control access, but you can randomise a **nudge**. In the early GRE study, free study materials were posted to a random subset of registered candidates. Not all of them used the materials, and some people without them studied anyway.

Encouragement designs therefore have imperfect compliance **built in**, and need the tools in section 8.

**Course example.** Duflo & Saez offered university employees money to attend a benefits information session. Attendance was 19% among those invited with the incentive and 6% among others (T49).

### 3.7 Summary of designs

| Design | Choose it when | Main weakness |
|---|---|---|
| Cross-cutting | You want interactions or mechanisms | Power |
| Phase-in | Everyone must eventually be treated | Long-run effects; anticipation |
| Oversubscription | Demand exceeds supply | Control-group attrition |
| Within-group | Sites won't join without getting something | Spillovers |
| Encouragement | You can't restrict access | Low take-up, so weak power |

These can be combined, such as an encouragement that is phased in.

### 3.8 The mechanics of assignment

1. List all units.
2. Draw a random number for each.
3. Sort by that number.
4. Assign the top share to treatment and the rest to control.

Don't use Excel's random number generator (S21). Setting a seed makes the draw reproducible [outside].

**Stratification** means randomising separately within groups such as gender or baseline score band. Pure randomisation balances those variables only in expectation, while stratifying balances them in your actual sample. It improves precision and shows that subgroup analysis was planned (T35-38). Stratification differs from matching: here you control assignment and are buying precision, whereas matching tries to rescue data where you did not (Ex03).

> **Check yourself:** In a phase-in, when does the experiment end? Where is the control group in balsakhi? Which design best handles control-group attrition, and which is worst for it?

---

## 4. The level of randomisation

### 4.1 The choice

A teaching intervention could be randomised across pupils, classes, schools or districts. Statistics pushes you **down** to the smallest unit. Practical concerns push you **up**.

### 4.2 Why smaller is better for power

With 10,000 pupils in ten schools of 1,000, pupil-level randomisation flips the coin 10,000 times. School-level randomisation flips it ten times. A few unusually good schools landing in treatment by chance can swamp the effect. Sturm compares it to a smoothie: blend for five minutes and it is smooth; blend for ten seconds and it is lumpy (L2). Section 7.9 gives the formula.

### 4.3 Why larger is often necessary

1. **Spillovers.** This is usually the decisive reason. If half a class gets iPads, they will share them. Higher levels put distance between treated and control units, which Sturm calls building a "Berlin Wall" between them.
2. **Fixed costs.** If each village is expensive to reach, it is wasteful to treat three people there.
3. **Monitoring.** "Treat this whole school" is easier for a partner to follow than "treat these 14 pupils".
4. **Resentment.** Treating some neighbours and not others can cause anger and refusal to cooperate (T42).

### 4.4 How to choose

There is no formula. Start at the lowest level, ask how treated units could realistically affect controls, and move up until that is acceptably small. Then check that you still have power.

A subtle point: randomising at a higher level does not *create* the correlation between pupils in the same school. They share teachers and buildings whatever you do. Higher-level assignment makes that existing correlation **costly**, because whole schools land on one side or the other.

> **Check yourself:** Give three reasons to randomise by school rather than pupil, and the single main reason not to.

---

## 5. Baseline surveys

### 5.1 Why bother?

In principle baseline data is unnecessary, because the groups are the same in expectation. It is also expensive: in many trials data collection costs more than the treatment. Most experiments collect it anyway, for four reasons.

### 5.2 Use 1: checking the randomisation

Compare the average characteristics of treatment and control before anything happens. This guards against mistakes or tampering in implementation.

**STAR balance table** (Krueger 1999, S29), pupils entering in kindergarten:

| | Small | Regular | Regular + aide | Joint p-value |
|---|---|---|---|---|
| Free lunch | .47 | .48 | .50 | .09 |
| White/Asian | .68 | .67 | .66 | .26 |
| Age in 1985 | 5.44 | 5.43 | 5.42 | .32 |

**How to read it.** The p-value tests whether all three means are equal. None is significant at 5%.

**Not every difference should be insignificant.** Testing at 5% means rejecting a true null 5% of the time. With 100 variables you expect about five significant differences even with perfect randomisation. With five independent variables, the chance of at least one is

$$1-0.95^5\approx 23\%$$

One significant difference is therefore not evidence of failure. Be concerned if far more than 5% differ, or if the imbalance is large on something that strongly predicts the outcome.

**What balance can't show.** It covers only the variables you measured. It supports the claim that randomisation worked but does not prove it.

A joint test, regressing $T$ on all characteristics, is a useful complement. It does not tell you *which* variable is off (Ex02).

### 5.3 Use 2: improving precision

Adding baseline controls to the evaluation regression does **not** remove bias, since there is none to remove. It affects precision in two opposing ways:

- It takes explained variation out of the error term, so $\sigma^2$ falls and standard errors shrink.
- It uses up degrees of freedom, so standard errors grow.

The first effect usually wins when you add one or two strong predictors, above all the baseline value of the outcome. If controls explain a share $R^2$ of the residual variance, the required sample falls to about $N(1-R^2)$ (Ex03).

**Dangers**
- Deaton (2010) shows that controls can introduce bias in small samples.
- Trying many sets of controls until something is significant is data mining.

**Practice:** report results with and without controls, and name the controls in a pre-analysis plan. If adding baseline controls moves the coefficient a lot, suspect a failed randomisation or a bad control.

### 5.4 Use 3: heterogeneous effects

You can ask whether the effect differs across groups defined by **baseline** characteristics. Section 6.3 covers how, and the risks.

### 5.5 Use 4: assessing attrition

If people drop out, baseline data lets you check whether leavers differ from stayers (section 9). Sturm suggests this may be the most valuable use (L3).

### 5.6 Bad controls

Never control for, or split the sample by, anything the treatment could have changed. In a class-size experiment, absence is a bad control: smaller classes may improve attendance, and that is part of the effect you want to measure. Only use variables fixed before treatment.

> **Check yourself:** Name the four uses of baseline data. You find 6 significant differences in 100 tests: what do you conclude? Why might controls make estimates *less* precise?

---

## 6. Reading the results: the STAR example

### 6.1 From coefficient to words

STAR's kindergarten result from Ex02, for combined maths and reading:

$$\widehat{score}_i=918+13.9\,small_i\qquad (t=5.66)$$

With a dummy on the right-hand side, the constant is the control mean (918) and the coefficient is the difference in means (13.9).

A good interpretation gives the direction, units, significance **and size**:

| Benchmark | Size of 13.9 points |
|---|---|
| Share of the control mean | 1.5% |
| Standard deviations (SD = 73.14) | 0.19 |
| Movement of a median pupil | 50th to about 58th percentile *of the regular-class distribution* |
| White/non-white gap (about 27 points) | About half |

The effect is precisely estimated but modest. Whether it is worth it depends on cost, since classes of 15 instead of 22 need many more teachers.

### 6.2 A low $R^2$ is not a problem

$R^2$ says how much of the variation in scores class size explains. Most variation comes from ability and family background, so it is small. Causality comes from the randomisation, not from $R^2$.

### 6.3 Heterogeneous effects

To test whether small classes help disadvantaged pupils more, use an interaction:

$$score_i=\alpha+\beta_1small_i+\gamma free_i+\delta(small_i\times free_i)+\varepsilon_i$$

- $\beta_1$: the small-class effect for pupils **not** eligible for free lunch.
- $\beta_1+\delta$: the effect for eligible pupils.
- $\delta$: the **difference** in effects, which is the test you want.
- $\gamma$: the gap between eligible and other pupils in regular classes. **Not causal.** Free lunch is a marker of disadvantage and does not lower scores.

In STAR the effect was 14.3 for non-eligible and 13.8 for eligible pupils, so $\hat\delta=-0.48$ (SE 4.74). There is no evidence of a difference.

Splitting the sample gives the same two effects but no test of the difference. Never conclude that groups differ because one is significant and the other is not.

### 6.4 Risks of subgroup analysis

1. **False positives.** Cut the data enough ways and something will be significant. Sturm's example is an effect only for children with blue eyes and curly hair.
2. **Low power.** Subgroups are small, so estimates are noisy, and noisy estimates produce extreme values.
3. **Bad controls**, if groups are defined by something the treatment changed.

**Safeguards:** pick a few subgroups with a clear rationale in advance, put them in a pre-analysis plan, and report all of them. An unexpected subgroup result is a **hypothesis for the next experiment**.

> **Check yourself:** Interpret 13.9 in three ways. In the interaction model, which coefficient tests heterogeneity? Why isn't $\gamma$ causal?

---

## 7. Sample size and power

### 7.1 The problem in plain English

Bigger samples cost more. Smaller samples may miss a real effect. A vaccine trial with 100 people would almost certainly find nothing significant even if the vaccine worked. It would waste money and mislead everyone into thinking the vaccine had failed. A power calculation tells you, **before** you start, how likely you are to detect an effect that is really there.

### 7.2 Two kinds of error

| | $H_0$ true (no effect) | $H_0$ false (real effect) |
|---|---|---|
| **Reject $H_0$** | Type I error, probability $\alpha$ | Correct: **power** $\kappa$ |
| **Don't reject** | Correct | Type II error, probability $1-\kappa$ |

In court, with innocence as the null: convicting an innocent person is Type I, and acquitting a guilty one is Type II (L3).

- You **choose** $\alpha$, usually 5%.
- **Power** is one minus the probability of a Type II error: the probability of rejecting $H_0$ when it is false. 80% is conventional, and many funders ask for 80-90% (T39).
- Power never reaches 100%, because the normal distribution's tails never end.

### 7.3 How noisy is the estimate?

If you repeated the experiment many times, $\hat\beta$ would vary from sample to sample, because people differ and have good and bad days. For a treatment dummy:

$$se(\hat\beta)=\sqrt{\frac{1}{P(1-P)}\cdot\frac{\sigma^2}{N}}$$

- $\sigma^2$, the variance of the error term, is **noise**: everything else that moves the outcome.
- $N$ is **signal**: averaging over more people cancels noise.
- $P(1-P)$ is also signal. It is the variance of the treatment dummy, and it is largest at $P=0.5$. If almost everyone is treated, you have almost no controls to compare them with.

By the central limit theorem $\hat\beta$ is approximately normal in large samples, whatever the distribution of the outcome.

### 7.4 The two-curve picture

This is the key diagram in the topic (S41). Practise drawing it.

1. Draw a bell curve centred on **0**. This is what $\hat\beta$ would look like if the treatment did nothing.
2. Mark the cut-offs at $\pm1.96\times se(\hat\beta)$. Inside is the acceptance region, outside the rejection region.
3. Draw a second bell curve, same width, centred on the **true effect** $\beta$. Your actual estimate is a draw from this curve.
4. The part of the second curve **inside** the acceptance region is the probability of a Type II error.
5. The part **beyond** the cut-off is power.

The common mistake is shading power under the first curve. The cut-off comes from the $H_0$ curve; power is measured under the **true** curve.

**Power rises when:**
- the true effect is larger, which moves the curves apart;
- $N$ is larger, $\sigma^2$ is smaller or $P$ is closer to 0.5, which makes both curves narrower;
- you accept a looser significance level, such as 10% instead of 5%, which shrinks the acceptance region.

The last point is a trade-off. For a given sample, cutting Type I errors raises Type II errors. Only more information reduces both.

### 7.5 From picture to formula

For power $\kappa$, the true effect must sit far enough from the cut-off:

$$\beta=\underbrace{t_\alpha\,se(\hat\beta)}_{0\text{ to the cut-off}}+\underbrace{t_{1-\kappa}\,se(\hat\beta)}_{\text{cut-off to }\beta}=(t_{1-\kappa}+t_\alpha)\,se(\hat\beta)$$

- $t_\alpha=1.96$ at 5% two-tailed, about 2.57 at 1%.
- $t_{1-\kappa}=0.84$ for 80% power, because 80% of a normal curve lies to the right of −0.84. For 90% it is 1.28.

**Notation trap.** $t_\alpha$ splits $\alpha$ across **two** tails. $t_{1-\kappa}$ puts everything in **one** tail.

### 7.6 The minimum detectable effect

The formula needs the true $\beta$, which is what we are trying to find out. So we replace it with an assumption, the **MDE**: the smallest true effect we would detect with probability $\kappa$.

$$\boxed{MDE=(t_{1-\kappa}+t_\alpha)\sqrt{\frac{1}{P(1-P)}\cdot\frac{\sigma^2}{N}}}$$

**How to choose it.** Use the smallest effect that would still matter for policy. If a smaller effect would not change the decision, there is no need to be able to detect it. Assuming a large effect makes your sample look adequate and sets you up to fail if the truth is smaller.

**What it isn't.** An MDE of 5 points does not mean you *will* detect a 5-point effect. With 80% power you will miss it one time in five.

**A useful paradox.** Very cheap interventions often need *larger* samples. If something costs almost nothing, even a tiny effect is worth having, so the relevant MDE is tiny (Ex03).

### 7.7 Solving for the sample size

$$N=\frac{(t_{1-\kappa}+t_\alpha)^2}{P(1-P)}\cdot\frac{\sigma^2}{MDE^2}$$

**Five inputs:** MDE, power, significance level (and number of tails), share treated, error variance. The hard one is $\sigma^2$. Take it from earlier studies or run a small pilot. The pilot won't tell you whether the treatment works, but it will show how variable outcomes are (L3).

**Worked example (Ex03).** MDE = 0.5, $\sigma^2=4$, $P=0.5$, 5% two-tailed, 80% power:

$$0.5=(0.84+1.96)\times\frac{4}{\sqrt N}\;\Rightarrow\;\sqrt N=2.8\times 8=22.4\;\Rightarrow\;N\approx 502$$

| Change one thing | $N$ |
|---|---|
| Baseline | 502 |
| 90% power instead of 80% | 672 |
| 1% significance instead of 5% | 744-748, depending on rounding |

Round up, and to an even number if you are splitting 50/50.

**Ratios worth memorising** (all else fixed):

| Change | Effect |
|---|---|
| $N$ doubles | MDE falls to 71% of its old value, not to half |
| You want half the MDE | $N\times4$ |
| $\sigma^2$ is double what you assumed | $N\times2$ |
| 80% to 90% power | $N$ up by about a third |
| 5% to 1% significance | $N$ up by about a half |

The first two follow from the square root: $N$ sits inside it and the MDE does not. The third holds because $\sigma^2$ and $N$ enter as a ratio.

### 7.8 What share should be treated?

**Equal costs: half.** $P(1-P)$ peaks at 0.5, so for fixed $N$ this minimises the standard error.

**Treated units cost more: fewer than half.** Suppose a control costs £10 and a treated person £40.

- *Intuition.* Near $P=0.5$ the curve $P(1-P)$ is almost flat, so a small imbalance costs very little. Drop one treated person and you can afford four more controls: $N$ rises by three. Keep swapping until the growing imbalance cancels the gain.
- *Rule* (T30):

$$\frac{P}{1-P}=\sqrt{\frac{c_c}{c_t}}=\sqrt{\frac{10}{40}}=\frac12\;\Rightarrow\;P=\frac13$$

**More than half?** Not for power, if costs and variances are equal. It can be right when controls cost *more*, or when outcomes are more variable among the treated. In practice, treatment groups are often larger for political reasons: sponsors dislike leaving people out. The cost is small near the middle. Moving from 50% to 60% treated cuts power from 80% to about 78% [derived].

**What counts as cost?** Everything: recruitment, treatment and measurement. A cheap pill in a trial with expensive medical follow-up means treated and control people cost about the same. If outcomes come from existing records, controls may be almost free, and a very large control group makes sense.

**Several arms.** If each arm is compared with one shared control group, the control group should be larger than any single arm (T30-31).

### 7.9 Randomising groups

When whole schools are assigned, pupils in the same school share a common shock:

$$Y_{ij}=\alpha+\beta T_j+v_j+\varepsilon_{ij}$$

$v_j$ is the school component, with variance $\tau^2$: good buildings, outstanding teachers. $\varepsilon_{ij}$ is the individual component, with variance $\sigma^2$. With $J$ schools of $n$ pupils:

| Randomise by | Standard error |
|---|---|
| School | $\sqrt{\frac{1}{P(1-P)}\cdot\frac{n\tau^2+\sigma^2}{nJ}}$ |
| Pupil | $\sqrt{\frac{1}{P(1-P)}\cdot\frac{\tau^2+\sigma^2}{nJ}}$ |

The only difference is the $n$ multiplying $\tau^2$, and it can be very large. The ratio of the two is the **design effect**:

$$D=\sqrt{1+(n-1)\rho},\qquad \rho=\frac{\tau^2}{\tau^2+\sigma^2}$$

$\rho$ is the **intracluster correlation**: the share of the unexplained variation that is common to the school.

**Example.** With $n=50$ and only $\rho=0.06$, $D\approx2$. Standard errors double, so you need about four times as many pupils to get back to the same precision. For test scores the Toolkit reports $\rho$ between 0.2 and 0.6 (T38), which is far worse.

**Intuition.** Think of loading a boat. Put a whole good school on one side and the boat lurches. Split every school across both sides and it stays level (L3).

**More clusters beat bigger clusters.** Rewriting the formula [derived]:

$$se^2\;\propto\;\frac1J\left(\tau^2+\frac{\sigma^2}{n}\right)$$

Adding pupils shrinks only the second term, so $\tau^2/J$ is a floor. Adding schools shrinks everything.

**Why not use school fixed effects?** If assignment is by school, $T_j$ is constant within a school. A school fixed effect absorbs the shock *and* the treatment. Sturm: the baby goes out with the bathwater (L3). Fixed effects are possible only when treatment varies within schools.

### 7.10 Power with imperfect compliance

If only some people respond to the offer, the effect is diluted. With take-up $c$ in treatment and $s$ in control (T33):

$$MDE=(t_{1-\kappa}+t_\alpha)\sqrt{\frac{1}{P(1-P)}\cdot\frac{\sigma^2}{N}}\times\frac{1}{c-s}$$

This is expensive, because undoing a multiplier on the MDE takes its **square** in sample size:

| Take-up gap $c-s$ | MDE | $N$ needed |
|---|---|---|
| 100% | ×1 | ×1 |
| 80% | ×1.25 | ×1.56 |
| 50% | ×2 | ×4 |
| 20% | ×5 | ×25 |

This is why oversubscription often beats encouragement. Applicants usually take up a place when offered one, and people who receive a letter usually don't (T34).

### 7.11 Power in practice

- Power calculations involve a lot of guessing. Informed guessing is still better than picking 500 because it sounds right.
- Try several values of $\sigma^2$ and $\rho$ to see how sensitive the answer is.
- Allow for dropout. If 20% will leave at random, recruit $N/0.8$: 1,250 people for 1,000 usable observations.
- For complicated designs, **simulate**: build fake data with a known effect, randomise, estimate, and repeat many times. Power is the share of runs that reject $H_0$ (L3, Ex04).
- If a partner can only offer 30 schools and power would be 20%, it is usually better not to run the experiment (L3). The Toolkit is softer: small studies can still add to a later meta-analysis (T39).
- When reading someone else's study, ask what MDE, $\sigma^2$ and $\rho$ they assumed.

> **Check yourself:** Draw the two curves and shade power. Name the five inputs. What does doubling $N$ do to the MDE? Why does randomising by school cost so much? What does 50% take-up do to the sample you need?

---

## 8. Imperfect compliance

### 8.1 What it is

Assignment $T_i$ and actual treatment $D_i$ come apart. Two directions:

- **Some of the treatment group don't take it.** Almost universal when participation is voluntary.
- **Some of the control group get it anyway.** Common when the treatment is on sale. In a free bed net trial, some control families buy their own (L4).

### 8.2 The gold medal mistake

It is tempting to compare people who **took** the treatment with the control group, or to drop those who didn't comply. Both are wrong.

Assignment was random, but *showing up* was a choice. Those who turn up may be more motivated and organised, and might have done well anyway. The groups are no longer comparable, and you are back to selection bias. Even the sign can be wrong: a harmful CV workshop could look helpful if only go-getters attend (L4).

Medical studies sometimes do this and call it an "as treated" analysis. There is no safe compliance rate below 100%, though the danger grows as compliance falls.

**The rule:** always analyse people in the group they were **assigned** to.

### 8.3 Option 1: the intention-to-treat effect

$$Y_i=\alpha+\beta T_i+\varepsilon_i$$

Compare everyone assigned to treatment with everyone assigned to control, whatever they did. Because assignment was random, this is always a valid estimate of the effect of the **offer**. It needs outcome data for non-takers too, otherwise you have attrition.

**Why it is often the number that matters.** A government can offer training but can't force people to attend. If only 10% turn up, the programme does little for the target population, however good it is for those 10%. Another programme with a smaller effect and high take-up may do more. Policymakers should be held accountable for the ITT (L4).

### 8.4 Option 2: instrumental variables

To learn about the treatment itself, use assignment $T$ as an instrument for treatment received $D$.

**First stage:** $D_i=\gamma_0+\gamma_1T_i+u_i$, where $\gamma_1$ is the difference in take-up between the groups.

**Wald estimator.** With a binary instrument, IV reduces to a ratio:

$$\hat\beta_{IV}=\frac{\bar Y_1-\bar Y_0}{\bar D_1-\bar D_0}=\frac{\text{ITT}}{\text{difference in take-up}}$$

**The intuition** (L4). Suppose the ITT is 10 and half the treatment group takes part. The group's average rose by 10. If the half who stayed away gained **nothing**, the half who came must have gained 20, because $\frac12(20)+\frac12(0)=10$. IV simply scales up the ITT.

Everything rests on "the half who stayed away gained nothing". That is the exclusion restriction in plain English.

### 8.5 The four types of people

| Type | If offered | If not offered | Contribution to the ITT |
|---|---|---|---|
| **Complier** | Takes it | Doesn't | Their treatment effect |
| **Always-taker** | Takes it | Takes it | Zero: same behaviour either way |
| **Never-taker** | Doesn't | Doesn't | Zero, *if the offer itself does nothing* |
| **Defier** | Doesn't | Takes it | Ruled out by assumption |

The ITT is therefore the complier share times the complier effect:

$$\text{ITT}=\pi_C\times\text{LATE}\quad\Rightarrow\quad\text{LATE}=\frac{\text{ITT}}{\pi_C}$$

You can't label individuals. Someone who was offered treatment and declined is a never-taker (or a defier), but someone in control who didn't take it could be a complier or a never-taker. You can estimate the **shares**: take-up in control gives always-takers, and the difference in take-up gives compliers.

### 8.6 The assumptions

1. **Relevance.** The offer changes take-up. Checkable in the first stage. PP455's rule of thumb was $F>10$. With low take-up, worry about weak instruments.
2. **Independence.** The instrument is unrelated to other determinants of the outcome. Guaranteed by random assignment.
3. **Exclusion.** The offer affects the outcome **only through** taking the treatment. **Not** guaranteed by random assignment, and not testable.
4. **Monotonicity.** No defiers. Usually plausible: being offered something rarely puts people off taking it.

The slides combine 2 and 3 as "exogeneity" (S54). Keep them apart in your own answers, because the whole difficulty is that an experiment delivers one and not the other.

### 8.7 What IV estimates: LATE or TOT?

IV always estimates the effect on **compliers**. Whether that is also the TOT depends on the control group.

- **Nobody in control is treated.** Everyone who takes the treatment is a complier, so **LATE = TOT**.
- **Some controls are treated.** The treated now include always-takers, whose effect may differ and about whom IV tells you nothing. **LATE ≠ TOT**.
- **Everyone complies.** ITT = TOT = LATE = ATE for the people in the experiment.

**Common confusion.** "Only 20% took it up" tells you there are 80% *never-takers*. It says nothing about always-takers, which is a question about the **control group**.

**Who are the compliers, and do we care?** In a natural experiment we often can only guess. If living near a university is the instrument for attending, compliers are people for whom distance was decisive. In a simple experiment with no treated controls, the compliers are visible: they are the people who turned up. When a policy works by tipping people at the margin, the LATE is exactly the number you want. Even a large LATE changes little if few people are tipped.

### 8.8 When not to use IV

**Example 1: an offer that changes people.** Suppose LSE offers places at random and you want the effect of attending. If simply *getting an offer* boosts confidence, then people who turn it down also gain. Take the extreme case: everyone offered a place gains 10, whether they come or not. The ITT is 10. With 50% take-up, IV reports 20. The true effect of attending is **zero** (L4).

**Example 2: balsakhi.** Only about 20% of pupils in a treated grade worked with the tutor. It is tempting to divide the ITT by 0.2. But the other 80% also benefit: the weakest pupils leave the room, and the class moves faster. At the extreme the tutor could be useless to the pupils taught, with the entire effect coming from their classmates. IV would credit those gains to tutoring and **overstate** its effect. The ITT for the whole grade is still valid.

*A refinement.* In the second year some schools assigned a balsakhi never received one. Using IV for *that* non-compliance, at the **school** level, is fine (T53). The problem is applying it to individual pupils.

**Example 3: deworming.** Untreated children in treated schools were exposed to fewer worms. Dividing by the share treated would overstate the effect on those treated (T56).

### 8.9 Small violations get magnified

The bias is divided by the first stage. If the offer changes never-takers' outcomes by $\delta$ and nothing else is wrong [derived]:

$$\hat\beta_{IV}\;\to\;\text{LATE}+\frac{\pi_{NT}}{\pi_C}\,\delta$$

With 20% compliers and 80% never-takers, a direct effect of just 1 unit adds 4 units of bias. Low take-up hurts twice: it weakens the instrument **and** inflates any failure of exclusion.

### 8.10 When you can't estimate the TOT

1. You don't observe who took the treatment, as with leaflets posted through doors.
2. Take-up is so low that the first stage is weak.
3. The offer affects people who don't take it up.
4. Some controls are treated, so you get a LATE instead.

The ITT needs none of these conditions. It is always available.

### 8.11 How the ITT and TOT compare in size

When the IV assumptions hold and no controls are treated, ITT = take-up × TOT. Take-up is at most 1, so the ITT is smaller in absolute size. When the offer affects non-takers, this can break down. In the extreme balsakhi case the TOT is zero and the ITT is positive.

> **Check yourself:** Why is dropping non-compliers wrong? Explain dividing by take-up using the "10 and 20" example. Which assumption does randomisation *not* secure? When is LATE = TOT?

---

## 9. Attrition

### 9.1 Definition

Attrition is failing to observe someone's **outcome**. Don't confuse it with non-compliance:

| | Non-compliance | Attrition |
|---|---|---|
| What happened | They didn't take the treatment | You can't find out how they did |
| Outcome observed? | Yes | No |
| ITT still valid? | Yes | Only if attrition is random |

### 9.2 Why it matters

If dropout is **random**, those who remain still represent their groups. You lose power and nothing else.

If dropout is **related to outcomes and treatment**, the remaining groups are no longer comparable, and randomisation can't help you any more. Sturm: attrition is the devil.

**Direction of bias.** Work out who leaves which group.
- People who gain least leave the treatment group: the effect is **overstated** (T58).
- Motivated parents pull their children out of large control classes: controls look worse, so the effect of small classes is **overstated**.
- The sickest controls can't be reached: controls look better, so the effect is **understated**.

**How big can it be?** Suppose the treatment does nothing, but the lowest-scoring 10% leave the treatment group. If scores are normally distributed, the treated mean rises by about 0.2 standard deviations [derived]. That is as large as STAR's whole effect.

### 9.3 Equal rates are not enough

Similar dropout in both groups is reassuring but not proof, because **different people** may be leaving. In a drug trial, 10% of controls may leave because they are getting worse and 10% of the treated because they feel better (T59). The rates match and the comparison is ruined.

### 9.4 What to do, in order

1. **Prevent it.** Collect good contact details, follow people when they move, visit homes, keep controls engaged. Some early development trials gave participants a mobile phone mainly so that researchers could reach them (L2).
2. **Report it** for each group.
3. **Investigate it** with baseline data. Compare leavers in treatment with leavers in control. More demanding: compare leavers with stayers within each group. This covers only observed characteristics.
4. **Bound it.** Re-estimate under pessimistic assumptions, for example giving missing treated people low scores and missing controls high ones. Manski-Lee bounds do this formally (T59-61). If the conclusion survives, good. With a lot of attrition it rarely does.

Size is relative to the **outcome**. Losing 1% of people is trivial for test scores and serious if the outcome is a rare event that happens to 1% of people.

### 9.5 Attrition in STAR

- **Missing kindergarten scores:** 539 of 6,325 pupils lacked at least one score. By class type: 8.5% small, 8.6% regular, 8.4% regular with aide (Ex02). Nearly identical, which is reassuring.
- **Attrition rate in Krueger's Table I:** much higher and *not* equal: .49, .52 and .53, joint p = .02 (S29). This is a different, broader measure, so check the table's note for its definition.

After kindergarten, families also moved children between class types. This is why the analysis usually focuses on the kindergarten year, when assignment was still clean.

> **Check yourself:** Distinguish attrition from non-compliance. Give a story where equal dropout rates still cause bias. What is the first response to attrition?

---

## 10. Spillovers and SUTVA

### 10.1 The assumption

**SUTVA:** each person's potential outcomes depend only on their own treatment, not on anyone else's (T56). A spillover is a violation.

### 10.2 Channels

- **Physical:** treated children stop passing on worms.
- **Information and imitation:** people tell friends what they learned.
- **Resources:** a headteacher compensates the control grade; treated pupils lend out iPads.
- **Markets:** school meals at some Kenyan preschools led nearby schools to cut their fees (T56).
- **Emotions:** controls resent their neighbours and stop cooperating.

### 10.3 Which way is the bias?

Ask one question first: **who is affected?**

**Case A: spillovers reach the control group.** The control group no longer shows what would have happened without the treatment.
- They *help* controls: the control mean rises, so the effect is **understated**.
- They *hurt* controls: the effect is **overstated**.
- Both ITT and IV are biased. The experiment itself is damaged.

**Case B: the offer affects non-takers inside the treatment group.** The control group is clean.
- The **ITT is fine**: it is the total effect of the offer on the group.
- **IV fails**, because exclusion fails. If non-takers gain, IV **overstates** the effect of treatment.

| | ITT | IV |
|---|---|---|
| Helps controls | Understated | Understated |
| Hurts controls | Overstated | Overstated |
| Helps non-takers in the treatment group | Valid | Overstated |

Keeping these cases apart is one of the most useful habits in this topic.

### 10.4 Course example: deworming

Early trials randomised deworming pills across **children within schools** and found smaller effects than later work. But worms spread between children, so untreated classmates also became healthier, and the gap shrank. Miguel & Kremer randomised across **schools** and found much larger effects (T41, T57).

### 10.5 What to do

- **Randomise at a higher level**, so spillovers stay inside treated clusters. You then measure the total effect on the group but can't separate direct from spillover effects.
- **Design to measure them.** Vary the share treated across groups. Duflo & Saez randomised departments first, then people within departments, so untreated colleagues of invited people could be compared with people in untouched departments (T57).
- **Use chance variation in exposure.** Some control schools happen to be near more treated schools. Miguel & Kremer used this to estimate effects across schools (T58).
- If effects are **global**, such as changes in world prices, no design solves the problem.

### 10.6 Is it realistic here?

Judge spillovers by the setting. Units far apart, with little contact and a treatment that can't be passed on, give little reason to worry. Always name the mechanism.

> **Check yourself:** Sort these into Case A or Case B: a treated farmer teaches a control farmer; pupils not chosen for tutoring enjoy a quieter classroom. What happens to ITT and IV in each?

---

## 11. Reactions to the experiment itself

**Hawthorne effect.** The treatment group changes behaviour because it is being observed or given attention, not because of the treatment. The name comes from studies of worker productivity at the Hawthorne works in Chicago (T68).

**John Henry effect.** The *control* group changes behaviour because it knows it is the control group. It may try harder to compensate, such as joining a gym after missing out in a health trial. It may also give up.

**Internal or external validity?** The slides call this debatable (S64). The Toolkit discusses it under external validity (T68-69). Sturm says most people would call it internal: if controls all join a gym, the gap no longer measures the treatment. Either view is defensible. The shared point is that these reactions will not happen when the policy is rolled out for real.

**Remedies**
- **Placebo and double-blinding.** Nobody knows who is treated. Excellent in medicine and almost impossible in social policy: you can't hide class size.
- **Equal attention** to both groups.
- **An attention-only arm.** The SEED savings experiment had a group that received the marketing visit but not the commitment product. This separated the product's effect from being talked to about saving (T69).
- **Longer follow-up.** If effects persist once the study is over, they were not Hawthorne effects (T69).

> **Check yourself:** Which group does each effect concern? Why is blinding rarely possible in policy experiments?

---

## 12. External validity

### 12.1 Definition

**Internal validity:** the estimate is causal for the people studied. **External validity:** it would hold for other people, places, times, scales or versions of the programme. The first is necessary for the second, but not sufficient (T66).

### 12.2 Start with the population of interest

A sample is unrepresentative only relative to a target. Running a trial on volunteers sounds like a flaw. If the real programme will also be voluntary, volunteers are exactly the right people. If it will be compulsory, they are the wrong ones (L2).

Drug trials show the tension. Firms like to exclude patients with other illnesses, because the drug then looks better. But doctors will prescribe it to patients with other illnesses (Ex01).

### 12.3 General equilibrium effects

This is the specific weakness of experiments (S67). A trial changes things for a few people and leaves the wider system alone. A national programme changes the system.

- **Relative advantage disappears.** A CV workshop may help participants only by putting them ahead of others. Once everyone has a better CV, nobody gains.
- **Inputs run short.** A trial in 200 schools can hire excellent tutors. A national programme cannot.
- **Prices move.** Subsidising something for everyone can push its price up, which a small trial never shows.
- **Institutions respond.** Colombia's voucher lottery measured the effect of winning a voucher *within* a voucher system. It could not show what introducing vouchers does to public schools (T67).

**Remedy:** randomise at a level large enough to contain the effect, such as whole communities. This is impossible when effects are national.

### 12.4 Other threats

- **Gold plating.** Pilots are run with unusual care by the best staff, and quality falls at scale (T70). Use representative staff and record how well the programme was delivered.
- **Convenience samples.** Sites are almost never chosen at random (T71).
- **Specific versions.** A slightly different programme may work differently.

### 12.5 Different results are not contradictory

Two perfect experiments can disagree. Since ITT = take-up × effect on takers, a programme can have a bigger ITT in one place because more people take it up, or because it does more for those who do.

**Course example.** Balsakhi was tested in Mumbai and Vadodara with similar results, except in language, where Mumbai's effects were much smaller. Over 80% of Mumbai's pupils had already mastered the skills being taught (T72). The difference is informative and does not suggest bias.

### 12.6 How to generalise

**Replicate** in different settings. If something works in France, the Netherlands, Italy and Japan, it probably works in a fifth country (L4). But you can't test every context, so you also need **theory** about *why* it works to predict where it will (T71-73).

### 12.7 "Experiments are plumbing"

The criticism: experiments show *what* works, not *why*. It is fair for a single treatment compared with nothing. It is less fair in general, because well-designed arms can isolate mechanisms. And knowing that a programme works is valuable even before you know why.

> **Check yourself:** Give two reasons an effect could vanish at scale. When are volunteers the right sample? Why can two unbiased trials disagree?

---

## 13. Inference

**Cluster at the level of assignment.** If households were randomised, run the regression on individuals and cluster standard errors by household. If data is already collapsed to one row per cluster, clustering adds nothing (Ex04).

**Clustering is not fixed effects.** Fixed effects change the *coefficient* by controlling for group characteristics. Clustering changes only the *standard error* (Ex04).

**Few clusters.** Clustered standard errors are unreliable with few clusters and reject too often. The Toolkit's warning level is about 50 (T61-62). The alternative is **randomisation inference**:

1. Re-draw the treatment assignment at random many times.
2. Estimate a "placebo effect" each time.
3. See where your real estimate falls among them. If it is in the extreme tails, reject $H_0$.

It is valid in any sample size but has less power when the true effect is large. The same logic returns as permutation inference in synthetic control.

**Many outcomes.** Test ten independent true nulls at 5% and there is about a 40% chance of at least one false positive (T63). Options: name primary outcomes in advance, combine related outcomes into an index, or use Bonferroni (multiply each p-value by the number of tests), which is conservative.

**Insignificant is not zero.** It may reflect low power, low take-up, contamination, or a true zero. Look at the confidence interval and the MDE before concluding that something doesn't work.

> **Check yourself:** At what level do you cluster? What does randomisation inference do? List three explanations for an insignificant ITT.

---

## 14. Key papers

**Project STAR (Krueger 1999).** *Do smaller classes raise achievement?* Tennessee pupils were randomly assigned to small classes (about 15), regular classes (about 22) or regular classes with an aide. Small classes raised kindergarten scores by about 0.19 SD in our class replication. In Table I, the aide group's average percentile score (50.0) was almost identical to the regular group's (49.9). *Convincing because* of clean kindergarten assignment and good balance. *Weaker on* later grades, where children switched classes and left.

**Balsakhi (Banerjee, Duflo, Cole & Linden 2007).** *Does remedial tutoring help pupils who have fallen behind?* Randomised within schools, by grade, in two Indian cities. *Used for:* within-group design, spillovers, and why IV fails when non-takers benefit.

**Deworming (Miguel & Kremer 2004).** *What does school-based deworming do for health and attendance?* Randomised phase-in across 75 Kenyan schools. Health and participation improved, with large externalities. *Used for:* phase-in, spillovers, and choosing the level of randomisation.

**Duflo & Saez (2003).** *Do information sessions raise pension saving?* Encouragement with incentives, randomised by department and then by person. Attendance rose from 6% to 19%. *Used for:* encouragement, and designs that measure spillovers.

**SEED (Ashraf, Karlan & Yin 2006).** *Does a commitment savings product raise saving?* About 1,700 former clients of a Philippine bank: half were offered the product, a quarter got marketing only, and a quarter were pure controls (T23, T69). *Used for:* separating a mechanism from an attention effect. Check the paper for its estimates.

**Colombia vouchers (Angrist, Bettinger, Kremer and co-authors).** *Do private school vouchers help?* Lottery among applicants. Winners were more likely to take the college entrance exam, which complicates comparing scores (T60). *Used for:* oversubscription, attrition bounds, general equilibrium.

**Duflo, Glennerster & Kremer (2007), the Toolkit.** The essential reading, which the lectures follow closely. Prioritise sections 3 (designs), 4 (power), 6 (compliance, externalities, attrition) and 8 (external validity).

---

## 15. Everything on one page

| Threat | Mechanism | ITT? | IV? | Evidence to look at | What that can't show | Fix |
|---|---|---|---|---|---|---|
| Failed randomisation | Tampering or error | Biased | Biased | Balance table | Unobserved imbalance | Better implementation; re-randomise |
| Low power | $N$ too small | Unbiased, imprecise | Unbiased, imprecise | MDE | Whether the true effect is zero | More units, more clusters, baseline controls |
| Imperfect compliance | Voluntary take-up | Valid for the offer | Needed for the effect of treatment | First stage | Exclusion | Report ITT; use IV with care |
| Offer affects non-takers | Exclusion fails | Valid | Biased | Institutional knowledge | Not testable | Report ITT only |
| Always-takers | Controls get treated | Valid, diluted | LATE, not TOT | Take-up in control | Their treatment effect | Say LATE |
| Non-random attrition | Leavers differ | Biased | Biased | Rates by arm; baseline of leavers | Unobserved differences | Tracking; bounds |
| Spillovers to controls | SUTVA fails | Biased | Biased | Distance, contact, exposure | Often invisible | Higher level of assignment |
| Hawthorne / John Henry | Reaction to the study | Contaminated | Contaminated | Long-run follow-up | Size in most studies | Blinding; attention arm |
| General equilibrium | Scale changes the system | Valid for the trial | Valid for the trial | Theory, market size | Effects at national scale | Larger units of assignment |

---

## 16. Common confusions

- **ITT is not a failed TOT.** It answers a different, often more useful, question.
- **Defining is not estimating.** Say what the TOT *is* before saying how you would estimate it.
- **Random assignment ≠ valid instrument.** You still need exclusion.
- **Low take-up ≠ always-takers.**
- **Attrition ≠ non-compliance.**
- **Spillovers to controls ≠ effects on non-takers.** The first ruins the experiment. The second ruins only IV.
- **Controls in an RCT buy precision,** not unbiasedness.
- **Not every bad thing is a bias.** If some trainers in a job programme teach badly, that is *part of the effect* of offering the programme. Ask whether something breaks the comparison or belongs to the treatment.
- **Changing the question ≠ fixing the experiment.** If controls can already get something similar elsewhere, that is the real world the policy will enter. Removing it changes what you are estimating.
- **TOT vs ATE is about who benefits,** not about bias.

---

## 17. Self-test *(practice, not past-paper questions)*

1. A job-training offer raises employment by 3 percentage points. Take-up is 40% in treatment and 10% in control. What are the ITT and the IV estimate, and whose effect is the IV estimate?
2. You planned for $N=800$ with full compliance. You now expect 50% take-up and none in control. What $N$ keeps the same MDE for the effect of treatment?
3. A text-message campaign reminds parents about vaccinations, and treated parents tell neighbours who are controls. Which way are the ITT and IV biased, and how would you redesign the trial?
4. A phase-in trial of rural electricity connects wave 2 after four months. Give two distinct reasons it might find no effect even if electricity works.
5. "Our trial had 30 schools, balanced baselines and an insignificant result, so the programme doesn't work." Give your three strongest objections.

---

## 18. Self-test answers

**1.** ITT = 3 points, the effect of the offer. IV = 3 / (0.40 − 0.10) = 10 points, the effect on **compliers**: people who train only because they were offered it. It is not the TOT, because 10% of controls train anyway. It requires that the offer doesn't change outcomes for people who don't attend.

**2.** 3,200. Halving take-up doubles the MDE, and undoing a doubling takes four times the sample. In general, multiply $N$ by $1/(c-s)^2$.

**3.** Helpful spillovers raise the control mean, so the ITT is understated, and IV with it. Randomise by neighbourhood or village and cluster there, accepting lower power. To measure the spillover, vary the share of parents treated across neighbourhoods.

**4.** Too little time: benefits need appliances, businesses or study hours to build up, and the control group disappears after four months. Anticipation: wave-2 households change behaviour because they know a connection is coming, for example by not buying a generator.

**5.** Power: 30 clusters is few, so ask for the MDE. Take-up: a small ITT can hide a large effect on a few takers. Contamination or attrition: spillovers or differential dropout can shrink the gap, and balanced baselines rule out neither.
