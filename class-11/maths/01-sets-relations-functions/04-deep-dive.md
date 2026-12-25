# Sets, Relations and Functions — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Ask the element, not the set](#1-ask-element)
2. [Inclusion–exclusion: why the signs change](#2-why-signs)
3. [Testing a relation in one minute](#3-testing)
4. [Equivalence relation = cutting into groups](#4-partition)
5. [Wavy curve for the domain](#5-wavy)
6. [The discriminant method and its two traps](#6-discriminant)
7. [Moving and stretching graphs](#7-transform)
8. [Working with [x] and {x}](#8-floor)
9. [How astronomers use sets and functions](#9-astronomy)
10. [Exam traps checklist](#10-exam-traps)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-ask-element"></a>
## 1. Ask the element, not the set

![1. Ask the element, not the set](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Most counting questions with subsets become easy if you go through the **elements** and ask: how many places can this one go?

| Question ($X$ has $n$ elements) | Choices for each element | Number |
|---|---|---|
| one subset $A$ | in, out | $2^n$ |
| pairs with $A\cap B=\varnothing$ | $A$, $B$, neither | $3^n$ |
| pairs with $A\cup B=X$ | only $A$, only $B$, both | $3^n$ |
| pairs with $A\subseteq B$ | out, only $B$, both | $3^n$ |
| pairs with $A\cap B=\varnothing$ and $A\cup B=X$ | $A$, $B$ | $2^n$ |

> [!TIP]
> If the order of $A$ and $B$ does not matter, halve carefully: the pair with $A=B$ is its own partner.

</details>

---

<a id="2-why-signs"></a>
## 2. Inclusion–exclusion: why the signs change

![2. Inclusion–exclusion: why the signs change](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take a person who is in **all three** sets. How often is he counted?
$$\underbrace{3}_{\text{singles}}-\underbrace{3}_{\text{pairs}}+\underbrace{1}_{\text{triple}} = 1$$

And a person in exactly two sets: $2-1+0=1$. So everybody is counted exactly once.

**The same idea** counts onto functions: take all functions, subtract those that miss one element, add back those that miss two.

> [!NOTE]
> For numbers divisible by $2$, $3$ or $5$ the pairs need the **LCM**: divisible by $4$ and $6$ means divisible by $12$, not $24$.

</details>

---

<a id="3-testing"></a>
## 3. Testing a relation in one minute

![3. Testing a relation in one minute](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Given as pairs:**

1. Reflexive: are **all** $(a,a)$ there?
2. Symmetric: does every $(a,b)$ with $a\ne b$ have its mirror pair?
3. Transitive: for every chain $a\to b\to c$ look for $(a,c)$. Do not forget $a\to b\to a$: it needs $(a,a)$.

**Given by a rule:** try $0$, $1$, negative numbers and fractions before you believe that it holds.

| Rule on $\mathbb R$ | R | S | T | Counterexample |
|---|---|---|---|---|
| $a-b\in\mathbb Z$ | yes | yes | yes | |
| $\lvert a-b\rvert\le1$ | yes | yes | no | $0,1,2$ |
| $a^2+b^2=1$ | no | yes | no | $(0,0)$; $0\to1\to0$ |
| $ab\ge0$ | yes | yes | no | $1\to0\to-1$ |

> [!WARNING]
> Symmetric and transitive do **not** give reflexive. An element without any partner breaks it.

</details>

---

<a id="4-partition"></a>
## 4. Equivalence relation = cutting into groups

![4. Equivalence relation = cutting into groups](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Every equivalence relation gives a cutting into classes, and every cutting gives an equivalence relation. So counting one means counting the other.

$n(R)$ = sum of the squares of the class sizes, because a class of $k$ elements gives $k^2$ pairs.

**Example.** On $4$ elements with classes of $3$ and $1$: $9+1=10$ pairs.

| Elements | 1 | 2 | 3 | 4 | 5 |
|---|---|---|---|---|---|
| Equivalence relations | $1$ | $2$ | $5$ | $15$ | $52$ |

> [!TIP]
> "The smallest equivalence relation that contains $(1,2)$ and $(2,3)$" = put $1,2,3$ into one class and leave all others alone.

</details>

---

<a id="5-wavy"></a>
## 5. Wavy curve for the domain

![5. Wavy curve for the domain](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Solve $\dfrac{(x-1)(x+2)^2}{(x-4)}\ge0$.

1. Zeros of numerator and denominator: $-2,1,4$. Mark them on a line.
2. Start on the far right with $+$ (if all factors have the form $x-a$).
3. Go left. At a factor with an **odd** power the sign changes, at an **even** power it stays.
4. Signs: right of $4$: $+$; between $1$ and $4$: $-$; left of $1$: $+$, also left of $-2$.
5. $\ge0$: zeros of the numerator belong to it, zeros of the denominator never.

$$x\in(-\infty,1]\cup(4,\infty)$$

> [!WARNING]
> With $\le0$ the point $x=-2$ would be a **single** extra solution: $[1,4)\cup\lbrace-2\rbrace$. Such points are often forgotten.

</details>

---

<a id="6-discriminant"></a>
## 6. The discriminant method and its two traps

![6. The discriminant method and its two traps](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y=\dfrac{ax^2+bx+c}{px^2+qx+r}$ → multiply out → quadratic in $x$ → $D\ge0$ → interval for $y$.

**Trap 1: the quadratic becomes linear.** For $y=\frac ap$ the $x^2$ term vanishes. Check separately whether this $y$ is reached.

**Trap 2: a common factor.** If numerator and denominator have a common zero, the method says "all real" but the function misses a value.

**Example:** $\dfrac{x^2-3x+2}{x^2-1} = \dfrac{(x-1)(x-2)}{(x-1)(x+1)} = \dfrac{x-2}{x+1}$ with $x\ne1$. It misses $y=1$ and also $y=-\frac12$, the value it would have at $x=1$.

> [!IMPORTANT]
> First step always: **factorise** and look for common factors. See [A14](./02-solved-numericals.md#a14--every-real-value).

</details>

---

<a id="7-transform"></a>
## 7. Moving and stretching graphs

![7. Moving and stretching graphs](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| New function | What happens to the graph |
|---|---|
| $f(x)+k$ | up by $k$ |
| $f(x-k)$ | to the **right** by $k$ |
| $-f(x)$ | mirror in the $x$-axis |
| $f(-x)$ | mirror in the $y$-axis |
| $kf(x)$ | stretched upward by $k$ |
| $f(kx)$ | squeezed sideways by $k$ |
| $\lvert f(x)\rvert$ | part below the axis is folded **up** |
| $f(\lvert x\rvert)$ | left half is replaced by the mirror image of the **right** half |

> [!TIP]
> Outside the bracket: acts on $y$, as expected. Inside the bracket: acts on $x$, the **opposite** of what you expect.

</details>

---

<a id="8-floor"></a>
## 8. Working with [x] and {x}

![8. Working with x and {x}](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Method 1.** Put $x=I+t$ with $I\in\mathbb Z$, $0\le t<1$. Then $[x]=I$ and $\lbrace x\rbrace=t$. Solve for $t$ and use $0\le t<1$ to find $I$.

**Method 2.** Put $[x]=n$ and use $n\le x<n+1$.

| Useful | |
|---|---|
| $[x]=n$ | $n\le x<n+1$ |
| $[x]\ge n$ | $x\ge n$ |
| $[x]<n$ | $x<n$ |
| $[x]>n$ | $x\ge n+1$ |
| $[x]+\left[x+\frac12\right]$ | $=[2x]$ |

> [!WARNING]
> $[x+y]$ is not always $[x]+[y]$. Take $0.6+0.6$: $[1.2]=1$, but $0+0=0$.

</details>

---

<a id="9-astronomy"></a>
## 9. How astronomers use sets and functions

![9. How astronomers use sets and functions](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Sorting stars** is an equivalence relation: "same spectral class" cuts all stars into the classes O, B, A, F, G, K, M. The Sun is in class G.

**Catalogues are sets.** A star map in radio light and one in X-rays are two sets of positions. Their intersection shows objects that shine in both, for example active galaxies.

**One quantity from another is a function.** For normal stars the mass gives the brightness: about $L\propto M^{3.5}$. It grows, so it is one-one and can be **undone**: from the brightness one gets the mass.

**When there is no inverse:** the brightness of a pulsating star goes up and down. One brightness belongs to many times. But the **period** gives the true brightness (Cepheid stars, Henrietta Leavitt 1912). This one-one function gave the first distances to other galaxies.

> [!NOTE]
> Astronomers' magnitudes are a **falling** function: the brighter the star, the smaller the number.

</details>

---

<a id="10-exam-traps"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\lbrace a\rbrace\in$ or $\subset$? Look at what the elements are.
- [ ] $\varnothing$ is a subset of every set, but not an element of every set.
- [ ] "Only", "exactly", "at least": three different numbers.
- [ ] Reflexive needs **every** $(a,a)$.
- [ ] $\log$: strictly positive. Root: not negative. Base: positive and not $1$.
- [ ] Base below $1$: turn the inequality round.
- [ ] $\sqrt{x^2}=\lvert x\rvert$.
- [ ] $[-1.3]=-2$.
- [ ] Onto depends on the codomain.
- [ ] $n^m$: outputs to the power of inputs.
- [ ] Cancel only after noting the forbidden values.
- [ ] $f^{-1}$ only for one-one **and** onto functions.

</details>

