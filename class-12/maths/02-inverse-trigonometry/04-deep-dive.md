# Inverse Trigonometric Functions — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Why just these ranges?](#2-why-just-these-ranges)
3. [Values worth knowing](#3-values-worth-knowing)
4. [Where does the π come from?](#4-where-does-the-come-from)
5. [Graph of the double angle](#5-graph-of-the-double-angle)
6. [Largest and smallest values](#6-largest-and-smallest-values)
7. [Factor, then telescope](#7-factor-then-telescope)
8. [Arctangent makes pi](#8-arctangent-makes-pi)
9. [Angles in the sky](#9-angles-in-the-sky)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Seen | First step |
|---|---|
| $\sin^{-1}(\sin\ldots)$ | bring the angle into the range |
| negative input | pull out the minus: odd, or $\pi-\ldots$ |
| $\sin^{-1}$ and $\cos^{-1}$ together | $\frac\pi2-\ldots$ |
| different functions | triangle, all to $\tan^{-1}$ |
| two $\tan^{-1}$ | look at $xy$ against $1$ |
| $\sqrt{1\pm x^2}$ | substitution |
| equation | solve, then **test** |
| long sum | telescope |

</details>

---

<a id="2-why-just-these-ranges"></a>
## 2. Why just these ranges?

![2. Why just these ranges?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Three wishes: every value must be reached, only once, and the acute angles must be in it.

- $\sin$: from $-\frac\pi2$ to $\frac\pi2$ rises from $-1$ to $1$
- $\cos$: from $0$ to $\pi$ falls from $1$ to $-1$. On $\left[-\frac\pi2,\frac\pi2\right]$ it would never be negative
- $\sec=\frac1{\cos}$: takes the range of $\cos^{-1}$, without $\frac\pi2$

> [!NOTE]
> Some old books give $\sec^{-1}$ the range $\left[0,\frac\pi2\right)\cup\left[\pi,\frac{3\pi}2\right)$. NCERT and JEE use $[0,\pi]\setminus\lbrace \frac\pi2\rbrace$.

</details>

---

<a id="3-values-worth-knowing"></a>
## 3. Values worth knowing

![3. Values worth knowing](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $x$ | $\sin^{-1}x$ | $\cos^{-1}x$ | $\tan^{-1}x$ |
|---|---|---|---|
| $0$ | $0$ | $\frac\pi2$ | $0$ |
| $\frac12$ | $\frac\pi6$ | $\frac\pi3$ | |
| $\frac1{\sqrt3}$ | | | $\frac\pi6$ |
| $\frac1{\sqrt2}$ | $\frac\pi4$ | $\frac\pi4$ | |
| $\frac{\sqrt3}2$ | $\frac\pi3$ | $\frac\pi6$ | |
| $1$ | $\frac\pi2$ | $0$ | $\frac\pi4$ |
| $\sqrt3$ | | | $\frac\pi3$ |

Also: $\tan^{-1}(2-\sqrt3)=\frac\pi{12}$, $\ \tan^{-1}(\sqrt2-1)=\frac\pi8$, $\ \sin^{-1}\frac{\sqrt5-1}4=\frac\pi{10}$.

</details>

---

<a id="4-where-does-the-come-from"></a>
## 4. Where does the π come from?

![4. Where does the π come from?](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\tan(A+B)=\dfrac{x+y}{1-xy}$ is always right. But tangent does not know the angle, only the angle **up to a multiple of** $\pi$.

$A,B$ between $0$ and $\frac\pi2$. Is $A+B\lt\frac\pi2$?

$A\lt\frac\pi2-B\iff\tan A\lt\cot B\iff x\lt\dfrac1y\iff xy\lt1$.

So for $xy\gt1$ the sum lies between $\frac\pi2$ and $\pi$, and the principal value is $\pi$ too small.

> [!IMPORTANT]
> The coaching notes have the sign of this correction the wrong way round. Test: $\tan^{-1}1+\tan^{-1}1=\frac\pi2$.

</details>

---

<a id="5-graph-of-the-double-angle"></a>
## 5. Graph of the double angle

![5. Graph of the double angle](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y=\sin^{-1}\dfrac{2x}{1+x^2}$:

- $x=\pm1$: values $\pm\frac\pi2$, there a **sharp corner**
- between: $2\tan^{-1}x$ rises
- outside: falls back to $0$

**Derivative:** $\dfrac2{1+x^2}$ inside, $-\dfrac2{1+x^2}$ outside, none at $\pm1$.

> [!TIP]
> "Number of solutions" and "not differentiable at" questions: draw this graph.

</details>

---

<a id="6-largest-and-smallest-values"></a>
## 6. Largest and smallest values

![6. Largest and smallest values](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$S=(\sin^{-1}x)^2+(\cos^{-1}x)^2$. Put $u=\sin^{-1}x$:
$$S=u^2+\left(\frac\pi2-u\right)^2=2\left(u-\frac\pi4\right)^2+\frac{\pi^2}8$$

$u$ runs from $-\frac\pi2$ to $\frac\pi2$:

- smallest $\dfrac{\pi^2}8$ at $u=\frac\pi4$
- largest at $u=-\frac\pi2$: $\dfrac{5\pi^2}4$

> [!WARNING]
> Test **both** ends of $u$. At $u=\frac\pi2$ it is only $\frac{\pi^2}4$.

</details>

---

<a id="7-factor-then-telescope"></a>
## 7. Factor, then telescope

![7. Factor, then telescope](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Term | Trick | Sum to $\infty$ |
|---|---|---|
| $\tan^{-1}\frac1{n^2+n+1}$, $n\ge1$ | $n,\ n+1$ | $\frac\pi4$ |
| $\tan^{-1}\frac1{2n^2}$, $n\ge1$ | $\frac2{4n^2}$: $2n-1,\ 2n+1$ | $\frac\pi4$ |
| $\tan^{-1}\frac{2^{n-1}}{1+2^{2n-1}}$, $n\ge1$ | $2^{n-1},\ 2^n$ | $\frac\pi4$ |
| $\cot^{-1}(n^2+\frac34)$, $n\ge1$ | $n-\frac12,\ n+\frac12$ | $\tan^{-1}2$ |

**Method for** $\frac1{2n^2}$: multiply by $2$: $\dfrac2{4n^2}=\dfrac{(2n+1)-(2n-1)}{1+(2n+1)(2n-1)}$.

</details>

---

<a id="8-arctangent-makes-pi"></a>
## 8. Arctangent makes pi

![8. Arctangent makes pi](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\tan^{-1}x=x-\dfrac{x^3}3+\dfrac{x^5}5-\ldots$ for $|x|\le1$. Known in India since Madhava, around $1400$.

At $x=1$ it converges very slowly. Better with small numbers:
$$\frac\pi4=\tan^{-1}\frac12+\tan^{-1}\frac13\qquad\frac\pi4=4\tan^{-1}\frac15-\tan^{-1}\frac1{239}$$

**Check:** $2\tan^{-1}\frac15=\tan^{-1}\frac5{12}$, $4\tan^{-1}\frac15=\tan^{-1}\frac{120}{119}$, minus $\tan^{-1}1$: $\tan^{-1}\frac1{239}$.

</details>

---

<a id="9-angles-in-the-sky"></a>
## 9. Angles in the sky

![9. Angles in the sky](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**How large does something look?** An object of width $D$ at a distance $d$: angle $2\tan^{-1}\dfrac D{2d}$. The Moon: $3476$ km at $384400$ km gives $0.52^\circ$. The Sun: nearly the same. So total eclipses are possible.

**Distance of stars.** The nearest star shifts by $0.77$ arc seconds: $\tan^{-1}$ of the ratio Earth–Sun to star. For such small angles $\tan^{-1}x=x$.

**How long is a day?** Half of the day arc: $\cos^{-1}(-\tan\varphi\tan\delta)$, with the latitude $\varphi$ and the height $\delta$ of the Sun above the equator. At the equator: $\cos^{-1}0=90^\circ$: always $12$ hours. If the input leaves $[-1,1]$, the Sun does not set at all: the domain of $\cos^{-1}$ explains the polar day.

**Phase of the Moon.** The lit part is $\dfrac{1+\cos\alpha}2$. From a photograph $\cos^{-1}$ gives the angle $\alpha$ between Sun and Earth, seen from the Moon.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $\cos^{-1}(-x)=\pi-\cos^{-1}x$, not $-\cos^{-1}x$.
- [ ] $\sin^{-1}(\sin\theta)=\theta$ only in $\left[-\frac\pi2,\frac\pi2\right]$.
- [ ] $xy\gt1$: correction $\pm\pi$.
- [ ] $\tan^{-1}x+\tan^{-1}\frac1x=-\frac\pi2$ for negative $x$.
- [ ] $\cot^{-1}x$ of a negative number is larger than $\frac\pi2$.
- [ ] $\sin^{-1}x=\cos^{-1}\sqrt{1-x^2}$ only for $x\ge0$.
- [ ] Test the solutions of equations.
- [ ] $\sqrt{1+\cos2x}=\sqrt2\thinspace |\cos x|$: the bars.
- [ ] $\sin^{-1}x+\cos^{-1}x$ exists only for $|x|\le1$.
- [ ] Angles in radians: $\sin^{-1}(\sin10)=3\pi-10$.

</details>

---

