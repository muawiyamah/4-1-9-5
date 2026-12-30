# PP419 Topic 1: Causal Inference

> **How this note is organised**
> - **Part A (sections 1–10)** is notes only. There are no questions in it. Read it straight through: each section title is a question, and each section ends by raising the next one.
> - **Part B (sections 11–13)** is reference: formulas, confusions, exam technique and common slips.
> - **Part C (sections 14–16)** is active recall. Leave it until you have read the matching section in Part A.
>
> **Sources:** Topic 1 slides ("s."), Lecture 1, Exercise 1 and its solution, Topic 2 slides ("T2 s."), class notes 2, 4, 5 and 9, exam advice.
> **Labels:** [PP455] = from PP455. [outside] = not in the PP419 materials. [practice] = numbers or examples invented for this note.
---

## 0. The big picture

Public policy asks "does this work?" That is a question about **cause**, not prediction. Would this person have found a job anyway? Would crime have fallen without the cameras? The course is about answering such questions with data. Forecasting is a different job, and section 10 compares the two.

The whole topic follows one chain of reasoning:

1. **A causal effect compares two versions of the same person:** one with the policy and one without. We only ever see one. (Section 1)
2. **So we borrow** other people's outcomes to stand in for the missing version. That goes wrong when the stand-ins are different to begin with. (Section 2)
3. **Controlling for differences** helps only partly, and can make things worse. (Section 3)
4. **Effects differ between people,** so "the effect" is always an average over *somebody*. (Section 4)
5. **People can refuse an offer,** or get the treatment without one. That gives the ITT and the LATE. (Sections 5 and 6)
6. **Then ask** which effect you have, what else could be wrong, and whether it travels. (Sections 7 to 9)

One example runs through the note: the **CV-writing workshop** for unemployed people, which is the lecture's own. A **freediving course** appears as a short contrast, because it goes the opposite way.

---

# Part A. Notes

---

## 1. What would have happened otherwise? (potential outcomes)

> **In one line:** a causal effect is the gap between one person's outcomes with and without treatment, and we only see one of them.

### 1.1 What counts as a treatment?

The word "treatment" comes from medicine. In this course it means any intervention: a drug, a training course, a law, a bus lane. To keep things simple we use yes-or-no treatments (s.9). Real treatments often come in amounts, such as how many hours of tutoring, but the logic is the same.

We write $D_i$ for whether person $i$ **received** the treatment:

- $D_i = 1$: received it.
- $D_i = 0$: did not.

### 1.2 What are the two outcomes?

Think of one person at one moment, and imagine two versions of what happens next (s.10).

- $Y_{1i}$ is their outcome **with** the treatment.
- $Y_{0i}$ is their outcome **without** it.

These are called **potential outcomes**. Three things about them matter a great deal:

1. **Everybody has both.** A person who took the course has a $Y_0$, and a person who did not has a $Y_1$.
2. **The subscript describes the version, not the person.** $Y_1$ does not mean "treated people". It means "the outcome with treatment", for anyone.
3. **Treatment decides which one we see.** It does not create the other or delete it.

The causal effect on person $i$ is the gap between their own two outcomes:

$$\Delta_i = Y_{1i} - Y_{0i}$$

This note calls $\Delta_i$ the **gain**. A causal effect compares a person with *themselves*.

### 1.3 What does this look like for four people?

A workshop helps unemployed people rewrite their CVs. Anyone may sign up. The outcome is job interviews per month. [practice]

| Person | Interviews without it ($Y_0$) | Interviews with it ($Y_1$) | Gain ($\Delta$) | Signs up? |
|---|---|---|---|---|
| **Amina** | 8 | 9 | 1 | Yes ($D=1$) |
| **Ben** | 6 | 8 | 2 | Yes ($D=1$) |
| **Chen** | 3 | 8 | 5 | No ($D=0$) |
| **Dara** | 1 | 5 | 4 | No ($D=0$) |

This is the complete picture. Nobody in real life ever has it. We use it to define things precisely, and then ask how much can be recovered from what is actually visible.

### 1.4 Does everyone gain the same?

Amina gains 1 interview a month and Chen gains 5 from the same workshop. This is normal. A training programme might shorten one person's job search by six months, do nothing for another, and even lengthen a third person's. The lecture's comparison is going to the cinema: everyone sees the same film, and some love it while others hate it.

The name for this is **treatment effect heterogeneity**. If everyone had the same $\Delta_i$, most of this topic would be unnecessary, because every average would give the same number. All the differences between ATE, TOT and LATE come from heterogeneity.

### 1.5 Why can't we see one person's effect?

For any one person, we cannot see $Y_{1i}$ and $Y_{0i}$ at the same time (s.11). I can see your income with an LSE degree or without one, never both. So $\Delta_i$ can **never** be observed for any individual.

Here is what the researcher actually sees in the workshop:

| | Without workshop | With workshop | Gain |
|---|---|---|---|
| **Amina** | ? | 9 | ? |
| **Ben** | ? | 8 | ? |
| **Chen** | 3 | ? | ? |
| **Dara** | 1 | ? | ? |

This is not a problem of poor data. A bigger survey or better instruments would not fill in the question marks. The missing outcomes did not happen.

### 1.6 So what is the counterfactual?

The missing version is called the **counterfactual**: what would have happened otherwise. It can feel like a ghost, so it helps to be clear about its status.

- **It is well defined.** "How many interviews would Amina have had without the workshop?" is a precise question with a definite answer.
- **It is unobserved.** Nobody can look the answer up.
- **It can be estimated for a group.** We cannot recover Amina's missing number, but we can estimate the *average* missing number for those who attended if we find suitable people to stand in for them.

A counterfactual is therefore a question we can state exactly and answer only indirectly. The quality of an empirical study comes down to how convincing that indirect answer is.

### 1.7 How does one line capture the problem? [PP455]

The outcome we record can be written in one line:

$$Y_i = D_i\,Y_{1i} + (1-D_i)\,Y_{0i}$$

This looks technical but works like a light switch. $D_i$ is either 1 or 0, so one of the two terms is always multiplied by zero and disappears.

- If $D_i = 1$: $\;Y_i = 1\times Y_{1i} + 0\times Y_{0i} = Y_{1i}$. We see the *with* outcome.
- If $D_i = 0$: $\;Y_i = 0\times Y_{1i} + 1\times Y_{0i} = Y_{0i}$. We see the *without* outcome.

It is the fundamental problem written as an equation: both outcomes are on the right, and only one survives.

### 1.8 Why not compare before and after?

A natural idea is to compare the same person before and after treatment. The trouble is that other things change over time as well.

You before the MPA are not the same as you today *without* the MPA. In those two years you would have aged, gained experience and faced a different job market anyway. The "before" outcome tells us about the past. The counterfactual is about the present in a world where one thing was different.

### 1.9 What can we do instead?

Since individual effects are out of reach, we compare **averages of groups**: the people who received the treatment against people who did not. If we could flick treatment on and off for the same person like a light switch, none of this would be needed.

This works only if the untreated group is a good **stand-in**, meaning that its average outcome equals what the treated group *would have had* without treatment.

For Amina and Ben, a perfect stand-in would be a group that gets 7 interviews a month without the workshop, which is their own average without it. Chen and Dara are a poor stand-in, because they get only 2.

Finding a credible stand-in is, in Prof. Sturm's words, most of what the rest of the term is about. The standard name for the stand-in is the **control group**.

> **A sentence for the exam** [practice]: "The causal effect for one person is $Y_{1i}-Y_{0i}$, which is never observed, so we estimate averages using a comparison group."

**Next:** the obvious comparison group is the people who did not take part. Why not use them?

---

## 2. Why not just compare those who got it with those who didn't? (selection bias)

> **In one line:** the two groups may have differed even without the treatment.

### 2.1 Were the groups different anyway?

The obvious way to evaluate a programme is to compare people who took part with people who did not. In the workshop, Amina and Ben average 8.5 interviews a month and Chen and Dara average 2. The workshop appears to add 6.5.

But its true average effect on the two who took it is only 1.5. That is the **effect on those who took it**, called *treatment on the treated*, or **TOT**. They would have done far better than Chen and Dara with or without it. The comparison mixes up two things: what the workshop did, and how different the two groups were in the first place.

**Selection bias is the second of these.** It is the gap in outcomes that would have existed between participants and non-participants *even if nobody had been treated*.

### 2.2 Which way does that push the estimate?

You cannot measure the bias, but you can usually work out its direction. It takes one question:

> **Without the programme, would the participants' outcome have been higher or lower than the non-participants'?**

| Their outcome would have been... | Bias | Naive comparison, as a number |
|---|---|---|
| **Higher** | Positive | Above the TOT |
| **Lower** | Negative | Below the TOT |

Then ask whether a higher number is good news. For interviews it is, so positive bias flatters the programme. For a death rate it is not, so positive bias makes the programme look worse.

**Worked examples** [practice, except where stated]

| Setting | Who takes part? | Without it they would do... | Bias |
|---|---|---|---|
| CV workshop (lecture) | Energetic people who do everything | Better | Positive |
| Gym discount, outcome fitness | People who already exercise | Better | Positive |
| Business training, outcome profits | Owners of firms already growing | Better | Positive |
| Extra tutoring, outcome test scores | Pupils who are behind | Worse | Negative |
| Debt coaching, outcome savings | Households deepest in debt | Worse | Negative |
| Freediving course for beginners, outcome depth | Beginners | Worse | Negative |

In the last three, a naive comparison might suggest that the programme does harm even if it works well.

**The PP455 hospital example.** The outcome is the death rate. People in hospital would have had a *higher* death rate anyway, because they are ill. The bias is positive, and it makes hospitals look worse. State the outcome before you state the sign.

### 2.3 Why say "without", and not "before"?

Selection bias compares how the two groups would have done **without the treatment, at the time the outcome is measured**. It is not simply a gap *before* the programme.

The two are related. If participants were already behind beforehand, that is good evidence that they would have been behind afterwards too. But the definition is about the counterfactual, and an exam answer should say "without the programme".

### 2.4 How do I write this in symbols?

So far in words. The next four subsections say the same thing in notation.

| Symbol | Say it as | Meaning |
|---|---|---|
| $i$ | "i" | One particular person |
| $D_i$ | "D i" | Did $i$ **receive** the treatment? 1 = yes, 0 = no |
| $Y_{1i}$ | "Y one i" | $i$'s outcome **with** treatment |
| $Y_{0i}$ | "Y zero i" | $i$'s outcome **without** treatment |
| $\Delta_i$ | "delta i" | $i$'s gain, $Y_{1i}-Y_{0i}$ |
| $E[\;\cdot\;]$ | "the expected value of" | The average of whatever is inside |
| $\mid$ | "given" or "among" | Restricts the average to a group |

**Reading an expression in two steps.**

Take $E[Y_{0i}\mid D_i=1]$.

1. **Before the bar: which outcome?** $Y_0$, so the outcome *without* the workshop.
2. **After the bar: which people?** $D=1$, so the people who *took* the workshop.

Put together: **the average outcome without the workshop, among the people who took it.** In more natural English: how many interviews the attendees *would have* had without it.

The two parts answer separate questions, and they do not have to match. When they do not match, as here, the expression describes something that never happened. That is a counterfactual.

### 2.5 Which of the four averages can we see?

There are two outcomes and two groups, so there are exactly four averages.

| | $Y_0$: without | $Y_1$: with |
|---|---|---|
| **$D=1$: took it** (Amina, Ben) | $E[Y_0\mid D=1] = 7$ **hidden** | $E[Y_1\mid D=1] = 8.5$ seen |
| **$D=0$: did not** (Chen, Dara) | $E[Y_0\mid D=0] = 2$ seen | $E[Y_1\mid D=0] = 6.5$ **hidden** |

In words:

| Cell | Sentence | Seen? |
|---|---|---|
| $E[Y_1\mid D=1]$ | What the takers got with the workshop | Yes |
| $E[Y_0\mid D=0]$ | What the non-takers got without it | Yes |
| $E[Y_0\mid D=1]$ | What the takers **would have** got without it | No |
| $E[Y_1\mid D=0]$ | What the non-takers **would have** got with it | No |

**The rule for seen and hidden:** a cell is seen when the outcome matches what the group actually did ($Y_1$ with $D=1$, or $Y_0$ with $D=0$). If they do not match, it is a counterfactual.

**The phrase to use for hidden cells is "would have".** It signals that you are describing the same people in a different situation, not a different group of people.

### 2.6 Which move gives which quantity?

Every important quantity in this topic is one cell minus another. Which direction you move tells you what kind of quantity it is.

**Along a row: same people, two situations.** This is an effect.

- Top row: $8.5 - 7 = 1.5$. The effect on those who took it (**TOT**, as in 2.1).
- Bottom row: $6.5 - 2 = 4.5$. The effect on those who did not. Section 4 gives it a name.

**Down the left column: different people, same situation.** This is a starting gap.

- $7 - 2 = 5$. How the two groups differ without any workshop (**selection bias**).

**Along the diagonal: different people *and* different situations.** This is the comparison the data allow.

- $8.5 - 2 = 6.5$. Takers with the workshop minus non-takers without it (**the naive comparison**).

The diagonal mixes a row move with a column move. You can get from 8.5 to 2 by going through 7:

$$\underbrace{8.5 - 2}_{6.5} = \underbrace{(8.5 - 7)}_{\text{row: } +1.5} + \underbrace{(7 - 2)}_{\text{column: } +5}$$

That single line is the central result of the topic. Section 2.7 writes it in general form.

### 2.7 How does the naive comparison split in two?

**Step 1. Write down the naive comparison (s.23).**

$$E[Y_{1i}\mid D_i=1] - E[Y_{0i}\mid D_i=0]$$

This is the diagonal of the four-cell table: takers with, minus non-takers without. Both terms are seen.

**Step 2. Subtract and add the missing cell.** That is $E[Y_{0i}\mid D_i=1]$, what the takers would have had without treatment. Subtracting something and adding it back changes nothing, just as $5 = 5 - 2 + 2$.

$$E[Y_{1i}\mid D_i=1] \;-\; E[Y_{0i}\mid D_i=1] \;+\; E[Y_{0i}\mid D_i=1] \;-\; E[Y_{0i}\mid D_i=0]$$

You might object that this number is invisible. It is, but it is well defined, and that is enough for algebra.

**Step 3. Group the terms in pairs.**

$$\underbrace{E[Y_{1i}\mid D_i=1]-E[Y_{0i}\mid D_i=1]}_{\textbf{TOT}\text{ (a row: same people)}} + \underbrace{E[Y_{0i}\mid D_i=1]-E[Y_{0i}\mid D_i=0]}_{\textbf{selection bias}\text{ (a column: same situation)}}$$

**With numbers:** $(8.5-7) + (7-2) = 1.5 + 5 = 6.5$.

$$\boxed{\;\text{Naive comparison} = TOT + \text{selection bias}\;}$$

### 2.8 Why can't we measure the bias and subtract it?

Selection bias is one cell minus another:

- $E[Y_0\mid D=0]$ is seen. It is just the average outcome of non-participants.
- $E[Y_0\mid D=1]$ is hidden. It is the participants' counterfactual.

With one half missing, no amount of data will give you the size of the bias, so you cannot estimate it and subtract it afterwards. As the exercise solution puts it, you have to rely on your *empirical strategy* to remove it. The lecture states the goal of the whole course in the same terms: make that second term zero.

### 2.9 How does randomising fix it?

If a coin decides who is treated, treatment is unrelated to anything about a person, including how they would have done without it. So on average (T2 s.7):

$$E[Y_{0i}\mid D_i=1] = E[Y_{0i}\mid D_i=0]$$

The left column of the four-cell table now holds the same number twice, so selection bias is zero. The control group has become a perfect stand-in, on average.

Random assignment with full compliance balances gains as well. The treated are then a random slice of the population, so the effect on those who took it equals the effect on everyone (section 4).

Two limits:

- **It holds on average.** In a small study the groups can still differ by chance.
- **It applies to whatever was randomised.** If only the *offer* was random, only the comparison between offered and not offered is protected.

> **A sentence for the exam** [practice]: "Participants' outcomes without the programme would have been higher than non-participants', so selection bias is positive and the naive comparison exceeds the TOT."

**Next:** if the groups differ, can we just control for the differences?

---

## 3. Can't we just control for the differences? (omitted variables and bad controls)

> **In one line:** only for differences you can measure, and only with variables the treatment has not changed.

### 3.1 What is a confounder?

A school wants to know whether its breakfast club raises test scores. Mostly children from poorer homes attend. [practice]

Family income does two things. It affects **who joins** the club, and it affects **test scores** whether or not a child joins. So a raw comparison of members with non-members mixes the effect of breakfast with the effect of income, and makes the club look worse than it is.

A variable like this is a **confounder**: it affects both the treatment and the outcome. It needs **both** links. Something that affects scores but has nothing to do with who joins does no harm.

### 3.2 What does controlling for it do?

Controlling for family income means comparing members and non-members **from homes with the same income**. Whatever gap is left can't be due to income.

It deals only with what you control for. If members also differ in something you did not measure, such as how much help they get at home, that part of the bias stays.

### 3.3 When does controlling backfire?

Suppose breakfast helps children **concentrate**, and concentration raises scores. If you also control for concentration, you compare members and non-members who concentrate equally well. You have removed part of the very effect you wanted to measure. Concentration is a **bad control**. [practice]

If confounders cause bias, why not control for everything? The lecture calls this the **kitchen-sink regression**: throw everything in and hope. It is an obvious strategy, and sometimes the only one available, but it has two problems (s.25).

**Problem 1: lost precision.** Each control uses up degrees of freedom. With 1,000 observations and 300 controls, you have little more than three observations per parameter, and everything becomes noisy. With millions of observations it hardly matters. This costs precision and does not cause bias.

**Problem 2: bad controls.** Some controls make the estimate *more* biased. These are, as the lecture has it, like sharks in the water: harder to spot and more dangerous.

**What makes a control bad.** A **bad control** is a variable that is plausibly **on the causal path** from the treatment to the outcome (s.26).

If education raises wages by getting people into better-paid sectors, then sector is a step on the path:

$$\text{education} \longrightarrow \text{sector} \longrightarrow \text{wages}$$

Controlling for a variable means comparing people who have the *same* value of it. Controlling for sector therefore compares educated and less educated people *within the same sector*. That removes exactly the part of the effect that works by changing sector.

**The broader rule.** Treat **anything the treatment could have changed** as a suspect, as the Topic 2 notes do. The causal path is the standard case. But a variable changed by the treatment can bias the estimate even if it does not affect the outcome, if something unobserved drives both that variable and the outcome. [outside]

**The same trap with numbers.** [practice] Suppose degrees were handed out at random, so there is no other bias. Everyone in retail earns 20k and everyone in finance earns 50k.

| | In retail | In finance | Average wage |
|---|---|---|---|
| **No degree** | 90% | 10% | $0.9\times20+0.1\times50 = 23$k |
| **Degree** | 40% | 60% | $0.4\times20+0.6\times50 = 38$k |

**Without controlling for sector:** a degree raises wages by $38-23 = 15$k. This is correct.

**Controlling for sector:** within retail, both groups earn 20k. Within finance, both earn 50k. The estimated effect of a degree is **zero**.

The second regression concludes that education is useless, because it was told to ignore the way education works. In the lecture's version, you end up comparing a barista with ten years of education to a barista with one, finding they earn the same, and concluding that education does nothing.

Another way to see it is that the *question* has changed. You wanted the effect of education on wages. You are now estimating its effect on wages *within a sector*, which is rarely what policy needs.

### 3.4 How do I tell a good control from a bad one?

```text
   Confounder: control for it         On the path: do not

          Z                             X  →  Z  →  Y
        ↙   ↘
       X  →  Y
```

In both pictures $X$ and $Z$ are correlated, and $Z$ is correlated with $Y$. The data look the same. What differs is *why*.

- **Confounder:** $Z$ causes $X$ and $Z$ causes $Y$. Leaving it out creates omitted variable bias (3.8).
- **On the path:** $X$ causes $Z$ and $Z$ causes $Y$. Putting it in removes part of the effect.

**Two questions to ask.**

1. **What bias would it remove?** Does $Z$ affect $Y$, and is it related to $X$ for some reason *other than* $X$ causing it?
2. **Could $X$ change $Z$?** If it could, be suspicious, and most of all if $Z$ then changes $Y$.

| Q1: removes bias? | Q2: could $X$ change it? | Verdict |
|---|---|---|
| Yes | No | Good control |
| No | Yes | Bad control |
| Yes | Yes | A real dilemma. Leaving it out and putting it in both cause bias. Say so |
| No | No | Pointless. It costs some precision |

**A helpful rule about timing.** Something fixed *before* the treatment cannot have been changed by it, so it cannot be on the path. Age, sex, place of birth and anything measured at baseline are safe from this problem. Anything measured *after* the treatment needs a careful look.

### 3.5 What would that look like in a question? (Exercise 1, Q6)

A three-week maths summer camp. You regress pupils' exam scores on their teacher's years of **experience**. Should you control for the following?

**(a) The share of girls in the group: good control.**
- *Bias removed:* girls tend to score higher on most tests. If experienced teachers happened to have more girls, leaving this out would push the estimate up.
- *On the path?* Hard to see how. Experience does not change who is in the group.
- *A subtlety from the solution:* experienced teachers might be *especially good with girls*. That is a difference in effects between subgroups. It is not a step on the causal path, so it does not make this a bad control.

**(b) Average days missed: ambiguous.**
- *Bias removed:* disadvantaged pupils may miss more days and score lower. If they are unevenly spread across teachers, leaving this out causes bias.
- *On the path?* Quite possibly. An inspiring, experienced teacher may be the *reason* pupils turn up.
- *Verdict:* both concerns are real. State both.

**(c) Office hours held after class: bad control.**
- *Bias removed:* unclear what it would be.
- *On the path?* Very plausibly. Extra help is one of the ways experienced teachers raise scores. It works as a proxy for effort.

The exercise solution finishes by saying it is a **matter of judgement**, depending on how likely it is that the variable lies on the path. A good answer shows the reasoning in both directions and then commits.

### 3.6 Is a bad control the same as multicollinearity?

A student asked about this in the lecture, and the answer was that it is a completely different idea.

| | Multicollinearity | Bad control |
|---|---|---|
| **What it is** | Two regressors are highly correlated, so their effects are hard to separate | A regressor the treatment could have changed, usually a step on the causal path |
| **Consequence** | Imprecise estimates | Biased estimates |
| **Can you see it in the data?** | Yes, look at the correlation | No, it needs judgement |
| **Does more data help?** | Yes | No |

So a high correlation between $X$ and $Z$ does **not** by itself make $Z$ a bad control. In the lecture's counter-example, an experiment assigns two treatments at random but, through poor design, in a highly correlated way. Leaving one out would cause serious omitted variable bias. Neither treatment can have changed the other.

### 3.7 Do experiments need controls?

Randomisation already removes confounder bias (omitted variable bias, 3.8), so an experiment needs no controls to be unbiased. Experimental researchers therefore like to see the plain difference first. Any controls they add should be *baseline* characteristics, measured before treatment, precisely to avoid bad controls.

### 3.8 How big is the bias from leaving a confounder out?

Economists call it **omitted variable bias**.

Suppose the truth is (s.19):

$$y = \beta_0 + \beta_1x_1 + \beta_2x_2 + u$$

You care about $\beta_1$. But $x_2$ is missing from your data, or you did not think of it, so you run:

$$y = \beta_0 + \beta_1x_1 + v, \qquad v = \beta_2x_2 + u$$

The missing variable has not gone away. It is hiding in the error term $v$. If $x_2$ tends to be high when $x_1$ is high, the regression sees $y$ moving with $x_1$ and credits $x_1$ with work that $x_2$ is doing.

$$\operatorname{plim}\hat\beta_1 = \beta_1 + \underbrace{\beta_2}_{\text{(a)}}\times\underbrace{\frac{\operatorname{cov}(x_1,x_2)}{\sigma^2_{x_1}}}_{\text{(b)}}$$

- **(a)** is the effect of the omitted variable on the outcome.
- **(b)** is how much the omitted variable moves when $x_1$ goes up by one.

"plim" means what the estimate settles on as the sample grows. More data does not remove this bias. It gives you a more precise wrong answer.

**Where it comes from.** The OLS slope is $\operatorname{cov}(x_1,y)/\sigma^2_{x_1}$. Substitute the true equation for $y$ and you get $\beta_1$ from the first term, $\beta_2\operatorname{cov}(x_1,x_2)/\sigma^2_{x_1}$ from the second, and zero from $u$.

**Both parts must be non-zero for there to be bias.**

- A variable that affects $y$ but is unrelated to $x_1$ does no harm. It is just noise.
- A variable related to $x_1$ that has no effect on $y$ does no harm either.

This is why naming an omitted variable in an exam takes **two** explanations: why it affects the outcome, and why it is related to the treatment.

### 3.9 Is that bias upwards or downwards?

Multiply the signs of (a) and (b).

| | Omitted variable moves **with** $x_1$ | Moves **against** $x_1$ |
|---|---|---|
| **Raises $y$** | Bias positive: estimate too high | Bias negative: too low |
| **Lowers $y$** | Bias negative: too low | Bias positive: too high |

**Returns to education (s.21).** Regress wages on years of schooling, leaving out talent. Talent raises wages (a > 0). Talented people tend to stay in education longer (b > 0). The bias is positive, so the return to education is overstated.

**Smoking (lecture).** Regress blood pressure on smoking, leaving out gym visits. Suppose the gym lowers blood pressure (a < 0) and, in this data, smokers go to the gym more (b > 0). The bias is negative.

With numbers [practice]: smoking truly raises blood pressure by 6 points. Each weekly gym visit lowers it by 2. Smokers make 1.5 more visits a week. The regression gives $6 + (-2)(1.5) = 3$. Smoking looks half as harmful as it is.

### 3.10 Is this the same thing as selection bias?

Prof. Sturm presents selection bias as another way of thinking about omitted variable bias, and says to use whichever you find easier.

With a yes-or-no treatment the link is exact. Part (b) becomes the difference in the average of $x_2$ between the treated and the untreated, so:

$$\text{selection bias} = \beta_2\times\big(\bar{x}_2^{\,\text{treated}} - \bar{x}_2^{\,\text{untreated}}\big)$$

| Selection language | Omitted variable language |
|---|---|
| Energetic people sign up for the workshop | "Energy" is left out of the regression |
| They would have found work faster anyway | Energy affects the outcome |
| Participants and non-participants differ in $Y_0$ | Energy is correlated with treatment |
| Goal: make $Y_0$ equal across groups | Goal: make the correlation zero |

**What a research design can change.** You cannot change (a). If energy helps people find jobs, that is given by nature. What a design can do is break (b), the link between the treatment and everything omitted. Randomisation is the simplest way: a coin toss is unrelated to energy, talent or anything else, including things nobody has thought of.

> **A sentence for the exam** [practice]: "$Z$ is a good control if it affects both treatment and outcome and the treatment cannot have changed it."

**Next:** even with a fair comparison, different people gain different amounts. So whose effect do we measure?

---

## 4. Whose effect are we measuring? (ATE, TOT and ATU)

> **In one line:** every treatment effect is an average, and the answer depends on who is in it.

### 4.1 Who are we averaging over?

The course uses four treatment effects: ATE, TOT, ITT and LATE (s.12). All four are **population averages**. They are facts about the world, whether or not anyone manages to measure them.

Keep three words apart:

- **Estimand:** the true quantity you are after.
- **Estimator:** the method you use, such as a regression or a difference in means.
- **Estimate:** the number your method gives you.

The lecture's example is the average height of Londoners. The true average exists, and that is the estimand. You measure 100 people and take the mean, which is the estimator. You get 171 cm, which is the estimate. [the figure is practice] The estimate can be wrong because of bad luck or because you measured the wrong people, but the true average does not move.

This section defines the targets. Sections 2, 3 and 8 are about why estimates miss them.

**Choosing the population.** An average needs a group. The **population of interest** is the group you want to learn about, and *you* have to define it. For a programme aimed at long-term unemployed people, how long is "long-term"? Whatever you decide, that group is the one the ATE averages over.

The choice affects the answer. Exercise 1 (Q5) uses drug trials. The natural population is everyone with the condition. In practice, trials often exclude people who are older, have other illnesses or take other medicines. The drug then tends to look more effective than it will be in the wider group of patients who are later prescribed it.

Looking at effects within a subgroup, such as women only, is simply redefining the population of interest more narrowly.

### 4.2 What is the effect on everyone? (ATE)

**In words:** the average gain across *everyone* in the population of interest.

**In symbols (s.13):**

$$ATE = E[Y_{1i}] - E[Y_{0i}] = E[Y_{1i}-Y_{0i}] = E[\Delta_i]$$

**Workshop:** $ATE = (1+2+5+4)/4 = 3$ interviews a month.

**How to think about it:** if the policy were rolled out to the whole population, how much would the average outcome change?

**When it is the right target:** when the policy reaches everyone. Raising the school leaving age and requiring seatbelts are the examples in Exercise 1 (Q3).

### 4.3 What is the effect on those who take it? (TOT)

**In words:** the average gain among those who *actually take* the treatment.

**In symbols (s.15):**

$$TOT = E[Y_{1i}-Y_{0i}\mid D_i=1] = \underbrace{E[Y_{1i}\mid D_i=1]}_{\text{seen}} - \underbrace{E[Y_{0i}\mid D_i=1]}_{\text{hidden}}$$

**Workshop:** only Amina and Ben sign up, so $TOT = 8.5-7 = 1.5$.

**Same people on both sides.** The TOT compares the takers with *themselves* without the treatment. It does **not** compare takers with non-takers. The second term is not "people who did not take the workshop". It is "the people who took the workshop, had they not taken it".

**Who are "the treated"?** The slides say those who *choose* to get treated, and the lecture calls them **volunteers**, in a broad sense: anyone who ends up complying.

**When it is the right target:** when a policy is voluntary and you want to know what it does for the people who use it.

**Other names:** ATT, ATET, ETT. The course uses TOT.

### 4.4 What about those who do not? (ATU) [PP455]

**In words:** the average gain that those who did *not* take the treatment *would have had*.

$$ATU = E[Y_{1i}-Y_{0i}\mid D_i=0] = \underbrace{E[Y_{1i}\mid D_i=0]}_{\text{hidden}} - \underbrace{E[Y_{0i}\mid D_i=0]}_{\text{seen}}$$

**Workshop:** $6.5-2 = 4.5$.

It is not on the PP419 slides, but it completes the picture. It is what you need when asking whether to extend a voluntary programme to people who have not signed up.

### 4.5 Why might they differ?

They average the same gains over different people. If takers gain more or less than non-takers, the two averages differ. There is no general rule about which is larger.

**Story 1: TOT above the ATE.** People know what is good for them. Those with weak CVs realise that a workshop will help, so they come. People who would gain little do not bother. Exercise 1 says this is what we *often expect*, because it assumes people know what is good for them and act on it.

**Story 2: TOT below the ATE.** The people who sign up are the ones who sign up for everything. Their CVs are already good, and they gain little. Those who would have gained most could not get out of bed. The exercise solution has a medical version: anxious hypochondriacs take every pill, while the patients who need it most cannot be bothered.

**The workshop table is Story 2:** Amina and Ben were already doing well and gain least.

**Which story is true?** The lecture is frank that this is often speculation, because there are few settings where both effects can be estimated. In an answer, choose a story that fits the setting and say that the opposite is possible.

**What does *not* count as a reason.** Two arguments sound right and are not:

- *"They are more motivated."* That tells you they would do well *anyway*. It does not tell you that the workshop does more *for them*. The lecturer corrected exactly this point in class.
- *"They start from a higher baseline."* That is a statement about $Y_0$. The TOT vs ATE comparison is only about gains.

A baseline can be *part* of a story about gains, for example "their CVs were already good, **so there was little left to improve**". The second half is what does the work.

### 4.6 Is this selection bias again? (levels and gains)

No. To see why, it helps to have a case that runs the opposite way to the workshop.

**A contrast: the freediving course** [practice]. An optional course teaches divers to equalise ear pressure. The outcome is maximum depth. Here the people who sign up are the ones who gain **more**, and who would have done **worse**.

| | Depth without ($Y_0$) | Depth with ($Y_1$) | Gain | Signs up? |
|---|---|---|---|---|
| **Beginners** (half) | 10 m | 18 m | 8 m | Yes |
| **Experienced** (half) | 30 m | 33 m | 3 m | No |

So TOT = 8, ATU = 3, selection bias = −20, and the naive comparison is $18-30=-12$: the course appears to make divers worse.

This is the distinction most worth mastering in the topic. The solutions name confusing the two as a common error.

| | **Selection bias** | **TOT vs ATE** |
|---|---|---|
| **About** | Levels: $Y_0$ | Gains: $Y_1 - Y_0$ |
| **Question** | Would participants have done better *anyway*? | Does the programme do more *for them*? |
| **In the four cells** | Down the left column | Top row compared with bottom row |
| **Kind of issue** | An error in the *estimate* | A real difference between two *true* averages |
| **Does good design remove it?** | Yes | No. It is a fact about people |

**Neither one tells you the other.** The table below keeps the starting gap fixed at 20 in size and changes only who gains more. All four combinations are possible. [practice, depths in metres, written as without → with]

| | Participants gain **more** (TOT above ATE) | Participants gain **less** (TOT below ATE) |
|---|---|---|
| **Participants start ahead** (bias $+20$) | Participants 30 → 38, others 10 → 13 | Participants 30 → 33, others 10 → 18 |
| **Participants start behind** (bias $-20$) | Participants 10 → 18, others 30 → 33 | Participants 10 → 13, others 30 → 38 |

In words, for the CV workshop:

| | Gain more | Gain less |
|---|---|---|
| **Would do better anyway** | Driven people who also use the workshop best | High achievers whose CVs are already good |
| **Would do worse anyway** | People who struggle and know they need help | Discouraged people who are sent and switch off |

The freediving course is bottom left: negative bias, TOT above ATE. The CV workshop in 1.3 is top right: positive bias, TOT below ATE.

**A safe way to answer.** Write two sentences, each with its own reason:

> *Without the programme, participants' outcome would have been [higher/lower] than non-participants', so selection bias is [positive/negative].*
> *Participants gain [more/less] from the programme than others because [mechanism], so the TOT is [above/below] the ATE.*

> [!warning] A tempting mistake
> Saying that giving textbooks to *stronger* schools implies $TOT > ATU$. Being stronger is a high $Y_0$, so it creates selection bias. $TOT > ATU$ needs those schools to *gain* more.

### 4.7 What changes the TOT, and what does not?

The TOT is an average over takers. It moves only if the *average gain among takers* moves.

| Change | Effect on the TOT | Example |
|---|---|---|
| More takers with the same gain | None | 10 beginners gaining 8, then 90 beginners gaining 8: still 8 |
| New takers with a different gain | Moves | 10 gaining 8, plus 20 gaining 2: $(80+40)/30 = 4$ |
| The treatment itself improves | Moves | The same 10 beginners now gain 12: 12 |

**The TOT can depend on policy.** The lecture's example is seatbelts. With a £2,000 fine, many more people wear one than with no enforcement. The group of "volunteers" is larger and made up of different people, so their average gain may be different too.

### 4.8 How do ATE, TOT and ATU fit together?

Everyone is either a taker or a non-taker, so the average over everyone is a weighted average of the two groups. Let $p$ be the **share of the population who take the treatment**.

$$ATE = p\cdot TOT + (1-p)\cdot ATU$$

**Workshop:** $0.5\times1.5 + 0.5\times4.5 = 3$.

Using the freediving numbers from 4.6:

**Freediving:** $0.5\times 8 + 0.5\times 3 = 4 + 1.5 = 5.5$ m.

**A more useful way to write it.** Multiply out and collect terms:

$$ATE = ATU + p\,(TOT - ATU)$$

With these numbers, $ATE = 3 + 5p$. The ATE starts at the ATU when nobody takes the course and slides towards the TOT as takers become a larger share.

| Share of takers, $p$ | $p\times 8$ | $(1-p)\times 3$ | ATE | Closer to |
|---|---|---|---|---|
| 0.1 | 0.8 | 2.7 | 3.5 | ATU |
| 0.2 | 1.6 | 2.4 | 4.0 | ATU |
| 0.5 | 4.0 | 1.5 | 5.5 | In between |
| 0.8 | 6.4 | 0.6 | 7.0 | TOT |
| 0.9 | 7.2 | 0.3 | 7.5 | TOT |

**What is moving, and what is not.** In every row, beginners still gain 8 and experienced divers still gain 3. Nobody's gain has changed. The only thing that changes is the *mix* of people.

**Why this matters for policy.** Suppose a pilot has 10% take-up and finds a TOT of 8. It is tempting to say that making the course compulsory would give everyone 8. It would not. Compulsion brings in the other 90%, who gain only 3. The effect across everyone would be **3.5**. The people who join when a voluntary programme becomes compulsory are, by definition, those who had not volunteered.

### 4.9 How far is the naive comparison from the ATE? [outside]

If your target is the ATE, the naive comparison misses for *both* reasons at once:

$$\text{Naive} = ATE + \text{selection bias} + (1-p)(TOT-ATU)$$

This follows from putting $TOT = ATE + (1-p)(TOT-ATU)$, a rearrangement of 4.8, into naive $= TOT +$ bias.

- Freediving: $5.5 + (-20) + 0.5\times(8-3) = -12$.
- Workshop: $3 + 5 + 0.5\times(1.5-4.5) = 6.5$.

The second term is about levels and the third is about gains. Removing selection bias gets you to the **TOT**. Getting to the ATE needs the gains to be balanced as well.

> **A sentence for the exam** [practice]: "Selection bias is about levels ($Y_0$); the gap between TOT and ATE is about gains ($Y_1-Y_0$)."

**Next:** so far people chose for themselves. Most policies can only *offer* a treatment. What then?

---

## 5. What if people can say no? (intention to treat)

> **In one line:** the ITT is the effect of the offer on everyone offered, including those who decline.

### 5.1 Why offers matter

Most policies cannot force anyone. An unemployed person can be invited to a workshop, but may not come. An information campaign can deliver leaflets, but not make people read them. In such settings the policymaker controls the **offer** ($T$), and people control the **take-up** ($D$).

We write $T_i$ ("T i") for whether person $i$ was **offered** the treatment, to keep it apart from $D_i$, whether they **received** it.

- $T_i$ is what the researcher or policymaker controls.
- $D_i$ is what the person ends up doing.

They are the same only if everyone follows their assignment. Sections 5 and 6 are about what happens when they do not. A great many errors come from writing one when you mean the other.

### 5.2 Intention to treat (ITT)

**In words:** the average effect of *being offered* the treatment, across everyone offered, whether or not they take it up (s.16).

**The same four people,** now each *offered* the workshop [practice]. Nobody can attend without an offer.

| Person | $Y_0$ | $Y_1$ | Gain if they attend | Comes when offered? | What the offer does for them |
|---|---|---|---|---|---|
| Amina | 8 | 9 | 1 | Yes | 1 |
| Ben | 6 | 8 | 2 | Yes | 2 |
| Chen | 3 | 8 | 5 | No | 0 |
| Dara | 1 | 5 | 4 | No | 0 |

$$ITT = \frac{1+2+0+0}{4} = 0.75 \text{ interviews}$$

For comparison, $TOT = (1+2)/2 = 1.5$ and $ATE = (1+2+5+4)/4 = 3$.

### 5.3 Why average in all those zeros?

It can look unambitious, or even silly. We know Chen and Dara did not come, so why count them?

Because the policymaker is responsible for the whole group. If a workshop is excellent for the 10% who attend and the other 90% never show up, it has done very little for the unemployed. Prof. Sturm's verdict is that a policy with a high TOT and a very low ITT is **still a failure**. It may also be an expensive one, if every letter costs money and most go in the recycling.

The ITT combines two things a policymaker needs to know: *how well does it work*, and *how many people does it reach*?

It also has a practical advantage. It is usually **much easier to estimate** than the TOT. And if nobody records who took it up, as with leaflets, it may be the only effect available.

**When it is the right target:** for anything offered on a voluntary basis with incomplete take-up. Exercise 1 (Q4) gives information campaigns and many social services.

### 5.4 Four ways of writing the ITT

All four describe the same thing.

**1. As a definition (s.16):**

$$ITT = E[Y_{1i}-Y_{0i}] \quad\text{where 1 now means offered } (T=1) \text{ and 0 means not offered } (T=0)$$

> [!warning] Same formula as the ATE
> On the slides the ITT and the ATE are written identically. The subscripts have changed meaning: *received* for the ATE, *offered* for the ITT. Always say which you mean.

**2. As a difference in group averages.** This is what you would calculate:

$$ITT = E[Y_i\mid T_i=1] - E[Y_i\mid T_i=0]$$

**3. As a regression (T2 s.53):**

$$Y_i = \alpha + \beta T_i + \varepsilon_i$$

Here $\hat\beta$ is the ITT estimate and $\hat\alpha$ is the average outcome of those not offered. Notice that the regressor is $T$, not $D$.

**4. As the top half of the IV formula.** See 6.2.

### 5.5 Estimating it: random offers

If the *offer* is made at random, the offered and not-offered groups are alike on average in every respect. The not-offered group is then a good stand-in, and the difference in average outcomes is the ITT.

Two points follow.

**Keep everyone in the group they were assigned to.** The offered group includes those who declined.

**Do not compare attendees with the not-offered group.** Topic 2 calls this the **gold medal mistake** (T2 s.52). The offer was random, but attending was a *choice*. Attendees are a self-selected part of the offered group, so comparing them with a random group brings selection bias straight back.

> [!note] Random offer is not random take-up
> Randomisation protects one comparison: offered against not offered. It does not protect any comparison that sorts people by what they chose to do.

### 5.6 Why randomisation does not make the ITT equal the TOT

Randomisation and take-up solve different problems.

- **Randomisation** makes the comparison *fair*. It removes selection bias.
- **Take-up** determines *who is in the average*. The ITT includes people who declined and the TOT does not.

A perfectly randomised offer with 50% take-up still gives an ITT that is diluted by the half who did not come. The two are equal only if everybody offered takes it up and nobody else can get it. In that case being offered and being treated are the same thing, and $ITT = TOT = ATE$.

### 5.7 From the ITT to the TOT

In the workshop, $ITT = 0.75$ and $TOT = 1.5$. Half of those offered came, and $0.75/0.5 = 1.5$. Here is why that works.

Let $p$ be the share of those offered who take it up, and suppose nobody else can get it. The ITT averages over two groups:

$$ITT = p\times\underbrace{(\text{effect on takers})}_{TOT} + (1-p)\times\underbrace{(\text{effect of the offer on decliners})}_{\text{assumed } 0}$$

If the second part is zero:

$$ITT = p\times TOT \qquad\Longleftrightarrow\qquad TOT = \frac{ITT}{p}$$

**Going down, multiply. Going up, divide.** The ITT is a watered-down TOT. To water down, multiply by take-up. To undo it, divide.

**Example.** [practice] An offer of free bus passes raises employment by 3 percentage points, and 40% use one. Then $TOT = 0.03/0.40 = 0.075$, or 7.5 points. In a crowd of 100 people offered, 3 extra people find work. If all 3 are among the 40 who used the pass, that is $3/40 = 7.5\%$.

**Sense check:** the TOT must be at least as large as the ITT in size. If your answer is smaller, you multiplied when you should have divided.

### 5.8 What has to be true for that division to work

The step "assumed 0" is a real assumption. There are two separate ways it can fail.

**The offer itself affects people who decline.** Chen is invited, does not go, but feels encouraged and starts applying for more jobs. Nobody else is involved. The offer has worked on him directly.

> **Lecture example: an offer from LSE.** Places are offered at random, half accept, and the ITT is 10%. Dividing by 0.5 gives 20%. But suppose simply *receiving* the offer raises everyone's confidence and outcomes by 10%, and attending adds nothing. The ITT is still 10%, while the true TOT is **zero**. The division gives attendance the credit for something the letter did.

**Other people's treatment affects them (spillovers).** Amina goes to the workshop and passes on what she learned to Chen. The offer did nothing for Chen directly, but he gains through Amina.

> **Balsakhi (T2 s.61–62).** In the tutoring programme, only about 20% of pupils were taught by the extra tutor. But when the weakest pupils left the room, those who stayed may have learned more too. Dividing the class-wide effect by 0.2 would give the tutored pupils credit for gains made by everyone.

| | Direct effect of the offer | Spillover |
|---|---|---|
| **Who causes it** | The offer itself | Another person who was treated |
| **Does the ITT survive?** | Yes, as the effect of the offer | Yes if it stays within the offered group. **No** if it reaches the controls |
| **Does $ITT/p$ survive?** | No | No |

If decliners gain in either way, $ITT/p$ is **too high** as an estimate of the TOT.

Ruling out spillovers does not rule out a direct effect of the offer. Both have to be argued for.

> **A sentence for the exam** [practice]: "The offer raised the outcome by X for everyone offered; dividing by take-up gives the effect on takers only if the offer did nothing to decliners."

**Next:** what if some people who were not offered the treatment get it anyway?

---

## 6. What if some people get it anyway? (LATE)

> **In one line:** dividing by the take-up gap gives the effect on those the offer actually moved.

### 6.1 Who responds to an offer, and how?

So far nobody outside the offered group could get the treatment. Often some can. To handle that, sort people by what they would do in each situation (class 4).

| Type | If offered | If not offered | What the offer changes for them |
|---|---|---|---|
| **Compliers** | Take it | Do not | Their treatment |
| **Always-takers** | Take it | Take it anyway | Nothing |
| **Never-takers** | Do not | Do not | Nothing |
| **Defiers** | Do not | Take it | Their treatment, in reverse |

We usually assume there are **no defiers**. This is called **monotonicity**: the offer never makes anyone *less* likely to take the treatment. It is normally plausible. It would be odd to refuse a workshop only because you were invited.

**You cannot tell which type an individual is.** Someone who was offered and attended could be a complier or an always-taker. To know, you would have to see what they would have done without the offer, which is another counterfactual. You can work out the *shares*, though, as the next example shows.

### 6.2 What is the effect on those the offer moved? (LATE)

**In words:** a local average treatment effect is the average effect on some *subgroup* (s.17). For instrumental variables, that subgroup is the people whose behaviour was **changed by the instrument** (T2 s.57), and in an experiment the instrument is the offer.

**A trial with 100 people in each group.** [practice] Vouchers for a workshop are given out at random. In the voucher group 60% attend. In the control group 10% pay for a similar workshop themselves. Employment is 5 percentage points higher in the voucher group.

*Step 1: find the shares.*

- In the control group, only always-takers attend. So **10%** are always-takers.
- The groups were formed at random, so about 10% of the voucher group are always-takers as well.
- 60% of the voucher group attend. Take away the 10%, and **50%** are compliers.
- The other **40%** did not attend even with a voucher. They are never-takers.

*Step 2: see where the 5 points came from.*

- The 10 always-takers attend in both groups. Nothing differs for them, so they add nothing to the gap.
- The 40 never-takers attend in neither group. They add nothing either.
- So all 5 extra jobs come from the **50 compliers**.

*Step 3: divide.*

$$LATE = \frac{5\text{ jobs}}{50\text{ compliers}} = 10\% = 10\text{ percentage points}$$

**In general:**

$$LATE = \frac{ITT}{\text{take-up gap}} = \frac{E[Y\mid T=1]-E[Y\mid T=0]}{E[D\mid T=1]-E[D\mid T=0]}$$

This is the **Wald estimator** (T2 s.59–60). The top is the effect of the offer on the *outcome*. The bottom is the effect of the offer on *take-up*, which equals the share of compliers. The bottom is called the **first stage**.

When nobody in the control group is treated, the gap is just $p$, and this becomes the formula in 5.7.

[outside] You will also see this effect called CACE, the *complier average causal effect*. The course calls it LATE.

### 6.3 What makes the LATE bigger, smaller or undefined?

**A larger gap gives a smaller LATE, for a given ITT.** The same total gain is shared among more compliers.

| ITT | Take-up gap | LATE |
|---|---|---|
| 2 points | 0.3 | 6.7 points |
| 2 points | 0.4 | 5.0 points |
| 2 points | 0.6 | 3.3 points |
| 2 points | 1.0 | 2.0 points (equal to the ITT) |

**A very small gap makes the answer fragile.** Suppose the gap is 0.02, and the offer has a tiny direct effect of half a point on everyone who receives it, while the treatment itself does nothing. The ITT is 0.5 points and the estimate is $0.5/0.02 = 25$ points. A trivial flaw has been multiplied by fifty. This is the problem of a **weak first stage**.

**Zero and undefined are different things.**

| Case | LATE | Meaning |
|---|---|---|
| ITT = 0, gap = 0.3 | $0/0.3 = 0$ | There are compliers, and the treatment did nothing for them |
| Gap = 0 | Undefined | The offer changed nobody's behaviour. There are no compliers to average over |
| ITT = 3, gap = 0 | Undefined, and a warning | The offer changed outcomes without changing take-up, so it must work through some other route |

### 6.4 When is the LATE the same as the TOT?

The TOT averages over **everyone who is treated**. In the voucher group those are 50 compliers and 10 always-takers.

The LATE averages over the **compliers only**.

They coincide when the treated are all compliers. That requires **no always-takers** (nobody in the control group gets treated) and no defiers (T2 s.58).

**What goes wrong with always-takers.** Suppose compliers gain 10 points and always-takers gain only 4. [practice] The TOT in the voucher group is $(50\times10 + 10\times4)/60 = 9$ points. The LATE is 10. The experiment reveals the 10, but it cannot reveal the 4, because always-takers behave the same in both groups. So it cannot reveal the 9 either.

**Never-takers do not cause this problem.** They lower take-up and dilute the ITT, but they are not among the treated, so they do not separate the LATE from the TOT. Class 4 flagged this as a common confusion: "only 20% take part" is about *never-takers*, while "no always-takers" is about the *control group*.

> [!warning] The word "compliers"
> In Lecture 1, "compliers" is used loosely for volunteers, meaning anyone who takes the treatment. In the IV material it has a strict meaning: people who take it *because* they were offered it. In an exam, use the strict meaning.

### 6.5 What do we have to argue for?

Using a random offer as an instrument needs four things. **Relevance** (the offer changes take-up) you can check by looking at the gap, and **independence** (the offer is unrelated to people's characteristics) comes from random assignment. Topic 2 covers both. The other two you have to argue for.

| Condition | What it says | Does a random offer guarantee it? |
|---|---|---|
| **Exclusion restriction** | The offer affects the outcome *only through* the treatment | **No, and it cannot be tested directly** |
| **Monotonicity** | No defiers | No, but it is usually plausible |

The slides list two conditions, relevance and exogeneity (T2 s.54). Exogeneity there covers both independence and the exclusion restriction. Class 4 separates them, which is useful because randomisation delivers one and not the other. The LSE letter and Balsakhi are both failures of the exclusion restriction *despite* random assignment.

### 6.6 When can the TOT not be recovered?

With a random offer, the ITT needs only the offer and the outcome. It stays valid as long as the offer does not spill over to the control group and outcomes are not missing in a non-random way (attrition). Controls who get the treatment anyway do not bias it. The TOT needs more, and it can fail for four separate reasons:

1. **Take-up is not recorded.** You need $D$ to calculate the bottom of the fraction. With leaflets or a television campaign, nobody knows who paid attention.
2. **Take-up barely responds to the offer.** The first stage is weak, so the estimate is unreliable.
3. **The offer affects decliners**, directly or through spillovers. The exclusion restriction fails.
4. **There are always-takers.** The method still gives a valid LATE, but this is no longer the TOT.

The fourth is different in kind. In cases 1 to 3 the estimate is missing or wrong. In case 4 it is right, but it answers a different question.

### 6.7 What is a LATE worth?

The slides list two drawbacks (s.17):

1. We often **do not know who** the compliers are.
2. Even if we do, we often do not know **how representative** they are of the population of interest.

A critic would say a LATE is an average over some unknown group and tells us little. The lecture's reply is that this is not always fair, and that a LATE can have an interesting interpretation. The question to ask is whether the compliers are the people a policymaker wants to know about.

> **A sentence for the exam** [practice]: "IV estimates the LATE: the average effect on those who take the treatment because of the offer. It equals the TOT if no controls are treated."

**Next:** there are now several effects. Which one do you have, and which does the policymaker need?

---

## 7. Which effect do I have, and which do I need?

> **In one line:** who is averaged separates ATE, TOT and LATE; dilution separates the ITT.

### 7.1 What are the four effects?

| | Averages over | Workshop value | Policy question |
|---|---|---|---|
| **ATE** | Everyone | 3 | What if everybody had to do this? |
| **TOT** | Those who take it | 1.5 | What does it do for those who use it? |
| **ITT** | Everyone offered, takers or not | 0.75 | What if we offered this? |
| **LATE** | Those moved by the instrument | 1.5 here, as there are no always-takers | What does it do for people this offer brings in? |
| **ATU** [PP455] | Those who do not take it | 4.5 | What if we extended it to the rest? |

### 7.2 When do they give the same number?

| Situation | What is equal | Why |
|---|---|---|
| **Everyone complies** (all compliers) | $ATE = TOT = LATE = ITT$ | Offered, treated, compliers and everyone are the same group |
| **No always-takers, no defiers** | $TOT = LATE$ | All of the treated are compliers |
| **Same gain for everyone** | $ATE = TOT = LATE$, but not the ITT | It no longer matters who you average over. The ITT is still diluted by people who decline |
| **Take-up is incomplete and unrelated to gains** | $TOT = ATE$, but not the ITT | Takers are typical, so their average gain is the overall one. The ITT is still diluted |

The pattern: **what separates ATE, TOT and LATE is *who* is averaged. What separates the ITT is *dilution*.** Making people similar fixes the first and not the second.

### 7.3 Which effect fits which policy?

| Policy | Effect | Why |
|---|---|---|
| Raising the school leaving age | ATE | Nearly everyone is affected |
| A voluntary training scheme | ITT for the policy as a whole, TOT for its users | People can decline |
| An information campaign | ITT | Voluntary, and take-up may not even be known |
| Making a voluntary scheme compulsory | ATU for those newly included | It brings in the non-volunteers. The population average changes by $(1-p)\times ATU$ |

The lecture's rule of thumb: if you are not going to put everyone through a policy, knowing its ATE is mostly of academic interest.

**Compulsory compared with what?** Against *voluntary*, only the non-volunteers change, so use the ATU. Against *no scheme at all*, everyone changes, so use the ATE. In the workshop, going from voluntary to compulsory adds $0.5\times4.5=2.25$ interviews to the population average, taking it from a gain of 0.75 to the ATE of 3.

### 7.4 Which effect does each design give?

A preview. Return to it after each topic.

| Design | Effect | Why |
|---|---|---|
| Experiment, full compliance | ATE **for the people in the experiment** | Random, and everyone does as assigned |
| Experiment, partial compliance | ITT, and by IV the TOT or a LATE | Some decline or switch |
| Difference-in-differences | TOT | The missing outcome is built for the treated group (class 5) |
| Regression discontinuity | An effect near the cut-off | Only people close to the threshold are compared |
| Synthetic control | The effect on the one treated unit, period by period | Only that unit is treated, and its missing outcome is built from the donors |

> **A sentence for the exam** [practice]: "This design estimates the [effect] for [group], which answers the question of [policy choice] but not of [other choice]."

**Next:** you now know which effect you are after. What else can make the estimate wrong?

---

## 8. What else makes estimates go wrong? (measurement error and simultaneity)

> **In one line:** an error in the treatment variable, or feedback from the outcome, also biases OLS.

*Prof. Sturm left measurement error and simultaneity for self-study.*

### 8.1 Does it matter what kind of measurement error?

Many variables are measured imperfectly. The slides mention innovation, a country's exports and the number of crimes in London (s.27).

- **Systematic error** has a pattern. Heavy drinkers under-report drinking. Crimes go unreported where trust in the police is low. This can bias results in any direction and can invalidate a study.
- **Random error** has no pattern. It averages to zero and is unrelated to anything else. People misremember, some too high and some too low.

Random error sounds harmless. Whether it is depends on *which variable* has it.

### 8.2 What if the treatment is measured with error?

You ask students how many apples they ate last month (s.28). They cannot recall exactly, so you record:

$$apple^* = apple + \phi$$

where $apple$ is the truth and $\phi$ is random error with mean zero. The true relationship is $y = \beta_0 + \beta_1\,apple + u$. Since $apple = apple^* - \phi$, substituting gives:

$$y = \beta_0 + \beta_1\,apple^* + \underbrace{(u - \beta_1\phi)}_{v}$$

Look at where $\phi$ appears. It is part of the regressor $apple^*$ *and* part of the error $v$. So the regressor is correlated with the error, and OLS is biased. The result is (s.30):

$$\operatorname{plim}\hat\beta_1 = \beta_1\times\frac{\sigma^2_{apple}}{\sigma^2_{apple}+\sigma^2_\phi}$$

The fraction is the share of the variation in *reported* apples that is real. It is always below one, so the estimate is pulled **towards zero**. This is **attenuation bias**.

**Intuition.** Two students report 5 and 10 apples. Part of that gap is a real difference, which affects $y$. Part is faulty memory, which does not. The regression averages over both and finds a weaker relationship than the real one.

**Example.** [practice] With $\sigma^2_{apple}=4$, $\sigma^2_\phi=1$ and a true effect of 10, the estimate settles at $10\times 4/5 = 8$. If the error variance rises to 4, it falls to $10\times 4/8 = 5$.

**"Towards zero" is not "downwards".** With a true effect of $-10$, the estimate settles at $-8$, which is a *higher* number. The effect looks weaker, whichever sign it has.

### 8.3 What if the outcome is measured with error?

If $y$ is measured with random error, the error simply joins $u$. It has no connection to $x$, so there is **no bias**. The data are noisier, so standard errors are larger (s.31).

| Where the error is | Random | Systematic |
|---|---|---|
| In the explanatory variable | Attenuation: towards zero | Bias in any direction |
| In the outcome | No bias, larger standard errors | Bias if related to the treatment |

### 8.4 What if the outcome also affects the treatment?

So far $x$ has affected $y$. Sometimes $y$ affects $x$ as well (s.32):

$$y = \beta_0+\beta_1x+u \qquad\qquad x = \gamma_0+\gamma_1y+v$$

Follow a shock. Something raises $u$, so $y$ rises. Because of the second equation, $x$ then changes too. So $x$ is related to $u$, and OLS is biased.

### 8.5 How can a policy that works look useless? (s.33)

Government spending $G$ raises GDP. A capable finance minister increases $G$ whenever GDP is about to fall.

**With numbers.** [practice] Each extra £1 of spending raises GDP by £1.50. A shock is about to cut GDP by £3bn. The minister spends an extra £2bn, which adds £3bn back.

What does the data show? $G$ went up by 2 and GDP did not move. A regression concludes that spending has **no effect** on GDP, when in truth it exactly cancelled a recession.

The better the minister does the job, the more useless the policy looks.

### 8.6 Is this just an omitted variable?

With an omitted variable, a third factor drives both, and in principle you could go and measure it. With simultaneity, the problem is a loop between $x$ and $y$ themselves. Adding controls does not cut the loop. You need changes in $x$ that did *not* come from $y$.

**Another example.** [practice] Cities with more police officers often have more crime. That does not show that police cause crime. Cities with a crime problem hire more officers.

### 8.7 What do these problems have in common?

Omitted variables (section 3), measurement error and simultaneity all end in the same place: **the explanatory variable is correlated with the error term**. The reasons are different.

| Problem | Why $x$ is related to the error |
|---|---|
| Omitted variable / selection | A third factor drives both |
| Random error in $x$ | The error is part of the measured $x$ |
| Simultaneity | $y$ feeds back into $x$ |

In an exam, "it is endogenous" is not enough. Say *which* of these, and tell the story in the setting you are given.

> **A sentence for the exam** [practice]: "$x$ is correlated with the error because [a third factor / error in $x$ / feedback from $y$], so OLS is biased."

**Next:** suppose the estimate is right for the people studied. Does it apply to anyone else?

---

## 9. Would it work elsewhere? (external validity)

> **In one line:** an estimate that is right for the people studied may not hold for other people, places or scales.

### 9.1 Right for whom? (internal and external validity)

- **Internal validity:** is the estimate right *for the people studied*? Sections 2, 3 and 8 are threats to this, and so are attrition and spillovers (Topic 2).
- **External validity:** would the result hold for *other* people, places, times or scales (s.34)?

Internal validity comes first, because a biased estimate is not worth transferring. But a perfect study of one place does not settle what will happen in another.

### 9.2 Is a selected sample the same as selection bias?

The names are close and the problems are different (s.24).

| | **Selection bias** | **Selected sample** |
|---|---|---|
| **What is not comparable** | The treated and untreated groups *with each other* | The people studied *with the population of interest* |
| **What is damaged** | Internal validity | External validity |
| **Does a randomised experiment fix it?** | Yes | No |

You could run, in the lecture's words, the most beautiful RCT on the planet in a totally unrepresentative population. Some Covid vaccine trials included nobody over 60. For the people in the trial the results were sound. For older people, who most needed the vaccine, they left a gap.

Class 2 sets out what an experiment delivers in each case:

| | Everyone complies | Some decline or switch |
|---|---|---|
| **Random sample of the population** | ATE for the population | ITT for the population |
| **Selected sample** (STAR: schools volunteered) | ATE for that sample only | ITT for that sample only |

### 9.3 Why might a sound result not travel?

1. **Different people.** The study used volunteers or an unusual group, as in the drug and vaccine trials.
2. **Different place or time.** The slides ask whether the return to a year of education in Greece would hold in Portugal, Germany or Uganda. Schools, labour markets and alternatives differ.
3. **Different take-up.** If fewer people accept the offer elsewhere, the ITT is lower there even if the treatment works equally well.
4. **Different scale.** A programme that succeeds in 200 schools may do less when every school has it (T2 s.67–68). Good teachers become hard to find. If part of the benefit was an edge over other pupils, the edge vanishes once everybody has it. These are **general equilibrium effects**.

### 9.4 What should I check for each effect?

Knowing *which* effect you have tells you what to worry about.

| If you have... | Ask whether, in the new setting... |
|---|---|
| The ATE | The population is similar |
| The TOT | The same kinds of people would take it up |
| The ITT | Take-up *and* the effect on takers would be similar |
| A LATE | The compliers are the people the new policy would move |

> **A sentence for the exam** [practice]: "The estimate is internally valid for [sample]; whether it holds for [target] depends on [population, take-up, scale]."

**Next:** finally, how does all this differ from forecasting?

---

## 10. How is forecasting different?

> **In one line:** forecasting predicts what will happen; causal analysis asks what would happen if you changed something.

### 10.1 Is it a causal question or a forecast?

| | Causal question | Forecasting question |
|---|---|---|
| **Form** | If I *change* this, what happens to that? | Given what I can see, what *will* happen? |
| **Example** | Would a rate rise lower inflation? | What will inflation be next year? |
| **Who asks** | Someone choosing a policy | Someone preparing for what is coming |

Both are useful. They need different evidence, and being good at one does not make you good at the other. The lecture describes them as almost two separate fields: one team forecasts unemployment, and another designs programmes to reduce it.

### 10.2 Why isn't correlation enough for policy?

If a policy is only correlated with an outcome and does not cause it, then changing the policy will not change the outcome (s.5).

**Ice cream and drowning.** On days when more ice cream is sold, more people drown. Ice cream does not cause drowning. Hot weather makes people buy ice cream and also makes them swim. A minister who banned ice cream vans would save nobody, because the thing driving both, the weather, would be untouched.

Without knowing whether a policy has a causal effect, a policymaker is acting in the dark. Prof. Sturm compares much policymaking to 18th-century medicine: doctors felt they had to do something, so they tried bloodletting, without knowing whether it helped.

### 10.3 How is a forecast built?

Forecasting takes patterns in past data and extends them into the future, with no claim about why the patterns exist (s.6).

1. Run a regression of the outcome on some variables.
2. Plug in new values of those variables.
3. Read off the predicted outcome.

To choose the variables, a forecaster tries many and keeps those that predict well. No causal story is needed.

**Olympic medals.** An economist predicted countries' medal counts quite successfully using population size, GDP per capita and whether the country was the host. If average rainfall also happened to predict medals, it would be a great variable to add, even if nobody could say why it worked.

One risk is **overfitting**: trying so many variables that the model captures quirks of past data that will not repeat. Forecasters spend much effort avoiding it.

### 10.4 Does a high $R^2$ mean a good answer?

$R^2$ is the share of the variation in the outcome that the regression explains.

**In forecasting it is essential.** A forecast has to be right often, not just sometimes. With an $R^2$ of 0.1, ninety per cent of the variation is unexplained and the forecast is mostly noise.

**In causal work it is not a sign of quality either way.** The question there is whether the coefficient on the policy is *biased*. That depends on whether treated and untreated people are comparable, and $R^2$ says nothing about it.

- A regression can have a **high** $R^2$ and a badly biased coefficient.
- A regression can have a **low** $R^2$ and an unbiased one.

**The STAR experiment (class 2)** is the standard example. Pupils were randomly assigned to small or large classes, so the estimated effect of class size is causal. The $R^2$ is low, because most of the differences in test scores come from ability, family background and motivation. That only tells us class size is not the main driver of scores. It does not make the estimate less trustworthy.

### 10.5 What can machine learning do, and not do?

Supervised machine learning is a more flexible way of making predictions than a simple regression (s.7). The slides give three policy uses:

- **Policing:** predict where crimes will happen, and send officers there.
- **Bail:** predict which defendants will reoffend or disappear if released.
- **Hiring:** predict which workers will do well in a particular job.

All three are *prediction* problems. What machine learning does not do is tell you whether *using* the predictions improves anything (s.8). A police force may predict crime very well and still not reduce it. The offences might simply move to the next street.

### 10.6 Can the two work together?

The two are not rivals. A causal evaluation of predictive policing would do both:

1. Build the algorithm. This is forecasting.
2. Randomly choose some police forces to use it, and have the rest carry on as before.
3. Compare crime in the two groups. This is causal inference.

Step 3 is what tells you whether the algorithm is worth paying for.

### 10.7 What are the differences, side by side?

| | Causal analysis | Forecasting |
|---|---|---|
| **Needs** | A credible comparison group | Patterns that stay stable |
| **Variables chosen by** | Thinking about bias | How well they predict |
| **$R^2$** | Not a sign of quality | Essential |
| **Typical failure** | Bias | Noise or overfitting |

The rest of the course is about the first column.

---

# Part B. Reference and exam use

---

## 11. Reference sheet

### 11.1 Formulas

| Idea | Formula |
|---|---|
| Gain | $\Delta_i = Y_{1i}-Y_{0i}$ |
| Observed outcome | $Y_i = D_iY_{1i}+(1-D_i)Y_{0i}$ |
| ATE | $E[Y_{1i}-Y_{0i}]$ |
| TOT | $E[Y_1\mid D=1]-E[Y_0\mid D=1]$ |
| ATU | $E[Y_1\mid D=0]-E[Y_0\mid D=0]$ |
| ATE as a blend | $ATU + p\,(TOT-ATU)$ |
| ITT | $E[Y\mid T=1]-E[Y\mid T=0]$ |
| LATE (Wald) | $\dfrac{ITT}{E[D\mid T=1]-E[D\mid T=0]}$ |
| Selection bias | $E[Y_0\mid D=1]-E[Y_0\mid D=0]$ |
| Naive comparison | $TOT + \text{selection bias}$ |
| Omitted variable bias | $\beta_2\operatorname{cov}(x_1,x_2)/\sigma^2_{x_1}$ |
| Attenuation | $\beta_1\times\sigma^2_x/(\sigma^2_x+\sigma^2_\phi)$ |

### 11.2 Definitions to have ready

- **ATE:** the average effect across everyone in the population of interest.
- **TOT:** the average effect on those who take the treatment, compared with what they would have had without it.
- **ITT:** the average effect of being offered the treatment, whether or not it is taken up.
- **LATE:** the average effect on a subgroup. With IV, those whose behaviour the instrument changed.
- **Selection bias:** the difference in outcomes, without treatment, between those who take the treatment and those who do not.
- **Bad control:** a variable the treatment could have changed. The standard case is one plausibly on the causal path from the treatment to the outcome.
- **External validity:** whether a result carries over to other people, places, times or scales.

### 11.3 Pairs that are easy to confuse

| Pair | The difference |
|---|---|
| $Y_1$ and $D=1$ | An outcome *version* vs a *group of people* |
| $T$ and $D$ | Offered vs received |
| ITT and ATE | Same formula on the slides. Offer vs treatment |
| "Without" and "before" | The counterfactual vs an earlier date |
| Selection bias and TOT vs ATE | Levels vs gains |
| Selection bias and a selected sample | Groups not comparable vs sample not representative |
| Takers and compliers | Everyone treated vs those treated *because* of the offer |
| Never-takers and always-takers | Dilute the ITT vs separate the LATE from the TOT |
| Direct effect of the offer and a spillover | Works on you directly vs through somebody else |
| LATE of zero and LATE undefined | No effect on compliers vs no compliers |
| Bad control and multicollinearity | Bias vs imprecision |
| Attenuation and "lower" | Towards zero vs downwards |

### 11.4 What the checks can and cannot show

| Problem | What you can look at | What stays unknown |
|---|---|---|
| Selection bias | Whether groups match on characteristics you observe | Whether they match on those you do not |
| Exclusion restriction | What the offer could plausibly do to decliners | It cannot be tested directly |
| Weak first stage | The size of the take-up gap | Nothing. This one you can check |
| Bad controls | The timing and logic of the path | No test settles it |
| External validity | How the sample compares with the target group | Whether effects are the same elsewhere |

### 11.5 Translating from PP455

| Idea | PP455 | PP419 |
|---|---|---|
| Outcome with / without | $Y_i^T,\;Y_i^C$ | $Y_{1i},\;Y_{0i}$ |
| Individual effect | $\tau_i$ | $\Delta_i$ |
| Effect on the treated | ATET | **TOT** |
| Effect on the untreated | ATEU | ATU (not in the PP419 Topic 1 slides) |

Notation varies across papers, as the lecture says. Use the PP419 version in the exam, and define a symbol the first time you use it.

### 11.6 Readings

All three are background. Descriptions are [outside], so check them before citing.

- **Mullainathan & Spiess (2017):** where machine learning fits in applied economics. Goes with section 10.
- **Holland (1986):** the statistical statement of potential outcomes. Goes with section 1.
- **Stock & Watson, chapter 9:** internal and external validity, with a list of threats. Goes with sections 3, 8 and 9.

---

## 12. Exam technique for this topic

### 12.1 Where it appears

Question 1(a) has drawn on Topic 1 ideas in every paper from 2020 to 2026. The recurring themes are the treatment effects and how they relate, bad controls, and which effect a design gives you. Those papers have no direct question on forecasting, attenuation bias or simultaneity. Know them, but give them less time.

### 12.2 Timing

100 marks in 120 minutes: about **12 minutes for 10 marks and 6 for 5**. Decide on the key points before you write, make them concisely, and move on. Never leave a blank.

Words come first. A formula can support an explanation, and it is not a substitute for one.

### 12.3 Four question types

**"Discuss this statement."**
1. Define the key terms.
2. Say what is right about it, and when.
3. Say what is wrong, with a mechanism.
4. Give a verdict. Statements can be true, false or partly true.

**"Is controlling for Z a good idea?"**
1. What bias would leaving it out cause?
2. Could the treatment change $Z$? Does $Z$ then change the outcome?
3. A verdict for each variable, admitting ambiguity where it exists.

**"Which effect does this estimate?"**
1. Name it and define it.
2. Say exactly who is averaged over.
3. Say why it is not the others.
4. Say what that means for using the result elsewhere.

**"Why might this comparison mislead?"**
1. Who takes the treatment in *this* setting?
2. How would they have done without it?
3. Sign the bias, and say what it does to the estimate.

### 12.4 A worked outline [practice]

> "A randomised experiment removes selection bias, so its results tell us what the policy would achieve nationally." Discuss.

- **Define:** selection bias is the gap in outcomes without treatment between the treated and the untreated.
- **What is right:** random assignment makes that gap zero on average. The experiment is internally valid for the people in it, provided there is no serious non-compliance or attrition.
- **What is wrong:** national results are a matter of *external* validity. The sample may be unrepresentative, take-up may differ, and effects may shrink at scale.
- **Verdict:** the first half is right, and the second does not follow from it.

Notice what is missing: no history of experiments and no list of every possible flaw.

### 12.5 Common mistakes

- Treating selection bias and the TOT vs ATE gap as the same thing.
- Explaining why the TOT is hard to *estimate* when asked what it *is*.
- Calling a variable a bad control only because it is correlated with the treatment.
- Discussing degrees of freedom when the question is about bias.
- Naming an omitted variable without explaining **both** of its links.
- Assuming everything must be flawed. Some evidence is good, and saying why earns marks.

---

## 13. Slips to watch for

| Slip | Say or do this instead |
|---|---|
| "TOT < ATE means negative bias" | Two separate questions. Bias is about levels, TOT vs ATE is about gains |
| Using a high baseline to explain a small gain | Give a reason about the *gain* itself |
| "Worse off **before** the programme" | "Would have done worse **without** the programme" |
| "TOT = takers minus people who did not take it" | Takers minus the *same takers* without it |
| Reading $Y_1$ as "treated people" | $Y_1$ is the *with* outcome. The group comes after the bar |
| Multiplying to get from the ITT to the TOT | Divide. The TOT must be at least as large as the ITT |
| 0.3 becoming 0.03 | Write the take-up gap on its own line first |
| "Bigger gap, bigger LATE" | Same gain shared among more compliers, so *smaller* |
| "Gap of zero, so the LATE is zero" | Undefined: there are no compliers |
| "Compulsory, so closer to the TOT" | Compulsion brings in non-takers: they get the ATU, and the effect against no scheme is the ATE |
| "Already taking it" = always-takers | Takers are $D=1$. Always-takers are defined by what they do *without* an offer |
| "More takers changes the TOT" | Only a different *average gain* among takers does |
| "Marginal effect" | "Gain" or "treatment effect" |

---

# Part C. Active recall

> Read the matching section in Part A first. Answer aloud or on paper, then open the answer.

## 14. Recall questions

### 14.1 Potential outcomes (section 1)

> [!question]- State the fundamental problem of causality. Would a bigger sample solve it?
> We never see the same person both with and without treatment at the same time. No: each extra person also has one missing outcome.

> [!question]- Does an untreated person have a $Y_1$?
> Yes. It is what they would have had with treatment. It is never observed.

### 14.2 Notation and selection bias (section 2)

> [!question]- Put $E[Y_0\mid D=1]$ into words. Is it observed?
> What the people who took the treatment would have had without it. Not observed.

> [!question]- Draw the four cells from memory and mark the two hidden ones.
> Rows $D=1$ and $D=0$, columns $Y_0$ and $Y_1$. Hidden: $E[Y_0\mid D=1]$ and $E[Y_1\mid D=0]$.

> [!question]- Which moves in the table give the TOT, selection bias and the naive comparison?
> **TOT:** along the top row. **Selection bias:** down the left column. **Naive:** the diagonal, which is the other two added together.

> [!question]- Derive the decomposition from the naive comparison.
> Start with $E[Y_1\mid D=1]-E[Y_0\mid D=0]$. Subtract and add $E[Y_0\mid D=1]$. The first pair is the TOT and the second pair is selection bias.

> [!question]- Why can selection bias not be measured and subtracted?
> One of its two parts, $E[Y_0\mid D=1]$, is a counterfactual.

> [!question]- Free breakfast clubs are used mostly by children from poorer homes. The outcome is test scores. Sign the bias.
> They would probably have scored lower without the club, so it is negative. The naive comparison is too low.

### 14.3 Omitted variables and controls (section 3)

> [!question]- An omitted variable strongly affects the outcome but is unrelated to the treatment. Is there bias?
> No. Bias needs both links.

> [!question]- You regress earnings on private schooling and leave out parents' income. Sign the bias.
> Parents' income raises later earnings and goes with private schooling. Both links are positive, so the estimate is too high.

> [!question]- What two questions do you ask about a proposed control?
> What bias would it remove? Could the treatment change it, and could it then change the outcome?

> [!question]- You study a new school's effect on house prices. Is the number of families who moved in afterwards a good control?
> No. The school attracts families, and families push up prices. It lies on the path.

> [!question]- $X$ and $Z$ have a correlation of 0.9. Is $Z$ a bad control?
> You cannot tell from that. High correlation is multicollinearity, which costs precision. A bad control depends on whether $X$ causes $Z$.

### 14.4 ATE, TOT and ATU (section 4)

> [!question]- In the TOT, who is compared with whom?
> The takers with themselves: their outcome with treatment against what they would have had without it.

> [!question]- TOT = 10, ATU = 2, and 25% take the treatment. Find the ATE.
> $0.25\times10 + 0.75\times2 = 2.5 + 1.5 = 4$. It is closer to the ATU, because most people are non-takers.

> [!question]- A pilot of that programme reports an effect of 10. Compared with no course, what would making it compulsory achieve on average?
> 4 across everyone. Compulsion brings in the 75% who gain only 2.

> [!question]- "Participants are more motivated, so the TOT is above the ATE." What is missing?
> A reason why they *gain* more. Motivation suggests they would do well anyway, which is about levels.

> [!question]- Twice as many people take the course, and they gain the same on average. What happens to the TOT?
> Nothing. It changes only if the average gain among takers changes.

> [!question]- Give a case with positive bias and a TOT below the ATE.
> High achievers attend a CV workshop. They would find work anyway (positive bias), and their CVs leave little to improve (small gain).

> [!question]- A design removes selection bias completely. Is the result the ATE?
> It is the TOT. It equals the ATE only if takers gain the same on average as everyone else.

### 14.5 ITT (section 5)

> [!question]- Why does the ITT count people who never took the treatment?
> Because it measures the effect of the *offer* on everyone offered. A programme few people use has done little for the group, however good it is.

> [!question]- The offer was random. Why is the ITT still not the TOT?
> Randomisation makes the comparison fair. It does not make people accept. The ITT is diluted by those who decline.

> [!question]- What is the gold medal mistake?
> Comparing those who actually took the treatment with the control group. Taking it was a choice, so selection bias returns.

> [!question]- An offer raises employment by 4 points and 25% take it up. Nobody else can get it. Find the TOT and state the assumption.
> $0.04/0.25 = 0.16$, or 16 points. The offer must have no effect on people who decline, either directly or through others.

> [!question]- Give one example of a direct effect of an offer and one of a spillover.
> **Direct:** an invitation boosts someone's confidence although they never attend. **Spillover:** an attendee passes on what they learned to someone who declined.

### 14.6 LATE (section 6)

> [!question]- Take-up is 70% with an offer and 20% without. What are the shares of always-takers, compliers and never-takers?
> Always-takers 20%, compliers $70-20=50$%, never-takers $100-70=30$%.

> [!question]- In that trial the ITT is 6 points. Find the LATE. Is it the TOT?
> $0.06/0.50 = 0.12$, or 12 points. It is not the TOT, because the treated include always-takers.

> [!question]- The ITT stays the same and the take-up gap doubles. What happens to the LATE?
> It halves. The same total gain is shared among twice as many compliers.

> [!question]- What is the LATE if (a) the ITT is zero and the gap is 0.4, (b) the gap is zero?
> (a) Zero: no effect on compliers. (b) Undefined: there are no compliers.

> [!question]- Which IV condition does random assignment *not* guarantee, and why does it matter?
> The exclusion restriction. The offer may affect outcomes by a route other than the treatment, and dividing would then credit the treatment with that effect.

> [!question]- Name four reasons the TOT might not be recoverable.
> Take-up is not recorded. The first stage is weak. The offer affects decliners. There are always-takers, so you get a LATE instead.

### 14.7 Comparing the effects (section 7)

> [!question]- When are all four effects equal?
> When everybody complies. (If everyone merely gains the same amount, ATE = TOT = LATE, and the ITT is still smaller.)

> [!question]- Which effect fits: (a) a higher school leaving age, (b) a leaflet campaign, (c) extending a voluntary scheme to those who had not joined?
> (a) ATE. (b) ITT. (c) ATU.

### 14.8 Measurement error and simultaneity (section 8)

> [!question]- Why does random error in $x$ cause bias, but random error in $y$ does not?
> Error in $x$ is part of both the regressor and the error term, so they are correlated. Error in $y$ only adds noise.

> [!question]- Cities with more police have more crime. Give the simultaneity explanation.
> High crime leads cities to hire more police, so the link can be positive even if police reduce crime.

### 14.9 Would it work elsewhere? (section 9)

> [!question]- Why might a tutoring pilot disappoint when rolled out nationally?
> Good tutors run short, and any benefit from getting ahead of others disappears when everyone is tutored.

> [!question]- What is the difference between selection bias and a selected sample?
> Selection bias: treated and untreated are not comparable with each other. Selected sample: the people studied are not representative of the population of interest.

### 14.10 Forecasting (section 10)

> [!question]- Why can a useful forecasting variable be a useless policy lever?
> It may move with the outcome only because something else drives both. Changing it leaves the real driver untouched.

> [!question]- An experiment has an $R^2$ of 0.03. Is its estimate worthless?
> No. $R^2$ measures how much variation is explained, not whether the coefficient is biased. Random assignment is what makes the estimate causal.

> [!question]- What does an accurate crime-prediction algorithm still not tell you?
> Whether using it reduces crime. That needs a comparison between similar forces that do and do not use it.

---

## 15. Self-test

Do these a day or more after the recall questions. All are [practice].

**1.** Four farmers are offered advice on fertiliser. The outcome is yield in tonnes. Only Eve and Farid take the advice.

| | $Y_0$ | $Y_1$ | $D$ |
|---|---|---|---|
| Eve | 2 | 6 | 1 |
| Farid | 3 | 6 | 1 |
| Grace | 6 | 7 | 0 |
| Hassan | 7 | 8 | 0 |

Compute the ATE, TOT, ATU, naive difference and selection bias. What would a naive analyst conclude, and what is true?

**2.** Job seekers are offered free bus passes at random. In the offered group 40% use one, and controls cannot get one. The offer raises employment by 6 percentage points. (a) What is the TOT, and what must you assume? (b) Suppose instead that 10% of controls bought their own pass. What do you estimate now, and for whom?

**3.** You regress average neighbourhood income in 2025 on whether the neighbourhood is on a bus rapid transit line opened in 2018. Should you control for (a) distance to the city centre and (b) car ownership in 2025?

**4.** A transport agency's model predicts fare evasion by station with an $R^2$ of 0.85. The director concludes that sending inspectors to the top-ranked stations will cut evasion. What has been shown, what has not, and how would you find out?

**5.** You regress test scores on self-reported screen time. What happens if (a) pupils misremember at random, (b) test scores are recorded with random error, (c) heavy users under-report?

---

## 16. Self-test answers

> [!success]- 1. Farmers
> Gains are 4, 3, 1 and 1.
> - $ATE = 9/4 = 2.25$. $TOT = 3.5$. $ATU = 1$.
> - Naive $= 6 - 6.5 = -0.5$.
> - Selection bias $= 2.5 - 6.5 = -4$. Check: $3.5 - 4 = -0.5$.
>
> The naive analyst concludes that the advice lowers yields. In fact everyone would gain, and those who took it gained most. Struggling farmers signed up, so the bias is large and negative.

> [!success]- 2. Bus passes
> (a) $TOT = 6/0.40 = 15$ percentage points, assuming the offer has no effect on people who do not use the pass, directly or through others.
> (b) $6/(0.40-0.10) = 20$ percentage points. This is a LATE for compliers: people who use a pass only because it is free. It is not the TOT, because the treated now include always-takers.

> [!success]- 3. Bus rapid transit
> (a) **Good control.** Distance to the centre affects income and where the line was built, and the line cannot change it.
> (b) **Bad control.** The line can change car ownership, which can affect access to jobs and so income. Car ownership measured before 2018 would be fine.

> [!success]- 4. Fare evasion
> The model shows where evasion happens. It does not show that inspectors reduce it. Evaders might move to other stations, or the top-ranked stations might respond least. Randomise inspectors across stations and compare evasion, watching for displacement to nearby stations. The high $R^2$ does not help with this question.

> [!success]- 5. Screen time
> (a) Attenuation: the estimate is pulled towards zero.
> (b) No bias, larger standard errors.
> (c) The error is systematic, so the attenuation formula does not apply. If heavy users under-report most, reported differences are smaller than true ones, and the effect per reported hour can be **exaggerated**.
