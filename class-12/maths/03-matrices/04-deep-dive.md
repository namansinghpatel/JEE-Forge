# Matrices — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Why row times column?](#1-why-row-times-column)
2. [Why does $(AB)^T$ turn the order?](#2-why-does-turn-the-order)
3. [$AB=O$, but neither is zero](#3-but-neither-is-zero)
4. [The equation of a $2\times2$ matrix, checked](#4-the-equation-of-a-matrix-che)
5. [Exam traps checklist](#5-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-why-row-times-column"></a>
## 1. Why row times column?

![1. Why row times column?](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two steps: $x=a_1u+a_2v$ and $u=b_1p+b_2q$, $v=b_3p+b_4q$. Put in: the coefficient of $p$ is $a_1b_1+a_2b_3$: row times column. So $AB$ means: do $B$, then $A$.

</details>

---

<a id="2-why-does-turn-the-order"></a>
## 2. Why does $(AB)^T$ turn the order?

![2. Why does (AB)^T turn the order?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Element $(j,i)$ of $AB$ is row $j$ of $A$ times column $i$ of $B$. That is row $i$ of $B^T$ times column $j$ of $A^T$.
The same with the inverse: socks on, shoes on; back: shoes off, socks off.

</details>

---

<a id="3-but-neither-is-zero"></a>
## 3. $AB=O$, but neither is zero

![3. AB=O, but neither is zero](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\begin{pmatrix}1&2\cr 2&4\end{pmatrix}\begin{pmatrix}2&-6\cr -1&3\end{pmatrix}=O$. Such matrices have no inverse. If $\lvert A\rvert\ne0$: $AB=O\Rightarrow B=O$, and one may cancel $A$ (from the **same side**).

</details>

---

<a id="4-the-equation-of-a-matrix-che"></a>
## 4. The equation of a $2\times2$ matrix, checked

![4. The equation of a 2\times2 matrix, checked](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\begin{pmatrix}a&b\cr c&d\end{pmatrix}^2=\begin{pmatrix}a^2+bc&b(a+d)\cr c(a+d)&d^2+bc\end{pmatrix}$. Take away $(a+d)A$: only $(bc-ad)I$ is left. So $A^2-(a+d)A+(ad-bc)I=O$.

</details>

---

<a id="5-exam-traps-checklist"></a>
## 5. Exam traps checklist

![5. Exam traps checklist](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $(A+B)^2=A^2+2AB+B^2$ only if $AB=BA$.
- [ ] $A^2=O$ does not mean $A=O$. $A^2=I$ does not mean $A=\pm I$.
- [ ] $X$ in $AX=B$: $A^{-1}B$; in $XA=B$: $BA^{-1}$.
- [ ] $(AB)^2=ABAB$, not $A^2B^2$.
- [ ] $f(A)=A^2+3$: write $3I$.
- [ ] Skew: diagonal zero.
- [ ] Never mix row and column steps when you look for the inverse.
- [ ] $(A+B)^{-1}\ne A^{-1}+B^{-1}$.

</details>

---

