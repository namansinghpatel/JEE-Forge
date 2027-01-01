# Wave Optics — Concepts

> **Class 12 · Physics · Chapter 10** — wavefronts, adding light waves, Young's two slits, brightness on the screen, one slit, seeing detail, polarised light, then slabs, slanted light, thin films and many slits
> **Prerequisites:** waves and superposition (Class 11, Ch 14), Snell's law (Chapter 9), light as a transverse wave (Chapter 8)
> **JEE weightage:** Very high: one or two questions in every JEE Main paper (fringe width, intensity, single slit, polaroids). In Advanced: slab with liquid, slanted light, two wavelengths, thin films.

> 🌱 **New to this chapter? Start with [Learn It Step by Step](./00-learn.md).** This page is the bridge from learning to solving: open **🧭 Use it** in every section.

> 🖨️ **Print it in colour:** [concepts.pdf](./assets/concepts.pdf)

## 📑 Index

**Stuck on a question? Start here:** [🧭 Which idea do I need?](#which-idea)

1. [Wavefronts](#1-wavefronts)
2. [Bending, seen as a wave](#2-bending-seen-as-a-wave)
3. [Path and phase](#3-path-and-phase)
4. [Coherent light](#4-coherent-light)
5. [Young's two slits](#5-young-s-two-slits)
6. [What changes the fringes?](#6-what-changes-the-fringes)
7. [Brightness on the screen](#7-brightness-on-the-screen)
8. [One slit](#8-one-slit)
9. [Two slits are two single slits](#9-two-slits-are-two-single-sli)
10. [Seeing two points](#10-seeing-two-points)
11. [Polarised light](#11-polarised-light)
12. [Brewster's angle](#12-brewster-s-angle)

**Advanced (JEE Main & Advanced depth):**

13. [A slab before one slit](#13-a-slab-before-one-slit)
14. [Slanted light, moved source](#14-slanted-light-moved-source)
15. [Two colours, white light](#15-two-colours-white-light)
16. [Thin films](#16-thin-films)
17. [Other ways to two sources](#17-other-ways-to-two-sources)
18. [Missing orders, many slits](#18-missing-orders-many-slits)
19. [🔭 Go deeper: which problem trains which idea](#19-go-deeper-which-problem-trai)

Related: [Solved Numericals](./02-solved-numericals.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md) · [🎓 IIT-JEE Zone](./06-iit-jee.md)

---

## 🗺️ Concept map

![Wave Optics concept map](./assets/cards/c0.webp)

---

<a id="which-idea"></a>
## 🧭 Which idea do I need?

![Which idea do I need?](./assets/cards/which-idea.webp)

<details><summary>📝 Text version (with links)</summary>

| The question says | Think of | Section |
|---|---|---|
| "wavefront", shape | points of equal phase: ball, plane, cylinder | [1](#1-wavefronts) |
| light in a medium | $\lambda_n=\frac\lambda n$, $f$ stays | [2](#2-bending-seen-as-a-wave) |
| "path difference", "phase difference" | $\varphi=\frac{2\pi}\lambda\Delta$ | [3](#3-path-and-phase) |
| "coherent", brightness of a sum | $I_1+I_2+2\sqrt{I_1I_2}\cos\varphi$ | [4](#4-coherent-light) |
| two slits, fringe number | $\beta=\frac{\lambda D}d$, bright $m\beta$, dark $(m-\frac12)\beta$ | [5](#5-young-s-two-slits) |
| in water, screen moves, slits closer | what changes in $\frac{\lambda D}d$? | [6](#6-what-changes-the-fringes) |
| brightness at a place between | $I_{max}\cos^2\frac{\pi y}\beta$ | [7](#7-brightness-on-the-screen) |
| one slit | dark: $a\sin\theta=m\lambda$; middle band $\frac{2\lambda D}a$ | [8](#8-one-slit) |
| two slits of given width | two-slit fringes inside the one-slit band | [9](#9-two-slits-are-two-single-sli) |
| "see two points as two" | $\frac{1.22\lambda}D$ | [10](#10-seeing-two-points) |
| polaroid | natural light: half; then $\cos^2$ | [11](#11-polarised-light) |
| "reflected light is polarised" | $\tan i=n$ | [12](#12-brewster-s-angle) |
| a plate before one slit | $(n-1)t$; the whole pattern moves | [13](#13-a-slab-before-one-slit) |
| slanted light, source moved | path before the slits counts, too | [14](#14-slanted-light-moved-source) |
| two wavelengths, white light | $m_1\lambda_1=m_2\lambda_2$ | [15](#15-two-colours-white-light) |
| soap, oil, coating | $2nt$ and count the turned-over reflections | [16](#16-thin-films) |
| a mirror, a wedge | find the second source; line to line $\lambda$ | [17](#17-other-ways-to-two-sources) |
| "missing orders", three slits | $\frac da$; add arrows | [18](#18-missing-orders-many-slits) |

</details>

---

<a id="1-wavefronts"></a>
## 1. Wavefronts

![1. Wavefronts](./assets/cards/c1.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

A **wavefront** joins points of equal phase. The ray stands at right angles to it.

| Source | Wavefront |
|---|---|
| point | sphere |
| very far away | plane |
| line (slit) | cylinder |

**Huygens:** every point of a wavefront sends out small waves; the new front is their common tangent.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![1. How to use it](./assets/cards/c1-use.webp)

**When do I use it?**

- The shape of a wavefront.

**When does it fail?** The front is not the ray: it stands at right angles to it.

**Do not mix it up with.** Point: ball. Far away: plane. Line: cylinder.

**Small example.** Light behind a lens, source at its focus?

Plane.

**30-second question.** From far away a ball looks like?

<details><summary>Answer</summary>

A plane.

</details>

</details>

📖 [Lesson 1: Wavefronts](./00-learn.md#l1) · ✏️ [B1](./02-solved-numericals.md#b1) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="2-bending-seen-as-a-wave"></a>
## 2. Bending, seen as a wave

![2. Bending, seen as a wave](./assets/cards/c2.webp)

🎬 **Moving picture.** Wavefronts go into a slow medium: they come closer together and turn.

![Moving picture: refract](./assets/anim/refract.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\frac{\sin i}{\sin r}=\frac{v_1}{v_2}=\frac{\lambda_1}{\lambda_2}=\frac{n_2}{n_1}}$$

The front is slowed on one side first: it turns. $f$ stays.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![2. How to use it](./assets/cards/c2-use.webp)

**When do I use it?**

- Refraction is explained by waves.

**When does it fail?** The frequency stays.

**Do not mix it up with.** Denser: slower, shorter, bent to the normal.

**Small example.** $600$ nm into $n=1.5$?

$400$ nm.

**30-second question.** The fronts in glass are?

<details><summary>Answer</summary>

Closer together.

</details>

</details>

📖 [Lesson 1: Wavefronts](./00-learn.md#l1) · ✏️ [B7](./02-solved-numericals.md#b7) · 🎓 [JA3](./06-iit-jee.md#ja3) [JA5](./06-iit-jee.md#ja5)

---

<a id="3-path-and-phase"></a>
## 3. Path and phase

![3. Path and phase](./assets/cards/c3.webp)

🎬 **Moving picture.** One wave is pushed along the other. Their sum grows and dies.

![Moving picture: phase](./assets/anim/phase.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\varphi=\frac{2\pi}\lambda\thinspace \Delta}$$

| | $\Delta$ | $\varphi$ |
|---|---|---|
| bright | $m\lambda$ | $2m\pi$ |
| dark | $\left(m+\frac12\right)\lambda$ | $(2m+1)\pi$ |

In matter: optical path $=n\cdot$ length.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![3. How to use it](./assets/cards/c3-use.webp)

**When do I use it?**

- Path is given, phase is asked, or turned round.

**When does it fail?** In a medium use $n\cdot$ path.

**Do not mix it up with.** $\lambda\leftrightarrow2\pi$.

**Small example.** Path $\dfrac\lambda4$?

$90°$.

**30-second question.** Phase $3\pi$: bright or dark?

<details><summary>Answer</summary>

Dark.

</details>

</details>

📖 [Lesson 2: Path and phase](./00-learn.md#l2) · ✏️ [B2](./02-solved-numericals.md#b2) [M1](./02-solved-numericals.md#m1) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA10](./06-iit-jee.md#ja10)

---

<a id="4-coherent-light"></a>
## 4. Coherent light

![4. Coherent light](./assets/cards/c4.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Two sources with a **constant** phase difference. Two lamps never have it. So light of **one** source is divided.

$$\boxed{I=I_1+I_2+2\sqrt{I_1I_2}\cos\varphi}$$

$$\frac{I_{max}}{I_{min}}=\left(\frac{\sqrt{I_1}+\sqrt{I_2}}{\sqrt{I_1}-\sqrt{I_2}}\right)^2$$

Not coherent: $I=I_1+I_2$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![4. How to use it](./assets/cards/c4-use.webp)

**When do I use it?**

- Two sources add.

**When does it fail?** Two lamps are not coherent: then only add intensities.

**Do not mix it up with.** Amplitudes add first, then square.

**Small example.** Two equal ones, in step?

$4I_0$.

**30-second question.** $I_1:I_2=9:1$: amplitudes?

<details><summary>Answer</summary>

$3:1$.

</details>

</details>

📖 [Lesson 3: How bright is the sum?](./00-learn.md#l3) · ✏️ [B3](./02-solved-numericals.md#b3) [B6](./02-solved-numericals.md#b6) [M6](./02-solved-numericals.md#m6) [M15](./02-solved-numericals.md#m15) [A12](./02-solved-numericals.md#a12) · 🎓 [JM6](./06-iit-jee.md#jm6) [JM7](./06-iit-jee.md#jm7) [JM9](./06-iit-jee.md#jm9)

---

<a id="5-young-s-two-slits"></a>
## 5. Young's two slits

![5. Young's two slits](./assets/cards/c5.webp)

🎬 **Moving picture.** The point P moves over the screen. The path difference counts the fringes.

![Moving picture: young](./assets/anim/young.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\Delta=d\sin\theta\approx\frac{yd}D,\qquad\beta=\frac{\lambda D}d}$$

Bright: $y=m\beta$. Dark: $y=\left(m+\frac12\right)\beta$. In the middle: bright.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![5. How to use it](./assets/cards/c5-use.webp)

**When do I use it?**

- Young with narrow slits.

**When does it fail?** The $m$-th dark one is at $(m-\dfrac12)\beta$.

**Do not mix it up with.** $d$: between the slits. $a$: width of one slit.

**Small example.** $500$ nm, $1$ m, $1$ mm?

$0.5$ mm.

**30-second question.** Second dark fringe?

<details><summary>Answer</summary>

$1.5\beta$.

</details>

</details>

📖 [Lesson 4: Two slits](./00-learn.md#l4) · ✏️ [B4](./02-solved-numericals.md#b4) [B5](./02-solved-numericals.md#b5) [B12](./02-solved-numericals.md#b12) [A5](./02-solved-numericals.md#a5) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JA4](./06-iit-jee.md#ja4) [JA5](./06-iit-jee.md#ja5)

---

<a id="6-what-changes-the-fringes"></a>
## 6. What changes the fringes?

![6. What changes the fringes?](./assets/cards/c6.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

| Change | $\beta$ |
|---|---|
| longer $\lambda$, larger $D$ | larger |
| larger $d$ | smaller |
| all in a liquid $n$ | $\frac\beta n$ |
| wider slits | same; more light, then washed out |

Angular width $\frac\lambda d$: does not depend on $D$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![6. How to use it](./assets/cards/c6-use.webp)

**When do I use it?**

- The set-up is changed.

**When does it fail?** The angle $\dfrac\lambda d$ does not depend on $D$.

**Do not mix it up with.** Water: $\beta$ smaller. Red: larger than blue.

**Small example.** $d$ halved, $D$ doubled?

$4\beta$.

**30-second question.** One slit narrower: $\beta$?

<details><summary>Answer</summary>

Stays.

</details>

</details>

📖 [Lesson 5: What moves the fringes apart?](./00-learn.md#l5) · ✏️ [B7](./02-solved-numericals.md#b7) [M3](./02-solved-numericals.md#m3) [A7](./02-solved-numericals.md#a7) [A9](./02-solved-numericals.md#a9) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM8](./06-iit-jee.md#jm8)

---

<a id="7-brightness-on-the-screen"></a>
## 7. Brightness on the screen

![7. Brightness on the screen](./assets/cards/c7.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{I=4I_0\cos^2\frac\varphi2=I_{max}\cos^2\frac{\pi y}\beta}$$

No energy is lost: mean $2I_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![7. How to use it](./assets/cards/c7-use.webp)

**When do I use it?**

- Intensity at a place between bright and dark.

**When does it fail?** Brightness does not fall in a straight line.

**Do not mix it up with.** $\cos^2\dfrac\varphi2$ with the phase, $\cos^2\dfrac{\pi y}\beta$ with the place.

**Small example.** $y=\dfrac\beta2$?

$0$.

**30-second question.** Mean over the screen?

<details><summary>Answer</summary>

$\dfrac12I_{max}$.

</details>

</details>

📖 [Lesson 6: Between bright and dark](./00-learn.md#l6) · ✏️ [M1](./02-solved-numericals.md#m1) [M7](./02-solved-numericals.md#m7) [M15](./02-solved-numericals.md#m15) · 🎓 [JM9](./06-iit-jee.md#jm9) [JA6](./06-iit-jee.md#ja6) [JA7](./06-iit-jee.md#ja7)

---

<a id="8-one-slit"></a>
## 8. One slit

![8. One slit](./assets/cards/c8.webp)

🎬 **Moving picture.** The slit becomes narrower: the light spreads more.

![Moving picture: slit](./assets/anim/slit.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\text{dark: }a\sin\theta=m\lambda,\quad m=1,2,3\ldots}$$

- central band: from $-\frac\lambda a$ to $\frac\lambda a$: width $\frac{2\lambda D}a$, **twice** as wide as the others
- side maxima near $\left(m+\frac12\right)\lambda$, $m=1,2\ldots$: only $4.5\%$, $1.6\%$ …
- narrow slit: broad pattern

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![8. How to use it](./assets/cards/c8-use.webp)

**When do I use it?**

- One slit, or "width of the central band".

**When does it fail?** $a\sin\theta=\lambda$ is **dark** here.

**Do not mix it up with.** Middle band is twice as wide as the others.

**Small example.** $a$ doubled?

Band half as wide (and brighter).

**30-second question.** First side top about at?

<details><summary>Answer</summary>

$a\sin\theta=1.5\lambda$.

</details>

</details>

📖 [Lesson 7: One slit](./00-learn.md#l7) · ✏️ [B8](./02-solved-numericals.md#b8) [B9](./02-solved-numericals.md#b9) [M9](./02-solved-numericals.md#m9) [M12](./02-solved-numericals.md#m12) [M14](./02-solved-numericals.md#m14) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JA6](./06-iit-jee.md#ja6)

---

<a id="9-two-slits-are-two-single-sli"></a>
## 9. Two slits are two single slits

![9. Two slits are two single slits](./assets/cards/c9.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

The fringes lie under the curve of one slit. Fringes inside the central band: about $\frac{2d}a$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![9. How to use it](./assets/cards/c9-use.webp)

**When do I use it?**

- "How many fringes fit in the central band".

**When does it fail?** The central band is $\dfrac{2\lambda}a$, not $\dfrac\lambda a$.

**Do not mix it up with.** $d$ makes the fringes, $a$ makes the frame.

**Small example.** $d=4a$: band in fringe widths?

$8$.

**30-second question.** Narrow slits: frame?

<details><summary>Answer</summary>

Wide.

</details>

</details>

📖 [Lesson 7: One slit](./00-learn.md#l7) · ✏️ [M4](./02-solved-numericals.md#m4) [A8](./02-solved-numericals.md#a8) · 🎓 [JM4](./06-iit-jee.md#jm4) [JM5](./06-iit-jee.md#jm5) [JA6](./06-iit-jee.md#ja6)

---

<a id="10-seeing-two-points"></a>
## 10. Seeing two points

![10. Seeing two points](./assets/cards/c10.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\theta_{min}=\frac{1.22\lambda}{D}\ \text{(opening }D),\qquad d_{min}=\frac{1.22\lambda}{2n\sin\beta}\ \text{(microscope)}}$$

Rays are good up to the distance $z=\frac{a^2}\lambda$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![10. How to use it](./assets/cards/c10-use.webp)

**When do I use it?**

- Telescope, eye, microscope.

**When does it fail?** Magnifying does not give more detail.

**Do not mix it up with.** Larger opening: finer. Shorter wave: finer.

**Small example.** Opening doubled?

Half the angle.

**30-second question.** $D$ here is?

<details><summary>Answer</summary>

The diameter.

</details>

</details>

📖 [Lesson 8: Seeing two points as two](./00-learn.md#l8) · ✏️ [B13](./02-solved-numericals.md#b13) [M10](./02-solved-numericals.md#m10) [A10](./02-solved-numericals.md#a10) · 🎓 [JA9](./06-iit-jee.md#ja9)

---

<a id="11-polarised-light"></a>
## 11. Polarised light

![11. Polarised light](./assets/cards/c11.webp)

🎬 **Moving picture.** The second polaroid turns. The light follows cos².

![Moving picture: malus](./assets/anim/malus.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- natural light on a polaroid: $\frac I2$
- **Malus:** polarised light on a polaroid at angle $\theta$: $\boxed{I=I_1\cos^2\theta}$
- crossed ($90^\circ$): dark; a third one between them brings light back

Only **transverse** waves can be polarised.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![11. How to use it](./assets/cards/c11-use.webp)

**When do I use it?**

- One or more polaroids.

**When does it fail?** The **first** one halves natural light, no $\cos^2$.

**Do not mix it up with.** Angle counts from the polaroid before.

**Small example.** Two at $45°$?

$\dfrac14$.

**30-second question.** Crossed?

<details><summary>Answer</summary>

$0$.

</details>

</details>

📖 [Lesson 9: Polarised light](./00-learn.md#l9) · ✏️ [B10](./02-solved-numericals.md#b10) [B14](./02-solved-numericals.md#b14) [B15](./02-solved-numericals.md#b15) [M11](./02-solved-numericals.md#m11) [A11](./02-solved-numericals.md#a11) · 🎓 [JM10](./06-iit-jee.md#jm10) [JA1](./06-iit-jee.md#ja1)

---

<a id="12-brewster-s-angle"></a>
## 12. Brewster's angle

![12. Brewster's angle](./assets/cards/c12.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$$\boxed{\tan i_B=\frac{n_2}{n_1}}$$

Reflected light is fully polarised (swings parallel to the surface). Reflected $\perp$ refracted ray.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![12. How to use it](./assets/cards/c12-use.webp)

**When do I use it?**

- Glare, polarised by reflection.

**When does it fail?** $\tan$, not $\sin$.

**Do not mix it up with.** At this angle: $i+r=90°$.

**Small example.** Water, $n=\dfrac43$?

$53°$.

**30-second question.** Direction of the reflected vibration?

<details><summary>Answer</summary>

Parallel to the surface.

</details>

</details>

📖 [Lesson 10: Glare](./00-learn.md#l10) · ✏️ [B11](./02-solved-numericals.md#b11) [M13](./02-solved-numericals.md#m13) · 🎓 [JM3](./06-iit-jee.md#jm3) [JA2](./06-iit-jee.md#ja2) [JA9](./06-iit-jee.md#ja9)

---

<a id="13-a-slab-before-one-slit"></a>
## 13. A slab before one slit

![13. A slab before one slit](./assets/cards/c13.webp)

🎬 **Moving picture.** A glass plate before one slit becomes thicker: all fringes walk to its side.

![Moving picture: slab](./assets/anim/slab.svg)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Extra path $(n-1)t$. The whole pattern moves **towards the covered slit**:
$$\boxed{\text{shift}=\frac{(n-1)tD}d,\qquad N=\frac{(n-1)t}\lambda\text{ fringes}}$$

All in a liquid $n_m$: $\left(\frac n{n_m}-1\right)$, and $\lambda_m$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![13. How to use it](./assets/cards/c13-use.webp)

**When do I use it?**

- A plate covers one slit.

**When does it fail?** The fringe width stays.

**Do not mix it up with.** The pattern moves **to the side of the plate**.

**Small example.** $(n-1)t=3\lambda$?

$3$ fringes.

**30-second question.** Plates before both slits?

<details><summary>Answer</summary>

Difference $(n_1-n_2)t$.

</details>

</details>

📖 [Lesson 11: Plate, liquid, slanted light](./00-learn.md#l11) · ✏️ [M5](./02-solved-numericals.md#m5) [A1](./02-solved-numericals.md#a1) [A6](./02-solved-numericals.md#a6) · 🎓 [JA8](./06-iit-jee.md#ja8) [JA10](./06-iit-jee.md#ja10)

---

<a id="14-slanted-light-moved-source"></a>
## 14. Slanted light, moved source

![14. Slanted light, moved source](./assets/cards/c14.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Light comes in at angle $\theta_0$: path $d\sin\theta_0$ before the slits already. The middle moves by $D\tan\theta_0$ to the other side of the source. $\beta$ stays.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![14. How to use it](./assets/cards/c14-use.webp)

**When do I use it?**

- The light does not come straight.

**When does it fail?** The middle fringe is where the **whole** path is equal.

**Do not mix it up with.** Before the slits $d\sin\theta_0$, behind $\dfrac{yd}D$.

**Small example.** $d\sin\theta_0=2\lambda$?

At $O$: second bright fringe.

**30-second question.** $\beta$?

<details><summary>Answer</summary>

Stays.

</details>

</details>

📖 [Lesson 11: Plate, liquid, slanted light](./00-learn.md#l11) · ✏️ [A2](./02-solved-numericals.md#a2) · 🎓 [JA8](./06-iit-jee.md#ja8) [JA10](./06-iit-jee.md#ja10)

---

<a id="15-two-colours-white-light"></a>
## 15. Two colours, white light

![15. Two colours, white light](./assets/cards/c15.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- together: $m_1\lambda_1=m_2\lambda_2$
- white: middle white, then coloured, then white again

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![15. How to use it](./assets/cards/c15-use.webp)

**When do I use it?**

- More than one colour.

**When does it fail?** Only the middle is white.

**Do not mix it up with.** Together: $m_1\lambda_1=m_2\lambda_2$, smallest whole numbers.

**Small example.** $400$ and $600$ nm?

$3\cdot400=2\cdot600$.

**30-second question.** Near the middle fringe: inner edge?

<details><summary>Answer</summary>

Violet.

</details>

</details>

📖 [Lesson 5: What moves the fringes apart?](./00-learn.md#l5) · ✏️ [M2](./02-solved-numericals.md#m2) [M8](./02-solved-numericals.md#m8) [A15](./02-solved-numericals.md#a15) · 🎓 [JM1](./06-iit-jee.md#jm1) [JM2](./06-iit-jee.md#jm2) [JM8](./06-iit-jee.md#jm8)

---

<a id="16-thin-films"></a>
## 16. Thin films

![16. Thin films](./assets/cards/c16.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

Path $2nt\cos r$, and **half a wave** lost at a reflection on the denser medium.

| Film in air, seen from above | Condition |
|---|---|
| bright | $2nt=\left(m+\frac12\right)\lambda$ |
| dark | $2nt=m\lambda$; very thin: dark |

Coating between air and glass (two half waves): dark for $nt=\frac\lambda4$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![16. How to use it](./assets/cards/c16-use.webp)

**When do I use it?**

- Thin films.

**When does it fail?** First count the turned-over reflections, then choose the formula.

**Do not mix it up with.** One turned over: $2nt=\dfrac\lambda2$ is **bright**. Two: dark.

**Small example.** Soap film much thinner than $\lambda$?

Dark.

**30-second question.** Turned over when?

<details><summary>Answer</summary>

Reflected at the denser medium.

</details>

</details>

📖 [Lesson 12: Soap and oil](./00-learn.md#l12) · ✏️ [A3](./02-solved-numericals.md#a3) [A4](./02-solved-numericals.md#a4)

---

<a id="17-other-ways-to-two-sources"></a>
## 17. Other ways to two sources

![17. Other ways to two sources](./assets/cards/c17.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

- **Lloyd's mirror:** source and its image; at the mirror **dark**
- sources one behind the other on the axis: **rings**; largest order in the middle
- biprism: two images, $\beta=\frac{\lambda D}d$

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![17. How to use it](./assets/cards/c17-use.webp)

**When do I use it?**

- A mirror or a wedge instead of two slits.

**When does it fail?** The mirror turns the wave over.

**Do not mix it up with.** Distance slit–image is $2\times$ the height.

**Small example.** Wedge: step in $t$ from line to line?

$\dfrac\lambda2$.

**30-second question.** Where the plates touch?

<details><summary>Answer</summary>

Dark.

</details>

</details>

📖 [Lesson 13: Mirrors, rings, missing orders](./00-learn.md#l13) · ✏️ [A13](./02-solved-numericals.md#a13) [A14](./02-solved-numericals.md#a14)

---

<a id="18-missing-orders-many-slits"></a>
## 18. Missing orders, many slits

![18. Missing orders, many slits](./assets/cards/c18.webp)

<details><summary>📝 Text version (copy / search, clickable links)</summary>

$\frac da=$ whole number $k$: orders $k,2k,\ldots$ are missing. $N$ slits: maxima at the same places, sharper, $N^2I_0$.

</details>

<details><summary>🧭 <b>Use it:</b> when, when not, small example, 30-second question</summary>

![18. How to use it](./assets/cards/c18-use.webp)

**When do I use it?**

- Real slits, or more than two.

**When does it fail?** Three slits: not $3I_0$ in the middle.

**Do not mix it up with.** $\dfrac da=3$: orders $3,6,\ldots$ missing.

**Small example.** $d=2a$?

All even orders missing (not $0$).

**30-second question.** $N$ slits, in step?

<details><summary>Answer</summary>

$N^2I_0$.

</details>

</details>

📖 [Lesson 13: Mirrors, rings, missing orders](./00-learn.md#l13) · ✏️ [A8](./02-solved-numericals.md#a8) [A12](./02-solved-numericals.md#a12)

---

<a id="19-go-deeper-which-problem-trai"></a>
## 19. 🔭 Go deeper: which problem trains which idea

| Idea | Start here | Then this | Go deeper |
|---|---|---|---|
| Wavefronts | [B1](./02-solved-numericals.md#b1--shape-of-the-front), [P1](./03-practice.md#p1--ray-and-front) | [P16](./03-practice.md#p16--after-a-lens) |  |
| Bending as a wave | [P2](./03-practice.md#p2--slower) | [P17](./03-practice.md#p17--tilted-front) |  |
| Path, phase | [B2](./02-solved-numericals.md#b2--path-to-phase), [P3](./03-practice.md#p3--dark) | [P18](./03-practice.md#p18--optical-path) |  |
| Coherent | [B3](./02-solved-numericals.md#b3--brightness), [B6](./02-solved-numericals.md#b6--unequal-sources), [P4](./03-practice.md#p4--two-lamps), [P5](./03-practice.md#p5--not-coherent) | [M1](./02-solved-numericals.md#m1--k-at-one-wavelength), [M6](./02-solved-numericals.md#m6--back-to-the-slits), [M15](./02-solved-numericals.md#m15--weak-slit), [P19](./03-practice.md#p19--amplitudes), [P20](./03-practice.md#p20--sum-of-two) |  |
| Two slits | [B4](./02-solved-numericals.md#b4--fringe-width), [B5](./02-solved-numericals.md#b5--find-the-wavelength), [B12](./02-solved-numericals.md#b12--dark-fringes), [P6](./03-practice.md#p6--in-the-middle), [P7](./03-practice.md#p7--closer-slits) | [M2](./02-solved-numericals.md#m2--two-wavelengths), [P21](./03-practice.md#p21--ten-fringes) |  |
| Changes | [B7](./02-solved-numericals.md#b7--under-water), [P8](./03-practice.md#p8--red-and-blue) | [M3](./02-solved-numericals.md#m3--angular-width), [P22](./03-practice.md#p22--liquid) |  |
| Brightness | [P9](./03-practice.md#p9--between) | [M7](./02-solved-numericals.md#m7--half-as-bright), [P23](./03-practice.md#p23--phase-to-brightness) | [A12](./02-solved-numericals.md#a12--three-slits) |
| One slit | [B8](./02-solved-numericals.md#b8--one-slit), [B9](./02-solved-numericals.md#b9--width-of-a-slit), [P10](./03-practice.md#p10--broad-or-narrow), [P11](./03-practice.md#p11--side-band) | [M12](./02-solved-numericals.md#m12--how-weak), [M14](./02-solved-numericals.md#m14--one-on-the-other), [P24](./03-practice.md#p24--second-dark) |  |
| Two single slits |  | [M4](./02-solved-numericals.md#m4--ten-inside-one), [P25](./03-practice.md#p25--count) |  |
| Seeing detail | [B13](./02-solved-numericals.md#b13--telescope), [P12](./03-practice.md#p12--better-telescope) | [M9](./02-solved-numericals.md#m9--good-for-rays), [M10](./02-solved-numericals.md#m10--headlights), [P26](./03-practice.md#p26--eye), [P27](./03-practice.md#p27--electron-light) | [A10](./02-solved-numericals.md#a10--oil-helps) |
| Polarised | [B10](./02-solved-numericals.md#b10--two-polaroids), [B14](./02-solved-numericals.md#b14--proof), [B15](./02-solved-numericals.md#b15--a-third-one), [P13](./03-practice.md#p13--first-polaroid), [P14](./03-practice.md#p14--half) | [M11](./02-solved-numericals.md#m11--stack-of-polaroids), [P28](./03-practice.md#p28--three-quarters) | [A11](./02-solved-numericals.md#a11--partly-polarised) |
| Brewster | [B11](./02-solved-numericals.md#b11--brewster), [P15](./03-practice.md#p15--right-angle) | [M13](./02-solved-numericals.md#m13--from-the-critical-angle), [P29](./03-practice.md#p29--water), [P30](./03-practice.md#p30--sunglasses) |  |
| Slab |  | [M5](./02-solved-numericals.md#m5--glass-plate) | [A1](./02-solved-numericals.md#a1--plate-and-liquid), [A6](./02-solved-numericals.md#a6--two-plates), [P31](./03-practice.md#p31--shift), [P32](./03-practice.md#p32--same-place), [P33](./03-practice.md#p33--dark-at-o) |
| Slanted light |  |  | [A2](./02-solved-numericals.md#a2--slanted-light), [A9](./02-solved-numericals.md#a9--moving-screen), [P34](./03-practice.md#p34--source-up), [P35](./03-practice.md#p35--screen-away) |
| Two colours |  | [M8](./02-solved-numericals.md#m8--missing-colours) | [A15](./02-solved-numericals.md#a15--jee-advanced-type), [P36](./03-practice.md#p36--white-middle), [P37](./03-practice.md#p37--near-the-middle) |
| Thin films |  |  | [A3](./02-solved-numericals.md#a3--soap-film), [A4](./02-solved-numericals.md#a4--no-reflection), [A13](./02-solved-numericals.md#a13--thickness-of-a-hair), [P38](./03-practice.md#p38--very-thin-film), [P39](./03-practice.md#p39--second-colour), [P40](./03-practice.md#p40--through-it) |
| Other sources |  |  | [A5](./02-solved-numericals.md#a5--round-trip), [A14](./02-solved-numericals.md#a14--with-a-mirror), [P41](./03-practice.md#p41--rings), [P42](./03-practice.md#p42--biprism) |
| Missing orders |  |  | [A7](./02-solved-numericals.md#a7--one-slit-narrower), [A8](./02-solved-numericals.md#a8--missing), [P43](./03-practice.md#p43--which-are-missing), [P44](./03-practice.md#p44--grating), [P45](./03-practice.md#p45--highest-order) |

---

## ✅ One-line summary

![The whole chapter in one box](./assets/cards/c20.webp)

> $\varphi=\frac{2\pi}\lambda\Delta$. Bright $m\lambda$, dark $\left(m+\frac12\right)\lambda$. $\beta=\frac{\lambda D}d$, in a liquid $\frac\beta n$. $I=4I_0\cos^2\frac\varphi2$. One slit: **dark** at $a\sin\theta=m\lambda$, central band $\frac{2\lambda D}a$. $\theta_{min}=\frac{1.22\lambda}D$. Polaroid: first half, then $\cos^2\theta$. Brewster $\tan i=n$. Slab: shift $\frac{(n-1)tD}d$ to its side. Film in air: bright $2nt=\left(m+\frac12\right)\lambda$.

**Next:** [Solved Numericals →](./02-solved-numericals.md)
