# Permutations and Combinations — Formula Sheet

> One page for the night before a test. **Print it:** [formula-sheet.pdf](./assets/formula-sheet.pdf)
> Not sure where a formula comes from? Go to [Concepts](./01-concepts.md).

![Permutations and Combinations formula sheet](./assets/formula-sheet.png)

---

# Same formulas as text (for copy and search)

## Basic numbers

$${}^nP_r=\frac{n!}{(n-r)!},\qquad\binom nr=\frac{n!}{r!\,(n-r)!},\qquad\binom nr=\binom n{n-r},\qquad\binom nr+\binom n{r-1}=\binom{n+1}r$$

- With repetition $n^r$. With equal things $\dfrac{n!}{p!\,q!\cdots}$. Circle $(n-1)!$, ring $\dfrac{(n-1)!}2$.

## Boxes

| | may be empty | none empty |
|---|---|---|
| identical things | $\binom{n+k-1}{k-1}$ | $\binom{n-1}{k-1}$ |
| different things | $k^n$ | $k^n-\binom k1(k-1)^n+\binom k2(k-2)^n-\cdots$ |

## Derangements, primes

$$D_n=n!\left(1-\frac1{1!}+\frac1{2!}-\dots\pm\frac1{n!}\right),\qquad\text{power of }p\text{ in }n!:\ \left[\frac np\right]+\left[\frac n{p^2}\right]+\cdots$$

- Diagonals $\dfrac{n(n-3)}2$, lines $\binom n2-\binom k2+1$, triangles $\binom n3-\binom k3$, grid paths $\binom{m+n}n$.
