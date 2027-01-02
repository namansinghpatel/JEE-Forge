# Sets, Relations and Functions — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> ⚡ **Flash sheet** (opens in the browser, on laptop and phone): [open](https://namansinghpatel.github.io/JEE-Forge/flash/m01-sets-relations-functions.html)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Sets, relations and functions formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Sets

$$n(A\cup B) = n(A)+n(B)-n(A\cap B), \qquad (A\cup B)' = A'\cap B', \qquad (A\cap B)' = A'\cup B'$$

$$n(A\cup B\cup C) = \sum n(A)-\sum n(A\cap B)+n(A\cap B\cap C)$$

- Subsets: $2^n$. Pairs with $A\cap B=\varnothing$: $3^n$.

## Counting, for m inputs and n outputs

| What | Number |
|---|---|
| relations | $2^{mn}$ |
| functions | $n^m$ |
| one-one | $n(n-1)\cdots(n-m+1)$ |
| onto | $n^m-\binom n1(n-1)^m+\binom n2(n-2)^m-\cdots$ |
| reflexive relations on $m$ elements | $2^{m^2-m}$ |
| symmetric relations | $2^{m(m+1)/2}$ |
| equivalence relations | $1,2,5,15,52$ |

## Domain

- $\frac1g$: $g\ne0$. $\sqrt g$: $g\ge0$. $\log_ag$: $g>0$, $a>0$, $a\ne1$.

## Range

- Solve $y=f(x)$ for $x$; quadratic: $D\ge0$. Check $y$ that makes it linear, and common factors.
- $a\sin x+b\cos x$: from $-\sqrt{a^2+b^2}$ to $\sqrt{a^2+b^2}$.

## Functions

$$(g\circ f)(x) = g(f(x)), \qquad (g\circ f)^{-1} = f^{-1}\circ g^{-1}, \qquad x-1<[x]\le x$$

- Period of $f(kx)$: $\dfrac T{\lvert k\rvert}$. Even: $f(-x)=f(x)$. Odd: $f(-x)=-f(x)$.
- $f(x)=\dfrac{a^x}{a^x+\sqrt a}$: $f(x)+f(1-x)=1$.
