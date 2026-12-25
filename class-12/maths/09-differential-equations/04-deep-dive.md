# Differential Equations — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Which method? Ask in this order](#1-which-method-ask-in-this-ord)
2. [Why does the integrating factor work?](#2-why-does-the-integrating-fac)
3. [Shifted homogeneous](#3-shifted-homogeneous)
4. [The limit of a linear equation](#4-the-limit-of-a-linear-equati)
5. [Where does the constant go?](#5-where-does-the-constant-go)
6. [$|y|$ and the sign](#6-and-the-sign)
7. [Exam traps checklist](#7-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-which-method-ask-in-this-ord"></a>
## 1. Which method? Ask in this order

![1. Which method? Ask in this order](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Question | Method |
|---|---|
| Can I separate? | $\int\frac{dy}g=\int f\thinspace dx$ |
| Only $ax+by+c$ inside? | $u=ax+by+c$ |
| All terms of equal degree? | $y=vx$ |
| $y$ and $y'$ only to power 1? | IF |
| $x$ only to power 1? | linear in $x$ |
| $y^n$ on the right? | Bernoulli |
| $x\thinspace dy\pm y\thinspace dx$ together? | ready-made piece |
| $f'(y)y'$ in it? | $z=f(y)$ |

</details>

---

<a id="2-why-does-the-integrating-fac"></a>
## 2. Why does the integrating factor work?

![2. Why does the integrating factor work?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

We want the left side to be one derivative. $(\mu y)'=\mu y'+\mu'y$. Compare with $\mu y'+\mu Py$: we need $\mu'=\mu P$: $\mu=e^{\int P\thinspace dx}$. That is all. A constant in $\int P\thinspace dx$ would only multiply both sides: leave it out.

</details>

---

<a id="3-shifted-homogeneous"></a>
## 3. Shifted homogeneous

![3. Shifted homogeneous](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'=\frac{ax+by+c}{a'x+b'y+c'}$: the two lines cut at $(h,k)$. Put $x=X+h$, $y=Y+k$: the constants vanish, homogeneous in $X,Y$. Parallel lines: put $u=ax+by$.

</details>

---

<a id="4-the-limit-of-a-linear-equati"></a>
## 4. The limit of a linear equation

![4. The limit of a linear equation](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$y'+ky=b$ with $k\gt0$: $y=\frac bk+Ce^{-kx}$. Every solution goes to $\frac bk$: tea, a charged capacitor, a falling drop with air drag, a tank: one equation, many stories.

</details>

---

<a id="5-where-does-the-constant-go"></a>
## 5. Where does the constant go?

![5. Where does the constant go?](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$C$ comes **at the integration**, not at the end. From $y\cdot x^2=\frac{x^4}4+C$ follows $y=\frac{x^2}4+\frac C{x^2}$, not $\frac{x^2}4+C$.

</details>

---

<a id="6-and-the-sign"></a>
## 6. $|y|$ and the sign

![6. |y| and the sign](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\ln|y|=x^2+C$ gives $|y|=e^Ce^{x^2}$, so $y=Ae^{x^2}$ with $A$ positive or negative. And $y=0$, lost by dividing, is back with $A=0$.

</details>

---

<a id="7-exam-traps-checklist"></a>
## 7. Exam traps checklist

![7. Exam traps checklist](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] Coefficient of $y'$ is $1$ before you read off $P$.
- [ ] Sign of $P$ inside.
- [ ] $e^{n\ln x}=x^n$, not $nx$.
- [ ] $C$ at once, multiplied later.
- [ ] Degree: roots and fractions away first.
- [ ] Count real constants after melting.
- [ ] $y=vx$: $y'=v+xv'$, not $v'$.
- [ ] Integral equation: do not forget the starting value.
- [ ] A solution of $y'=f$ cannot jump over a pole: take the branch with the starting point.

</details>

---

