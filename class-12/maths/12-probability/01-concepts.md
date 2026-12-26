# Probability — Concepts

> **Class 12 · Maths · Chapter 12** — what new knowledge does to a chance: conditional probability, independence, total probability and Bayes, random variables, mean and variance, the binomial distribution, then endless games, recursion, geometry and expected values
> **Prerequisites:** basic probability, events and counting (Class 11, Ch 7 and 14), geometric series (Class 11, Ch 9)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (Bayes, distribution with mean and variance). In Advanced: two-step experiments, games, conditional probability with counting. The binomial distribution is no longer in the NCERT book, but it helps with many questions; check the syllabus of your exam year.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is for revision.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

1. [Given that …](#1-given-that)
2. [One after the other](#2-one-after-the-other)
3. [Independent](#3-independent)
4. [All ways together](#4-all-ways-together)
5. [Looking back: Bayes](#5-looking-back-bayes)
6. [Random variable](#6-random-variable)
7. [Mean](#7-mean)
8. [Variance](#8-variance)
9. [Binomial distribution](#9-binomial-distribution)

**Advanced (JEE Main & Advanced depth):**

10. [Endless turns](#10-endless-turns)
11. [Step by step equations](#11-step-by-step-equations)
12. [Evidence again and again](#12-evidence-again-and-again)
13. [Chance as an area](#13-chance-as-an-area)
14. [Matching and drawing](#14-matching-and-drawing)
15. [Mean by parts](#15-mean-by-parts)
16. [🔭 Go deeper: which problem trains which idea](#16-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Probability concept map](./assets/cards/c0.webp)

---

<a id="1-given-that"></a>
## 1. Given that …

![1. Given that …](./assets/cards/c1.webp)

🎬 **Moving picture.** The world shrinks to B. Now count A only there.

![Moving picture: cond](./assets/anim/cond.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\mid B)=\frac{P(A\cap B)}{P(B)}}$$

$B$ has happened: $B$ is the new whole. $P(A'\mid B)=1-P(A\mid B)$. In general $P(A\mid B)\ne P(B\mid A)$.

</details>

---

<a id="2-one-after-the-other"></a>
## 2. One after the other

![2. One after the other](./assets/cards/c2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\cap B)=P(A)\thinspace P(B\mid A)}$$

Three: $P(ABC)=P(A)P(B\mid A)P(C\mid AB)$.

Without replacement: numbers go down in every step.

</details>

---

<a id="3-independent"></a>
## 3. Independent

![3. Independent](./assets/cards/c3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(A\cap B)=P(A)P(B)}$$

The same as $P(A\mid B)=P(A)$.

- then also $A,B'$; $A',B$; $A',B'$
- at least one of them: $1-P(A')P(B')P(C')\ldots$
- three events: all pairs **and** the triple
- **exclusive is not independent**: exclusive means $P(A\mid B)=0$

</details>

---

<a id="4-all-ways-together"></a>
## 4. All ways together

![4. All ways together](./assets/cards/c4.webp)

🎬 **Moving picture.** A thousand balls roll down the two branches.

![Moving picture: tree](./assets/anim/tree.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$E_1,E_2,\ldots$: exactly one of them happens.
$$\boxed{P(A)=P(E_1)P(A\mid E_1)+P(E_2)P(A\mid E_2)+\ldots}$$

Along a branch: multiply. Branches to the same end: add.

</details>

---

<a id="5-looking-back-bayes"></a>
## 5. Looking back: Bayes

![5. Looking back: Bayes](./assets/cards/c5.webp)

🎬 **Moving picture.** A thousand people are tested. Who stands in the group "positive"?

![Moving picture: bayes](./assets/anim/bayes.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{P(E_i\mid A)=\frac{P(E_i)P(A\mid E_i)}{\sum P(E_j)P(A\mid E_j)}}$$

In words: this branch divided by all branches to $A$.

</details>

---

<a id="6-random-variable"></a>
## 6. Random variable

![6. Random variable](./assets/cards/c6.webp)

🎬 **Moving picture.** Two dice, the sum: the columns grow to their shape.

![Moving picture: dist](./assets/anim/dist.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A number for each result. **Distribution:** all values with their probabilities, sum $1$.

</details>

---

<a id="7-mean"></a>
## 7. Mean

![7. Mean](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{E(X)=\sum x_ip_i}$$

$E(aX+b)=aE(X)+b$, $E(X+Y)=E(X)+E(Y)$ (**always**).

</details>

---

<a id="8-variance"></a>
## 8. Variance

![8. Variance](./assets/cards/c8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\mathrm{Var}(X)=E(X^2)-\bigl(E(X)\bigr)^2}$$

$\sigma=\sqrt{\mathrm{Var}(X)}$.

$\mathrm{Var}(aX+b)=a^2\thinspace \mathrm{Var}(X)$. $\mathrm{Var}(X+Y)=\mathrm{Var}X+\mathrm{Var}Y$ if **independent**.

</details>

---

<a id="9-binomial-distribution"></a>
## 9. Binomial distribution

![9. Binomial distribution](./assets/cards/c9.webp)

🎬 **Moving picture.** The chance p slides from left to right, and the hill goes with it.

![Moving picture: bino](./assets/anim/bino.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$n$ equal independent trials, chance $p$ each:
$$\boxed{P(X=r)=\binom nrp^rq^{n-r}}$$

Mean $np$, variance $npq$ (so variance $\lt$ mean). Most likely: whole part of $(n+1)p$; if $(n+1)p$ is whole: also one less.

</details>

---

<a id="10-endless-turns"></a>
## 10. Endless turns

![10. Endless turns](./assets/cards/c10.webp)

🎬 **Moving picture.** A and B throw in turn. Each round takes the same part of what is left.

![Moving picture: turns](./assets/anim/turns.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two take turns, chance $p$ each time:
$$\boxed{P(\text{first wins})=\frac p{1-q^2}=\frac1{1+q}}$$

Different chances $p_1,p_2$: $\frac{p_1}{1-q_1q_2}$.

</details>

---

<a id="11-step-by-step-equations"></a>
## 11. Step by step equations

![11. Step by step equations](./assets/cards/c11.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$p_n$ from $p_{n-1}$: write the last step only.
$$p_n=a\thinspace p_{n-1}+b\ \Rightarrow\ p_n=c+(p_0-c)a^n,\quad c=\frac b{1-a}$$

</details>

---

<a id="12-evidence-again-and-again"></a>
## 12. Evidence again and again

![12. Evidence again and again](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

After the first evidence the new chances are the start for the next. Odds form:
$$\frac{P(E_1\mid A)}{P(E_2\mid A)}=\frac{P(E_1)}{P(E_2)}\cdot\frac{P(A\mid E_1)}{P(A\mid E_2)}$$

</details>

---

<a id="13-chance-as-an-area"></a>
## 13. Chance as an area

![13. Chance as an area](./assets/cards/c13.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$P=\frac{\text{good area}}{\text{whole area}}$. Two times $x,y$: a square; $\lvert x-y\rvert\le w$: a strip.

</details>

---

<a id="14-matching-and-drawing"></a>
## 14. Matching and drawing

![14. Matching and drawing](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- nobody gets his own ($n$ things): $1-1+\frac1{2!}-\frac1{3!}+\ldots$
- $k$ good among the drawn: $\dfrac{\binom Kk\binom{N-K}{n-k}}{\binom Nn}$

</details>

---

<a id="15-mean-by-parts"></a>
## 15. Mean by parts

![15. Mean by parts](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Count with $0$ and $1$: $X=X_1+X_2+\ldots$, $E(X_i)=P(\text{part }i)$. Dependence does not matter.
Waiting for a chance $p$: $\boxed{E=\frac1p}$ trials.

</details>

---

<a id="16-go-deeper-which-problem-trai"></a>
## 16. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Given that | [B1](./02-solved-numericals.md#b1--both-ways), [B2](./02-solved-numericals.md#b2--two-children), [B3](./02-solved-numericals.md#b3--red-and-black-die), [P1](./03-practice.md#p1--smaller-world), [P2](./03-practice.md#p2--rest) | [P16](./03-practice.md#p16--sum-and-one) | [A14](./02-solved-numericals.md#a14--three-numbers) |
| One after the other | [B4](./02-solved-numericals.md#b4--cards), [P3](./03-practice.md#p3--two-reds) | [P17](./03-practice.md#p17--good-pack) |  |
| Independent | [B5](./02-solved-numericals.md#b5--one-die), [B6](./02-solved-numericals.md#b6--find-p), [B7](./02-solved-numericals.md#b7--two-try), [P4](./03-practice.md#p4--independent), [P5](./03-practice.md#p5--neither) | [M8](./02-solved-numericals.md#m8--two-unknowns), [M13](./02-solved-numericals.md#m13--three-independent), [M14](./02-solved-numericals.md#m14--pairs-only), [P18](./03-practice.md#p18--both), [P19](./03-practice.md#p19--three-shots) | [A1](./02-solved-numericals.md#a1--four-solvers), [A13](./02-solved-numericals.md#a13--true) |
| All ways | [B8](./02-solved-numericals.md#b8--two-bags), [P6](./03-practice.md#p6--two-ways) | [M9](./02-solved-numericals.md#m9--two-more), [P20](./03-practice.md#p20--two-boxes) |  |
| Bayes | [B9](./02-solved-numericals.md#b9--three-machines), [P7](./03-practice.md#p7--back), [P8](./03-practice.md#p8--which-factory) | [M1](./02-solved-numericals.md#m1--rare-disease), [M2](./02-solved-numericals.md#m2--the-truth), [M3](./02-solved-numericals.md#m3--lost-card), [P21](./03-practice.md#p21--three-coins-in-a-box), [P22](./03-practice.md#p22--drivers), [P23](./03-practice.md#p23--know-or-guess) |  |
| Random variable | [B10](./02-solved-numericals.md#b10--find-k), [B11](./02-solved-numericals.md#b11--three-coins), [P9](./03-practice.md#p9--missing-value) | [P24](./03-practice.md#p24--difference) |  |
| Mean | [P10](./03-practice.md#p10--fair-game), [P11](./03-practice.md#p11--shift) | [M7](./02-solved-numericals.md#m7--the-larger-one), [P25](./03-practice.md#p25--two-balls) |  |
| Variance | [B12](./02-solved-numericals.md#b12--one-die-again), [P12](./03-practice.md#p12--stretch) | [M12](./02-solved-numericals.md#m12--squares), [P26](./03-practice.md#p26--two-values), [P27](./03-practice.md#p27--two-dice) |  |
| Binomial | [B13](./02-solved-numericals.md#b13--six-throws), [B14](./02-solved-numericals.md#b14--back-to-n-and-p), [B15](./02-solved-numericals.md#b15--at-least-one-six), [P13](./03-practice.md#p13--three-heads), [P14](./03-practice.md#p14--mean-and-spread), [P15](./03-practice.md#p15--one-question) | [M4](./02-solved-numericals.md#m4--how-often), [M6](./02-solved-numericals.md#m6--hits), [M10](./02-solved-numericals.md#m10--most-likely), [M11](./02-solved-numericals.md#m11--bulbs), [M15](./02-solved-numericals.md#m15--given-one-head), [P28](./03-practice.md#p28--equal-neighbours), [P29](./03-practice.md#p29--possible), [P30](./03-practice.md#p30--odd-number) |  |
| Endless turns |  | [M5](./02-solved-numericals.md#m5--in-turn) | [A12](./02-solved-numericals.md#a12--six-before-seven), [P31](./03-practice.md#p31--three-players), [P32](./03-practice.md#p32--second-one) |
| Step by step |  |  | [A3](./02-solved-numericals.md#a3--three-friends), [A4](./02-solved-numericals.md#a4--no-two-heads), [A11](./02-solved-numericals.md#a11--waiting-for-a-pattern), [P33](./03-practice.md#p33--long-run), [P34](./03-practice.md#p34--weather) |
| Evidence again |  |  | [A2](./02-solved-numericals.md#a2--two-urns), [A8](./02-solved-numericals.md#a8--which-bag), [A15](./02-solved-numericals.md#a15--which-coin), [P35](./03-practice.md#p35--twice-positive), [P36](./03-practice.md#p36--two-witnesses) |
| Area |  |  | [A5](./02-solved-numericals.md#a5--meeting), [A6](./02-solved-numericals.md#a6--broken-stick), [P37](./03-practice.md#p37--point-in-a-circle), [P38](./03-practice.md#p38--sum-below), [P39](./03-practice.md#p39--real-roots) |
| Matching |  |  | [A7](./02-solved-numericals.md#a7--wrong-envelopes), [P40](./03-practice.md#p40--three-hats), [P41](./03-practice.md#p41--two-aces), [P42](./03-practice.md#p42--same-birthday) |
| Mean by parts |  |  | [A9](./02-solved-numericals.md#a9--two-matches), [A10](./02-solved-numericals.md#a10--different-faces), [P43](./03-practice.md#p43--waiting), [P44](./03-practice.md#p44--right-hats), [P45](./03-practice.md#p45--runs) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c17.webp)

> $P(A\mid B)=\frac{P(AB)}{P(B)}$. Branch: multiply, ends: add. Bayes: this branch by all branches. Independent: $P(AB)=P(A)P(B)$; at least one: $1-$ none. $E=\sum xp$, $\mathrm{Var}=E(X^2)-E^2$. Binomial: $\binom nrp^rq^{n-r}$, $np$, $npq$. In turns: $\frac1{1+q}$. Means always add.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
