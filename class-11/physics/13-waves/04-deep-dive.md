# Waves — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The lost orchestra](https://namansinghpatel.github.io/JEE-Forge/play/waves.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What runs in a wave?](#1-a-plan-for-the-exam)
2. [What makes a wave quick?](#2-where-does-the-speed-on-a-st)
3. [One and one is zero](#waves-add)
4. [The echo on a rope](#3-why-is-a-reflected-pulse-ups)
5. [The voices of a string](#7-why-do-instruments-sound-dif)
6. [Count the quarters](#4-draw-the-pipe-do-not-learn-i)
7. [Beats](#6-beats-and-standing-waves-are)
8. [The siren that passes](#5-doppler-source-and-observer)
9. [The song of the stars](#9-how-astronomers-use-waves)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-a-plan-for-the-exam"></a>
## 🤿 1. What runs in a wave?

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** one point that swings: $y=A\sin\omega t$.<br>
**The next question:** a wave runs across the lake. But a leaf on the water stays. So what is running?

🎬 The blue shape runs to the right. The red point only goes up and down.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The shape runs, the rope only goes up and down">

<img src="./assets/deep/depth1.webp" width="600" alt="1. A running wave">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every point swings harmonically and pulls its neighbour along, a bit **later**.

**Step 2.** What runs is the **shape**, and with it energy. The material stays.

**Step 3.** The point at $x$ does what the start did a time $\dfrac xv$ ago: $y=A\sin\omega\left(t-\dfrac xv\right)$.

**Step 4.** After one period the shape has moved by one wavelength: $v=\dfrac\lambda T=f\lambda$.

**Step 5.** With $k=\dfrac{2\pi}\lambda$: $y=A\sin(kx-\omega t)$ runs to the **right**, $kx+\omega t$ to the left.

**⭐ Result.** $$y=A\sin(kx-\omega t)\qquad v=f\lambda=\frac\omega k\qquad v_{\text{point}}\le\omega A$$

**📎 Also useful.**

| The question speaks of | Use |
|---|---|
| $y(x,t)$ is given | read $k$, $\omega$, then $\lambda$, $f$, $v$ |
| two sources, two ways | path difference against $\lambda$ |
| string | $\frac n{2L}\sqrt{\frac T\mu}$ |
| pipe, tube with water | count quarters of $\lambda$ |
| fork with wax, tuning | beats, two possibilities |
| something moves | Doppler, step by step |
| wall, bat, radar | Doppler twice |

Phase difference of two points: $\Delta\varphi=\frac{2\pi}\lambda\Delta x$.

</details>

> 🟡 **Key idea:** Two speeds: $v$ of the shape (constant) and the speed of a point (changes, at most $\omega A$).

> 🟢 **Tip:** Any function of $x-vt$ is a running wave, not only the sine.

> 🔴 **Careful:** When a wave enters another material, $f$ stays. $v$ and $\lambda$ change.



### ✋ Your turn

$y=0.02\sin(4x-80t)$ in SI units. Speed of the wave? Greatest speed of a point?

<details><summary>💡 Hint</summary>

$\frac\omega k$ and $\omega A$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{20}$ **m/s** to the right, $\mathbf{1.6}$ **m/s**.

</details>

### 🎓 Exam level

A wave has $500$ Hz and $300$ m/s. Which phase difference have two points $30$ cm apart? For which wavelength would the greatest speed of a point be as large as the wave speed?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\lambda$ first. Then set $\omega A=f\lambda$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\lambda=0.6$ m, so $30$ cm is half of it: $\mathbf{180°}$.

**Step 2.** $2\pi fA=f\lambda$: $\lambda=\mathbf{2\pi A}$.

**🔍 Test.** Usually $A$ is far smaller than $\lambda$, so points are much slower than the wave. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B5](./02-solved-numericals.md#b5) · [M1](./02-solved-numericals.md#m1) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P8](./03-practice.md#p8) · [P16](./03-practice.md#p16) · [P35](./03-practice.md#p35) · [P36](./03-practice.md#p36) · [P42](./03-practice.md#p42) · [JM2](./06-iit-jee.md#jm2)

⬇️ **Why go deeper?** Who decides how fast the shape runs? You cannot make it faster by shaking faster.

---

<a id="2-where-does-the-speed-on-a-st"></a>
## 🤿 2. What makes a wave quick?

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** the neighbour is pulled along.<br>
**The next question:** on which rope does a pulse run fastest?

🎬 Both ropes are pulled equally. On the thick one the pulse is slower.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Same pull: quick on the thin rope, slow on the thick one">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Speed of a wave">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two things count: how strongly the neighbours are tied (**stiff**) and how much must be moved (**heavy**).

**Step 2.** Run along with the pulse. Then the rope flows through a resting bend, with the speed $v$.

**Step 3.** A small arc of this bend: the tension pulls inwards with $T\ d\theta$. Mass $\mu R\ d\theta$ needs $\mu R\ d\theta\dfrac{v^2}R$.

**Step 4.** Equal: $v=\sqrt{\dfrac T\mu}$. The shape of the bend does not matter.

**Step 5.** **Sound:** the same with the stiffness of the gas. It is so quick that no heat flows: $v=\sqrt{\dfrac{\gamma p}\rho}=\sqrt{\dfrac{\gamma RT}M}$.

**⭐ Result.** $$v=\sqrt{\frac T\mu}\qquad v_{\text{sound}}=\sqrt{\frac{\gamma RT}M}\qquad v_{\text{rod}}=\sqrt{\frac Y\rho}$$

**📎 Also useful.**

- Sound in air: $332$ m/s at $0\ ^\circ$C, $0.6$ m/s more per degree. The pressure does not matter.
- **How strong:** intensity $I=\frac12\rho\omega^2A^2v$. From a point source $I\propto\frac1{r^2}$.
- **Decibel:** $L=10\log\frac I{I_0}$. Ten times the intensity: $+10$ dB. Twice: $+3$ dB.
- **Joint of two ropes:** part goes on, part comes back. From light to heavy it comes back upside down.

</details>

> 🟡 **Key idea:** Stiffness over heaviness, and the root: every wave in the world.

> 🟢 **Tip:** Per cent: $f\propto\sqrt T$, so $1\ \%$ of tension is $0.5\ \%$ of frequency.

> 🔴 **Careful:** Kelvin for sound. And $T$ means tension here, temperature there.



### ✋ Your turn

A string with $10$ g per metre is pulled with $100$ N. Speed of a wave?

<details><summary>💡 Hint</summary>

$\mu$ in kg/m.

</details>

<details><summary>✅ Answer</summary>

$\sqrt{\frac{100}{0.01}}=\mathbf{100}$ **m/s**.

</details>

### 🎓 Exam level

A heavy rope of $10$ m hangs freely. A pulse starts at its lower end. How long does it need to the top?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The tension grows upwards: it carries the rope below. Compare $v$ with a fall.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** At the height $x$: $T=\mu gx$, so $v=\sqrt{gx}$.

**Step 2.** $v^2=gx=2\cdot\dfrac g2\cdot x$: constant acceleration $\dfrac g2=5$.

**Step 3.** $10=\dfrac12\cdot5t^2$: $t=\mathbf2$ **s**.

**🔍 Test.** $2\sqrt{\frac Lg}$: the mass of the rope has gone. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B6](./02-solved-numericals.md#b6) · [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M14](./02-solved-numericals.md#m14) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A14](./02-solved-numericals.md#a14) · [P3](./03-practice.md#p3) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P7](./03-practice.md#p7) · [P9](./03-practice.md#p9) · [P14](./03-practice.md#p14) · [P17](./03-practice.md#p17) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P41](./03-practice.md#p41) · [JM1](./06-iit-jee.md#jm1) · [JM7](./06-iit-jee.md#jm7) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Two cars cannot be in one place. Two waves can. What happens there?

---

<a id="waves-add"></a>
## 🤿 3. One and one is zero

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** waves only carry a shape.<br>
**The next question:** can two sounds together make silence?

🎬 Left the crests meet, right crest meets trough.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: In step they help, against each other they cancel">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Interference">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Waves go through each other. Where they meet, the displacements **add** (superposition).

**Step 2.** Two sources in step, two different ways to you. What counts is the **difference** of the ways, $\Delta x$.

**Step 3.** $\Delta x=0,\lambda,2\lambda,\dots$: crest on crest, amplitude $2A$, intensity **four** times.

**Step 4.** $\Delta x=\dfrac\lambda2,\dfrac{3\lambda}2,\dots$: crest on trough, silence.

**Step 5.** In between: add arrows with the angle $\varphi=\dfrac{2\pi}\lambda\Delta x$: $A=2A_0\cos\dfrac\varphi2$.

**⭐ Result.** loud: $\Delta x=n\lambda\qquad$ silent: $\Delta x=\left(n+\dfrac12\right)\lambda$

**📎 Also useful.**

- Different strengths: $I=I_1+I_2+2\sqrt{I_1I_2}\cos\varphi$.
- $\frac{I_{max}}{I_{min}}=\left(\frac{A_1+A_2}{A_1-A_2}\right)^2$.
- Headphones against noise make the opposite wave. The energy does not vanish: where it is silent here, it is louder somewhere else.

</details>

> 🟡 **Key idea:** Amplitudes add (with sign). Intensities do **not** simply add.

> 🟢 **Tip:** Sources that swing against each other: loud and silent change places.

> 🔴 **Careful:** First find the difference of the **ways**, only then compare with $\lambda$.



### ✋ Your turn

Two loudspeakers in step. You are $5$ m from one and $8$ m from the other. $\lambda=2$ m. Loud or silent?

<details><summary>💡 Hint</summary>

$3$ m.

</details>

<details><summary>✅ Answer</summary>

$1.5\lambda$: **silent**.

</details>

### 🎓 Exam level

Two loudspeakers stand $3$ m apart and swing in step. You stand $4$ m straight in front of one of them. Which is the lowest frequency at which you hear (nearly) nothing? And at $680$ Hz? ($340$ m/s)

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Second distance with Pythagoras.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Ways $4$ m and $5$ m: $\Delta x=1$ m.

**Step 2.** Lowest: $\dfrac\lambda2=1$, $\lambda=2$ m, $f=\mathbf{170}$ **Hz**.

**Step 3.** $680$ Hz: $\lambda=0.5$ m, $\Delta x=2\lambda$: **loud**.

**🔍 Test.** Next silent ones at $510$, $850$ Hz. Odd multiples. Right.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2) · [M12](./02-solved-numericals.md#m12) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [P28](./03-practice.md#p28) · [P37](./03-practice.md#p37) · [JM3](./06-iit-jee.md#jm3) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** The second wave can also be your own, when it comes back from a wall. How does it come back?

---

<a id="3-why-is-a-reflected-pulse-ups"></a>
## 🤿 4. The echo on a rope

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** waves add.<br>
**The next question:** a pulse runs to the end of a rope that is tied to a wall. What comes back?

🎬 Blue: the real rope. Red: a pulse that we imagine behind the wall.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: The pulse comes back upside down">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Reflection of a pulse">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The tied end cannot move: the total displacement is always zero there.

**Step 2.** Imagine a second pulse **behind** the wall, mirrored and upside down, that runs towards us. Both cancel at the wall at every moment.

**Step 3.** When the first has gone in, the second has come out: the pulse returns **upside down**.

**Step 4.** Free end: the imagined pulse is upright. There both add, twice the height.

**Step 5.** A long wave and its echo run through each other: $2A\sin kx\cos\omega t$. It does not run any more: a **standing wave**.

**⭐ Result.** $$y=2A\sin kx\ \cos\omega t\qquad\text{node to node: }\frac\lambda2$$

**📎 Also useful.**

- Nodes: always at rest. Antinodes: swing most.
- Node to next **antinode**: $\frac\lambda4$.
- Between two nodes all points swing in step, beyond the node against them.
- It carries no energy from one side to the other.

</details>

> 🟡 **Key idea:** Tied end: node, upside down. Free end: antinode, upright.

> 🟢 **Tip:** "Draw the shape after the time $t$": draw both pulses, shift each by $vt$, add.

> 🔴 **Careful:** A product $\sin kx\cos\omega t$ stands. Only $kx\pm\omega t$ inside **one** sine runs.



### ✋ Your turn

In a standing wave of $50$ Hz the nodes are $20$ cm apart. Speed of the waves?

<details><summary>💡 Hint</summary>

$\lambda=40$ cm.

</details>

<details><summary>✅ Answer</summary>

$50\cdot0.4=\mathbf{20}$ **m/s**.

</details>

### 🎓 Exam level

$y=0.04\sin(5\pi x)\cos(40\pi t)$ in SI units. Find the distance of the nodes, the speed and amplitude of the two running waves, and the amplitude of the point at $x=5$ cm.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Read $k$ and $\omega$. The factor in front is $2A$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\lambda=\dfrac{2\pi}{5\pi}=0.4$ m, nodes every $\mathbf{20}$ **cm**.

**Step 2.** $v=\dfrac{40\pi}{5\pi}=\mathbf8$ **m/s**, each with $\mathbf2$ **cm**.

**Step 3.** $4\sin45°=\mathbf{2.8}$ **cm**.

**🔍 Test.** $x=5$ cm is half way between node ($0$) and antinode ($10$ cm): $0.71$ of the greatest. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [A6](./02-solved-numericals.md#a6) · [P4](./03-practice.md#p4) · [P15](./03-practice.md#p15) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** Tie **both** ends. Then not every wavelength fits. That is music!

---

<a id="7-why-do-instruments-sound-dif"></a>
## 🤿 5. The voices of a string

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** tied end: node. Node to node $\frac\lambda2$.<br>
**The next question:** why does a string give one tone, and a guitar another sound than a violin?

🎬 The same string in three of its voices.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A string has many voices">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Harmonics of a string">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Both ends are nodes. So a whole number of loops must fit: $L=n\dfrac\lambda2$.

**Step 2.** $f_n=\dfrac v\lambda=\dfrac{nv}{2L}$: the lowest, $f_1$, and all its multiples.

**Step 3.** With $v=\sqrt{\dfrac T\mu}$: short, tight and thin strings are high.

**Step 4.** A plucked string swings in **many** voices at once. Their strengths make the **colour** of the sound.

**Step 5.** Every periodic sound is a sum of $f,2f,3f,\dots$ (Fourier).

**⭐ Result.** $$f_n=\frac n{2L}\sqrt{\frac T\mu}$$

**📎 Also useful.**

- Plucked in the middle: all voices with a node there ($2,4,6,\dots$) are missing. Near the end: many high ones, a sharp sound.
- Octave: ratio $2:1$. In modern tuning $12$ equal steps, each $2^{1/12}=1.059$.
- First **overtone** $=$ second harmonic.
- Two neighbours are given: their **difference** is $f_1$.

</details>

> 🟡 **Key idea:** Draw the loops. Never learn the formula without the picture.

> 🟢 **Tip:** $\frac{\Delta f}f=\frac12\frac{\Delta T}T-\frac{\Delta L}L$.

> 🔴 **Careful:** A string and the air have the **same** $f$, but different $v$ and $\lambda$.



### ✋ Your turn

A string sounds with $200$ Hz. You pull four times as strongly and press it in the middle. New tone?

<details><summary>💡 Hint</summary>

$\times2$ and $\times2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{800}$ **Hz**.

</details>

### 🎓 Exam level

A string of $70$ cm answers at $420$ Hz and at the next tone $490$ Hz, at nothing in between. Find $f_1$, the numbers of loops and the speed.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference of neighbours.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $f_1=\mathbf{70}$ **Hz**.

**Step 2.** $\dfrac{420}{70}=\mathbf6$ and $\mathbf7$ loops.

**Step 3.** $v=2Lf_1=1.4\cdot70=\mathbf{98}$ **m/s**.

**🔍 Test.** Both divisions give whole numbers. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M6](./02-solved-numericals.md#m6) · [M13](./02-solved-numericals.md#m13) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [P30](./03-practice.md#p30) · [P38](./03-practice.md#p38) · [JM4](./06-iit-jee.md#jm4) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** In a flute nothing is tied. What is a node in the air?

---

<a id="4-draw-the-pipe-do-not-learn-i"></a>
## 🤿 6. Count the quarters

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** node to antinode is $\frac\lambda4$.<br>
**The next question:** why is a closed pipe an octave lower than an open one?

🎬 The curves show how strongly the air swings. In truth it swings along the pipe.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Count the quarters">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Organ pipes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Closed end: the air cannot move, **node**. Open end: it swings freely, **antinode**.

**Step 2.** One end closed: from node to antinode $1$ quarter fits, or $3$, or $5$.

**Step 3.** Both open: antinode to antinode, $2$ quarters, or $4$, or $6$.

**Step 4.** So always: $f=(\text{number of quarters})\cdot\dfrac v{4L}$.

**Step 5.** Closed: $f_1=\dfrac v{4L}$, then $3f_1,5f_1$. Open: $f_1=\dfrac v{2L}$, then all multiples.

**⭐ Result.** $$f=(\text{quarters})\cdot\frac v{4L}$$

**📎 Also useful.**

| | Quarters |
|---|---|
| closed pipe | $1,3,5,\dots$ |
| open pipe | $2,4,6,\dots$ |
| rod held in the middle | $2,6,10,\dots$ |
| string | $2,4,6,\dots$ |

- The antinode lies a bit outside: end correction $e=0.3d$ for each open end.
- Where the air moves most, the **pressure** changes least, and the other way round.
- A clarinet is like a closed pipe: mostly odd voices, a hollow sound.
- Warmer air: higher tone.

</details>

> 🟡 **Key idea:** One rule for all pipes, rods and strings: count the quarters.

> 🟢 **Tip:** Resonance tube: two neighbouring lengths differ by $\frac\lambda2$. The end correction falls out.

> 🔴 **Careful:** First **overtone** of a closed pipe is the **third** harmonic.



### ✋ Your turn

A closed pipe of $17$ cm. Lowest tone and the next one? ($340$ m/s)

<details><summary>💡 Hint</summary>

$\lambda=68$ cm.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{500}$ **Hz** and $\mathbf{1500}$ **Hz**.

</details>

### 🎓 Exam level

In a tube with water a fork of $512$ Hz is loudest at $16$ cm of air and again at $50$ cm. Find the speed of sound and the end correction.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Difference, then compare the first length with $\frac\lambda4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac\lambda2=34$ cm, $v=512\cdot0.68=\mathbf{348}$ **m/s**.

**Step 2.** $\dfrac\lambda4=17$ cm, but only $16$ cm were needed: $e=\mathbf1$ **cm**.

**🔍 Test.** $0.3d=1$ cm means a tube of about $3$ cm. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [A12](./02-solved-numericals.md#a12) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P21](./03-practice.md#p21) · [P22](./03-practice.md#p22) · [P39](./03-practice.md#p39) · [P40](./03-practice.md#p40) · [JM5](./06-iit-jee.md#jm5) · [JM8](./06-iit-jee.md#jm8) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Two pipes that are nearly equal do something strange: together they go **wa-wa-wa**.

---

<a id="6-beats-and-standing-waves-are"></a>
## 🤿 7. Beats

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** waves add. In step: loud, against: silent.<br>
**The next question:** what if the two frequencies are not quite the same?

🎬 Blue and yellow start in step, get out of step, and meet again. Red is the sum.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Two tones that are nearly equal">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Beats">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** At first they swing in step: loud.

**Step 2.** One is a little faster. After a while it is half a swing ahead: silent.

**Step 3.** Later a whole swing ahead: loud again.

**Step 4.** In one second the faster one gains $f_1-f_2$ swings. So it gets loud $|f_1-f_2|$ times per second.

**Step 5.** Formula: $2A\cos\left(2\pi\dfrac{f_1-f_2}2t\right)\sin\left(2\pi\dfrac{f_1+f_2}2t\right)$: a middle tone that swells.

**⭐ Result.** $$f_{\text{beat}}=|f_1-f_2|$$

**📎 Also useful.**

**Beats and standing waves are the same thing.** Walk with $u$ between two equal loudspeakers:

- You cross a standing wave, loud every $\frac\lambda2$: $\frac{2u}\lambda$ per second.
- Or Doppler: one sounds higher, one lower. Difference $\frac{2uf}v=\frac{2u}\lambda$.

Two views, one number. Then you can trust it.

- **Wax** on a fork: lower. **Filing:** higher. String tighter: higher.

</details>

> 🟡 **Key idea:** Beats tell the distance of two tones, not which one is higher.

> 🟢 **Tip:** So you need a second experiment: change one tone a little and listen whether the beats get faster or slower.

> 🔴 **Careful:** Always write down **both** possibilities, and then rule one out.



### ✋ Your turn

Two forks with $256$ and $260$ Hz. How often per second does it get loud?

<details><summary>💡 Hint</summary>

Difference.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$ times.

</details>

### 🎓 Exam level

An unknown fork makes $4$ beats per second with one of $256$ Hz. With a bit of wax on the **unknown** fork there are only $2$ beats. Find its frequency without wax.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two possibilities. Wax makes it lower.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $252$ or $260$ Hz.

**Step 2.** $252$ with wax gets still lower: **more** beats. Out.

**Step 3.** $\mathbf{260}$ **Hz** (with wax $258$).

**🔍 Test.** $258-256=2$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M7](./02-solved-numericals.md#m7) · [A8](./02-solved-numericals.md#a8) · [P10](./03-practice.md#p10) · [P23](./03-practice.md#p23) · [P29](./03-practice.md#p29) · [JM6](./06-iit-jee.md#jm6) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Walking changes the tone that you hear. How exactly? And is it the same if the **source** runs?

---

<a id="5-doppler-source-and-observer"></a>
## 🤿 8. The siren that passes

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $v=f\lambda$, and $v$ belongs to the air.<br>
**The next question:** why does the siren drop its tone just when it passes you?

🎬 The source runs to the right and sends a crest again and again. In front they are crowded.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The source runs after its own waves">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Doppler effect">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Source moves towards you** with $u_s$: in one period it follows its own crest by $u_sT$. So $\lambda'=\dfrac{v-u_s}f$: **shorter waves** in the air.

**Step 2.** You hear $f'=\dfrac v{\lambda'}=f\dfrac v{v-u_s}$.

**Step 3.** **You move towards the source** with $u_o$: the waves in the air are as always, but you meet them more often: $f'=f\dfrac{v+u_o}v$.

**Step 4.** Both: $f'=f\dfrac{v\pm u_o}{v\pm u_s}$. Check the signs by thought: nearer means higher.

**Step 5.** **Echo from a wall:** the wall first hears, then sends. Doppler twice.

**⭐ Result.** $$f'=f\ \frac{v\pm u_{\text{observer}}}{v\pm u_{\text{source}}}$$

**📎 Also useful.**

- Not the same! With $\frac v2$ towards each other: source moves $2f$, you move $1.5f$. The air is a third partner.
- **Light** has no air. Only the relative speed counts: $f'=f\sqrt{\frac{1+u/c}{1-u/c}}$.
- Small speeds: all give $\frac{\Delta f}f\approx\frac uv$.
- Wind: replace $v$ by $v\pm w$.
- Only the part of the speed along the line of sight counts.
- Faster than sound: a cone with $\sin\theta=\frac v{u_s}$.

</details>

> 🟡 **Key idea:** A moving source changes the wavelength. A moving observer changes only how often he meets the waves.

> 🟢 **Tip:** Source **s**its below, **o**bserver **o**n top.

> 🔴 **Careful:** The tone is higher while it comes, but it does not **rise** on the way. It falls when it passes.



### ✋ Your turn

A horn of $900$ Hz comes towards you with $34$ m/s ($v=340$). What do you hear?

<details><summary>💡 Hint</summary>

Source: below.

</details>

<details><summary>✅ Answer</summary>

$900\cdot\frac{340}{306}=\mathbf{1000}$ **Hz**.

</details>

### 🎓 Exam level

A car drives with $34$ m/s towards a wall and hoots with $900$ Hz. What does the driver hear as an echo?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

First the wall hears (moving source). Then it sends, and the driver is a moving observer.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** At the wall: $900\cdot\dfrac{340}{306}=1000$ Hz.

**Step 2.** Driver: $1000\cdot\dfrac{374}{340}=\mathbf{1100}$ **Hz**.

**🔍 Test.** In one line $f\dfrac{v+u}{v-u}$. So bats and radar traps measure speed. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A9](./02-solved-numericals.md#a9) · [A11](./02-solved-numericals.md#a11) · [P13](./03-practice.md#p13) · [P18](./03-practice.md#p18) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [JM9](./06-iit-jee.md#jm9) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** The same trick works with light. And with it we found out that the whole universe grows.

---

<a id="9-how-astronomers-use-waves"></a>
## 🤿 9. The song of the stars

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** Doppler: running away means longer waves.<br>
**The next question:** how do we know the speed of a star that is only a point?

🎬 Above a lamp, below a galaxy. The same lines, all a bit farther to the red.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The lines of a running star are shifted">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Red shift">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Every element sends its own lines, its fingerprint.

**Step 2.** If all lines of a star are shifted by the same part, it moves along our line of sight: $u=c\dfrac{\Delta\lambda}\lambda$.

**Step 3.** A planet lets its star wobble a little. The first planet around a star like the Sun was found so in 1995, with a wobble of about $56$ m/s.

**Step 4.** Nearly all galaxies are shifted to the **red**, and the farther, the more: $u=H_0d$, with $H_0\approx70$ km/s per Mpc.

**Step 5.** So the universe grows. Run the film backwards, and everything was together: the Big Bang.

**⭐ Result.** $$u=c\ \frac{\Delta\lambda}\lambda\qquad u=H_0d$$

**📎 Also useful.**

- **The Sun** is a huge organ pipe: trapped sound waves tell its inner structure.
- **Gravitational waves:** in 2015 two merging black holes were "heard". The distance of $4$ km between two mirrors changed by less than a hundredth of a proton.
- **Packets:** a real signal is a packet of many frequencies. The crests run with $v_p=\frac\omega k$, the packet and its energy with $v_g=\frac{d\omega}{dk}$. For sound and strings they are equal. On deep water $v_g=\frac{v_p}2$: new crests appear at the back of the group and vanish at the front. (Beyond the syllabus, but useful for matter waves in Class 12.)

</details>

> 🟡 **Key idea:** A shift in colour is a speed.

> 🟢 **Tip:** The **part** $\frac{\Delta\lambda}\lambda$ counts. It is equal for all lines, the shift itself is not.

> 🔵 **Note:** For far galaxies it is better to say: space itself has grown while the light was on its way.



### ✋ Your turn

A line of $500.0$ nm is seen at $500.5$ nm. How fast does the star move, and where to?

<details><summary>💡 Hint</summary>

Part $0.001$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{300}$ **km/s**, away from us.

</details>

### 🎓 Exam level

A line of hydrogen ($656.3$ nm) is found at $669.4$ nm in a galaxy. Find its speed and its distance ($H_0=70$ km/s per Mpc, $1$ Mpc $=3.26$ million light years).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Shift, speed, Hubble.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\dfrac{13.1}{656.3}=0.020$.

**Step 2.** $u=\mathbf{6000}$ **km/s**.

**Step 3.** $d=\dfrac{6000}{70}=\mathbf{86}$ **Mpc** $=280$ million light years.

**🔍 Test.** This light started before the first dinosaurs. Right.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10) · [A15](./02-solved-numericals.md#a15) · [P43](./03-practice.md#p43) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| A shape runs | 1, 2 | The material stays, and stiffness over heaviness gives the speed. |
| Waves add | 3, 4, 5, 6, 7 | Crest on crest or on trough: silence, strings, pipes and beats. |
| Someone moves | 8, 9 | Crowded waves are high, stretched ones low, from the siren to the galaxies. |

### 🏁 The last dive

A closed pipe is $34$ cm long ($v=340$ m/s). A string of $50$ cm with $1$ g per metre sounds with the same lowest tone. Find this tone and the tension of the string. Then the string is pulled $2\ \%$ more strongly: how many beats per second do you hear? How fast must you run towards the **pipe** (the string stands beside you) so that the beats vanish?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Pipe: one quarter (depth 6).
2. String: one loop, $v=\sqrt{T/\mu}$ (depths 2, 5).
3. Per cent and beats (depth 7), then moving observer (depth 8).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Pipe (depth 6).** $\lambda=4\cdot0.34=1.36$ m, $f=\mathbf{250}$ **Hz**.

**String (depths 2, 5).** $v=2Lf=250$ m/s, $T=\mu v^2=0.001\cdot62500=\mathbf{62.5}$ **N**.

**Beats (depth 7).** $2\ \%$ tension is $1\ \%$ frequency: $252.5$ Hz. $\mathbf{2.5}$ beats per second.

**Running (depth 8).** $250\left(1+\dfrac u{340}\right)=252.5$: $u=\mathbf{3.4}$ **m/s**.

**🔍 Does it make sense?** $1\ \%$ of the speed of sound makes $1\ \%$ of the tone. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The lost orchestra](https://namansinghpatel.github.io/JEE-Forge/play/waves.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **$v=f\lambda$.** Do your three numbers fit together?
- **Size.** Sound waves that we hear are between $2$ cm and $20$ m long.
- **Doppler.** Nearer: higher. If not, a sign is wrong.
- **Whole numbers.** Loops and quarters must come out as whole numbers.
- **Beats.** Only a few per second, otherwise you do not hear them.

</details>

> 🟢 **Tip:** Make a small drawing first: loops, quarters or crests. It takes ten seconds and saves the formula.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$f$ stays** when the medium changes.
> - [ ] **Speed of a point** is not the speed of the wave.
> - [ ] **$kx-\omega t$** runs to the right.
> - [ ] **Temperature** in kelvin.
> - [ ] **Closed pipe:** odd harmonics only.
> - [ ] **First overtone** of a closed pipe is the third harmonic.
> - [ ] **Nodes:** $\frac\lambda2$. Node to antinode: $\frac\lambda4$.
> - [ ] **Beats:** check both possibilities.
> - [ ] **Doppler:** source below, observer on top.
> - [ ] **Reflection:** Doppler twice.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
