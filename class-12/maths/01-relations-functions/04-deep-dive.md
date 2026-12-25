# Relations and Functions — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Why reflexive cannot be left out](#2-why-reflexive-cannot-be-left)
3. [Relations as tables](#3-relations-as-tables)
4. [Counting onto functions](#4-counting-onto-functions)
5. [One-one and derivative](#5-one-one-and-derivative)
6. [Which half of the composition decides?](#6-which-half-of-the-compositio)
7. [Solving an equation with f step by step](#7-solving-an-equation-with-f-s)
8. [Graph moves](#8-graph-moves)
9. [Functions in the sky](#9-functions-in-the-sky)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Question | First step |
|---|---|
| is $R$ an equivalence relation? | look for a counterexample to transitive |
| how many relations or functions? | table of free choices |
| one-one? | derivative, or two inputs with one output |
| onto? | range against the written codomain |
| $f^{-1}$? | bijective? then solve for $x$ |
| equation with $f$ | put in $0$, $1$, $-x$, $\frac1x$ |
| $f(f(\ldots))$ | two or three steps, look for a cycle |

> [!IMPORTANT]
> Always write down domain and codomain first. Half of all mistakes are made there.

</details>

---

<a id="2-why-reflexive-cannot-be-left"></a>
## 2. Why reflexive cannot be left out

![2. Why reflexive cannot be left out](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A false proof: "Symmetric: $aRb\Rightarrow bRa$. Transitive: $aRb,\ bRa\Rightarrow aRa$. So reflexive follows."

**Where is the gap?** It needs a $b$ with $aRb$. An element without any partner has none.

**Example:** $A=\lbrace 1,2,3\rbrace$, $R=\lbrace (1,1),(1,2),(2,1),(2,2)\rbrace$: symmetric and transitive, but $(3,3)$ is missing.

> [!NOTE]
> A favourite assertion–reason question.

</details>

---

<a id="3-relations-as-tables"></a>
## 3. Relations as tables

![3. Relations as tables](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write $1$ in row $a$, column $b$ if $aRb$.

| Property | Table |
|---|---|
| reflexive | diagonal full of $1$ |
| symmetric | mirror image in the diagonal |
| antisymmetric | mirror cells never both $1$ |
| equivalence | after sorting: square blocks along the diagonal |

**Counting:** diagonal $n$ cells, mirror pairs $\dfrac{n(n-1)}2$. Free choice for each: $2$ on the diagonal, $4$ for a pair (symmetric: $2$, antisymmetric: $3$).

> [!TIP]
> Only for transitive relations there is no simple formula. On $3$ elements there are $171$.

</details>

---

<a id="4-counting-onto-functions"></a>
## 4. Counting onto functions

![4. Counting onto functions](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$m$ balls into $n$ boxes, no box empty. All: $n^m$. Subtract those that miss a box, add back those that miss two:
$$\text{onto}=\sum_{k=0}^n(-1)^k\binom nk(n-k)^m$$

| $m$ | $n=2$ | $n=3$ | $n=4$ |
|---|---|---|---|
| $3$ | $6$ | $6$ | |
| $4$ | $14$ | $36$ | $24$ |
| $5$ | $30$ | $150$ | $240$ |
| $6$ | $62$ | $540$ | $1560$ |

> [!TIP]
> $m=n+1$: one box gets two balls: $\dbinom{n+1}2n!$. Quick check: $\dbinom42\cdot3!=36$.

</details>

---

<a id="5-one-one-and-derivative"></a>
## 5. One-one and derivative

![5. One-one and derivative](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$f$ differentiable on an interval: one-one $\iff$ $f'$ does not change its sign and is not zero on a whole piece.

- $x^3$: $f'(0)=0$, but still one-one. A single zero does no harm
- $x^3+ax^2+bx+c$: one-one for $a^2\le3b$
- $ax+\sin x$: one-one for $|a|\ge1$

**Domain with gaps:** the test works only on each piece. $\dfrac1x$ falls on both pieces, and is one-one on the whole. $\tan x$ rises on every piece, but is many-one.

> [!WARNING]
> Never use $f'$ across a gap.

</details>

---

<a id="6-which-half-of-the-compositio"></a>
## 6. Which half of the composition decides?

![6. Which half of the composition decides?](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$g\circ f$ is **one-one**: $f$ must be one-one. ($f$ comes first. What $f$ throws together, $g$ cannot separate.)

$g\circ f$ is **onto**: $g$ must be onto. ($g$ comes last.)

**Not needed:** $f:\lbrace 1\rbrace \to\lbrace 1,2\rbrace$, $f(1)=1$, and $g:\lbrace 1,2\rbrace \to\lbrace 1\rbrace$. $g\circ f$ is bijective, but $g$ is not one-one and $f$ is not onto.

> [!TIP]
> $g(f(x))=x$ for all $x$ does not yet mean $g=f^{-1}$. Check $f(g(y))=y$, too.

</details>

---

<a id="7-solving-an-equation-with-f-s"></a>
## 7. Solving an equation with f step by step

![7. Solving an equation with f step by step](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Example:** $f(x+y)=f(x)+f(y)+2xy$, $f(1)=4$, $f$ differentiable.

1. $x=y=0$: $f(0)=0$.
2. Difference quotient: $\dfrac{f(x+h)-f(x)}h=\dfrac{f(h)}h+2x$.
3. $h\to0$: $f'(x)=f'(0)+2x$.
4. $f(x)=x^2+cx$. $f(1)=4$: $c=3$.

**Without derivative:** guess the disturbing part. $g(x)=f(x)-x^2$ satisfies $g(x+y)=g(x)+g(y)$.

> [!NOTE]
> For whole numbers only: $f(n+1)=f(n)+f(1)+2n$, then add up.

</details>

---

<a id="8-graph-moves"></a>
## 8. Graph moves

![8. Graph moves](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| New function | What happens to the graph |
|---|---|
| $f(x-a)$ | $a$ to the right |
| $f(x)+b$ | $b$ up |
| $f(ax)$ | pressed together $a$ times in $x$ |
| $-f(x)$ | mirror in the $x$-axis |
| $f(-x)$ | mirror in the $y$-axis |
| $\lvert f(x)\rvert$ | lower part folded up |
| $f(\lvert x\rvert)$ | right half copied to the left |
| $f^{-1}(x)$ | mirror in $y=x$ |

**Order:** $f(ax+b)$: first shift by $b$, then press by $a$.

> [!TIP]
> Number of solutions of $|f(x)|=k$: draw, fold, count.

</details>

---

<a id="9-functions-in-the-sky"></a>
## 9. Functions in the sky

![9. Functions in the sky](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Brightness of stars.** Astronomers use magnitudes: $m=-2.5\lg\dfrac F{F_0}$. The function is falling: bright stars have small or negative numbers. The **inverse** $\dfrac F{F_0}=10^{-0.4m}$ gives the light. Five magnitudes are a factor of $100$.

**Classes.** Astronomers sort stars into O, B, A, F, G, K, M by their lines. "Has the same class as" is an equivalence relation. The Sun is a G star.

**Periodic functions.** The light of some stars repeats like $f(t+T)=f(t)$. From $T$ alone one finds their true brightness, and from that the distance.

**Kepler's equation** $M=E-e\sin E$ connects time and place on an orbit. For $e\lt1$ it is one-one (derivative $1-e\cos E\gt0$), so the inverse exists. But no formula for it exists: computers find it by repeated composition.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Reflexive needs **all** elements of the set.
- [ ] A single pair $(1,2)$ is transitive.
- [ ] Onto: look at the codomain.
- [ ] $f\circ g$: first $g$.
- [ ] Domain of $f\circ g$: also the domain of $g$.
- [ ] $f^{-1}(x)\ne\dfrac1{f(x)}$.
- [ ] Domain of $f^{-1}$ = range of $f$.
- [ ] $f'(x)=0$ at a single point is allowed for one-one.
- [ ] Odd function with $0$ in the domain: $f(0)=0$.
- [ ] $[-2.3]=-3$, $\lbrace -2.3\rbrace =0.7$.

</details>

---

