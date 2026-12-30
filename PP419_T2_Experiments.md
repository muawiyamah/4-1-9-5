# Topic 2: Randomised Experiments

> **Sources:** S = lecture slide, L2/L3/L4 = lecture, T = Duflo, Glennerster & Kremer Toolkit (NBER working paper page), Ex = class exercise, PP455 = last year's course. **[outside]** = not from course materials. **[derived]** = algebra or arithmetic from a course formula. **[invented example]** = made up to illustrate a point.
>
> **How to read it:** straight through. Each section title is a plain question, with the exam term in brackets, and opens by picking up from the one before. The Reference part is for looking things up. All recall prompts and the self-test are at the end.

---

## 0. Overview

### 0.1 The question the method answers

What is the average causal effect of a treatment, when we can decide by lottery who is offered it?

### 0.2 The thread that ties the topic together

Randomisation gives you two groups that are comparable **at the moment of assignment**. That is all it gives you. Everything afterwards is about whether you keep that comparability, whether you have enough data to see an effect, and whether the answer applies elsewhere.

Read the topic as the life of one experiment: why run it, how to set it up, whether it could see an effect, what goes wrong, and what the result means.

### 0.3 How this goes beyond PP455

PP455 used the RCT mainly as the ideal that other methods imitate, and covered imperfect compliance as an application of IV. PP419 adds:

- the practical **designs** and their trade-offs;
- the **level** of randomisation;
- **power** and the minimum detectable effect, which is the most mathematical part;
- a harder look at when IV **fails inside an experiment**;
- attrition, spillovers and scaling up as separate problems.

---

# Part A: Why experiment?

---

## 1. Why can't we just compare people? (potential outcomes and selection bias)

We want the effect of a treatment. The obvious move is to compare those who got it with those who didn't. This section shows why that fails.

### 1.1 Two worlds for every person

Each person has two potential outcomes: $Y_{1i}$ if treated and $Y_{0i}$ if not. The individual effect is $Y_{1i}-Y_{0i}$. We only ever see one of the two, so individual effects are unobservable. This is the fundamental problem of causal inference. The way round it is to compare **groups** that are alike on average.

**Dan, Ella and Farah** [invented example]. Each is looking for work. Picture two worlds, one where the person takes a training course and one where they don't. The table shows weekly earnings in each.

| Person | World with training, $Y_{1i}$ | World without, $Y_{0i}$ | Effect | Trains? | What we see |
|---|---|---|---|---|---|
| Dan | £500 | £450 | +£50 | Yes | £500 |
| Ella | £300 | £300 | £0 | No | £300 |
| Farah | £380 | £250 | +£130 | No | £250 |

In real data only the last column exists. The other world is missing for each person.

### 1.2 Selection bias

Compare people who took a treatment with people who didn't:

$$\underbrace{E[Y_i\mid D_i=1]-E[Y_i\mid D_i=0]}_{\text{what we observe}}=\underbrace{E[Y_{1i}-Y_{0i}\mid D_i=1]}_{\text{TOT}}+\underbrace{E[Y_{0i}\mid D_i=1]-E[Y_{0i}\mid D_i=0]}_{\text{selection bias}}$$

Selection bias is the gap that would have existed **even without the treatment**. LSE graduates might have earned 10% more than non-graduates without the degree, because LSE does not admit at random (L2).

You cannot measure selection bias from your sample. One of its two terms, $E[Y_{0i}\mid D_i=1]$, is what the treated would have had without treatment, which nobody observes. You have to remove it by design (Ex01).

Sturm's preferred framing is **omitted variable bias**: something hiding in $\varepsilon_i$ is correlated with $D_i$. It is the same problem in regression language.

**In the example,** only Dan trains. The naive gap is £500 − £275 = **£225**. Her true effect is £50. The other £175 is selection bias: without training she would have earned £450, against an average of £275 for Ella and Farah.

### 1.3 Working out the direction of selection bias

You can't measure selection bias, but you can usually argue its sign. Ask: **without the treatment, would the treated have done better or worse than the untreated?**

| Setting | Treated people's no-treatment outcome | Bias | Naive comparison |
|---|---|---|---|
| Motivated workers choose training | Better | Positive | Overstates the benefit |
| Sick people go to hospital | Worse | Negative for health | Can make hospitals look harmful |
| Textbooks sent to struggling schools | Worse | Negative | Understates the benefit |
| Textbooks bought by schools with keen parents | Better | Positive | Overstates the benefit |

The Toolkit stresses that even the *sign* is in general unknown, because it depends on an unobserved quantity (T7). So state your argument as reasoning about who selects in, not as a fact.

In regression language, with an omitted variable $X$ that has effect $\gamma$ on the outcome:

$$\hat\beta\;\to\;\beta+\gamma\,\frac{Cov(D,X)}{Var(D)}$$

The bias is zero if $X$ doesn't matter ($\gamma=0$) or is unrelated to treatment ($Cov(D,X)=0$). Controlling for $X$ deals with the first route for that one variable. Randomisation forces the covariance to zero in expectation for **every** $X$ at once.

### 1.4 ATE and TOT: the two effects to start with

**Average treatment effect (ATE).** The average effect across the whole population of interest. It is the right target when a policy hits everyone: compulsory schooling, or a seat belt law (Ex01).

**Treatment on the treated (TOT).** The average effect among those who actually take the treatment. PP455 called this the ATET. It is the right target when you want to know whether the thing itself works for its users.

**In the example,** TOT is £50 (Dan alone) and ATE is £60 (the average of £50, £0 and £130).

Two more effects, the ITT and the LATE, only make sense once people can turn an offer down. They come in sections 9 and 10.

### 1.5 Why TOT and ATE differ

They average over different people. If people know what is good for them, those with the most to gain sign up and TOT > ATE. That is common but not guaranteed. In a voluntary CV workshop, perhaps only people with excellent CVs turn up, and those who need it stay away. Then TOT < ATE.

This is about **heterogeneous effects**, not selection bias. Selection bias is a failure to estimate an effect properly. TOT and ATE would differ even if you estimated both perfectly.

---

## 2. How does a lottery fix that? (random assignment)

Selection bias comes from people choosing. So take the choice away and let chance decide.

### 2.1 The experiment used throughout: Project STAR

In Tennessee, pupils were randomly assigned to **small classes** (about 15), **regular classes** (about 22) or **regular classes with a teaching assistant**. In kindergarten, pupils in small classes scored **13.9 points** higher in combined maths and reading than pupils in regular classes, where the average was 918 and the standard deviation 73.14 (Krueger 1999; Ex02). That is about 0.19 standard deviations. Later sections use this result to ask how sure we can be, and how to read it.

### 2.2 The regression view

$$Y_i=\alpha+\beta D_i+\varepsilon_i$$

OLS gives the causal effect only if $D_i$ is uncorrelated with everything in $\varepsilon_i$. When you draw $D_i$ at random, it is uncorrelated in expectation with **every** omitted variable, because a coin does not know your income, talent or health (L2).

This is stronger than controlling for things. Controls remove bias only from variables you can measure. Randomisation also removes bias from variables you cannot measure, and from ones you never thought of. Sturm's image is Harry Potter's invisibility cloak: put it on and all of them disappear.

**STAR example.** If you compared class sizes across London schools, small classes would probably have richer parents, because private schools have smaller classes. A regression of grades on class size would mix the two effects. In STAR, pupils were randomly assigned to small or regular classes, so parental income, ethnicity and talent are balanced across them.

### 2.3 Why the difference in means is causal

Random assignment implies $E[Y_{0i}\mid D_i=1]=E[Y_{0i}\mid D_i=0]$. The selection bias term is zero, and the simple difference in means is causal. With full compliance:

$$\hat\beta=\bar Y_1-\bar Y_0 \quad\longrightarrow\quad \text{ATE}=\text{TOT}=\text{ITT}$$

(ITT, the intention-to-treat effect, is the effect of the *offer*. Section 9 covers it.)

That is why the basic analysis of an experiment can be done on a calculator. The difficulty is in the design.

**The argument step by step.** It is worth being able to write this out.

**Step 1.** Start with the observed difference and add and subtract the unobserved counterfactual:

$$E[Y_i\mid D_i=1]-E[Y_i\mid D_i=0]=E[Y_{1i}-Y_{0i}\mid D_i=1]+\big(E[Y_{0i}\mid D_i=1]-E[Y_{0i}\mid D_i=0]\big)$$

**Step 2.** Random assignment makes $D_i$ independent of $(Y_{1i},Y_{0i})$. So $E[Y_{0i}\mid D_i=1]=E[Y_{0i}\mid D_i=0]$, and the bracket is zero.

**Step 3.** Independence also means the treated are not special in how much they *gain*: $E[Y_{1i}-Y_{0i}\mid D_i=1]=E[Y_{1i}-Y_{0i}]$. So TOT = ATE.

Notice that these are two separate results. Step 2 removes selection on **levels** (who would have done well anyway). Step 3 removes selection on **gains** (who benefits most). Randomising the treatment itself delivers both. Randomising only the *offer* delivers both for the offer, but not for the treatment. That gap is what sections 9 and 10 are about.

### 2.4 "In expectation" matters

Groups are identical only with infinite data. In any real sample they differ a little by chance. In STAR, 47% of pupils in small classes were eligible for free lunch and 48% in regular classes (S29). That is not a failure. The question is whether differences are larger than chance would produce (section 5.2).

### 2.5 What randomisation does not give you

- **No interference is an extra assumption.** The result needs one person's treatment not to affect another's outcome. This is **SUTVA**, the stable unit treatment value assumption (T8). Randomisation does not deliver it.
- **The estimate is a total effect.** It includes every way people adjust. If schools get free textbooks and parents respond by buying fewer books, the estimate includes that response (T8-9). It is the real-world effect of the policy, not the effect of textbooks with all else fixed.
- **It applies to the people you studied.** Whether it travels is a separate question (section 15).

### 2.6 Total effects and partial effects

Suppose test scores depend on textbooks and on what parents spend at home. There are two different questions:

- **Partial effect:** what do textbooks do if parents' spending is held fixed?
- **Total effect:** what happens to scores when textbooks arrive and parents are free to respond?

An experiment measures the **total** effect. If parents see textbooks as a substitute and cut back, the total effect is smaller than the partial one. If they are encouraged and do more, it is larger.

For predicting what a policy will do, the total effect is what you want. But it can mislead on **welfare**. If parents cut back on books and spend the money on food, the family is better off in a way that test scores don't show (T8-10). A small effect on the measured outcome does not mean a small benefit.

This also explains why the same treatment can have different effects in different places: people's responses differ even if the underlying "technology" is the same.

### 2.7 Random assignment versus random sampling

These are constantly confused.

| Treatment is randomly assigned, and… | everyone complies | some don't |
|---|---|---|
| **Random sample** of the population | ATE for the population | ITT for the population |
| **Selected sample** (e.g. volunteer schools in STAR) | ATE for that sample only | ITT for that sample only |

Random **assignment** protects **internal** validity. Random **sampling** protects **external** validity (Ex02).

### 2.8 Experiments as the benchmark

Experiments are widely, though not universally, seen as the gold standard. The course treats them as the standard every other method is judged against: DiD, synthetic control and RD all try to imitate an experiment using extra assumptions. The best objection is not that experiments are flawed. It is that many important questions can never be studied with one, and those must not be neglected (L2, S70).

### 2.9 What can still go wrong: a preview

A lottery only guarantees comparable groups on the day of the draw. These are the words for what happens next.

| Problem | In one line | Section |
|---|---|---|
| Bad design | The wrong groups, or the wrong unit, are randomised | 3, 4 |
| Low power | The trial is too small to detect a real effect | 6 to 8 |
| Imperfect take-up (compliance) | People don't do what they were assigned | 9, 10 |
| Attrition | People disappear from the data | 11 |
| Spillovers | One person's treatment affects another's outcome | 12 |
| Reactions to the study | People behave differently because they know they are in it | 13 |
| External validity | The result doesn't carry over to the real policy | 15 |

---

# Part B: Setting it up

---

## 3. Who gets treated, and when? (experimental designs)

The lottery works. But partners rarely let you toss a coin over everyone, so the design has to be one they will accept.

### 3.1 Design is partly political

Almost every field experiment runs through a partner: a government, an NGO or a firm. Partners dislike denying people treatment, and politicians dislike waiting for results. Many designs below exist because they make an experiment **acceptable**, not because they are statistically ideal (L2). NGOs and firms are usually more flexible, while governments offer larger scale and a clearer route into policy (T20-22).

### 3.2 Several arms, cross-cuts and packages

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

**Bundles.** Many programmes combine several components. Mexico's PROGRESA gave cash grants to women, conditional on children's school attendance and health visits. The pilot compared villages that got everything with villages that got nothing. It can tell you whether the package works, but not whether the money, the conditions or the health component did the work (T20-22).

Policymakers often prefer to test the package, because it has the best chance of showing an effect. Researchers prefer to separate the parts, because that is what helps you design the next programme. A cross-cutting design does both, at the cost of sample size.

**Two studies for the price of one.** In Vadodara, the balsakhi programme and a computer-assisted learning programme were tested on the same schools, with one randomised within the groups of the other. The same tests measured both (T44). This is cheap when the two don't interact.

**The catch.** If you then report "the effect of balsakhi", you are averaging over schools where half also had computers. That is only the effect you want if (i) the two programmes don't interact, or (ii) computers would also be present in the real policy. In that study they did not appear to interact.

So the question to ask of any cross-cut result is: **the effect of A, given what level of B?**

- $\beta_1$ is the effect of A when B is absent.
- $\beta_1+\beta_3$ is the effect of A when B is present.
- Dropping the interaction term gives a weighted average of the two.

### 3.3 Phase-in designs, and which comparison is valid when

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

**Course example.** Miguel & Kremer's deworming project phased treatment across 75 Kenyan primary schools, in three groups of 25 that started in 1998, 1999 and 2001. The Toolkit page gives 2000 for the third (T25).

**Which comparison, when?** In the deworming trial, the valid comparisons change as groups join:

| Year | Treated | Control |
|---|---|---|
| 1998 | Group 1 | Groups 2 and 3 |
| 1999 and 2000 | Groups 1 and 2 | Group 3 |
| 2001 onwards | All three | None |

In 1999 the treated group mixes schools in their second year with schools in their first. If effects build up over time, that average is hard to interpret. Comparing Group 1 with Group 3 in 1999 gives the two-year effect, and Group 2 with Group 3 gives the one-year effect.

From 2001 you can still compare *length* of exposure across groups, but not treatment with no treatment.

**Setting the gap between waves.** The gap should be longer than the time the treatment needs to work. A microcredit scheme that reaches control villages six months after treatment villages is unlikely to show anything, because businesses take longer than that to grow (T26).

**Anticipation, with direction.** If control households delay investing because cheap credit is coming, their outcomes are temporarily *worse* than they would have been. The control group is too low, so the effect is **overstated**. If instead they start spending in advance of a future benefit, the control group is too high and the effect is **understated**. Always say which way.

### 3.4 Oversubscription: a lottery that is easy to defend

More people apply than there are places, so places are allocated by lottery. The unlucky applicants are the control group.

**Advantages**
- Simple, transparent and visibly fair. It can replace arbitrary eligibility rules that exist only to cut demand.
- Losers may never be treated, so long-run effects can in principle be studied.

**Disadvantages**
- Rejected applicants have little reason to answer your surveys, so attrition may be higher in the control group.
- Results apply to **applicants**. That is a problem if the policy will cover everyone, and exactly right if it will be voluntary (section 15.2).

**Course example.** Secondary school vouchers in Colombia were allocated by lottery among applicants (T24).

**Why it is easy to defend.** Lotteries are often the fairest option available, not a scientific imposition. When there are more eligible applicants than places, someone has to be refused. The alternatives are first come first served, which favours the well informed, or discretion, which invites favouritism.

A related trick is to randomise **at the margin**. A South African lender agreed to approve, at random, some applications that would normally have just been rejected (T24). Clearly good and clearly bad applicants were treated as usual. The experiment then tells you about marginal borrowers, which is the group affected if the lender loosens its rules slightly. It tells you nothing about everyone else.

### 3.5 Within-group randomisation

Every site gets something, but a random *part* of each site is treated.

**Course example: balsakhi.** Every participating Indian school received a tutor (a *balsakhi*, "child's friend") for pupils who had fallen behind. Some schools were randomly told to use the tutor in grade 3 and others in grade 4.

The control group is easy to miss. You do **not** compare grade 3 with grade 4 inside a school. You compare grade 3s that have a tutor with grade 3s in other schools that don't, and separately the same for grade 4. One design gives two parallel experiments (L2).

**Advantage:** a headteacher who is guaranteed a free tutor is easy to recruit.

**Disadvantage:** treated and control pupils share a building, so contamination is likely. Pupils talk to each other, and the head may divert other resources to the grade that missed out. The Toolkit thinks diversion was unlikely in this case, because schools had few resources to move (T27), but the risk is general.

### 3.6 Encouragement designs

Sometimes you can't control access, but you can randomise a **nudge**. In the early GRE study, free study materials were posted to a random subset of registered candidates. Not all of them used the materials, and some people without them studied anyway.

Encouragement designs therefore have imperfect compliance **built in**, and need the tools in section 10.

**Course example.** Duflo & Saez offered university employees money to attend a benefits information session. Attendance was 19% among those invited with the incentive and 6% among others (T49). That compares people who got the letter with people who did not. J-PAL's 21% against 5% answers a different question, comparing whole treated departments with untreated ones. Quote 19% and 6% as the Toolkit's figures, and say which groups you mean.

### 3.7 Notation: assignment is not always treatment

Encouragement is the first design where being assigned and being treated clearly come apart, so from here the two need separate letters.

| Idea | PP455 | PP419 |
|---|---|---|
| Potential outcomes | $Y_i^T,\ Y_i^C$ | $Y_{1i},\ Y_{0i}$ |
| Effect on the treated | ATET | TOT |
| Random assignment (the instrument) | $Z_i$ | $T_i$ |
| Treatment received | $X_i$ or $D_i$ | $D_i$ |

The Toolkit uses $Z$ for assignment and $T$ for treatment received, so its $T$ is the course's $D$. Watch for this when reading.

### 3.8 Oversubscription versus encouragement

Both use voluntary programmes, but the lottery comes at a different point:

- **Encouragement:** randomise who gets *invited*, then see who comes. Many of those invited don't.
- **Oversubscription:** let people *apply*, then randomise among applicants. Most of those offered a place take it.

Take-up is much higher in the second, so you need a far smaller sample (section 10.13). A common worry is that applicants are unrepresentative. The Toolkit's reply is that this is not a real disadvantage: the encouragement design *also* only tells you about people who respond to the offer, because that is who the compliers are, meaning the people whose choice the offer changes (T34; section 10). In both cases you learn about willing participants.

Choose encouragement when the programme is already open to everyone, so a lottery for access is impossible.

### 3.9 Summary of designs

| Design | Choose it when | Main weakness |
|---|---|---|
| Cross-cutting | You want interactions or mechanisms | Power |
| Phase-in | Everyone must eventually be treated | Long-run effects; anticipation |
| Oversubscription | Demand exceeds supply | Control-group attrition |
| Within-group | Sites won't join without getting something | Spillovers |
| Encouragement | You can't restrict access | Low take-up, so weak power |

These can be combined, such as an encouragement that is phased in.

### 3.10 Making the draw, and stratifying

1. List all units.
2. Draw a random number for each.
3. Sort by that number.
4. Assign the top share to treatment and the rest to control.

Don't use Excel's random number generator (S21). Setting a seed makes the draw reproducible [outside].

**Stratification** means randomising separately within groups such as gender or baseline score band. Pure randomisation balances those variables only in expectation, while stratifying balances them in your actual sample. It improves precision and shows that subgroup analysis was planned (T35-38). Stratification differs from matching: here you control assignment and are buying precision, whereas matching tries to rescue data where you did not (Ex03).

**How it works.** In the balsakhi study, schools were grouped into blocks that shared the language of instruction, the school's gender mix and a similar baseline test score. Randomisation took place inside each block (T36). Treatment and control were then balanced on those variables by design and not by luck.

**Why it beats adding controls afterwards.** With pure randomisation you might, by bad luck, end up with a block in which every school is treated. That block then tells you nothing about treatment versus control. Stratification makes that impossible (T36).

**What to stratify on.** Variables that strongly predict the outcome, above all its baseline value, and variables defining subgroups you plan to analyse. If you can only use one continuous variable, choose the best predictor. Stratifying first on gender and then on income gives you worse balance on income than stratifying on income alone (T37).

**Analysis.** Include a dummy for each block. With the same share treated in every block, leaving the dummies out gives the same coefficient but usually a larger standard error (T37).

**When the treatment share differs across blocks.** Suppose a programme treats 80% of applicants in poor districts and 20% in rich ones. Assignment is random *within* districts, but overall the treated are poorer. A simple comparison of means is now **biased**. You must compare within blocks and then average, or control for a full set of block dummies (T47-48). If the probability depends on city and income together, you need dummies for every city-income combination, not just separate city and income dummies.

### 3.11 Choosing a design: a decision path

1. **Can access be restricted at all?** If not, use encouragement.
2. **Are there more applicants than places?** If so, use a lottery among them.
3. **Will everyone be served eventually, but not at once?** Use a phase-in, if the gap between waves is long enough for effects to show.
4. **Will sites refuse to take part unless they get something?** Consider within-group, if spillovers are containable.
5. **Do you have several components, and enough sample?** Consider cross-cutting.
6. Then choose the **level** (section 4), check **power** (sections 6 to 8), and plan for take-up and tracking.

**One policy, five designs** [invented example]. A city wants to know whether free bus passes help unemployed people find work.

| Design | What it would look like | First worry |
|---|---|---|
| Oversubscription | 5,000 apply for 2,000 passes; draw lots | Losers stop answering surveys |
| Phase-in | Job centres join in random order over 18 months | The last centres join before jobs materialise |
| Within-group | Every job centre gets passes, for a random half of its clients | Clients share passes |
| Encouragement | Passes are open to all; a random half get a personal letter | Few respond to a letter |
| Cross-cutting | Pass, interview coaching, both, neither | Power to detect the combination |

---

## 4. Do we randomise people or groups? (level of randomisation)

The design says who gets treated and when. It also has to say what the unit of the lottery is.

### 4.1 Which unit can we randomise?

A teaching intervention could be randomised across pupils, classes, schools or districts. Statistics pushes you **down** to the smallest unit. Practical concerns push you **up**.

### 4.2 Why smaller is better for power

With 10,000 pupils in ten schools of 1,000, pupil-level randomisation flips the coin 10,000 times. School-level randomisation flips it ten times. A few unusually good schools landing in treatment by chance can swamp the effect. Sturm compares it to a smoothie: blend for five minutes and it is smooth; blend for ten seconds and it is lumpy (L2). Section 8.4 gives the formula.

### 4.3 Why larger is often necessary

1. **Spillovers.** This is usually the decisive reason. If half a class gets iPads, they will share them. Higher levels put distance between treated and control units, which Sturm calls building a "Berlin Wall" between them.
2. **Fixed costs.** If each village is expensive to reach, it is wasteful to treat three people there.
3. **Monitoring.** "Treat this whole school" is easier for a partner to follow than "treat these 14 pupils".
4. **Resentment.** Treating some neighbours and not others can cause anger and refusal to cooperate (T42).

### 4.4 How to choose

There is no formula. Start at the lowest level, ask how treated units could realistically affect controls, and move up until that is acceptably small. Then check that you still have power.

A subtle point: randomising at a higher level does not *create* the correlation between pupils in the same school. They share teachers and buildings whatever you do. Higher-level assignment makes that existing correlation **costly**, because whole schools land on one side or the other.

### 4.5 What each level gives up

Take a classroom tablet programme with 40 schools, 160 classes and 4,000 pupils [invented example].

| Randomise | Independent coin flips | Main leak | What you estimate |
|---|---|---|---|
| Pupils within a class | 4,000 | Neighbours share tablets | Effect of having one when half the class does |
| Classes within a school | 160 | Friends across classes; the head moves resources | Effect of a class set |
| Schools | 40 | Little | Effect of a school-wide programme |

The last column matters as much as the others. Changing the level changes the **question**. If the real policy is to equip whole schools, school-level randomisation measures the right thing, including the way teachers adapt when every pupil has a device.

**Slippage** is another reason to go up a level. In STAR, some pupils assigned to regular classes found their way into small ones (T42). Policing individual assignments is hard. Checking that a village got the programme is easy.

**A warning about leaving gaps.** Moving up a level protects you only if spillovers stop at that boundary. Village-level randomisation doesn't help if neighbouring villages share a market.

---

## 5. What do we measure first? (baseline surveys)

With the units chosen, there is one job to do before the treatment starts.

### 5.1 Why collect data if the lottery already works?

In principle baseline data is unnecessary, because the groups are the same in expectation. It is also expensive: in many trials data collection costs more than the treatment. Most experiments collect it anyway, for four reasons.

### 5.2 Did the lottery give balanced groups?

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

### 5.3 Can a baseline sharpen the estimate?

Adding baseline controls to the evaluation regression does **not** remove bias, since there is none to remove. It affects precision in two opposing ways:

- It takes explained variation out of the error term, so $\sigma^2$ falls and standard errors shrink.
- It uses up degrees of freedom, so standard errors grow.

The first effect usually wins when you add one or two strong predictors, above all the baseline value of the outcome. If controls explain a share $R^2$ of the residual variance, the required sample falls to about $N(1-R^2)$ (Ex03).

**Dangers**
- Deaton (2010) shows that controls can introduce bias in small samples.
- Trying many sets of controls until something is significant is data mining.

**Practice:** report results with and without controls, and name the controls in a pre-analysis plan. If adding baseline controls moves the coefficient a lot, suspect a failed randomisation.

### 5.4 Do effects differ between groups? Plan it now

You can ask whether the effect differs across groups defined by **baseline** characteristics. Section 14.4 covers how, and section 14.7 the risks.

### 5.5 Who dropped out?

If people drop out, baseline data lets you check whether leavers differ from stayers (section 11). Sturm suggests this may be the most valuable use (L3).

### 5.6 Which variables must you not control for?

Never control for, or split the sample by, anything the treatment could have changed. In a class-size experiment, absence is a bad control: smaller classes may improve attendance, and that is part of the effect you want to measure. Only use variables fixed before treatment.

### 5.7 What should we measure, and from where?

**Administrative data.** Records already collected, such as tax files, exam registers or health records, cut costs sharply and reduce attrition, because nobody has to answer a survey. In Colombia, researchers followed voucher lottery winners and losers through the national exam register (T46).

**Collect data the same way in both groups.** It is tempting to use the programme's own monitoring data for the treated and a new survey for controls. Then any gap might come from different questions or interviewers rather than from the programme (T46).

**Watch for treatments that change the measure and not the thing.** If teachers are paid for results on a particular test, scores on that test may rise through coaching while learning doesn't. A teacher incentive study in Kenya therefore also gave a separate low-stakes test that carried no reward (T47).

**Is a baseline worth the money?** It is most valuable when outcomes are persistent, as test scores are, because last year's score predicts this year's and soaks up noise. It is worth least when the outcome is hard to predict, or when the sample is large and cheap to extend. A baseline and a bigger endline compete for the same budget (T40, T45).

---

# Part C: Could we see an effect?

---

## 6. How much is luck? (standard errors and errors of inference)

The groups are comparable on average, but any one draw of the lottery has some luck in it. So an estimate needs a measure of how far chance could have moved it.

### 6.1 How noisy is the estimate?

If you repeated the experiment many times, $\hat\beta$ would vary from sample to sample, because people differ and have good and bad days. For a treatment dummy:

$$se(\hat\beta)=\sqrt{\frac{1}{P(1-P)}\cdot\frac{\sigma^2}{N}}$$

- $\sigma^2$, the variance of the error term, is **noise**: everything else that moves the outcome.
- $N$ is **signal**: averaging over more people cancels noise.
- $P(1-P)$ is also signal. It is the variance of the treatment dummy, and it is largest at $P=0.5$. If almost everyone is treated, you have almost no controls to compare them with.

By the central limit theorem $\hat\beta$ is approximately normal in large samples, whatever the distribution of the outcome.

### 6.2 Where the standard error formula comes from

The estimate is a difference between two independent averages, so their variances add:

$$Var(\hat\beta)=\underbrace{\frac{\sigma^2}{PN}}_{\text{treatment mean}}+\underbrace{\frac{\sigma^2}{(1-P)N}}_{\text{control mean}}=\frac{\sigma^2}{N}\cdot\frac{1}{P(1-P)}$$

This makes the role of $P$ clear. The estimate is only as good as the **weaker** of the two averages. With 990 treated people and 10 controls, the treatment mean is very precise and the control mean is almost worthless, so the difference is too.

How quickly does imbalance hurt?

| Share treated $P$ | $P(1-P)$ | Standard error relative to 50/50 | $N$ needed for the same precision |
|---|---|---|---|
| 50% | 0.25 | 1.00 | 1.00 |
| 60% | 0.24 | 1.02 | 1.04 |
| 70% | 0.21 | 1.09 | 1.19 |
| 80% | 0.16 | 1.25 | 1.56 |
| 90% | 0.09 | 1.67 | 2.78 |

The curve is flat in the middle and steep at the edges [derived]. A 60/40 split is nearly free. A 90/10 split needs almost three times the sample.

**$\sigma^2$ is not the variance of $\hat\beta$.** It is the variance of the error term, meaning how much *people* differ. The variance of $\hat\beta$ is how much the *estimate* would differ across repeated experiments. More data shrinks the second and leaves the first unchanged.

### 6.3 Putting a range on STAR's 13.9

STAR reports 13.9 with a t-statistic of 5.66. You should be able to move between those numbers.

- **Small-class mean:** 918 + 13.9 = 931.9.
- **Standard error:** coefficient ÷ t = 13.9 ÷ 5.66 ≈ 2.5 [derived].
- **95% confidence interval:** 13.9 ± 1.96 × 2.46, or roughly 9 to 19 points [derived]. In standard deviations, about 0.12 to 0.26.

The interval says more than the star. It rules out zero, and it also rules out anything very large.

**Three equivalent ways to test.** Call "the treatment does nothing" the null hypothesis, $H_0$. At the 5% level, reject $H_0$ if $|t|>1.96$, or if $p<0.05$, or if the 95% interval excludes zero. They always agree.

**Wording.** Say you *fail to reject* $H_0$. Never say you accept it or have proved there is no effect.

---

## 7. What is the smallest effect we would catch? (power and the MDE)

The standard error says how noisy the estimate is. Now ask how big a real effect must be to show through that noise.

### 7.1 Why could a real effect be missed?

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

### 7.3 The two-curve picture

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

### 7.4 Reading the picture with numbers

Take a standard error of 1, so the cut-off is at 1.96 [derived].

| True effect | Distance beyond the cut-off | Power |
|---|---|---|
| 0 | −1.96 | 5% in total, all of it false positives |
| 1 | −0.96 | about 17% |
| 1.96 | 0 | 50% |
| 2.8 | 0.84 | 80% |
| 3.24 | 1.28 | 90% |

Two lessons:

1. If the true effect sits **exactly at the cut-off**, power is only 50%. Half of the second curve falls short. "My expected effect would be just significant" is a coin toss.
2. For 80% power, the true effect has to be **2.8 standard errors** from zero. That is where $0.84+1.96$ comes from.

**Low power has a second cost** [outside]. If power is low, the few studies that do reach significance are the ones that got a lucky, large draw. Significant results from small studies therefore tend to **exaggerate** the effect. A small trial is misleading when it finds nothing, and also when it finds something.

**One-sided or two-sided?** A one-sided test puts all of $\alpha$ in one tail, which lowers the cut-off and raises power. It is justified only if an effect in the other direction is impossible or irrelevant. Economics papers almost always use two-sided tests (Ex03).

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

### 7.7 Effect sizes in standard deviations

If you know nothing about the units, express the MDE as a multiple of the outcome's standard deviation. Setting $\sigma=1$ in the formula gives a convenient shortcut for 80% power, 5% significance and a 50/50 split [derived]:

$$MDE_{SD}=\frac{2.8\times2}{\sqrt N}=\frac{5.6}{\sqrt N}$$

| $N$ | Smallest detectable effect |
|---|---|
| 100 | 0.56 SD |
| 400 | 0.28 SD |
| 784 | 0.20 SD |
| 3,136 | 0.10 SD |

STAR's effect was 0.19 SD. A trial of 100 pupils would probably have missed it: its power is only about 16% [derived].

Cohen's labels are often quoted: 0.2 SD is "small", 0.5 "medium" and 0.8 "large". The Toolkit is sceptical (T39). Whether an effect is large depends on what it costs and what the alternatives are. A cheap programme with a 0.1 SD effect can be excellent value.

---

## 8. How many people do we need? (sample size)

Turn the MDE formula round: fix the effect you must be able to see, and solve for the sample.

### 8.1 Solving for the sample size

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

### 8.2 More worked examples

These are practice examples, all using 80% power and 5% two-sided significance [derived].

**A. From sample to MDE.** A partner can offer 400 people, split equally. Earnings have a standard deviation of £200 a month. What can you detect?

$$MDE=\frac{5.6}{\sqrt{400}}\times200=0.28\times200=£56$$

If a gain of £30 would justify the programme, this trial is too small. It would probably miss an effect worth having.

**B. From MDE to sample.** To detect £30 instead:

$$N=\left(\frac{5.6\times200}{30}\right)^2=(37.3)^2\approx1{,}394$$

Roughly halving the MDE has multiplied the sample by about 3.5.

**C. From sample and effect to power.** With $N=400$ and a true effect of £40, the standard error is $2\times200/20=£20$. The effect is 2 standard errors from zero, just past the cut-off, so power is only about 52%.

### 8.3 What share should be treated?

**Equal costs: half.** $P(1-P)$ peaks at 0.5, so for fixed $N$ this minimises the standard error.

**Treated units cost more: fewer than half.** Suppose a control costs £10 and a treated person £40.

- *Intuition.* Near $P=0.5$ the curve $P(1-P)$ is almost flat, so a small imbalance costs very little. Drop one treated person and you can afford four more controls: $N$ rises by three. Keep swapping until the growing imbalance cancels the gain.
- *Rule* (T30):

$$\frac{P}{1-P}=\sqrt{\frac{c_c}{c_t}}=\sqrt{\frac{10}{40}}=\frac12\;\Rightarrow\;P=\frac13$$

**More than half?** Not for power, if costs and variances are equal. It can be right when controls cost *more*, or when outcomes are more variable among the treated. In practice, treatment groups are often larger for political reasons: sponsors dislike leaving people out. The cost is small near the middle. Moving from 50% to 60% treated cuts power from 80% to about 78% [derived].

**What counts as cost?** Everything: recruitment, treatment and measurement. A cheap pill in a trial with expensive medical follow-up means treated and control people cost about the same. If outcomes come from existing records, controls may be almost free, and a very large control group makes sense.

**Several arms.** If each arm is compared with one shared control group, the control group should be larger than any single arm (T30-31).

**Deriving the one-third result.**

Each participant costs on average $10(1-P)+40P=10+30P$ pounds. The sample needed for a given MDE is proportional to $\frac{1}{P(1-P)}$. So total cost is proportional to

$$\frac{10+30P}{P(1-P)}$$

Setting the derivative to zero gives $3P^2+2P-1=0$, which factorises to $(3P-1)(P+1)=0$. The only sensible solution is $P=\frac13$.

How much does it save? For the Ex03 example:

| | $N$ | Average cost | Total |
|---|---|---|---|
| 50/50 | 502 | £25 | £12,550 |
| One third treated | 565 | £20 | about £11,300 |

A larger sample costs 10% less, for the same power [derived].

**Why unequal variances matter.** If the treatment affects people differently, outcomes in the treatment group are more spread out: baseline variation *plus* variation in the effect. The treatment mean is then the noisier one, and putting more people there helps (Ex03).

### 8.4 Randomising groups (clustering)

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

**The extreme cases tell you what $\rho$ means.**
- $\rho=0$: pupils in the same school are no more alike than strangers. $D=1$, and grouping costs nothing.
- $\rho=1$: everyone in a school is identical. Then $D=\sqrt n$, and a school of 50 is worth exactly **one** observation.

**How fast the damage builds.** The table shows how many times more people you need, $D^2=1+(n-1)\rho$ [derived]:

| Cluster size $n$ | $\rho=0.01$ | $\rho=0.06$ | $\rho=0.20$ |
|---|---|---|---|
| 10 | 1.1 | 1.5 | 2.8 |
| 50 | 1.5 | 3.9 | 10.8 |
| 200 | 3.0 | 12.9 | 40.8 |

A tiny $\rho$ still matters if clusters are large. This is why randomising across a few big regions is so weak even when regions look similar.

**The MDE written with clusters** (T32):

$$MDE=\frac{t_{1-\kappa}+t_\alpha}{\sqrt{P(1-P)J}}\;\sqrt{\rho+\frac{1-\rho}{n}}\;\sigma$$

Here $\sigma$ is the *total* standard deviation. As $n$ grows, the second root falls towards $\sqrt\rho$ and stops. Only $J$ can take the MDE to zero. With $\rho=0.2$, going from 20 to 200 pupils per school cuts the MDE by only about 8%. Doubling the number of schools cuts it by 29% [derived].

**A silver lining for subgroups.** Because the number of clusters does most of the work, you can lose half the pupils in every school and lose little power. Looking only at girls in a school-randomised trial may be nearly as powerful as using everyone (T64). Dropping half the *schools* would be a different matter.

**Where the shared shocks come from.** The Toolkit's example: one district gets a nutrition programme, the other is the control, and then the control district has a drought. With two clusters, nothing in the data can separate the programme from the weather, however many thousands of people you survey (T31).

### 8.5 When complications multiply

**The complications multiply.** You want to detect 0.2 SD in schools of 25 pupils, with $\rho=0.10$. Also, 10% of pupils will leave at random.

| Step | Calculation | Pupils needed |
|---|---|---|
| Individual randomisation | $(5.6/0.2)^2$ | 784 |
| Clustering: multiply by $1+(n-1)\rho=3.4$ | $784\times3.4$ | 2,666 |
| Attrition of 10%: divide by $0.9$ | $2{,}666/0.9$ | 2,962 |

That is about 119 schools instead of 31. Low take-up makes it worse again (section 10.13). This is how a sensible-looking trial becomes underpowered: each complication seems small, but they multiply. (The attrition step is cautious: losing a few pupils from every school hurts less than losing whole schools.)

### 8.6 Using a power calculation in practice

- Power calculations involve a lot of guessing. Informed guessing is still better than picking 500 because it sounds right.
- Try several values of $\sigma^2$ and $\rho$ to see how sensitive the answer is.
- Allow for dropout. If 20% will leave at random, recruit $N/0.8$: 1,250 people for 1,000 usable observations.
- For complicated designs, **simulate**: build fake data with a known effect, randomise, estimate, and repeat many times. Power is the share of runs that reject $H_0$ (L3, Ex04).
- If a partner can only offer 30 schools and power would be 20%, it is usually better not to run the experiment (L3). The Toolkit is softer: small studies can still add to a later meta-analysis (T39).
- When reading someone else's study, ask what MDE, $\sigma^2$ and $\rho$ they assumed.

**Before and after the trial.** **Before the trial** it answers design questions as well as sample size: whether a baseline is worth its cost, how many clusters to use and how many people in each, how to split people across arms, and how many arms you can afford (T40).

**After an insignificant result** the useful question is not "what was the power?" but "what does the confidence interval rule out?". An interval from −£2 to +£4 tells you the effect is small. An interval from −£60 to +£90 tells you almost nothing.

**Should you run an underpowered trial?** For: several small unbiased studies can be combined later, if all of them are published. Against: it uses money and goodwill, and its likely result, "no significant effect", will be read as "it doesn't work".

**How controls change the calculation.** If baseline variables explain half of the outcome's variance, the Ex03 sample falls from 502 to 251. That can pay for the baseline survey several times over.

---

# Part D: What goes wrong?

---

## 9. What did the offer do? (intention to treat)

The trial is designed and large enough. Then it runs, and some people don't do what the lottery said.

### 9.1 What imperfect compliance is

Assignment $T_i$ and actual treatment $D_i$ come apart. Two directions:

- **Some of the treatment group don't take it.** Almost universal when participation is voluntary.
- **Some of the control group get it anyway.** Common when the treatment is on sale. In a free bed net trial, some control families buy their own (L4).

### 9.2 The tempting mistake: comparing those who took it

This is sometimes called the **gold medal mistake**.

It is tempting to compare people who **took** the treatment with the control group, or to drop those who didn't comply. Both are wrong.

Assignment was random, but *showing up* was a choice. Those who turn up may be more motivated and organised, and might have done well anyway. The groups are no longer comparable, and you are back to selection bias. Even the sign can be wrong: a harmful CV workshop could look helpful if only go-getters attend (L4).

Medical studies sometimes do this and call it an "as treated" analysis. There is no safe compliance rate below 100%, though the danger grows as compliance falls.

**The rule:** always analyse people in the group they were **assigned** to.

### 9.3 Seeing the mistake in numbers

Three words first: **compliers** take the treatment only if offered, **always-takers** take it either way, and **never-takers** don't take it either way (section 10.1 has more).

Imagine a population with three types of people [invented example]:

| Type | Share | Outcome without treatment | Effect of treatment |
|---|---|---|---|
| Compliers | 40% | 50 | +10 |
| Always-takers | 10% | 60 | +20 |
| Never-takers | 50% | 40 | +2 (if they ever took it) |

Randomise the offer. The two groups' averages are:

- **Control:** $0.4(50)+0.1(80)+0.5(40)=48$. Always-takers get treated anyway.
- **Treatment:** $0.4(60)+0.1(80)+0.5(40)=52$.

So the **ITT is 4**. Now make the gold medal mistake and drop the non-takers from the treatment group. The takers average $\frac{0.4(60)+0.1(80)}{0.5}=64$. Compared with a control mean of 48, the "effect" is **16**.

Nobody's true effect is close to being measured. The 16 mixes a real gain with the fact that takers would have done better anyway: never-takers, the weakest group, are still in the control average but have been removed from the treatment average.

The same population gives four different correct answers (LATE, the effect on compliers, is covered in section 10):

| Estimand | Value | How |
|---|---|---|
| ITT | 4 | $52-48$ |
| LATE | 10 | $4/(0.5-0.1)$ |
| TOT, among takers in the treatment group | 12 | $\frac{0.4(10)+0.1(20)}{0.5}$ |
| ATE | 7 | $0.4(10)+0.1(20)+0.5(2)$ |

None is wrong. They answer different questions. The experiment identifies the first two. The last two depend on always-takers and never-takers, about whom it is silent.

**A real case.** Early evaluations of a Cambodian programme that contracted health services to NGOs collected no data in three of the eight districts assigned to treatment, because no acceptable bids came in. If contractors bid where targets looked easy, the remaining districts were a flattering selection, and the effect was overestimated. A later study surveyed **all** assigned districts and compared them as assigned (T50).

### 9.4 The intention-to-treat effect

$$Y_i=\alpha+\beta T_i+\varepsilon_i$$

Compare everyone assigned to treatment with everyone assigned to control, whatever they did. Because assignment was random, this is always a valid estimate of the effect of the **offer**. It needs outcome data for non-takers too, otherwise you have attrition.

**Why it is often the number that matters.** A government can offer training but can't force people to attend. If only 10% turn up, the programme does little for the target population, however good it is for those 10%. Another programme with a smaller effect and high take-up may do more. Policymakers should be held accountable for the ITT (L4).

---

## 10. What did the treatment do? (IV, LATE and TOT)

The ITT tells you about the offer. To learn about the treatment itself you need one more step, and one more assumption.

### 10.1 The four types of people

The offer moves some people and not others. The **local average treatment effect (LATE)** is the average effect among **compliers**: people whose take-up is changed by the offer. It is the right target when a policy works by moving marginal people into treatment, such as making a service free that others already pay for.

To picture the types: Amira is a complier, who trains only if offered. Ben is an always-taker, who trains either way. Chloe is a never-taker, who doesn't train either way. [invented example]

| Type | If offered | If not offered | Contribution to the ITT |
|---|---|---|---|
| **Complier** | Takes it | Doesn't | Their treatment effect |
| **Always-taker** | Takes it | Takes it | Zero: same behaviour either way |
| **Never-taker** | Doesn't | Doesn't | Zero, *if the offer itself does nothing* |
| **Defier** | Doesn't | Takes it | Ruled out by assumption |

The ITT is therefore the complier share times the complier effect:

$$\text{ITT}=\pi_C\times\text{LATE}\quad\Rightarrow\quad\text{LATE}=\frac{\text{ITT}}{\pi_C}$$

You can't label individuals. Someone who was offered treatment and declined is a never-taker (or a defier), but someone in control who didn't take it could be a complier or a never-taker. You can estimate the **shares**: take-up in control gives always-takers, and the difference in take-up gives compliers.

### 10.2 Why divide by take-up?

**The intuition** (L4). Suppose the ITT is 10 and half the treatment group takes part. The group's average rose by 10. If the half who stayed away gained **nothing**, the half who came must have gained 20, because $\frac12(20)+\frac12(0)=10$. IV simply scales up the ITT.

Everything rests on "the half who stayed away gained nothing". That is the exclusion restriction in plain English.

### 10.3 The formula: instrumental variables

To learn about the treatment itself, use assignment $T$ as an instrument for treatment received $D$.

**First stage:** $D_i=\gamma_0+\gamma_1T_i+u_i$, where $\gamma_1$ is the difference in take-up between the groups.

**Wald estimator.** With a binary instrument, IV reduces to a ratio:

$$\hat\beta_{IV}=\frac{\bar Y_1-\bar Y_0}{\bar D_1-\bar D_0}=\frac{\text{ITT}}{\text{difference in take-up}}$$

### 10.4 Why is it the compliers' effect?

Write $D_i(1)$ for what person $i$ does if offered treatment and $D_i(0)$ if not. The outcome differs between the two groups only for people whose behaviour changes:

$$\text{ITT}=E\big[(D_i(1)-D_i(0))\,(Y_{1i}-Y_{0i})\big]$$

$D_i(1)-D_i(0)$ can be $1$ (compliers), $0$ (always-takers and never-takers) or $-1$ (defiers). So:

$$\text{ITT}=\pi_C\,\Delta_C-\pi_F\,\Delta_F$$

where $F$ stands for defiers. Always-takers and never-takers drop out, because they are multiplied by zero.

- **Where exclusion is used:** the first line assumes the offer itself changes nothing. Otherwise the zeros are not zeros.
- **Where monotonicity is used:** it sets $\pi_F=0$. Without it, a treatment that helps everybody could show an ITT of zero, with compliers' gains cancelled by defiers' losses.
- **The first stage:** under monotonicity, the difference in take-up is exactly $\pi_C$. Dividing gives $\Delta_C$.

**Reading the shares from data.** Suppose take-up is 70% in treatment and 15% in control:
- always-takers: 15%, the control group's take-up;
- never-takers: 30%, the non-takers in the treatment group;
- compliers: 55%, the difference.

In the regression $D_i=\gamma_0+\gamma_1T_i+u_i$, $\hat\gamma_0$ is take-up in control and $\hat\gamma_1$ is the **difference**. The treatment group's rate is $\hat\gamma_0+\hat\gamma_1$. Reading $\hat\gamma_1$ as the treatment group's take-up is a common slip (Ex04).

**Why not just regress $Y$ on $D$?** Because $D$ is a choice. IV uses only the part of $D$ that moved because of the lottery. You still need data on $D$ for everyone: IV solves endogeneity, not missing treatment data (Ex04).

### 10.5 What has to be true?

1. **Relevance.** The offer changes take-up. Checkable in the first stage. PP455's rule of thumb was $F>10$. With low take-up, worry about weak instruments.
2. **Independence.** The instrument is unrelated to other determinants of the outcome. Guaranteed by random assignment.
3. **Exclusion.** The offer affects the outcome **only through** taking the treatment. **Not** guaranteed by random assignment, and not testable.
4. **Monotonicity.** No defiers. Usually plausible: being offered something rarely puts people off taking it.

The slides combine 2 and 3 as "exogeneity" (S54). Keep them apart in your own answers, because the whole difficulty is that an experiment delivers one and not the other.

### 10.6 Whose effect is it? (LATE or TOT)

IV always estimates the effect on **compliers**. Whether that is also the TOT depends on the control group.

- **Nobody in control is treated.** Everyone who takes the treatment is a complier, so **LATE = TOT**.
- **Some controls are treated.** The treated now include always-takers, whose effect may differ and about whom IV tells you nothing. **LATE ≠ TOT**.
- **Everyone complies.** ITT = TOT = LATE = ATE for the people in the experiment.

**Common confusion.** "Only 20% took it up" tells you there are 80% *never-takers*. It says nothing about always-takers, which is a question about the **control group**.

**Who are the compliers, and do we care?** In a natural experiment we often can only guess. If living near a university is the instrument for attending, compliers are people for whom distance was decisive. In a simple experiment with no treated controls, the compliers are visible: they are the people who turned up. When a policy works by tipping people at the margin, the LATE is exactly the number you want. Even a large LATE changes little if few people are tipped.

### 10.7 What changes with who can get the treatment?

| Situation | What IV gives | Example |
|---|---|---|
| No controls treated | TOT | Access strictly limited to lottery winners |
| Everyone offered takes it, but some controls do too | Effect on those who would **not** have been treated otherwise | An oversubscription lottery where losers can buy places elsewhere (T53) |
| Both sides imperfect | Effect on compliers only | Encouragement designs |
| Same effect for everyone | ITT < LATE = TOT = ATE | Rarely believable |

**When would LATE equal ATE?** PP455 gave three cases: everyone has the same effect; the offer shifts everyone's take-up equally; or people's responsiveness to the offer is unrelated to how much they gain. Outside these, assume LATE differs from ATE and discuss the direction.

**Arguing the direction.** Ask who the compliers are and whether they gain more or less than others. In PP455's college proximity example, compliers were probably poorer students for whom distance mattered. They may gain *more* than average from college, so LATE > ATE is plausible.

**Bigger isn't more general.** A natural experiment on an entire country may have a small first stage, so it only tells you about a thin slice of people. The Vietnam draft lottery is an example. A small, tightly run trial with nearly full compliance can be more representative of *its* population than a huge study is of the country (T54-55).

### 10.8 When not to use IV

**Example 1: an offer that changes people.** Suppose LSE offers places at random and you want the effect of attending. If simply *getting an offer* boosts confidence, then people who turn it down also gain. Take the extreme case: everyone offered a place gains 10, whether they come or not. The ITT is 10. With 50% take-up, IV reports 20. The true effect of attending is **zero** (L4).

**Example 2: balsakhi.** Only about 20% of pupils in a treated grade worked with the tutor. It is tempting to divide the ITT by 0.2. But the other 80% also benefit: the weakest pupils leave the room, and the class moves faster. At the extreme the tutor could be useless to the pupils taught, with the entire effect coming from their classmates. IV would credit those gains to tutoring and **overstate** its effect. The ITT for the whole grade is still valid.

*A refinement.* In the second year some schools assigned a balsakhi never received one. Using IV for *that* non-compliance, at the **school** level, is fine (T53). The problem is applying it to individual pupils.

**Example 3: deworming.** Untreated children in treated schools were exposed to fewer worms. Dividing by the share treated would overstate the effect on those treated (T56).

### 10.9 Why is low take-up dangerous?

**Small violations get magnified.** The bias is divided by the first stage. If the offer changes never-takers' outcomes by $\delta$ and nothing else is wrong [derived]:

$$\hat\beta_{IV}\;\to\;\text{LATE}+\frac{\pi_{NT}}{\pi_C}\,\delta$$

With 20% compliers and 80% never-takers, a direct effect of just 1 unit adds 4 units of bias. Low take-up hurts twice: it weakens the instrument **and** inflates any failure of exclusion.

**Weak instruments.** If take-up barely differs between groups, three things go wrong at once:

1. **Imprecision.** Dividing by a small number inflates the standard error as well as the estimate.
2. **Magnified violations**, as above.
3. **Bias towards OLS.** PP455's result: with a very weak instrument, IV drifts back towards the biased comparison it was meant to fix.

A significant first stage is not the same as a strong one. In a large sample, a 2-point difference in take-up can be highly significant and still leave you scaling the ITT by 50.

**What to do:** design for high take-up in the first place. If it still turns out low, report the ITT, show the first stage, and be cautious about the IV number.

### 10.10 When you can't estimate the TOT

1. You don't observe who took the treatment, as with leaflets posted through doors.
2. Take-up is so low that the first stage is weak.
3. The offer affects people who don't take it up.
4. Some controls are treated, so you get a LATE instead.

The ITT needs none of these conditions. It is always available.

### 10.11 How the ITT and TOT compare in size

When the IV assumptions hold and no controls are treated, ITT = take-up × TOT. Take-up is at most 1, so the ITT is smaller in absolute size. When the offer affects non-takers, this can break down. In the extreme balsakhi case the TOT is zero and the ITT is positive.

### 10.12 Worked case: door-to-door canvassing (Ex04)

10,000 households; 5,000 randomly assigned to a visit encouraging them to vote. Only 20% open the door and talk. (This class exercise was itself based on an old exam question.)

**ITT.** Regress an individual's vote on household assignment, clustering by household. A coefficient of 0.02 means that *being assigned a visit* raises turnout by 2 percentage points. It does not say that talking to a volunteer does.

**Effect of a conversation.** Instrument conversation with assignment: $0.02/0.20=0.10$, so 10 percentage points for those who talked. Control households were not on the lists, so there should be no always-takers and this is also the TOT.

**Assumption by assumption:**

| Assumption | Verdict |
|---|---|
| Relevance | Fine. A 20-point difference in contact |
| Independence | Guaranteed by random assignment |
| Monotonicity | Plausible. Being on a list shouldn't stop anyone from talking |
| No always-takers | Mostly. Breaks if volunteers visit unlisted houses, or neighbours come over to chat |
| Exclusion | The weak point |

**Why exclusion is doubtful.** Volunteers might leave a leaflet when nobody answers. Those households are never-takers, yet they were reminded to vote. Their extra turnout gets credited to the 20% who talked, so the conversation effect is **overstated**. The ITT survives if reinterpreted: it is the effect of a visit *or* a leaflet.

**What about talkative neighbours?** If contacted people persuade control households, control turnout rises. Now even the ITT is wrong, and it is **understated**.

**Investigating why some volunteers do better.** Compare first stages and conversion separately. Do they get more doors opened, or are they more persuasive once inside? The same split helps explain differences in ITT between any two groups or places.

### 10.13 How much bigger must the sample be with low take-up?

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

Now add take-up to the example in section 8.5. If only 80% of those offered take part, and no controls do, divide by $0.8^2$: $2{,}962/0.64\approx4{,}628$ pupils, or about 185 schools.

### 10.14 Which number does the policymaker need?

Before anything else, decide which number the policymaker needs.

| Policy question | Estimand | Why |
|---|---|---|
| "Should this be compulsory for everyone?" | ATE | Everyone will be treated, including those who would never volunteer |
| "Should we offer this programme?" | ITT | The government controls the offer, not the take-up |
| "Does it help the people who use it?" | TOT | Users are the group of interest |
| "Should we make it free or easier to get?" | LATE | The policy moves people at the margin |
| "What does this ingredient do, however it is delivered?" | TOT or LATE | The delivery method in the trial isn't the policy |

The last row comes from an iron supplementation trial. Handing out pills and monitoring people closely is not a realistic policy, since iron can be delivered more cheaply in food. The ITT of the pill programme is therefore not very interesting. The effect of actually having an iron-rich diet is (T51).

Deworming is the opposite case. Some children will always be absent on treatment day, and chasing them at home isn't practical. The realistic policy includes those absences, so the ITT is the right number (T50-51).

---

## 11. What if people disappear? (attrition)

So far we have seen every outcome. Now some go missing.

### 11.1 Is attrition the same as non-compliance?

Attrition is failing to observe someone's **outcome**. Don't confuse it with non-compliance:

| | Non-compliance | Attrition |
|---|---|---|
| What happened | They didn't take the treatment | You can't find out how they did |
| Outcome observed? | Yes | No |
| ITT still valid? | Yes | Only if attrition is random |

### 11.2 When does it bias the result?

If dropout is **random**, those who remain still represent their groups. You lose power and nothing else.

If dropout is **related to outcomes and treatment**, the remaining groups are no longer comparable, and randomisation can't help you any more. Sturm: attrition is the devil.

**Direction of bias.** Work out who leaves which group.
- People who gain least leave the treatment group: the effect is **overstated** (T58).
- Motivated parents pull their children out of large control classes: controls look worse, so the effect of small classes is **overstated**.
- The sickest controls can't be reached: controls look better, so the effect is **understated**.

**How big can it be?** Suppose the treatment does nothing, but the lowest-scoring 10% leave the treatment group. If scores are normally distributed, the treated mean rises by about 0.2 standard deviations [derived]. That is as large as STAR's whole effect.

| Who leaves | Rate by arm | Bias |
|---|---|---|
| Random people, same rate | Equal | None. Less power |
| Random people, more from control | Unequal | None in principle, but you can't be sure they are random |
| Weak pupils from both arms, for the same reasons | Equal | None for those who remain, but you no longer learn about weak pupils |
| Weak pupils from treatment, strong from control | Equal | Large, and invisible in the rates |
| Weak pupils from treatment only | Unequal | Overstated effect |
| Weak pupils from control only | Unequal | Understated effect |

The third row is a loss of **external** validity: your estimate applies to stayers. The last three are failures of **internal** validity.

Attrition can also be an *effect* of the treatment. In Colombia, voucher winners were more likely to sit the college entrance exam. That is a success in itself. But it means the winners who sat it include weaker students who would otherwise not have been there, so comparing average scores **understates** what the vouchers did (T60).

### 11.3 Equal rates are not enough

Similar dropout in both groups is reassuring but not proof, because **different people** may be leaving. In a drug trial, 10% of controls may leave because they are getting worse and 10% of the treated because they feel better (T59). The rates match and the comparison is ruined.

### 11.4 What to do, in order

1. **Prevent it.** Collect good contact details, follow people when they move, visit homes, keep controls engaged. Some early development trials gave participants a mobile phone mainly so that researchers could reach them (L2).
2. **Report it** for each group.
3. **Investigate it** with baseline data. Compare leavers in treatment with leavers in control. More demanding: compare leavers with stayers within each group. This covers only observed characteristics.
4. **Bound it.** Re-estimate under pessimistic assumptions, for example giving missing treated people low scores and missing controls high ones. Manski-Lee bounds do this formally (T59-61). If the conclusion survives, good. With a lot of attrition it rarely does.

Size is relative to the **outcome**. Losing 1% of people is trivial for test scores and serious if the outcome is a rare event that happens to 1% of people.

### 11.5 Bounding: a worked example

Two groups of 100 people. The outcome is having a job after a year [invented example].

| | Found | Of those, employed | Missing |
|---|---|---|---|
| Treatment | 80 | 48 (60%) | 20 |
| Control | 90 | 45 (50%) | 10 |

Among people you found, the effect is +10 percentage points. How bad could it be?

**Worst case:** every missing treated person is unemployed and every missing control has a job.

$$\frac{48}{100}-\frac{45+10}{100}=48\%-55\%=-7\text{ points}$$

**Best case:** the reverse.

$$\frac{48+20}{100}-\frac{45}{100}=68\%-45\%=+23\text{ points}$$

So the data alone say only that the effect is between −7 and +23. These are **Manski**-style bounds: they assume nothing, and are often too wide to help. With 2% missing instead of 10-20%, they would be tight. That is the argument for spending money on tracking.

**Lee bounds** are narrower because they assume more: the treatment can only push response in *one* direction. Then the group with better follow-up contains some "extra" people who would have been lost in the other group. You trim that extra share from the top of its outcomes, then from the bottom, and report both answers. Here response is 90% in control and 80% in treatment, so you would trim about 11% of the controls found ($10/90$) [outside for the details; the Toolkit describes a related approach, T59-61].

**A middle route:** Ex02 suggests a less extreme test. Give missing treated pupils a low score, such as the 25th percentile, give missing controls a high one, and see whether the effect survives.

**Following up a sample.** If chasing every missing person is too expensive, choose a **random** subset, pursue them intensively, and give them extra weight (T59). Twenty people found out of a random forty tell you more than twenty who happened to be easy to reach.

### 11.6 Attrition in STAR

- **Missing kindergarten scores:** 539 of 6,325 pupils lacked at least one score. By class type: 8.5% small, 8.6% regular, 8.4% regular with aide (Ex02). Nearly identical, which is reassuring.
- **Attrition rate in Krueger's Table I:** much higher and *not* equal: .49, .52 and .53, joint p = .02 (S29). This is a different, broader measure, so check the table's note for its definition.

After kindergarten, families also moved children between class types. This is why the analysis usually focuses on the kindergarten year, when assignment was still clean.

---

## 12. What if people affect each other? (spillovers and SUTVA)

Attrition loses data. This problem changes the data: the treatment reaches people it was not meant to.

### 12.1 What do we assume? (SUTVA)

**SUTVA:** each person's potential outcomes depend only on their own treatment, not on anyone else's (T56). A spillover is a violation.

### 12.2 How does the treatment spread?

- **Physical:** treated children stop passing on worms.
- **Information and imitation:** people tell friends what they learned.
- **Resources:** a headteacher compensates the control grade; treated pupils lend out iPads.
- **Markets:** school meals at some Kenyan preschools led nearby schools to cut their fees (T56).
- **Emotions:** controls resent their neighbours and stop cooperating.

### 12.3 Which way is the bias?

Ask one question first: **who is affected?** The directions below assume the true effect is **positive**. If it is negative, "understated" and "overstated" swap.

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

**The same cases in numbers.** Suppose the treatment truly raises a taker's outcome by 10, the control mean is 50, and half of the treatment group take it up [invented example]. With no problems, the treatment mean is 55, the ITT is 5 and IV gives 10.

| Situation | Treatment mean | Control mean | ITT | IV |
|---|---|---|---|---|
| No spillovers | 55 | 50 | 5 | 10 |
| Controls gain 2 from spillovers | 55 | 52 | **3** | **6** |
| Controls lose 2 (displaced from jobs) | 55 | 48 | **7** | **14** |
| Non-takers in the treatment group gain 2 | 56 | 50 | 6 | **12** |

In the last row the ITT of 6 is *correct*. Offering the programme really did raise the group's average by 6. Only the claim about takers is wrong.

Displacement in row three deserves attention. If a training scheme helps participants win jobs that controls would have had, the programme may create **no** new jobs at all while looking like a success.

### 12.4 Course example: deworming

Early trials randomised deworming pills across **children within schools** and found smaller effects than later work. But worms spread between children, so untreated classmates also became healthier, and the gap shrank. Miguel & Kremer randomised across **schools** and found much larger effects (T41, T57).

### 12.5 What to do, and how to measure spillovers

- **Randomise at a higher level**, so spillovers stay inside treated clusters. You then measure the total effect on the group but can't separate direct from spillover effects.
- **Design to measure them,** by one of the methods below.
- If effects are **global**, such as changes in world prices, no design solves the problem.

**Vary the saturation.** Randomise twice: first choose which groups are treated at all, then choose *who* within them. This gives three kinds of people:

| | In a treated group | In an untreated group |
|---|---|---|
| Treated individually | A | – |
| Not treated individually | B | C |

- $A-C$: total effect on the treated.
- $B-C$: pure spillover.
- $A-B$: what a naive within-group trial would report. With positive spillovers it is too small.

Duflo & Saez did this: they randomised university departments first, then people within them, so untreated colleagues of invited people could be compared with people in untouched departments (T57).

**Use accidental variation in exposure.** In the deworming study, some schools happened to have many treated schools nearby and others few. Because treatment was random, so was the density of treated neighbours, once you control for how many schools there are in total. The regression included the school's own treatment, the number of *treated* pupils within a given distance, and the number of *all* pupils within that distance (T58). The last control matters: densely populated areas have more treated neighbours and may also be different places.

**Follow the network.** Ask people at baseline who their friends are, then compare friends of the treated with friends of controls. This was done with Kenyan farmers and fertiliser (T58).

**Randomise the peers.** Assign people to different groups or neighbourhoods and see how those around them matter. Moving to Opportunity offered randomly chosen families vouchers to move to lower-poverty areas (T58).

### 12.6 Is it realistic here?

Judge spillovers by the setting. Units far apart, with little contact and a treatment that can't be passed on, give little reason to worry. Always name the mechanism.

---

## 13. What if people react to being studied? (Hawthorne and John Henry effects)

Even with no contact between the groups, knowing about the experiment can change how people behave.

### 13.1 Hawthorne and John Henry effects

**Hawthorne effect.** The treatment group changes behaviour because it is being observed or given attention, not because of the treatment. The name comes from studies of worker productivity at the Hawthorne works in Chicago (T68).

**John Henry effect.** The *control* group changes behaviour because it knows it is the control group. It may try harder to compensate, such as joining a gym after missing out in a health trial. It may also give up.

**Internal or external validity?** The slides call this debatable (S64). The Toolkit discusses it under external validity (T68-69). Sturm says most people would call it internal: if controls all join a gym, the gap no longer measures the treatment. Either view is defensible. The shared point is that these reactions will not happen when the policy is rolled out for real.

**Remedies**
- **Placebo and double-blinding.** Nobody knows who is treated. Excellent in medicine and almost impossible in social policy: you can't hide class size.
- **Equal attention** to both groups.
- **An attention-only arm.** The SEED savings experiment had a group that received the marketing visit but not the commitment product. This separated the product's effect from being talked to about saving (T69).
- **Longer follow-up.** If effects persist once the study is over, they were not Hawthorne effects (T69).

### 13.2 Direction of the bias

| Reaction | Who | Effect on the estimate |
|---|---|---|
| Extra effort because they feel special or watched (Hawthorne) | Treatment | Overstated |
| Extra effort to compete or compensate (John Henry) | Control | Understated |
| Giving up because they missed out | Control | Overstated |
| Riskier behaviour because they feel protected | Treatment | Understated |

The last row is a grey area. If people would also take more risks once the policy was rolled out, it is part of the real effect and not an artefact. The test is always: **would this happen outside the experiment?**

**A course example of checking.** Duflo & Hanna monitored teachers' attendance with cameras. They kept collecting data for more than a year after the official trial ended, when the programme had simply become normal. The results were similar, which suggests the original effect was not a reaction to being studied (T69).

Reactions to receiving *something new* are not unique to experiments. New equipment can lift morale for a while in any setting, so the same concern applies to DiD or RD studies. What is special here is knowing you are being evaluated (T69).

---

# Part E: What does it mean?

---

## 14. How do we read the result? (interpretation and inference)

The trial has finished and you have a coefficient. This is what to say about it.

### 14.1 From coefficient to words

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

### 14.2 Two checks on the output

**A t-test and a regression are the same thing here.** For birth quarter, the regular-class mean is 2.43 and the small-class coefficient is 0.018, with $|t|=0.53$ and $p=0.594$ either way. Some commands subtract in the opposite order, so only the sign flips (Ex02).

**Category codes are not numbers.** Race in STAR is coded 1 to 6. Its average is meaningless, so turn it into a dummy first.

### 14.3 A low $R^2$ is not a problem

$R^2$ says how much of the variation in scores class size explains. Most variation comes from ability and family background, so it is small. Causality comes from the randomisation, not from $R^2$.

### 14.4 Heterogeneous effects

To test whether small classes help disadvantaged pupils more, use an interaction:

$$score_i=\alpha+\beta_1small_i+\gamma free_i+\delta(small_i\times free_i)+\varepsilon_i$$

- $\beta_1$: the small-class effect for pupils **not** eligible for free lunch.
- $\beta_1+\delta$: the effect for eligible pupils.
- $\delta$: the **difference** in effects, which is the test you want.
- $\gamma$: the gap between eligible and other pupils in regular classes. **Not causal.** Free lunch is a marker of disadvantage and does not lower scores.

In STAR the effect was 14.3 for non-eligible and 13.8 for eligible pupils, so $\hat\delta=-0.48$ (SE 4.74). There is no evidence of a difference.

Splitting the sample gives the same two effects but no test of the difference. Never conclude that groups differ because one is significant and the other is not.

### 14.5 All four group means

The interaction model reproduces four averages exactly. Using the Ex02 estimates ($\hat\alpha\approx936$, $\hat\beta_1=14.26$, $\hat\gamma=-39.29$, $\hat\delta=-0.48$):

| | Regular class | Small class | Effect of small class |
|---|---|---|---|
| Not eligible | 936 | 950.3 | +14.3 |
| Eligible for free lunch | 896.7 | 910.5 | +13.8 |
| **Gap** | −39.3 | −39.8 | **−0.5** |

The bottom-right cell is $\hat\delta$: a difference in differences. With a standard error of 4.74, the interval for $\delta$ runs from about −10 to +9 [derived]. So the honest conclusion is not "the effect is identical". It is "we find no evidence of a difference, and could easily have missed one of several points".

### 14.6 When an unplanned subgroup result turns up

In Kenya, free textbooks did not raise scores for the typical pupil, but did for pupils who already did well. Nobody had planned that comparison. It had an obvious explanation, though: the books were in English, which weaker pupils could not read well (T65).

How seriously should you take it? There are two standards:
- **The regulator's.** The US drug regulator ignores subgroup results that weren't specified in advance. It wants a new trial, because with freedom to choose you can always find a group for whom the drug "works".
- **The decision-maker's.** A sensible policymaker might still update their beliefs, if there is a strong prior reason and they trust that the researcher hasn't searched through dozens of groups.

The Toolkit's compromise is to report it, state clearly that it was found afterwards, and treat it as the first step towards a new experiment (T65-66).

### 14.7 Risks of subgroup analysis

1. **False positives.** Cut the data enough ways and something will be significant. Sturm's example is an effect only for children with blue eyes and curly hair.
2. **Low power.** Subgroups are small, so estimates are noisy, and noisy estimates produce extreme values.
3. **Bad controls**, if groups are defined by something the treatment changed.

**Safeguards:** pick a few subgroups with a clear rationale in advance, put them in a pre-analysis plan, and report all of them. An unexpected subgroup result is a **hypothesis for the next experiment**.

### 14.8 Clustering, few clusters and many outcomes

**Cluster at the level of assignment.** If households were randomised, run the regression on individuals and cluster standard errors by household. If data is already collapsed to one row per cluster, clustering adds nothing (Ex04).

**Clustering is not fixed effects.** Fixed effects change the *coefficient* by controlling for group characteristics. Clustering changes only the *standard error* (Ex04).

**Few clusters.** Clustered standard errors are unreliable with few clusters and reject too often. The Toolkit's warning level is about 50 (T61-62). The alternative is **randomisation inference**:

1. Re-draw the treatment assignment at random many times.
2. Estimate a "placebo effect" each time.
3. See where your real estimate falls among them. If it is in the extreme tails, reject $H_0$.

It is valid in any sample size but has less power when the true effect is large. The same logic returns as permutation inference in synthetic control.

**Many outcomes.** Test ten independent true nulls at 5% and there is about a 40% chance of at least one false positive (T63). Options: name primary outcomes in advance, combine related outcomes into an index, or use Bonferroni (multiply each p-value by the number of tests), which is conservative.

**Insignificant is not zero.** It may reflect low power, low take-up, contamination, or a true zero. Look at the confidence interval and the MDE before concluding that something doesn't work.

### 14.9 Randomisation inference: how it works

The logic is unusual and worth understanding. Instead of asking "how much would my estimate vary across samples?", it asks: **"if the treatment did nothing, how often would the luck of the draw alone give a gap this big?"**

If the treatment truly did nothing, each unit's outcome would have been the same whatever its assignment. So you can shuffle the treatment labels, recompute the difference, and see what pure chance produces.

**Example** [invented example]. With 12 districts, 6 of them treated, there are 924 ways to choose the treated ones. Compute the difference in means for all 924. If your real estimate is larger in absolute size than all but 20 of them, the p-value is about 0.02.

- **Strengths:** no large-sample approximation, and it respects clustering automatically if you shuffle whole clusters. The Cambodian health study had only 12 districts and relied on it (T62).
- **Limits:** with very few units, a small p-value is impossible. With 6 units and 3 treated there are only 20 assignments, so the smallest two-sided p-value is $2/20=0.10$ [derived].

### 14.10 Combining outcomes into an index

If a programme might affect maths, reading and science, testing each one separately invites false positives, and may also miss a modest effect that shows up a little in all of them. The Toolkit suggests averaging the standardised effects into one **mean effect** and testing that once (T63).

This answers "did it improve learning overall?". It can't tell you which subject improved. Related outcomes should be grouped into families *before* seeing the results.

**A false inference to avoid.** If maths is significant and reading isn't, you can't conclude that the programme worked for maths but not for reading. You would need to test the difference (T63).

---

## 15. Would it work elsewhere? (external validity)

A credible result for the people studied is not yet a result for the people the policy will reach.

### 15.1 Internal or external validity?

**Internal validity:** the estimate is causal for the people studied. **External validity:** it would hold for other people, places, times, scales or versions of the programme. The first is necessary for the second, but not sufficient (T66).

### 15.2 Start with the population of interest

A sample is unrepresentative only relative to a target. Running a trial on volunteers sounds like a flaw. If the real programme will also be voluntary, volunteers are exactly the right people. If it will be compulsory, they are the wrong ones (L2).

Drug trials show the tension. Firms like to exclude patients with other illnesses, because the drug then looks better. But doctors will prescribe it to patients with other illnesses (Ex01).

### 15.3 General equilibrium effects

This is the specific weakness of experiments (S67). A trial changes things for a few people and leaves the wider system alone. A national programme changes the system.

- **Relative advantage disappears.** A CV workshop may help participants only by putting them ahead of others. Once everyone has a better CV, nobody gains.
- **Inputs run short.** A trial in 200 schools can hire excellent tutors. A national programme cannot.
- **Prices move.** Subsidising something for everyone can push its price up, which a small trial never shows.
- **Institutions respond.** Colombia's voucher lottery measured the effect of winning a voucher *within* a voucher system. It could not show what introducing vouchers does to public schools (T67).

**Remedy:** randomise at a level large enough to contain the effect, such as whole communities. This is impossible when effects are national.

**In more depth.** **Think of it as a spillover that is too big for the experiment to contain** (T68). In a small trial, the effect on everyone else is spread so thinly that you can't see it. At national scale it is the main event.

**It can bias the trial's message in a predictable direction.** Suppose vouchers harm the pupils left behind in public schools, because the best classmates leave. The trial compares voucher winners with losers. If losers are hurt, the gap *widens*, and vouchers look **better** the more damage they do (T67-68). The opposite is also possible: competition may push public schools to improve, which would narrow the gap and make vouchers look worse than they are.

**How to capture it.** Randomise at the level of a whole market. If entire towns either get vouchers or don't, and most children go to school within their town, comparing towns includes the effects on children who stayed behind. If the effect runs through national wages or world prices, no experiment can capture it, and you need a model or a different method.

**A quick checklist for scaling up:**
- Does the gain come from *beating others* (jobs, university places, contracts)?
- Does the programme need something *scarce* (good teachers, land, capital)?
- Will it move a *price*?
- Will other institutions *change what they do*?

If the answer to all four is no, scaling is mainly a question of quality.

### 15.4 Other threats

- **Gold plating.** Pilots are run with unusual care by the best staff, and quality falls at scale (T70). Use representative staff and record how well the programme was delivered.
- **Convenience samples.** Sites are almost never chosen at random (T71).
- **Specific versions.** A slightly different programme may work differently.

### 15.5 Different results are not contradictory

Two perfect experiments can disagree. Since ITT = take-up × effect on takers, a programme can have a bigger ITT in one place because more people take it up, or because it does more for those who do.

**Course example.** Balsakhi was tested in Mumbai and Vadodara with similar results, except in language, where Mumbai's effects were much smaller. Over 80% of Mumbai's pupils had already mastered the skills being taught (T72). The difference is informative and does not suggest bias.

### 15.6 How to generalise: replication and theory

**Replicate** in different settings. If something works in France, the Netherlands, Italy and Japan, it probably works in a fifth country (L4). But you can't test every context, so you also need **theory** about *why* it works to predict where it will (T71-73).

**Replication.** Conditional cash transfers began with PROGRESA in Mexico and were then tested in several other countries. They generally worked there too (T73). That is much stronger evidence than any single trial.

**Variation that teaches you why.** In Ecuador, a transfer that was *not* formally conditional on schooling still raised enrolment, but mainly among families who mistakenly **believed** it was conditional (T73). That tells you the condition matters, not just the cash. A single evaluation of one version could never have shown this.

**Trials plus models.** Researchers can combine experimental variation with an economic model to predict the effect of versions that were never tested, such as a transfer that rises faster with age (T73). The cost is extra assumptions, and the benefit is that you can ask "what if?". This is the bridge to [[PP419_T7_Calibration]].

**An implementation checklist.** Who delivered it, and could an ordinary agency do the same? How closely was it supervised? Were sites chosen because they were keen? Which parts of the package could be dropped or changed?

### 15.7 "Experiments are plumbing"

The criticism: experiments show *what* works, not *why*. It is fair for a single treatment compared with nothing. It is less fair in general, because well-designed arms can isolate mechanisms. And knowing that a programme works is valuable even before you know why.

---

## 16. Can you put it all together? (a full case: bus passes)

One policy, taken through every stage above.

*An invented example, to show how the pieces fit together.*

**The policy.** A city considers giving unemployed residents a free bus pass for six months, hoping they can search further afield and find work.

**Question and estimand.** The city controls the offer, so the ITT on employment is the headline. The TOT, the effect of *using* the pass, tells you whether travel costs really hold people back.

**Design.** 4,000 people apply for 2,000 passes. A lottery is fair and gives a control group that also wants a pass.

**Level.** Individual. Passes carry a photo, so they are hard to share. The remaining worry is that both groups compete for the same jobs.

**Baseline.** Age, qualifications, months unemployed, distance to the nearest job centre. Use it to check balance and to look at dropouts. Plan one subgroup in advance: people living far from job centres, who should gain most if the theory is right.

**Power.** Suppose 40% of controls find work, so the variance of the outcome is about $0.4\times0.6=0.24$. With 4,000 people split equally:

$$MDE=2.8\times\sqrt{4\times\frac{0.24}{4{,}000}}\approx0.043$$

The trial can detect an effect of about 4.3 percentage points. If only 70% use their pass, that corresponds to an effect on users of about 6.2 points.

**Results.** Suppose 45% of winners and 40% of losers find work. 70% of winners use the pass, and 10% of losers buy a similar one themselves.

- **ITT:** 5 percentage points. Being offered a pass raises employment from 40% to 45%, or by an eighth.
- **IV:** $5/(0.70-0.10)=8.3$ points, for compliers.
- **Not the TOT:** some losers bought passes. These always-takers may be people who were always going to travel.

**Is exclusion plausible?** The pass is worth money. Someone who sells it, or who feels encouraged by winning, may gain without travelling. This is likely to be small, but it would push the IV estimate up.

**Attrition.** Losers have less reason to answer calls. If losers who found work are too busy to respond, control employment looks too low and the effect is **overstated**. Using employment tax records would solve this, because nobody needs to reply.

**Spillovers.** If winners take jobs that losers would have had, control employment falls and the effect is **overstated**. This is the most serious threat. It also means that citywide, total employment might not rise at all.

**External validity.** Applicants are keener than the average jobseeker, which is fine for a voluntary scheme. The bigger issue is scale: with everyone holding a pass, nobody gains an advantage in the queue for jobs. Buses may also fill up.

**Improvement.** Randomise across separate towns, or vary the share of jobseekers with passes across areas. If controls do worse where more people have passes, that is displacement.

**Verdict.** A credible estimate of what a pass does for an individual applicant. Weak evidence on what a citywide scheme would do to unemployment.

---

# Reference

---

## 17. Summary

For revision, once the sections above make sense.

### 17.1 Summary table

| Threat | Mechanism | ITT? | IV? | Evidence to look at | What that can't show | Fix |
|---|---|---|---|---|---|---|
| Failed randomisation | Tampering or error | Biased | Biased | Balance table | Unobserved imbalance | Better implementation; re-randomise |
| Low power | $N$ too small | Unbiased, imprecise | Unbiased, imprecise | MDE | Whether the true effect is zero | More units, more clusters, baseline controls |
| Imperfect compliance | Voluntary take-up | Valid for the offer | Needed for the effect of treatment | First stage | Exclusion | Report ITT; use IV with care |
| Offer affects non-takers | Exclusion fails | Valid | Biased | Institutional knowledge | Not testable | Report ITT only |
| Always-takers | Controls get treated | Valid, diluted | LATE, not TOT | Take-up in control | Their treatment effect | Say LATE |
| Non-random attrition | Leavers differ | Biased | Biased | Rates by arm; baseline of leavers | Unobserved differences | Tracking; bounds |
| Spillovers to controls | SUTVA fails | Biased | Biased | Distance, contact, exposure | Often invisible | Higher level of assignment |
| Hawthorne / John Henry | Reaction to the study | Biased | Biased | Long-run follow-up | Size in most studies | Blinding; attention arm |
| General equilibrium | Scale changes the system | Valid for the trial | Valid for the trial | Theory, market size | Effects at national scale | Larger units of assignment |

### 17.2 How to diagnose any problem

For any complication, work through the same questions in order:

1. **Does it break the comparison between the assigned groups?** If so, even the ITT is biased: spillovers to controls, non-random attrition, failed randomisation.
2. **If not, does it break the link from offer to treatment to outcome?** If so, the ITT is fine and IV isn't: effects on non-takers.
3. **If not, does it change who you learn about?** Always-takers turn TOT into LATE; volunteers limit the population.
4. **If not, is it simply part of the policy's effect?** Then it is not a flaw at all: people using the treatment badly, or responding by changing other behaviour.
5. **Is it only about precision?** Random attrition, low take-up, few clusters.

Then give the direction, the size relative to the effect, and a remedy.

### 17.3 Common confusions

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

## 18. Key papers

**Project STAR (Krueger 1999).** *Do smaller classes raise achievement?* Tennessee pupils were randomly assigned to small classes (about 15), regular classes (about 22) or regular classes with an aide. Small classes raised kindergarten scores by about 0.19 SD in our class replication. In Table I, the aide group's average percentile score (50.0) was almost identical to the regular group's (49.9). *Convincing because* of clean kindergarten assignment and good balance. *Weaker on* later grades, where children switched classes and left.

**Balsakhi (Banerjee, Duflo, Cole & Linden 2007).** *Does remedial tutoring help pupils who have fallen behind?* Randomised within schools, by grade, in two Indian cities. *Used for:* within-group design, spillovers, and why IV fails when non-takers benefit.

**Deworming (Miguel & Kremer 2004).** *What does school-based deworming do for health and attendance?* Randomised phase-in across 75 Kenyan schools. Health and participation improved, with large externalities. *Used for:* phase-in, spillovers, and choosing the level of randomisation.

**Duflo & Saez (2003).** *Do information sessions raise pension saving?* Encouragement with incentives, randomised by department and then by person. Attendance was 19% with the letter against 6% without (T49). *Used for:* encouragement, and designs that measure spillovers.

**SEED (Ashraf, Karlan & Yin 2006).** *Does a commitment savings product raise saving?* About 1,700 former clients of a Philippine bank: half were offered the product, a quarter got marketing only, and a quarter were pure controls (T23, T69). *Used for:* separating a mechanism from an attention effect. Check the paper for its estimates.

**Colombia vouchers (Angrist, Bettinger, Kremer and co-authors).** *Do private school vouchers help?* Lottery among applicants. Winners were more likely to take the college entrance exam, which complicates comparing scores (T60). *Used for:* oversubscription, attrition bounds, general equilibrium.

**PROGRESA (Mexico).** *Do cash grants tied to schooling and health visits work?* The budget couldn't reach all 50,000 eligible communities at once, so the government began with 506, half of them randomly chosen to receive the programme first (T20). *Used for:* turning a budget constraint into a phase-in; testing a bundle; replication elsewhere. *Possible weakness:* control communities may have anticipated the programme (T26).

**Cambodia health contracting (Bloom and co-authors 2006).** *Does contracting health services to NGOs improve them?* Randomised across 12 districts. *Used for:* why you must follow everyone as assigned, and why few clusters call for randomisation inference (T50, T62).

**Duflo, Glennerster & Kremer (2007), the Toolkit.** The essential reading, which the lectures follow closely. Prioritise sections 3 (designs), 4 (power), 6 (compliance, externalities, attrition) and 8 (external validity).

---

## 19. Glossary

| Term | Meaning |
|---|---|
| Always-taker | Takes the treatment whether or not offered |
| Attrition | Failure to observe someone's outcome |
| Balance | Similarity of treatment and control on baseline variables |
| Bad control | A control variable the treatment could have changed |
| Complier | Takes the treatment only if offered |
| Contamination | Controls being affected by, or receiving, the treatment |
| Counterfactual | What would have happened without the treatment |
| Defier | Takes the treatment only if *not* offered |
| Design effect | Standard error with group assignment ÷ standard error with individual assignment |
| Exclusion restriction | The offer affects the outcome only through the treatment |
| First stage | The effect of the offer on take-up |
| General equilibrium effect | A change in prices, wages or behaviour that appears only at scale |
| Gold plating | Running a pilot with unrealistic care and resources |
| Intracluster correlation $\rho$ | Share of unexplained variation common to a cluster |
| MDE | Smallest true effect detected with the chosen power |
| Monotonicity | No defiers |
| Never-taker | Never takes the treatment |
| Pre-analysis plan | Outcomes, subgroups and controls declared before seeing results |
| Power $\kappa$ | Probability of rejecting $H_0$ when it is false |
| Reduced form | The effect of the offer on the outcome; in an experiment, the ITT |
| Saturation | Share of a group that is treated |
| Stratification | Randomising separately within groups |
| SUTVA | One person's outcome doesn't depend on another's treatment |
| Wald estimator | ITT ÷ difference in take-up |

---

## 20. Active recall

Cover the notes and answer aloud. The answers are in the section named.

**1. Why compare fails.** Define ATE and TOT in one sentence each. Explain why selection bias can't be measured. Give a case where TOT < ATE.

**2. How a lottery fixes it.** Why is randomisation better than a long list of controls? What does "in expectation" mean here? Which type of validity does random sampling support?

**3. Designs.** In a phase-in, when does the experiment end? Where is the control group in balsakhi? Which design best handles control-group attrition, and which is worst for it?

**4. People or groups.** Give three reasons to randomise by school rather than pupil, and the single main reason not to.

**5. Baseline.** Name the four uses of baseline data. You find 6 significant differences in 100 tests: what do you conclude? Why might controls make estimates *less* precise?

**6. Luck.** Why is the estimate noisy, and what shrinks the noise?

**7. Smallest effect.** What are the two kinds of error? Draw the two curves and shade power. What does doubling $N$ do to the MDE?

**8. How many people.** Name the five inputs. Why does randomising by school cost so much?

**9. The offer.** Why is dropping non-compliers wrong? Define the ITT. What does it estimate?

**10. The treatment.** Define the LATE. What does 50% take-up do to the sample you need? Explain dividing by take-up using the "10 and 20" example. Which assumption does randomisation *not* secure? When is LATE = TOT?

**11. Attrition.** Distinguish attrition from non-compliance. Give a story where equal dropout rates still cause bias. What is the first response to attrition?

**12. Spillovers.** Sort these into Case A or Case B: a treated farmer teaches a control farmer; pupils not chosen for tutoring enjoy a quieter classroom. What happens to ITT and IV in each?

**13. Reactions.** Which group does each effect concern? Why is blinding rarely possible in policy experiments?

**14. Reading the result.** Interpret 13.9 in three ways. In the interaction model, which coefficient tests heterogeneity? Why isn't $\gamma$ causal? At what level do you cluster? What does randomisation inference do? List three explanations for an insignificant ITT.

**15. Elsewhere.** Give two reasons an effect could vanish at scale. When are volunteers the right sample? Why can two unbiased trials disagree?

**16. Bus passes.** In the bus pass case, give the ITT, the IV estimate and the most serious threat.

---

## 21. Self-test *(practice, not past-paper questions)*

> [!question]- 1. A job-training offer raises employment by 3 percentage points. Take-up is 40% in treatment and 10% in control. What are the ITT and the IV estimate, and whose effect is the IV estimate?
> ITT = 3 points, the effect of the offer. IV = 3 / (0.40 − 0.10) = 10 points, the effect on **compliers**: people who train only because they were offered it. It is not the TOT, because 10% of controls train anyway. It requires that the offer doesn't change outcomes for people who don't attend.

> [!question]- 2. You planned for $N=800$ with full compliance. You now expect 50% take-up and none in control. What $N$ keeps the same MDE for the effect of treatment?
> 3,200. Halving take-up doubles the MDE, and undoing a doubling takes four times the sample. In general, multiply $N$ by $1/(c-s)^2$.

> [!question]- 3. A text-message campaign reminds parents about vaccinations, and treated parents tell neighbours who are controls. Which way are the ITT and IV biased, and how would you redesign the trial?
> Helpful spillovers raise the control mean, so the ITT is understated, and IV with it. Randomise by neighbourhood or village and cluster there, accepting lower power. To measure the spillover, vary the share of parents treated across neighbourhoods.

> [!question]- 4. A phase-in trial of rural electricity connects wave 2 after four months. Give two distinct reasons it might find no effect even if electricity works.
> Too little time: benefits need appliances, businesses or study hours to build up, and the control group disappears after four months. Anticipation: wave-2 households buy appliances or start small businesses early because they know a connection is coming, so the controls look better than they would have and the effect is understated.

> [!question]- 5. "Our trial had 30 schools, balanced baselines and an insignificant result, so the programme doesn't work." Give your three strongest objections.
> Power: 30 clusters is few, so ask for the MDE. Take-up: a small ITT can hide a large effect on a few takers. Contamination or attrition: spillovers or differential dropout can shrink the gap, and balanced baselines rule out neither.
