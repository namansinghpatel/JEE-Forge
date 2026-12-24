# Waves — Deep Dive

> The methods behind the questions. Read after the [Concepts](./01-concepts.md).

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 Index

1. [A plan for the exam](#1-a-plan-for-the-exam)
2. [Where does the speed on a string come from?](#2-where-does-the-speed-on-a-st)
3. [Why is a reflected pulse upside down?](#3-why-is-a-reflected-pulse-ups)
4. [Draw the pipe, do not learn it](#4-draw-the-pipe-do-not-learn-i)
5. [Doppler: source and observer are different](#5-doppler-source-and-observer)
6. [Beats and standing waves are the same thing](#6-beats-and-standing-waves-are)
7. [Why do instruments sound different?](#7-why-do-instruments-sound-dif)
8. [Phase and group](#8-phase-and-group)
9. [How astronomers use waves](#9-how-astronomers-use-waves)
10. [Exam traps checklist](#10-exam-traps-checklist)

Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-the-exam"></a>
## 1. A plan for the exam

![1. A plan for the exam](./assets/cards/d1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| The question speaks of | Use |
|---|---|
| $y(x,t)$ is given | read $k$, $\omega$, then $\lambda$, $f$, $v$ |
| two sources, two ways | path difference against $\lambda$ |
| string, sonometer | $\dfrac n{2L}\sqrt{\dfrac T\mu}$ |
| pipe, tube with water | draw the loops, count quarters of $\lambda$ |
| fork with wax, tuning | beats, two possibilities |
| something moves | Doppler, step by step |
| wall, bat, radar | Doppler twice |

> [!IMPORTANT]
> Per cent questions: $f\propto\sqrt T$, so $1\thinspace \%$ of tension is $0.5\thinspace \%$ of frequency.

</details>

---

<a id="2-where-does-the-speed-on-a-st"></a>
## 2. Where does the speed on a string come from?

![2. Where does the speed on a string come from?](./assets/cards/d2.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Run along with the wave. Then the string flows through a resting bend with the speed $v$.

Take a small arc with the radius $R$ and the angle $d\theta$:

- the two tensions pull inwards with $T\thinspace d\theta$
- mass $\mu R\thinspace d\theta$, centripetal force $\mu R\thinspace d\theta\cdot\dfrac{v^2}R$

$$T\thinspace d\theta=\mu v^2d\theta\quad\Rightarrow\quad v=\sqrt{\frac T\mu}$$

The shape of the bend does not matter.

> [!NOTE]
> You know this from the turning ring in Chapter 7: stress $=\rho v^2$.

</details>

---

<a id="3-why-is-a-reflected-pulse-ups"></a>
## 3. Why is a reflected pulse upside down?

![3. Why is a reflected pulse upside down?](./assets/cards/d3.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

At a fixed end the total displacement must always be zero. Imagine a second pulse behind the wall that runs towards us, upside down and mirrored. At the wall both cancel at every moment.

When the first pulse has gone into the wall, the second one has come out.

**Free end:** nothing pulls the ring back, the string must be horizontal there. The imagined pulse is upright. At the end both add: twice the height.

> [!TIP]
> Exam pictures "shape after the time $t$": draw both pulses, shift each by $vt$, add.

</details>

---

<a id="4-draw-the-pipe-do-not-learn-i"></a>
## 4. Draw the pipe, do not learn it

![4. Draw the pipe, do not learn it](./assets/cards/d4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

1. Closed end: node. Open end: antinode. (displacement)
2. Between a node and the next antinode: $\dfrac\lambda4$.
3. Count the quarters.

| Pipe | Quarters |
|---|---|
| closed | $1,3,5,\dots$ |
| open | $2,4,6,\dots$ |
| rod held in the middle | $2,6,10,\dots$ |
| string | $2,4,6,\dots$ |

So $f=(\text{number of quarters})\cdot\dfrac v{4L}$.

> [!WARNING]
> Pictures of pipes show the displacement as a sideways curve. In truth the air swings **along** the pipe.

</details>

---

<a id="5-doppler-source-and-observer"></a>
## 5. Doppler: source and observer are different

![5. Doppler: source and observer are different](./assets/cards/d5.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Same relative speed $\dfrac v2$, but:

- source moves towards you: $f'=\dfrac f{1-\frac12}=2f$
- you move towards the source: $f'=1.5f$

**Why?** The air is a third partner. A moving **source** changes the wavelength in the air. A moving **observer** only meets the same waves more often.

**Light** has no medium. There only the relative speed counts:
$$f'=f\sqrt{\frac{1+u/c}{1-u/c}}$$

> [!NOTE]
> For small speeds all three formulas give nearly the same: $\dfrac{\Delta f}f\approx\dfrac uv$.

</details>

---

<a id="6-beats-and-standing-waves-are"></a>
## 6. Beats and standing waves are the same thing

![6. Beats and standing waves are the same thing](./assets/cards/d6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Walk with the speed $u$ between two equal loudspeakers.

- **View 1:** you move through a standing wave. Loud places every $\dfrac\lambda2$. You pass $\dfrac{2u}\lambda$ of them per second.
- **View 2:** Doppler: one speaker sounds higher, one lower. Difference $\dfrac{2uf}v=\dfrac{2u}\lambda$.

Both give the same number.

> [!TIP]
> If two views of one situation give the same answer, you can trust it.

</details>

---

<a id="7-why-do-instruments-sound-dif"></a>
## 7. Why do instruments sound different?

![7. Why do instruments sound different?](./assets/cards/d7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A string that is plucked vibrates in many harmonics at the same time. Their strengths make the **sound colour**.

- plucked in the middle: all harmonics with a node there ($2,4,6,\dots$) are missing
- plucked near the end: many high harmonics, a sharp sound
- clarinet (like a closed pipe): mostly odd harmonics, a hollow sound

**Fourier:** every periodic sound is a sum of harmonics $f,2f,3f,\dots$

> [!NOTE]
> An octave is the ratio $2:1$. In modern tuning it is divided into $12$ equal steps with the factor $2^{1/12}=1.059$.

</details>

---

<a id="8-phase-and-group"></a>
## 8. Phase and group

![8. Phase and group](./assets/cards/d8.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A real signal is never an endless sine wave. It is a **packet** made of many frequencies.

- the crests run with $v_p=\dfrac\omega k$
- the packet (and the energy) runs with $v_g=\dfrac{d\omega}{dk}$

For sound in air and waves on a string both are equal. For waves on deep water $v_g=\dfrac{v_p}2$: watch a group of waves behind a ship. New crests appear at the back and vanish at the front.

> [!NOTE]
> This is beyond the syllabus, but it helps later in Class 12 (matter waves).

</details>

---

<a id="9-how-astronomers-use-waves"></a>
## 9. How astronomers use waves

![9. How astronomers use waves](./assets/cards/d9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

**Speed from colour.** Every element has its own lines in the spectrum. If they are shifted by $\Delta\lambda$, the star moves along our line of sight with $u=c\dfrac{\Delta\lambda}\lambda$.

**Planets of other stars.** A planet lets its star wobble. The first planet around a star like the Sun was found in 1995 in this way, with a wobble of about $56$ m/s.

**The universe grows.** Nearly all galaxies show a **red shift**, and the farther, the larger: $u=H_0d$ with $H_0\approx70$ km/s per Mpc.

**Standing waves in the Sun.** Sound waves are trapped inside the Sun like in a pipe. Their frequencies tell its inner structure.

**Gravitational waves.** In 2015 a new kind of wave was measured: two black holes had merged. The distance of $4$ km between two mirrors changed by less than a hundredth of the size of a proton.

</details>

---

<a id="10-exam-traps-checklist"></a>
## 10. Exam traps checklist

![10. Exam traps checklist](./assets/cards/d10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- [ ] $f$ stays when the medium changes.
- [ ] Particle speed is not wave speed.
- [ ] $kx-\omega t$ runs to the right.
- [ ] Temperature in kelvin.
- [ ] Closed pipe: odd harmonics only.
- [ ] First overtone of a closed pipe is the third harmonic.
- [ ] Nodes: $\dfrac\lambda2$. Node to antinode: $\dfrac\lambda4$.
- [ ] Beats: check both possibilities.
- [ ] Doppler: source below, observer on top.
- [ ] Reflection: Doppler twice.

</details>

---

