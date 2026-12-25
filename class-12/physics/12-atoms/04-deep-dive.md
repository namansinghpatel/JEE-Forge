# Atoms — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [Radius and energy in four lines](#1-radius-and-energy-in-four-li)
2. [Why $U=2E$ and $K=-E$?](#2-why-and)
3. [Levels of hydrogen](#3-levels-of-hydrogen)
4. [Absorption at room temperature](#4-absorption-at-room-temperatu)
5. [Exam traps checklist](#5-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-radius-and-energy-in-four-li"></a>
## 1. Radius and energy in four lines

![1. Radius and energy in four lines](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. $\frac{mv^2}r=\frac{Ze^2}{4\pi\varepsilon_0r^2}$, so $mv^2=\frac{Ze^2}{4\pi\varepsilon_0r}$.
2. $mvr=n\hbar$. Divide line 1 (times $r$) by it: $v=\frac{Ze^2}{4\pi\varepsilon_0n\hbar}$.
3. $r=\frac{n\hbar}{mv}=\frac{4\pi\varepsilon_0n^2\hbar^2}{mZe^2}$.
4. $K=\frac12mv^2$, $U=-mv^2$, so $E=-\frac12mv^2=-\frac{mZ^2e^4}{8\varepsilon_0^2n^2h^2}$.

The form $-\frac{2\pi^2me^4}{n^2h^2}$ belongs to another unit system (cgs). With SI units it gives nonsense.

</details>

---

<a id="2-why-and"></a>
## 2. Why $U=2E$ and $K=-E$?

![2. Why U=2E and K=-E?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

This holds for every force $\propto\frac1{r^2}$ on a circle, also for satellites. For the spring force it is different: $K=U$, $E=2K$.

</details>

---

<a id="3-levels-of-hydrogen"></a>
## 3. Levels of hydrogen

![3. Levels of hydrogen](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $E$ (eV) | $-13.6$ | $-3.40$ | $-1.51$ | $-0.85$ | $-0.54$ | $-0.38$ |

Useful gaps: $10.2$ (2→1), $12.09$ (3→1), $12.75$ (4→1), $1.89$ (3→2), $2.55$ (4→2), $0.66$ (4→3).

</details>

---

<a id="4-absorption-at-room-temperatu"></a>
## 4. Absorption at room temperature

![4. Absorption at room temperature](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Cold hydrogen sits in $n=1$. So it absorbs only the **Lyman** lines. Balmer absorption is seen only in hot gas, for example in stars.

</details>

---

<a id="5-exam-traps-checklist"></a>
## 5. Exam traps checklist

![5. Exam traps checklist](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $Z^2$ in the energy, $Z$ in the speed, $\frac1Z$ in the radius.
- [ ] First **excited** state: $n=2$.
- [ ] Second line of Balmer: $4\to2$.
- [ ] Sample or one atom: $\frac{n(n-1)}2$ or $n-1$.
- [ ] Photon $11$ eV: not absorbed. Electron $11$ eV: gives $10.2$.
- [ ] Balmer limit $365$ nm is already ultraviolet.
- [ ] $K$ is positive; $K$ becomes smaller for larger $n$.
- [ ] X-rays: voltage moves $\lambda_{min}$, not the peaks.
- [ ] $K_\alpha$: $Z-1$; energy $\frac34\cdot13.6$.

</details>

---

