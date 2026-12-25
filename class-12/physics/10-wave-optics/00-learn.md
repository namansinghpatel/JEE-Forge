# Wave Optics — Learn It Step by Step

> **Start here if the chapter is new for you.** Light plus light can make darkness. One question decides everything: by how much is one path longer than the other?.
> You need only: a wave repeats after one wavelength, sine, and that light is slower in glass.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Wavefronts](#l1) 🎬
2. [Path and phase](#l2) 🎬
3. [How bright is the sum?](#l3)
4. [Two slits](#l4) 🎬
5. [What moves the fringes apart?](#l5)
6. [Between bright and dark](#l6)
7. [One slit](#l7) 🎬
8. [Seeing two points as two](#l8)
9. [Polarised light](#l9) 🎬
10. [Glare](#l10)
11. [Plate, liquid, slanted light](#l11) 🎬
12. [Soap and oil](#l12) 🎬
13. [Mirrors, rings, missing orders](#l13)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Wavefronts

![1. Wavefronts](./assets/learn/l1.webp)

🎬 **Moving picture.** Every point of the old front sends out a small wave. The line that touches all of them is the new front.

![Moving picture: huygens](./assets/anim/huygens.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Drop a stone into a pond: rings. All points of one ring go up at the same moment. Such a line is a **wavefront**. Far from the stone the ring is so large that a short piece looks straight.


**🤔 Think**

1. Wavefront: all points with the same phase. The ray stands at right angles to it.
2. Point source: spheres. Very far: planes. Long slit: cylinders.
3. **Huygens:** every point of the front sends out a small wave. After $t$ each has the radius $vt$. The new front touches all of them.
4. At glass one side of the front arrives first and is slowed first. While the right side still runs $v_1t$, the left one only runs $v_2t$.
5. Two triangles over the same line $AB$: $\sin i=\frac{v_1t}{AB}$, $\sin r=\frac{v_2t}{AB}$.

**⭐ Result**

$$\boxed{\frac{\sin i}{\sin r}=\frac{v_1}{v_2}=\frac{n_2}{n_1}}$$

**🔍 Test it**

$v_1=v_2$: $r=i$: no bending. Correct.

**⚠️ A common wrong idea**

"In glass the colour changes, because $\lambda$ gets shorter." The frequency stays, and the eye sees frequency.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A plane wave goes through a thin prism. Why does it come out tilted?

*Answer:* The part through the thick side is held back longer.

**Step 1 (easy).** Front at $30^\circ$ to a glass surface ($n=1.5$): its angle inside?

*Answer:* $\sin r=\frac13$: $\mathbf{19.5^\circ}$.

**Step 2 (medium).** $\lambda=600$ nm in air. In glass with $n=1.5$: $\lambda$, $f$?

*Answer:* $\mathbf{400}$ **nm**; still $\mathbf{5\times10^{14}}$ **Hz**.

**Step 3 (hard).** Front hits a flat mirror at $i$. Show with small waves that $r=i$.

*Answer:* Both sides run the same $vt$: two right triangles with equal legs $vt$ over the same $AB$: **equal angles**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--shape-of-the-front) · [P1](./03-practice.md#p1--ray-and-front) · [P2](./03-practice.md#p2--slower) · [P16](./03-practice.md#p16--after-a-lens) · [P17](./03-practice.md#p17--tilted-front)

---

<a id="l2"></a>
## 2. Path and phase

![2. Path and phase](./assets/learn/l2.webp)

🎬 **Moving picture.** One wave is pushed along. Watch the sum.

![Moving picture: phase](./assets/anim/phase.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two people push a swing. In step: it goes high. One pushes when the other pulls: it stands still. Light on light can be dark in the same way.


**🤔 Think**

1. One wavelength = one full turn = $2\pi$.
2. So a path difference $\Delta$ gives $\varphi=\frac{2\pi}\lambda\Delta$.
3. In step again after whole wavelengths: $\Delta=m\lambda$: **bright**.
4. Against each other: half a wavelength more: $\Delta=\left(m+\frac12\right)\lambda$: **dark**.
5. In glass more waves fit in: count $n\cdot$ length (optical path).

**⭐ Result**

$$\boxed{\varphi=\frac{2\pi}\lambda\thinspace \Delta}$$

**🔍 Test it**

$\Delta=\frac\lambda2$: $\varphi=\pi$. Correct.

**⚠️ A common wrong idea**

Calling $\Delta$ and $\varphi$ the same. One is a length, the other an angle.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Paths of $10.0\lambda$ and $12.5\lambda$ from two sources in phase. Bright or dark?

*Answer:* $2.5\lambda$: dark.

**Step 1 (easy).** $\Delta=150$ nm, $\lambda=600$ nm: $\varphi$?

*Answer:* $\mathbf{90^\circ}$.

**Step 2 (medium).** $\Delta=1.5\ \mu\mathrm{m}$: which of $500$ nm and $600$ nm is bright, which dark?

*Answer:* $3\lambda$ and $2.5\lambda$: $\mathbf{500}$ **nm bright,** $\mathbf{600}$ **nm dark**.

**Step 3 (hard).** $2\ \mu\mathrm{m}$ of glass ($n=1.5$) instead of air in one path: how many wavelengths of $500$ nm more?

*Answer:* $\frac{0.5\cdot2000}{500}=\mathbf2$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--path-to-phase) · [P3](./03-practice.md#p3--dark) · [P18](./03-practice.md#p18--optical-path) · [M1](./02-solved-numericals.md#m1--k-at-one-wavelength)

---

<a id="l3"></a>
## 3. How bright is the sum?

![3. How bright is the sum?](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two torches on one wall: simply twice as bright, never dark. Why? Their waves have nothing to do with each other: the phase difference jumps many million times in one second.


**🤔 Think**

1. Brightness = amplitude squared. $I_1\to A_1=\sqrt{I_1}$.
2. Draw the two amplitudes as arrows with the angle $\varphi$ between them.
3. Cosine rule: $A^2=A_1^2+A_2^2+2A_1A_2\cos\varphi$.
4. Largest: $(A_1+A_2)^2$, smallest $(A_1-A_2)^2$.
5. $\varphi$ jumps: mean of $\cos\varphi$ is $0$: $I=I_1+I_2$. That is **not coherent**.
6. Coherent: take both waves from **one** source.

**⭐ Result**

$$\boxed{I=I_1+I_2+2\sqrt{I_1I_2}\cos\varphi}$$

**🔍 Test it**

$I_1=I_2=I_0$: $4I_0$ and $0$; the mean is $2I_0$: no energy is made or lost. Correct.

**⚠️ A common wrong idea**

$I_{max}=I_1+I_2$.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can two waves with $I$ and $9I$ make a really dark place?

*Answer:* No: $(3-1)^2=4$: at least $4I$ is left.

**Step 1 (easy).** $I_0$ each, $\varphi=90^\circ$: $I$?

*Answer:* $\mathbf{2I_0}$.

**Step 2 (medium).** $I_1:I_2=9:1$: $I_{max}:I_{min}$?

*Answer:* $\left(\frac42\right)^2$: $\mathbf{4:1}$.

**Step 3 (hard).** $I_{max}:I_{min}=49:1$: ratio of the intensities?

*Answer:* $\frac{A+B}{A-B}=7$: $A:B=4:3$: $\mathbf{16:9}$.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--brightness) · [B6](./02-solved-numericals.md#b6--unequal-sources) · [P4](./03-practice.md#p4--two-lamps) · [P5](./03-practice.md#p5--not-coherent) · [M6](./02-solved-numericals.md#m6--back-to-the-slits) · [M15](./02-solved-numericals.md#m15--weak-slit) · [P19](./03-practice.md#p19--amplitudes) · [P20](./03-practice.md#p20--sum-of-two)

---

<a id="l4"></a>
## 4. Two slits

![4. Two slits](./assets/learn/l4.webp)

🎬 **Moving picture.** P walks over the screen. Count the wavelengths of extra path.

![Moving picture: young](./assets/anim/young.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two narrow slits, red light, and on the wall not two lines but **many**, all equally far apart.


**🤔 Think**

1. Both slits get light of the same front: coherent.
2. To a point at height $y$ the lower path is longer. The screen is far: both rays are nearly parallel: $\Delta=d\sin\theta$.
3. Small angle: $\sin\theta\approx\tan\theta=\frac yD$: $\Delta=\frac{yd}D$.
4. Bright: $\frac{yd}D=m\lambda$: $y=m\frac{\lambda D}d$.
5. From one to the next: $\beta=\frac{\lambda D}d$.
6. Dark ones lie half way: $0.5\beta$, $1.5\beta$, $2.5\beta\ldots$

**⭐ Result**

$$\boxed{\beta=\frac{\lambda D}d}$$

**🔍 Test it**

$600$ nm, $1$ m, $1$ mm: $0.6$ mm: just visible. Correct, that is why $d$ must be small.

**⚠️ A common wrong idea**

"Third dark fringe: $3\beta$." It is $2.5\beta$.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do the fringes disappear if you cover one slit?

*Answer:* No second wave: nothing to add or cancel.

**Step 1 (easy).** $d=0.5$ mm, $D=1$ m, $500$ nm: $\beta$?

*Answer:* $\mathbf1$ **mm**.

**Step 2 (medium).** Distance from the third bright fringe on one side to the second dark on the other?

*Answer:* $3+1.5=\mathbf{4.5\beta}$.

**Step 3 (hard).** $D$ grows by $50$ cm and $\beta$ by $0.3$ mm, $d=1$ mm: $\lambda$?

*Answer:* $\lambda=d\frac{\Delta\beta}{\Delta D}=\mathbf{600}$ **nm**.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--fringe-width) · [B5](./02-solved-numericals.md#b5--find-the-wavelength) · [B12](./02-solved-numericals.md#b12--dark-fringes) · [P6](./03-practice.md#p6--in-the-middle) · [P7](./03-practice.md#p7--closer-slits) · [P21](./03-practice.md#p21--ten-fringes)

---

<a id="l5"></a>
## 5. What moves the fringes apart?

![5. What moves the fringes apart?](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two garden hoses close together make wide patterns in a pool, far apart they make narrow ones. The nearer the sources, the wider the pattern.


**🤔 Think**

1. $\beta=\frac{\lambda D}d$: longer waves, farther screen: wider. Larger $d$: narrower.
2. In a liquid $\lambda\to\frac\lambda n$: $\beta\to\frac\beta n$.
3. Angular width $\frac\beta D=\frac\lambda d$: the screen does not matter.
4. Two colours: $m_1\lambda_1=m_2\lambda_2$: there both are bright.
5. White: only in the middle all colours meet. Next to it violet, then red, then a mixture.

**⭐ Result**

$$\boxed{\beta_{liquid}=\frac\beta n,\qquad m_1\lambda_1=m_2\lambda_2}$$

**🔍 Test it**

Number of fringes on a fixed width $w$: $\frac w\beta\propto\frac1\lambda$: shorter light has more. Correct.

**⚠️ A common wrong idea**

"In water the fringes are wider, because water makes things look bigger."

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You see white light fringes. How do you find the middle one?

*Answer:* It is the only white one.

**Step 1 (easy).** $12$ fringes of $600$ nm fill a width. How many of $400$ nm?

*Answer:* $\mathbf{18}$.

**Step 2 (medium).** $450$ nm and $600$ nm: first common bright place in orders?

*Answer:* $\mathbf4$ of $450$, $\mathbf3$ of $600$.

**Step 3 (hard).** In a liquid the tenth dark fringe lies where the eighth bright one was in air: $n$?

*Answer:* $\frac{9.5}n=8$: $\mathbf{1.19}$.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--under-water) · [M2](./02-solved-numericals.md#m2--two-wavelengths) · [M3](./02-solved-numericals.md#m3--angular-width) · [M8](./02-solved-numericals.md#m8--missing-colours) · [P8](./03-practice.md#p8--red-and-blue) · [P22](./03-practice.md#p22--liquid)

---

<a id="l6"></a>
## 6. Between bright and dark

![6. Between bright and dark](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The fringes are not black and red stripes with sharp edges. The brightness swells and fades softly, like a wave.


**🤔 Think**

1. Two equal arrows $A$ with angle $\varphi$: the sum has the length $2A\cos\frac\varphi2$.
2. Square it: $I=4I_0\cos^2\frac\varphi2$.
3. $\varphi=2\pi\frac y\beta$: $I=I_{max}\cos^2\frac{\pi y}\beta$.
4. Half as bright: $\cos^2=\frac12$: $y=\frac\beta4$.
5. Three slits: three arrows: $A(1+2\cos\varphi)$.

**⭐ Result**

$$\boxed{I=4I_0\cos^2\frac\varphi2}$$

**🔍 Test it**

$2(1+\cos\varphi)=4\cos^2\frac\varphi2$. The same as in lesson 3. Correct.

**⚠️ A common wrong idea**

Taking $I_0$ always as the brightness of one slit. Some questions call $I_{max}$ also $I_0$: read!

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Path difference $\lambda$: intensity $K$. Is $K=I_0$ or $4I_0$?

*Answer:* $\Delta=\lambda$ is a bright place: $K=4I_0$.

**Step 1 (easy).** $\Delta=\frac\lambda6$: $\frac I{I_{max}}$?

*Answer:* $\cos^230^\circ=\mathbf{\frac34}$.

**Step 2 (medium).** $\beta=1$ mm: intensity at $y=0.25$ mm?

*Answer:* $\mathbf{\frac{I_{max}}2}$.

**Step 3 (hard).** Smallest distance between two places with $\frac34I_{max}$ around one bright fringe?

*Answer:* $\pm\frac\beta6$: $\mathbf{\frac\beta3}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--half-as-bright) · [P9](./03-practice.md#p9--between) · [P23](./03-practice.md#p23--phase-to-brightness) · [A12](./02-solved-numericals.md#a12--three-slits)

---

<a id="l7"></a>
## 7. One slit

![7. One slit](./assets/learn/l7.webp)

🎬 **Moving picture.** The slit closes, the light opens.

![Moving picture: slit](./assets/anim/slit.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at a lamp through a thin gap between two fingers. Make the gap smaller: the light spreads out sideways, with dark lines in it.


**🤔 Think**

1. By Huygens every point of the slit sends light.
2. Take the direction where the top and the bottom differ by $\lambda$: $a\sin\theta=\lambda$.
3. Cut the slit into two halves. Each point has a partner $\frac a2$ below: half a wave difference: they cancel. All pairs: **dark**.
4. $a\sin\theta=2\lambda$: four parts, again pairs. So dark at $m\lambda$, $m=1,2,3\ldots$
5. At $1.5\lambda$: three parts; two cancel, one third is left: weak light.
6. The central band goes from $-\frac\lambda a$ to $+\frac\lambda a$.

**⭐ Result**

$$\boxed{a\sin\theta=m\lambda\ \text{(dark)},\qquad w=\frac{2\lambda D}a}$$

**🔍 Test it**

$a=\lambda$: first dark at $90^\circ$: light everywhere, like sound behind a door. Correct.

**⚠️ A common wrong idea**

"$m\lambda$ is bright, as with two slits." Here it is **dark**.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do we hear round a corner but not see round it?

*Answer:* Sound waves are as long as the door is wide; light waves are a million times shorter.

**Step 1 (easy).** $a=0.1$ mm, $500$ nm, $D=2$ m: central band?

*Answer:* $\mathbf{2}$ **cm**.

**Step 2 (medium).** Distance between the first dark lines is $6$ mm, $D=1.5$ m, $\lambda=600$ nm: $a$?

*Answer:* $\frac{2\cdot600\times10^{-9}\cdot1.5}{6\times10^{-3}}=\mathbf{0.3}$ **mm**.

**Step 3 (hard).** First dark at $30^\circ$. Direction of the first side maximum?

*Answer:* $\sin\theta=0.75$: $\mathbf{49^\circ}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--one-slit) · [B9](./02-solved-numericals.md#b9--width-of-a-slit) · [P10](./03-practice.md#p10--broad-or-narrow) · [P11](./03-practice.md#p11--side-band) · [M12](./02-solved-numericals.md#m12--how-weak) · [M14](./02-solved-numericals.md#m14--one-on-the-other) · [P24](./03-practice.md#p24--second-dark)

---

<a id="l8"></a>
## 8. Seeing two points as two

![8. Seeing two points as two](./assets/learn/l8.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

At night a far car has one light. It comes nearer, and suddenly there are two. Your pupil is a hole, too: each lamp becomes a small spot, not a point.


**🤔 Think**

1. A round hole makes a spot with the angle $\frac{1.22\lambda}D$.
2. Two points can just be told apart if the middle of one spot lies on the dark ring of the other.
3. Better: larger opening, shorter wave.
4. Microscope: $\frac{1.22\lambda}{2n\sin\beta}$: oil helps by $n$.
5. Two real slits: each of width $a$ makes a wide band $\frac{2\lambda}a$; the fine fringes $\frac\lambda d$ lie in it: about $\frac{2d}a$ of them.
6. Rays are good as long as the spreading $\frac{\lambda z}a$ is smaller than $a$: $z\lt\frac{a^2}\lambda$.

**⭐ Result**

$$\boxed{\theta_{min}=\frac{1.22\lambda}D}$$

**🔍 Test it**

Eye: $\frac{1.22\cdot550\times10^{-9}}{2.5\times10^{-3}}\approx2.7\times10^{-4}$: about one minute of arc. Correct.

**⚠️ A common wrong idea**

"More magnification shows more detail." It only makes the blurred spots larger.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do radio telescopes need dishes of hundreds of metres?

*Answer:* $\lambda$ is centimetres to metres: $\frac\lambda D$ must still be small.

**Step 1 (easy).** A telescope gets twice the diameter. $\theta_{min}$?

*Answer:* **half**.

**Step 2 (medium).** Two points $1$ mm apart, pupil $3$ mm, $500$ nm: from how far seen as two?

*Answer:* $\frac{10^{-3}}{2.03\times10^{-4}}\approx\mathbf{4.9}$ **m**.

**Step 3 (hard).** Smallest thing on the Moon ($3.8\times10^8$ m) seen by a $5$ m mirror at $500$ nm?

*Answer:* $1.22\times10^{-7}\cdot3.8\times10^8\approx\mathbf{46}$ **m**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--telescope) · [P12](./03-practice.md#p12--better-telescope) · [M4](./02-solved-numericals.md#m4--ten-inside-one) · [M9](./02-solved-numericals.md#m9--good-for-rays) · [M10](./02-solved-numericals.md#m10--headlights) · [P25](./03-practice.md#p25--count) · [P26](./03-practice.md#p26--eye) · [P27](./03-practice.md#p27--electron-light) · [A10](./02-solved-numericals.md#a10--oil-helps)

---

<a id="l9"></a>
## 9. Polarised light

![9. Polarised light](./assets/learn/l9.webp)

🎬 **Moving picture.** The second polaroid turns.

![Moving picture: malus](./assets/anim/malus.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A rope through a fence: up-and-down waves pass between the bars, sideways waves are stopped. Hold two polaroid glasses one behind the other and turn one: it gets dark.


**🤔 Think**

1. In natural light $E$ swings in all directions across the ray.
2. A polaroid lets one direction through. Mean of $\cos^2$ over all angles: $\frac12$. So always **half**.
3. Now it swings along one line. At the second polaroid only the part $E\cos\theta$ passes.
4. Brightness is the square: $I_1\cos^2\theta$.
5. Every polaroid **turns** the light into its own direction. So a third one between two crossed ones brings light back.
6. Sound (longitudinal) cannot do this: light must be **transverse**.

**⭐ Result**

$$\boxed{I=\frac{I_{natural}}2\cos^2\theta}$$

**🔍 Test it**

$\theta=90^\circ$: $0$. $\theta=0$: $\frac12$: nothing more is lost. Correct.

**⚠️ A common wrong idea**

Using $\cos^2\theta$ already at the first polaroid.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do you find out whether light is polarised?

*Answer:* Turn a polaroid. Fully dark somewhere: polarised. Never changes: natural. Changes a little: partly.

**Step 1 (easy).** Polaroids at $45^\circ$, natural light $I$: result?

*Answer:* $\mathbf{\frac I4}$.

**Step 2 (medium).** Crossed polaroids, a third one at $30^\circ$ to the first: result?

*Answer:* $\frac12\cdot\frac34\cdot\frac14=\mathbf{\frac3{32}}$.

**Step 3 (hard).** Turn the middle one: for which angle most light, and how much?

*Answer:* $\frac12\cos^2\theta\sin^2\theta=\frac18\sin^22\theta$: $\mathbf{45^\circ}$, $\mathbf{\frac18}$.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--two-polaroids) · [B14](./02-solved-numericals.md#b14--proof) · [B15](./02-solved-numericals.md#b15--a-third-one) · [P13](./03-practice.md#p13--first-polaroid) · [P14](./03-practice.md#p14--half) · [M11](./02-solved-numericals.md#m11--stack-of-polaroids) · [P28](./03-practice.md#p28--three-quarters) · [A11](./02-solved-numericals.md#a11--partly-polarised)

---

<a id="l10"></a>
## 10. Glare

![10. Glare](./assets/learn/l10.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Anglers wear polaroid glasses: the glitter on the lake is gone, and they see the fish.


**🤔 Think**

1. In the water the electrons swing along the refracted light's $E$ and send out the reflected light.
2. No swinging electron sends light along its own line.
3. If the reflected ray stands at right angles to the refracted ray, the part that swings in the drawing plane cannot be sent there.
4. Only the part **parallel to the surface** is left: polarised.
5. $r=90^\circ-i$: $n_1\sin i=n_2\cos i$.

**⭐ Result**

$$\boxed{\tan i_B=\frac{n_2}{n_1}}$$

**🔍 Test it**

Water: $53^\circ$ from the normal: low sun over the lake: strong glare. Correct.

**⚠️ A common wrong idea**

"At Brewster's angle all light is reflected." Only a small part, but that is polarised. The rest goes in.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which direction must anglers' glasses let through?

*Answer:* Vertical: the glare swings horizontally.

**Step 1 (easy).** $i_B=60^\circ$: $n$?

*Answer:* $\mathbf{\sqrt3}$.

**Step 2 (medium).** From water ($\frac43$) onto glass ($\frac32$): $i_B$?

*Answer:* $\tan i=\frac98$: $\mathbf{48.4^\circ}$.

**Step 3 (hard).** Light goes from glass to air. Compare Brewster's angle with the critical angle ($n=1.5$).

*Answer:* $\tan i=\frac1{1.5}$: $33.7^\circ$; $C=41.8^\circ$: **Brewster's is smaller** ($\tan\gt\sin$).

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--brewster) · [P15](./03-practice.md#p15--right-angle) · [M13](./02-solved-numericals.md#m13--from-the-critical-angle) · [P29](./03-practice.md#p29--water) · [P30](./03-practice.md#p30--sunglasses)

---

<a id="l11"></a>
## 11. Plate, liquid, slanted light

![11. Plate, liquid, slanted light](./assets/learn/l11.webp)

🎬 **Moving picture.** The plate gets thicker. All fringes walk to its side.

![Moving picture: slab](./assets/anim/slab.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two runners start together. One has to cross a strip of sand. To arrive **together** he needs a shorter way: so the meeting point moves towards **his** side.


**🤔 Think**

1. In the plate the light is held back: as if the path were longer by $(n-1)t$.
2. The middle fringe (equal optical paths) moves to the covered side until $\frac{yd}D=(n-1)t$.
3. At $O$ the path difference is now $(n-1)t$: that many wavelengths: so many fringes passed by.
4. In a liquid: $\left(\frac n{n_m}-1\right)$ and $\lambda_m=\frac\lambda{n_m}$.
5. Plates on both slits: only the difference counts.
6. Slanted light: one slit gets the wave earlier, by $d\sin\theta_0$. All fringes move, $\beta$ stays.

**⭐ Result**

$$\boxed{y_0=\frac{(n-1)tD}d,\qquad N=\frac{(n-1)t}\lambda}$$

**🔍 Test it**

$\frac{y_0}\beta=\frac{(n-1)t}\lambda=N$. Correct. And $n=1$: nothing moves.

**⚠️ A common wrong idea**

Taking $nt$: but the piece of air that was there is gone: $nt-t$.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the fringe width change with the plate?

*Answer:* No. Every point gets the same extra path.

**Step 1 (easy).** $n=1.5$, $t=3\ \mu\mathrm{m}$, $500$ nm: shift in fringes?

*Answer:* $\mathbf3$.

**Step 2 (medium).** A plate with $n=1.6$ moves the middle to the place of the sixth bright fringe; a plate of the same thickness with $n=1.4$?

*Answer:* $\frac{0.4}{0.6}\cdot6=\mathbf4$.

**Step 3 (hard).** Slanted light with $d\sin\theta_0=2\lambda$. A plate ($n=1.5$, $600$ nm) shall bring the middle back to $O$. Before which slit, how thick?

*Answer:* Before the slit that gets the light **earlier**: $\frac{2\cdot600}{0.5}$: $\mathbf{2.4\ \mu}$**m**.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--glass-plate) · [A1](./02-solved-numericals.md#a1--plate-and-liquid) · [A6](./02-solved-numericals.md#a6--two-plates) · [P31](./03-practice.md#p31--shift) · [P32](./03-practice.md#p32--same-place) · [P33](./03-practice.md#p33--dark-at-o) · [A2](./02-solved-numericals.md#a2--slanted-light) · [A9](./02-solved-numericals.md#a9--moving-screen) · [P34](./03-practice.md#p34--source-up) · [P35](./03-practice.md#p35--screen-away)

---

<a id="l12"></a>
## 12. Soap and oil

![12. Soap and oil](./assets/learn/l12.webp)

🎬 **Moving picture.** The film gets thicker. Bright, dark, bright. At the start it is black.

![Moving picture: film](./assets/anim/film.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Oil on a wet street, a soap bubble: colours without any dye. Light from the top and from the bottom of the thin skin meets in your eye.


**🤔 Think**

1. One part comes back from the top, one goes down and up again: $2nt$ more.
2. **But:** a reflection on a denser medium turns the wave over: half a wave more. (As a rope at a wall.)
3. Film in air: top turned over, bottom not: **one** half wave.
4. So bright: $2nt=\left(m+\frac12\right)\lambda$. Dark: $2nt=m\lambda$.
5. Coating on glass ($1\lt n\lt n_{glass}$): both turned over: usual rules: dark for $2nt=\frac\lambda2$.
6. Very thin: $2nt\approx0$, but one turned over: **black**.

**⭐ Result**

$$\boxed{\text{film in air, bright: }2nt=\left(m+\tfrac12\right)\lambda}$$

**🔍 Test it**

A soap film turns black at the top just before it bursts. Correct.

**⚠️ A common wrong idea**

Forgetting the half wave, or giving it to the inner reflection.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A camera lens looks purple. Why?

*Answer:* Its coat cancels green reflections; red and violet are left.

**Step 1 (easy).** Film $n=1.5$ in air, $t=100$ nm: brightest colour?

*Answer:* $2nt=300=\frac\lambda2$: $\mathbf{600}$ **nm**.

**Step 2 (medium).** Oil ($n=1.2$) on water ($1.33$), very thin edge: bright or black?

*Answer:* Both turned over: **bright**.

**Step 3 (hard).** Glass wedge of air between two plates, $600$ nm, dark lines every $2$ mm: angle?

*Answer:* $\frac{300\times10^{-9}}{2\times10^{-3}}=\mathbf{1.5\times10^{-4}}$ **rad**.

</details>

🎯 **More of this kind:** [A3](./02-solved-numericals.md#a3--soap-film) · [A4](./02-solved-numericals.md#a4--no-reflection) · [A13](./02-solved-numericals.md#a13--thickness-of-a-hair) · [P38](./03-practice.md#p38--very-thin-film) · [P39](./03-practice.md#p39--second-colour) · [P40](./03-practice.md#p40--through-it) · [A15](./02-solved-numericals.md#a15--jee-advanced-type) · [P36](./03-practice.md#p36--white-middle) · [P37](./03-practice.md#p37--near-the-middle)

---

<a id="l13"></a>
## 13. Mirrors, rings, missing orders

![13. Mirrors, rings, missing orders](./assets/learn/l13.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You need two coherent sources. Two slits are only one way. A lamp and its picture in a mirror are just as good.


**🤔 Think**

1. **Lloyd:** source at height $h$ over a mirror: $d=2h$. The mirror turns the wave over: bright and dark change places; dark at the edge.
2. **Biprism:** two virtual images, $\beta=\frac{\lambda D}d$.
3. **Sources one behind the other** ($d=k\lambda$): $\Delta=d\cos\theta$: rings, order $k$ in the middle.
4. Around two sources: every order between $-\frac d\lambda$ and $\frac d\lambda$, twice each, the ends once.
5. **Missing:** $d\sin\theta=m\lambda$ and $a\sin\theta=k\lambda$ at the same place: $m=k\frac da$: bright from two, but one slit sends nothing there.
6. **Many slits:** same places $d\sin\theta=m\lambda$, but thin and very bright: a grating.

**⭐ Result**

$$\boxed{\text{missing: }m=k\thinspace \frac da,\qquad\text{grating: }d\sin\theta=m\lambda}$$

**🔍 Test it**

$a=d$: all orders missing except $0$: two touching slits are **one** wide slit. Correct.

**⚠️ A common wrong idea**

"At the mirror's edge the paths are equal, so bright." The mirror adds half a wave.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a CD shine in colours?

*Answer:* Its tracks are a grating: each colour has its own direction.

**Step 1 (easy).** $d=4a$: missing orders?

*Answer:* $\mathbf{4,8,12\ldots}$

**Step 2 (medium).** Sources $2.5\lambda$ apart, in phase: maxima on a large circle around them?

*Answer:* $0,\pm1,\pm2$, twice each: $\mathbf{10}$.

**Step 3 (hard).** Grating with $400$ lines per mm: how many orders of $600$ nm on each side?

*Answer:* $d=2.5\ \mu\mathrm{m}$: $\frac{2.5}{0.6}=4.2$: $\mathbf4$.

</details>

🎯 **More of this kind:** [A5](./02-solved-numericals.md#a5--round-trip) · [A14](./02-solved-numericals.md#a14--with-a-mirror) · [P41](./03-practice.md#p41--rings) · [P42](./03-practice.md#p42--biprism) · [A7](./02-solved-numericals.md#a7--one-slit-narrower) · [A8](./02-solved-numericals.md#a8--missing) · [P43](./03-practice.md#p43--which-are-missing) · [P44](./03-practice.md#p44--grating) · [P45](./03-practice.md#p45--highest-order)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
