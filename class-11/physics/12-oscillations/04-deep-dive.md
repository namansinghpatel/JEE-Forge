# Oscillations — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for every question](#1-a-plan-for-every-question)
2. [Why is nearly everything harmonic?](#2-why-is-nearly-everything-har)
3. [The energy way](#3-the-energy-way)
4. [Dry friction: a table of turning points](#4-dry-friction-a-table-of-turn)
5. [Large swings](#5-large-swings)
6. [Best place to hang a body](#6-best-place-to-hang-a-body)
7. [Resonance: good and bad](#7-resonance-good-and-bad)
8. [Two coupled oscillators](#8-two-coupled-oscillators)
9. [How astronomers use oscillations](#9-how-astronomers-use-oscillat)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-every-question"></a>
## 1. A plan for every question

![1. A plan for every question](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Where is the **centre** (total force zero)?
2. What is $\omega$? Force, torque or energy way.
3. What is $A$? The distance from the centre where $v=0$, or $\sqrt{x^2+v^2/\omega^2}$.
4. What is asked?

| Asked | Use |
|---|---|
| speed at a place | $\omega\sqrt{A^2-x^2}$ |
| time between two places | circle |
| greatest force, contact, slipping | $m\omega^2A$ |
| after a hit | momentum, then step 3 |

> [!IMPORTANT]
> Most mistakes happen in step 1: the centre is not where the spring is relaxed.

</details>

---

<a id="2-why-is-nearly-everything-har"></a>
## 2. Why is nearly everything harmonic?

![2. Why is nearly everything harmonic?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Take any potential energy with a minimum at $x_0$. Close to it every smooth curve looks like a parabola:
$$U(x)\approx U_0+\frac12U''(x_0)(x-x_0)^2$$

So for **small** shifts the force is $-kx$ with $k=U''(x_0)$.

**Example:** atoms in a molecule, with $U=\dfrac a{x^2}-\dfrac bx$. Minimum: $x_0=\dfrac{2a}b$. There $U''=\dfrac{6a}{x_0^4}-\dfrac{2b}{x_0^3}=\dfrac{b^4}{8a^3}$.

> [!NOTE]
> That is why chemists, engineers and astronomers all use the same small formula.

</details>

---

<a id="3-the-energy-way"></a>
## 3. The energy way

![3. The energy way](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

When several parts move, write the total energy with **one** coordinate:
$$E=\frac12Kx^2+\frac12Mv^2=\text{const.}\quad\Rightarrow\quad\omega=\sqrt{\frac KM}$$

**Example:** block $m$ hangs on a string over a pulley ($I$, $R$), the other end is fixed to a spring $k$.
$$E=\frac12kx^2+\frac12\left(m+\frac I{R^2}\right)v^2$$

So $T=2\pi\sqrt{\dfrac{m+I/R^2}k}$. No tensions needed.

> [!TIP]
> Gravity ($mgx$) only shifts the centre. Leave it out and measure $x$ from the rest position.

</details>

---

<a id="4-dry-friction-a-table-of-turn"></a>
## 4. Dry friction: a table of turning points

![4. Dry friction: a table of turning points](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Block $1$ kg, $k=100$ N/m, $\mu=0.1$, start at $9$ cm. Shift of the centre: $1$ cm.

| Half swing | Centre | From | To |
|---|---|---|---|
| 1 | $+1$ | $9$ | $-7$ |
| 2 | $-1$ | $-7$ | $5$ |
| 3 | $+1$ | $5$ | $-3$ |
| 4 | $-1$ | $-3$ | $1$ |

It stops when a turning point lies within $\pm1$ cm.

- dry friction: the amplitude falls **evenly** ($4$ cm per period)
- friction $\propto v$: it falls by a constant **factor**

> [!WARNING]
> It does not stop at the relaxed position in general.

</details>

---

<a id="5-large-swings"></a>
## 5. Large swings

![5. Large swings](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Exact: $\ddot\theta=-\dfrac gL\sin\theta$. The force is weaker than $-\dfrac gL\theta$, so the swing takes longer.

| Amplitude | $T/T_0$ |
|---|---|
| $5^\circ$ | $1.0005$ |
| $10^\circ$ | $1.002$ |
| $30^\circ$ | $1.017$ |
| $60^\circ$ | $1.073$ |
| $90^\circ$ | $1.18$ |

First correction: $T\approx T_0\left(1+\dfrac{\theta_0^2}{16}\right)$.

> [!TIP]
> Good clocks use a **small** and constant swing.

</details>

---

<a id="6-best-place-to-hang-a-body"></a>
## 6. Best place to hang a body

![6. Best place to hang a body](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$T=2\pi\sqrt{\dfrac{I_c+md^2}{mgd}}$. With $I_c=mr^2$ ($r$ = radius of gyration):
$$T=2\pi\sqrt{\frac{r^2+d^2}{gd}}$$

- least for $d=r$: $T_{\min}=2\pi\sqrt{\dfrac{2r}g}$
- for every other $T$ there are **two** distances $d_1$, $d_2$ with $d_1d_2=r^2$
- $d_1+d_2$ is the length of the simple pendulum with the same period

> [!NOTE]
> With this trick (a pendulum with two axes) $g$ was measured very exactly.

</details>

---

<a id="7-resonance-good-and-bad"></a>
## 7. Resonance: good and bad

![7. Resonance: good and bad](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Near $\omega_0$ the force pushes always in the direction of the motion. It gives energy in **every** swing.

| | Phase of the body |
|---|---|
| slow driver, $\omega\ll\omega_0$ | in step |
| $\omega=\omega_0$ | $90^\circ$ behind |
| fast driver, $\omega\gg\omega_0$ | opposite |

**Width:** weak damping: high and narrow peak. Strong damping: low and wide.

- good: radio tuning, MRI in hospitals, violin
- bad: bridges, buildings in an earthquake, a washing machine at the wrong speed

> [!TIP]
> Tall buildings contain a heavy pendulum that swings against the building and damps it.

</details>

---

<a id="8-two-coupled-oscillators"></a>
## 8. Two coupled oscillators

![8. Two coupled oscillators](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two equal blocks $m$ between walls, springs $k$ outside and $k'$ between them.

**In step:** the middle spring keeps its length. $\omega_1=\sqrt{\dfrac km}$

**Against each other:** the middle spring is pulled twice. $\omega_2=\sqrt{\dfrac{k+2k'}m}$

Push only one block: the energy wanders to the other one and back again.

> [!NOTE]
> A long chain of such oscillators is a **wave**. That is the next chapter.

</details>

---

<a id="9-how-astronomers-use-oscillat"></a>
## 9. How astronomers use oscillations

![9. How astronomers use oscillations](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Listening to the Sun.** The surface of the Sun moves up and down with periods of about $5$ minutes. Millions of oscillations overlap. From their frequencies astronomers calculate density and temperature deep inside, as doctors use ultrasound.

**Breathing stars.** Cepheids swell and shrink regularly, with $T\propto\dfrac1{\sqrt\rho}$. Large bright ones have a low density and a long period. So the **period tells the true brightness**. Compared with the brightness we see, this gives the distance. In this way Hubble showed in the 1920s that the Andromeda nebula is a galaxy of its own.

**Quartz and atomic clocks** also count oscillations. A caesium clock counts $9\thinspace 192\thinspace 631\thinspace 770$ of them for one second. Pulsars, spinning neutron stars, keep time nearly as well.

**Resonance in the solar system.** A small body that circles the Sun exactly $3$ times while Jupiter circles once is pushed always at the same places. Its orbit becomes unstable. That is why there are gaps in the belt of small planets.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $x$ from the centre, not from the relaxed spring.
- [ ] $\omega$ in rad/s, $f=\dfrac\omega{2\pi}$.
- [ ] Time $0\to\dfrac A2$ is $\dfrac T{12}$, not $\dfrac T8$.
- [ ] Equal energies at $\dfrac A{\sqrt2}$.
- [ ] Half a spring: $2k$.
- [ ] Spring period has no $g$, pendulum period no $m$.
- [ ] Lump sticks: new $\omega$ **and** new $A$.
- [ ] Sudden force: amplitude $\dfrac Fk$, greatest way $\dfrac{2F}k$.
- [ ] $\sin^2\omega t$: half the period.
- [ ] Two moving blocks: reduced mass.

</details>

---

