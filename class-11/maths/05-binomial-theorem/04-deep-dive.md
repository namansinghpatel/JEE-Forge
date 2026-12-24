# Binomial Theorem — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Three faces of one number](#1-three-faces-of-one-number)
2. [Comparing coefficients: a machine for identities](#2-comparing-coefficients-a-mac)
3. [Integer part of a sum with roots](#3-integer-part-of-a-sum-with-r)
4. [Finding the last digits](#4-finding-the-last-digits)
5. [Half sums with alternating signs](#5-half-sums-with-alternating-s)
6. [Picking every third coefficient](#6-picking-every-third-coeffici)
7. [Why 1.01 to the power 1000 is large](#7-why-1-01-to-the-power-1000-i)
8. [Small x in physics](#8-small-x-in-physics)
9. [How astronomers use the binomial series](#9-how-astronomers-use-the-bino)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-three-faces-of-one-number"></a>
## 1. Three faces of one number

![1. Three faces of one number](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\binom nr$ is

1. the number of ways to choose $r$ of $n$ things,
2. the number in row $n$ of Pascal's triangle,
3. the coefficient of $x^r$ in $(1+x)^n$.

Each identity can be proved in three ways: with a story, with the triangle, with polynomials. If one way is hard, try another.

> [!NOTE]
> In India the triangle is known as *Meru Prastara*. Pingala's work on verse metres led to it, and Halayudha described it clearly in the $10^{\text{th}}$ century, about $700$ years before Pascal.

</details>

---

<a id="2-comparing-coefficients-a-mac"></a>
## 2. Comparing coefficients: a machine for identities

![2. Comparing coefficients: a machine for identities](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Write the same polynomial in two ways and compare one power.

$(1+x)^m(1+x)^n=(1+x)^{m+n}$, coefficient of $x^r$:
$$\sum_k\binom mk\binom n{r-k}=\binom{m+n}r$$

$(1+x)^n(1-x)^n=(1-x^2)^n$ gives $C_0^2-C_1^2+C_2^2-\dots$: it is $0$ for odd $n$ and $(-1)^{n/2}\binom n{n/2}$ for even $n$.

> [!TIP]
> Lower numbers with a **constant sum** → product of two brackets. Constant **difference** → first use $\binom nr=\binom n{n-r}$.

</details>

---

<a id="3-integer-part-of-a-sum-with-r"></a>
## 3. Integer part of a sum with roots

![3. Integer part of a sum with roots](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$R=(a+\sqrt b)^n$ with $0<|a-\sqrt b|<1$. Take the partner $G=(a-\sqrt b)^n$.

1. $R+G$ (or $R-G$) is an integer, because the roots cancel.
2. $0<|G|<1$.
3. So $R$ is an integer minus or plus a small number.

For $a>\sqrt b$: $[R]=R+G-1$, and $1-f=G$.

**Example:** $(\sqrt2+1)^6+(\sqrt2-1)^6=198$, so $\left[(\sqrt2+1)^6\right]=197$.

> [!TIP]
> $R\cdot G=(a^2-b)^n$ is often $1$. That is why "find $R(1-f)$" has a nice answer.

</details>

---

<a id="4-finding-the-last-digits"></a>
## 4. Finding the last digits

![4. Finding the last digits](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Last $k$ digits = remainder of division by $10^k$. Write the number as (multiple of $10$) $\pm1$. The terms with $10^k$ or higher disappear.

**$17^{256}$, three digits:** $(290-1)^{128}$: three terms are enough, because $290^3$ ends with $000$.
$$1-128\cdot290+8128\cdot84100\equiv1-120+800=681\pmod{1000}$$

> [!TIP]
> Useful starts: $3^2=10-1$, $7^2=50-1$, $17^2=290-1$, $11=10+1$, $19=20-1$.

</details>

---

<a id="5-half-sums-with-alternating-s"></a>
## 5. Half sums with alternating signs

![5. Half sums with alternating signs](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

If the alternating sum stops early:
$$\binom n0-\binom n1+\binom n2-\dots+(-1)^k\binom nk=(-1)^k\binom{n-1}k$$

**Why?** Replace each $\binom nr$ by $\binom{n-1}r+\binom{n-1}{r-1}$: everything telescopes.

**Without signs** there is no such formula. Only the half: for odd $n$ the first half of all $\binom nr$ adds up to $2^{n-1}$.

</details>

---

<a id="6-picking-every-third-coeffici"></a>
## 6. Picking every third coefficient

![6. Picking every third coefficient](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

With the cube roots of unity (Chapter 2): put $x=1,\omega,\omega^2$ into $(1+x)^n$ and add. Only multiples of $3$ survive:
$$\binom n0+\binom n3+\binom n6+\dots=\frac{2^n+2\cos\frac{n\pi}3}3$$

$n=6$: $\dfrac{64+2}3=22=1+20+1$. Correct.

> [!NOTE]
> The same idea with $i$ picks every fourth.

</details>

---

<a id="7-why-1-01-to-the-power-1000-i"></a>
## 7. Why 1.01 to the power 1000 is large

![7. Why 1.01 to the power 1000 is large](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$(1+x)^n\ge1+nx$ for $x\ge-1$ and natural $n$ (Bernoulli).

$1.01^{1000}\ge1+10=11$. In truth it is about $20959$. Compound growth is much faster than it feels.

As $n$ grows, $\left(1+\dfrac1n\right)^n$ comes closer and closer to $e=2.718\dots$ The binomial theorem shows why:
$$1+1+\frac1{2!}\left(1-\frac1n\right)+\frac1{3!}\left(1-\frac1n\right)\left(1-\frac2n\right)+\cdots$$

</details>

---

<a id="8-small-x-in-physics"></a>
## 8. Small x in physics

![8. Small x in physics](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Formula | For small $x$ |
|---|---|
| $g$ at the height $h$ | $g\left(1+\frac hR\right)^{-2}\approx g\left(1-\frac{2h}R\right)$ |
| period of a pendulum, length grows by the part $x$ | $T\sqrt{1+x}\approx T\left(1+\frac x2\right)$ |
| kinetic energy at low speed | $mc^2\left(\left(1-\frac{v^2}{c^2}\right)^{-1/2}-1\right)\approx\frac12mv^2$ |
| error of a power | $\frac{\Delta(x^n)}{x^n}\approx n\thinspace \frac{\Delta x}x$ |

> [!TIP]
> "$h\ll R$" or "small" in a question is an invitation: take out the large part and use $1+nx$.

</details>

---

<a id="9-how-astronomers-use-the-bino"></a>
## 9. How astronomers use the binomial series

![9. How astronomers use the binomial series](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Redshift.** Light of a galaxy that moves away with $\beta=\dfrac vc$ is stretched by $\sqrt{\dfrac{1+\beta}{1-\beta}}\approx1+\beta$. So for near galaxies the stretching $z$ gives the speed directly: $v\approx cz$.

**Tides.** The Moon pulls the near side of the Earth more strongly than the centre. The difference is $\dfrac{GM}{d^2}\left(\left(1-\dfrac Rd\right)^{-2}-1\right)\approx\dfrac{2GMR}{d^3}$. That is why tides fall with $d^3$, not with $d^2$, and why the small near Moon does more than the huge far Sun.

> [!NOTE]
> Newton found the series for any exponent around 1665, as a student of about $22$.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $T_{r+1}$ has $b^r$, $T_r$ has $b^{r-1}$.
- [ ] Bracket around $2x$ and $-3$.
- [ ] Coefficient or binomial coefficient?
- [ ] $r$ must be an integer from $0$ to $n$.
- [ ] Two middle terms for odd $n$.
- [ ] $r=0$ counts too.
- [ ] Remainder not negative.
- [ ] Sum of coefficients: $x=1$, not $x=0$.
- [ ] $|x|<1$ for other exponents.
- [ ] Product of brackets: collect **all** ways to get the power.

</details>

---

