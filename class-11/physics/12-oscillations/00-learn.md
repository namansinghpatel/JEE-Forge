# Oscillations — Learn It Step by Step

> **Start here if the chapter is new for you.** From a child on a swing to blocks that catch a lump on the way.
> You need only: $F=ma$, energy, and what sin and cos look like. We take $g=10\ \mathrm{m/s^2}$.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Why does it swing at all?](#l1) 🎬
2. [The circle behind it](#l2) 🎬
3. [Fast in the middle, pushed at the ends](#l3)
4. [Who is ahead? The phase](#l4) 🎬
5. [How long is one swing? It does not matter how far](#l5) 🎬
6. [Energy to and fro](#l6) 🎬
7. [Two springs, one block](#l7) 🎬
8. [The pendulum](#l8) 🎬
9. [A pendulum in a lift, a bus, on a slope](#l9)
10. [Find the period of anything](#l10) 🎬
11. [Two swings at once: add the arrows](#l11) 🎬
12. [Dying away and being pushed](#l12) 🎬
13. [Something changes on the way](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Why does it swing at all?

![1. Why does it swing at all?](./assets/learn/l1.webp)

🎬 **Moving picture.** A block on a spring. The force always points to the middle and is greatest at the ends. The velocity is greatest in the middle.

![Moving picture: spring](./assets/anim/spring.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a block on a spring to the right and let go. It runs back to the middle. There no force acts. So why does it not stop there?


**🤔 Think**

Two things fight:

1. **The spring** always pulls back to the middle. The farther out, the stronger.
2. **The mass** does not want to change its velocity. In the middle it is fastest and runs **through**.
3. Now the force points back and brakes it. At the other end it stops, turns, and all begins again.
4. If the force grows evenly with the distance, $F=-kx$, the motion is especially simple: **harmonic**.

**⭐ Result**

$$\boxed{F=-kx\quad\Rightarrow\quad a=-\omega^2x\qquad\omega^2=\frac km}$$

The minus means: back to the middle. $\omega$ tells how quickly it swings: $T=\dfrac{2\pi}\omega$.

**🔍 Test it**

Stiffer spring: quicker. Heavier block: slower. Correct.

**⚠️ A common wrong idea**

"Everything that goes to and fro is harmonic." A ball that jumps on the floor is not: its force $mg$ is constant, not $\propto x$.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where is the acceleration greatest, and where is it zero?

*Answer:* Greatest at the ends, where the block stands still for a moment. Zero in the middle, where it is fastest.

**Step 1 (easy).** For a body $a=-9x$. Find $\omega$ and $T$.

*Answer:* $\omega^2=9$: $\omega=\mathbf3$ **per s**. $T=\frac{2\pi}3=\mathbf{2.1}$ **s**.

**Step 2 (medium).** Which forces give a harmonic motion: $-5x$, $-5x^2$, $+5x$, $-5(x-2)$?

*Answer:* **$-5x$** and **$-5(x-2)$**: the second one swings about $x=2$.

$-5x^2$ pushes left on both sides, $+5x$ pushes away from the middle.

**Step 3 (hard).** On a $2$ kg body acts $F=-8x+24$ (N, m). Show that it swings harmonically. Find the centre and $T$.

*Answer:* $F=-8(x-3)$: zero at $x=\mathbf3$ **m**: the centre.

$\omega^2=\frac82=4$, $T=\frac{2\pi}2=\mathbf{3.1}$ **s**. A constant extra force only **shifts the centre**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--spring-and-block) · [B13](./02-solved-numericals.md#b13--is-it-harmonic) · [P1](./03-practice.md#p1--period) · [P2](./03-practice.md#p2--mains) · [P44](./03-practice.md#p44--through-the-middle)

---

<a id="l2"></a>
## 2. The circle behind it

![2. The circle behind it](./assets/learn/l2.webp)

🎬 **Moving picture.** A point runs round a circle. Its shadow swings, and drawn against time it makes the sine curve.

![Moving picture: circle](./assets/anim/circle.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Look at a point on a turning wheel from the **side**. You do not see a circle, you see a point that goes up and down: fast in the middle, slow at the ends. Exactly like the block on the spring!


**🤔 Think**

1. Point on a circle of radius $A$, turning with $\omega$. Its acceleration points to the centre: $\omega^2A$.
2. Seen from the side, all is shortened in the same way: height $x$, acceleration $-\omega^2x$.
3. This is just the rule of the last lesson. So the shadow **is** a harmonic motion.
4. The shadow at the angle $\omega t$: $x=A\sin\omega t$. That is where the sine comes from.
5. **Time becomes an angle:** one period $T$ is $360^\circ$.

**⭐ Result**

$$\boxed{x=A\sin(\omega t)\qquad\omega=\frac{2\pi}T=2\pi f}$$

$A$: amplitude, from the **middle** to one end.

**🔍 Test it**

$0\to\frac A2$: the angle is $30^\circ$: $\frac T{12}$. $\frac A2\to A$: $60^\circ$: $\frac T6$. The outer half takes twice as long, because it is slow there. Correct.

**⚠️ A common wrong idea**

"From $0$ to $A$ takes $\frac T4$, so to $\frac A2$ it takes $\frac T8$." The speed is not constant. Use the circle.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the block on the spring really run in a circle?

*Answer:* No. The circle is only a tool to think with. But it turns hard questions about time into easy questions about angles.

**Step 1 (easy).** $x=5\sin(2\pi t)$ (cm, s). Find amplitude, period and frequency.

*Answer:* $A=\mathbf5$ **cm**, $\omega=2\pi$: $T=\mathbf1$ **s**, $f=\mathbf1$ **Hz**.

**Step 2 (medium).** $T=6$ s. How long from the middle to $\frac A2$, and from there to the end?

*Answer:* $\frac6{12}=\mathbf{0.5}$ **s** and $\frac66=\mathbf1$ **s**. Together a quarter period, $1.5$ s. Correct.

**Step 3 (hard).** For which part of the time is the body farther out than $\frac A2$ (on either side)?

*Answer:* On the circle: angles with $\sin\gt\frac12$: from $30^\circ$ to $150^\circ$: $120^\circ$. The same on the other side.

$\frac{240}{360}=\mathbf{\frac23}$ of the time. It "lives" mostly near the ends.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--reading-an-equation) · [B12](./02-solved-numericals.md#b12--not-at-half-time) · [M11](./02-solved-numericals.md#m11--meeting-again) · [P5](./03-practice.md#p5--way-in-one-period) · [P10](./03-practice.md#p10--three-in-a-row) · [P13](./03-practice.md#p13--a-quarter) · [P15](./03-practice.md#p15--phase-after-t6) · [P16](./03-practice.md#p16--from-a-to-a2) · [P42](./03-practice.md#p42--together-again) · [A14](./02-solved-numericals.md#a14--passing-each-other)

---

<a id="l3"></a>
## 3. Fast in the middle, pushed at the ends

![3. Fast in the middle, pushed at the ends](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a swing your stomach tickles at the highest points, and the wind is strongest in the middle. Speed and acceleration take turns.


**🤔 Think**

1. $x=A\sin\omega t$. The slope of this curve is the velocity: $v=A\omega\cos\omega t$.
2. The slope of $v$ is the acceleration: $a=-A\omega^2\sin\omega t$. That is $-\omega^2x$ again.
3. Largest values: each step brings one more $\omega$: $A$, $A\omega$, $A\omega^2$.
4. Often time is not given, but the place. Put $\sin^2+\cos^2=1$ in: $\left(\frac xA\right)^2+\left(\frac v{A\omega}\right)^2=1$.

**⭐ Result**

$$\boxed{v=\omega\sqrt{A^2-x^2}\qquad v_{max}=A\omega\qquad a_{max}=A\omega^2}$$

**🔍 Test it**

$x=0$: $v=\omega A$, the greatest. $x=A$: $v=0$. Correct.

**⚠️ A common wrong idea**

"Halfway out it has half the speed." At $x=\frac A2$: $\sqrt{1-\frac14}=0.87$. It still has $87\thinspace\%$!

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** When $v$ is zero, is $a$ zero, too?

*Answer:* No, just the opposite: at the ends $v=0$ and $a$ is greatest. It turns round because it is pushed.

**Step 1 (easy).** $A=0.1$ m, $\omega=10$ per s. Find $v_{max}$ and $a_{max}$.

*Answer:* $0.1\cdot10=\mathbf1$ **m/s**, $0.1\cdot100=\mathbf{10}\ \mathrm{m/s^2}$.

**Step 2 (medium).** How fast is it at $x=0.06$ m?

*Answer:* $v=10\sqrt{0.01-0.0036}=10\cdot0.08=\mathbf{0.8}$ **m/s**.

**Step 3 (hard).** A body has $8$ cm/s at $x=3$ cm and $6$ cm/s at $x=4$ cm. Find $\omega$, $A$ and the greatest speed.

*Answer:* $64=\omega^2(A^2-9)$ and $36=\omega^2(A^2-16)$. Subtract: $28=7\omega^2$: $\omega=\mathbf2$ **per s**.

$A^2=9+16=25$: $A=\mathbf5$ **cm**, $v_{max}=\mathbf{10}$ **cm/s**.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--greatest-values) · [B4](./02-solved-numericals.md#b4--speed-at-a-place) · [M2](./02-solved-numericals.md#m2--two-speeds) · [P3](./03-practice.md#p3--greatest-values) · [P7](./03-practice.md#p7--half-the-amplitude) · [P12](./03-practice.md#p12--acceleration) · [P14](./03-practice.md#p14--at-the-left-end) · [P17](./03-practice.md#p17--mean-speed) · [P18](./03-practice.md#p18--speed-at-half-way) · [P36](./03-practice.md#p36--matching-graphs)

---

<a id="l4"></a>
## 4. Who is ahead? The phase

![4. Who is ahead? The phase](./assets/learn/l4.webp)

🎬 **Moving picture.** Two equal bodies swing with the same period. The red one started earlier. On the circle it is always a quarter turn ahead.

![Moving picture: lag](./assets/anim/lag.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two children on equal swings. Both need the same time, but one is at the top when the other is in the middle. How do you say this in one number?


**🤔 Think**

1. On the circle each body has an **angle**. This angle is called the **phase**: $\omega t+\varphi$.
2. $\varphi$ is the angle at $t=0$: where it was when the clock started.
3. Same $\omega$: the difference of the two angles never changes: **phase difference**.
4. To find $A$ and $\varphi$ you need **two** facts about the start: place $x_0$ and velocity $v_0$.

**⭐ Result**

$$\boxed{x=A\sin(\omega t+\varphi)\qquad A=\sqrt{x_0^2+\frac{v_0^2}{\omega^2}}}$$

Start in the middle, moving to $+$: $A\sin\omega t$. Start at rest at $+A$: $A\cos\omega t$.

**🔍 Test it**

$v_0=0$: $A=x_0$. You pulled it to $x_0$ and let go: this is the end. Correct.

**⚠️ A common wrong idea**

"It starts at $x_0$, so the amplitude is $x_0$." Only if it starts from **rest**. With a push it goes farther out.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What does a phase difference of $180^\circ$ look like?

*Answer:* They always do the opposite: one is right when the other is left. They meet in the middle, moving against each other.

**Step 1 (easy).** At $t=0$ a body is in the middle and moves to the **left**. Write its equation.

*Answer:* $x=\mathbf{-A\sin\omega t}$ (the same as $A\sin(\omega t+180^\circ)$).

**Step 2 (medium).** $x_1=A\sin\omega t$, $x_2=A\cos\omega t$. Who is ahead, and by which part of a period?

*Answer:* $\cos\omega t=\sin(\omega t+90^\circ)$: **the second**, by $90^\circ=\mathbf{\frac T4}$. It reaches its end when the first is still in the middle.

**Step 3 (hard).** $\omega=2$ per s, $x_0=3$ cm, $v_0=-8$ cm/s. Find $x(t)=A\cos(\omega t+\varphi)$.

*Answer:* $A=\sqrt{9+\frac{64}4}=\mathbf5$ **cm**.

$\cos\varphi=\frac35$. $v_0=-A\omega\sin\varphi=-10\sin\varphi=-8$: $\sin\varphi=0.8$. Both positive: $\varphi=\mathbf{53^\circ}$.

$x=5\cos(2t+53^\circ)$. You need **both** signs to choose the right angle.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--phase) · [M1](./02-solved-numericals.md#m1--from-the-start-values) · [P6](./03-practice.md#p6--displacement)

---

<a id="l5"></a>
## 5. How long is one swing? It does not matter how far

![5. How long is one swing? It does not matter how far](./assets/learn/l5.webp)

🎬 **Moving picture.** Two equal springs, one pulled out twice as far. Both come back at the same moment.

![Moving picture: amps](./assets/anim/amps.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull one block $2$ cm out, an equal one $4$ cm. Let both go together. The second has twice the way. Who is back first? **Both at the same time!**


**🤔 Think**

1. Twice as far out: twice the force, so twice the acceleration.
2. At every moment the second one is twice as fast. So it does twice the way in the same time.
3. This works only because the force grows **evenly** with $x$.
4. $\omega^2=\frac km$ gives the period.
5. **Hanging** on the spring: gravity pulls the block down by $\Delta L$, with $k\Delta L=mg$. This only shifts the middle. The period stays.

**⭐ Result**

$$\boxed{T=2\pi\sqrt{\frac mk}}$$

Hanging, you can also read it from the stretch: $T=2\pi\sqrt{\dfrac{\Delta L}g}$.

**🔍 Test it**

Four times the mass: twice the period. Four times as stiff: half the period. Correct.

**⚠️ A common wrong idea**

"On the Moon the block on the spring swings more slowly." There is no $g$ in $\frac mk$. Only the middle lies higher.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Astronauts cannot use scales. How do they find their mass?

*Answer:* They sit on a chair with a spring and let it swing. From $T$ and $k$ follows $m$. This needs no weight at all.

**Step 1 (easy).** $m=1$ kg, $k=100$ N/m. Find $T$.

*Answer:* $2\pi\sqrt{\frac1{100}}=\mathbf{0.63}$ **s**.

**Step 2 (medium).** A block stretches a spring by $10$ cm when it hangs still. Find the period of its swinging.

*Answer:* $T=2\pi\sqrt{\frac{0.1}{10}}=\mathbf{0.63}$ **s**. Neither $m$ nor $k$ is needed.

**Step 3 (hard).** A block swings with $2$ s. With $5$ kg more it needs $3$ s. Find its mass.

*Answer:* $\frac{T_1^2}{T_2^2}=\frac m{m+5}=\frac49$: $9m=4m+20$: $m=\mathbf4$ **kg**.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--spring-and-block) · [B11](./02-solved-numericals.md#b11--from-the-extension) · [B15](./02-solved-numericals.md#b15--twice-the-amplitude) · [M10](./02-solved-numericals.md#m10--spring-on-a-slope) · [P9](./03-practice.md#p9--four-times-the-mass) · [P19](./03-practice.md#p19--extension) · [P22](./03-practice.md#p22--unknown-mass)

---

<a id="l6"></a>
## 6. Energy to and fro

![6. Energy to and fro](./assets/learn/l6.webp)

🎬 **Moving picture.** Kinetic and potential energy change into each other. Their sum never changes.

![Moving picture: energy](./assets/anim/energy.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

At the ends the block stands still: all energy is in the spring. In the middle the spring is relaxed: all energy is in the motion. In between they share. Half and half: where?


**🤔 Think**

1. In the spring: $U=\frac12kx^2$. At the end $x=A$, and there is nothing else: $E=\frac12kA^2$.
2. This sum stays. So $K=E-U=\frac12k(A^2-x^2)$.
3. Half and half: $x^2=\frac{A^2}2$, so $x=0.71A$. **Not** at $\frac A2$!
4. In one period $K$ is greatest **twice** (to the right and to the left). So the energies swing with twice the frequency.

**⭐ Result**

$$\boxed{E=\tfrac12kA^2=\tfrac12m\omega^2A^2}$$

**🔍 Test it**

At $x=\frac A2$: $U=\frac14E$, $K=\frac34E$. So $v=\sqrt{\frac34}\thinspace v_{max}=0.87v_{max}$. As in lesson 3. Correct.

**⚠️ A common wrong idea**

"Double amplitude, double energy." It is **four** times the energy. The spring is stretched twice as far, against twice the force.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The block is stopped for a moment at $x=\frac A2$ and released. What happens to the energy?

*Answer:* Its $K$ was taken away. Only $\frac14E$ is left, and it now swings with the amplitude $\frac A2$, still with the same period.

**Step 1 (easy).** $k=200$ N/m, $A=0.1$ m. Find the energy.

*Answer:* $\frac12\cdot200\cdot0.01=\mathbf1$ **J**.

**Step 2 (medium).** At which place is the kinetic energy $8$ times the potential energy?

*Answer:* $U=\frac19E$: $\frac{x^2}{A^2}=\frac19$: $x=\mathbf{\frac A3}$.

**Step 3 (hard).** A block swings with $T=2$ s. How much time passes between two moments at which $K=U$?

*Answer:* $x=\pm0.71A$. On the circle: $45^\circ$, $135^\circ$, $225^\circ$, $315^\circ$: always $90^\circ$ apart.

$\frac T4=\mathbf{0.5}$ **s**. The same every time.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--energy) · [B8](./02-solved-numericals.md#b8--half-and-half) · [M13](./02-solved-numericals.md#m13--sine-squared) · [P8](./03-practice.md#p8--energy-at-a2) · [P30](./03-practice.md#p30--potential-energy) · [P43](./03-practice.md#p43--from-v-squared)

---

<a id="l7"></a>
## 7. Two springs, one block

![7. Two springs, one block](./assets/learn/l7.webp)

🎬 **Moving picture.** The same two springs side by side and one behind the other. Side by side is stiff and quick, in a row is soft and slow.

![Moving picture: springs](./assets/anim/springs.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Take two equal springs. Pull them side by side: hard. Hook one behind the other: easy. The same springs!


**🤔 Think**

Always ask: what is **equal** for both springs?

1. **Side by side:** both get the same stretch $x$. The forces add: $k_1x+k_2x$. So $k=k_1+k_2$.
2. **In a row:** both feel the same force $F$. The stretches add: $\frac F{k_1}+\frac F{k_2}$. So $\frac1k=\frac1{k_1}+\frac1{k_2}$.
3. A block **between** two springs: if it moves by $x$, one is stretched, the other pressed, both push back: like side by side.
4. **Cutting:** a spring is many short ones in a row. Half the length: twice as stiff.

**⭐ Result**

$$\boxed{\text{side by side: }k=k_1+k_2\qquad\text{in a row: }k=\frac{k_1k_2}{k_1+k_2}}$$

**🔍 Test it**

Two equal: $2k$ and $\frac k2$. The periods differ by the factor $2$. Correct with the feeling in your hand.

**⚠️ A common wrong idea**

"Block between two springs: that is in a row, because they lie in one line." Look at the **stretch**, not at the drawing: both change by the same $x$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a short piece of the same spring stiffer?

*Answer:* The same force stretches every winding by the same amount. Fewer windings: less stretch in total.

**Step 1 (easy).** $k_1=100$, $k_2=300$ N/m. Find $k$ side by side and in a row.

*Answer:* $\mathbf{400}$ and $\frac{30\thinspace000}{400}=\mathbf{75}$ **N/m**. In a row it is softer than the softest.

**Step 2 (medium).** A spring with $120$ N/m is cut into pieces of $\frac13$ and $\frac23$ of its length. Find both constants.

*Answer:* $k\propto\frac1{\text{length}}$: $\mathbf{360}$ and $\mathbf{180}$ **N/m**. Check in a row: $\frac{360\cdot180}{540}=120$. Correct.

**Step 3 (hard).** Two free blocks of $1$ and $3$ kg are joined by a spring with $300$ N/m on a smooth floor. Find the period.

*Answer:* The centre of mass rests. The $1$ kg block swings against this fixed point with $\frac34$ of the spring: $k'=\frac43\cdot300=400$.

$\omega^2=\frac{400}1$, $\omega=20$: $T=\mathbf{0.31}$ **s**. The heavy one: $\frac14$ of the spring, $1200$ N/m, $3$ kg: also $400$. Correct.

(Short: $\omega^2=\frac k\mu$ with $\mu=\frac{1\cdot3}4$.)

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--two-springs) · [B10](./02-solved-numericals.md#b10--half-a-spring) · [M8](./02-solved-numericals.md#m8--two-blocks-on-a-spring) · [P20](./03-practice.md#p20--cut-one-to-two) · [P21](./03-practice.md#p21--between-two-springs) · [P40](./03-practice.md#p40--heavy-spring) · [A7](./02-solved-numericals.md#a7--rod-between-springs) · [A15](./02-solved-numericals.md#a15--a-vibrating-molecule)

---

<a id="l8"></a>
## 8. The pendulum

![8. The pendulum](./assets/learn/l8.webp)

🎬 **Moving picture.** Four pendulums. A heavy bob changes nothing. Four times the length doubles the time.

![Moving picture: pendulums](./assets/anim/pendulums.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Galileo watched a lamp in a church and counted his pulse. Large swings, small swings: the same time. What does the time depend on, if not on that?


**🤔 Think**

1. Pull the bob aside by a small angle. Gravity has a part along the path: $mg\sin\theta$, back to the middle.
2. For small angles $\sin\theta\approx\theta=\frac xL$. So $F=-\frac{mg}Lx$: evenly growing, harmonic!
3. The "spring constant" is $\frac{mg}L$. It contains $m$, and in $\frac km$ the mass **drops out**.
4. $\omega^2=\frac gL$.

**⭐ Result**

$$\boxed{T=2\pi\sqrt{\frac Lg}}$$

$L$ to the **centre** of the bob. Only for small swings (up to about $10^\circ$).

**🔍 Test it**

$L=1$ m: $T=2$ s. One second for each way: the "seconds pendulum" of old clocks. Correct.

**⚠️ A common wrong idea**

"The heavier child swings faster." The heavier one is pulled more, but is also harder to move. Same time.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a child on a swing go quicker when it **stands** up?

*Answer:* Its centre of mass goes up. The pendulum becomes shorter.

**Step 1 (easy).** How long must a pendulum be for $T=1$ s?

*Answer:* Half of $2$ s means a quarter of the length: $\mathbf{0.25}$ **m**.

**Step 2 (medium).** A pendulum clock is brought to the Moon ($g$ six times smaller). How much time does it show after one real hour?

*Answer:* $T$ is $\sqrt6=2.45$ times longer, so it makes fewer swings: $\frac{60}{2.45}=\mathbf{24.5}$ **min**.

**Step 3 (hard).** The rod of a clock pendulum is made of brass and becomes $20$ °C warmer. It gets longer by $0.019$ mm per metre and degree. How much is the clock wrong after one day?

*Answer:* $\frac{\Delta L}L=19\cdot10^{-6}\cdot20=3.8\cdot10^{-4}$.

$T\propto\sqrt L$: $\frac{\Delta T}T=\frac12\cdot3.8\cdot10^{-4}=1.9\cdot10^{-4}$.

One day has $86\thinspace400$ s: $\mathbf{16}$ **s slow**.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--seconds-pendulum) · [B6](./02-solved-numericals.md#b6--on-the-moon) · [P4](./03-practice.md#p4--short-pendulum) · [P11](./03-practice.md#p11--heavier-bob) · [P23](./03-practice.md#p23--high-above-the-ground) · [A12](./02-solved-numericals.md#a12--clock-with-large-swings)

---

<a id="l9"></a>
## 9. A pendulum in a lift, a bus, on a slope

![9. A pendulum in a lift, a bus, on a slope](./assets/learn/l9.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A pendulum clock in a lift that falls freely **stands still**. In a lift that starts upward it runs fast. The clock does not know $g$. It only feels what pulls it.


**🤔 Think**

1. Sit in the moving box. Add the pseudo force $-m\vec a$ to the weight $m\vec g$ (Laws of Motion, lesson 12).
2. Both together act like a **new gravity** $\vec g_{eff}=\vec g-\vec a$, with a new size and a new direction.
3. The pendulum hangs along $g_{eff}$ and swings about this line.
4. In the formula put $g_{eff}$ for $g$. Nothing else changes.

**⭐ Result**

$$\boxed{T=2\pi\sqrt{\frac L{g_{eff}}}}$$

| Where | $g_{eff}$ |
|---|---|
| lift, $a$ upward | $g+a$ |
| lift, $a$ downward | $g-a$ |
| bus with $a$ | $\sqrt{g^2+a^2}$ |
| under water | $g\left(1-\dfrac{\rho_{water}}{\rho_{bob}}\right)$ |

**🔍 Test it**

Free fall: $g_{eff}=0$, $T=\infty$: it does not swing. Correct.

**⚠️ A common wrong idea**

"In a lift going up it swings faster." Only while it **accelerates** upward. At constant speed nothing changes.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** And a block on a **spring** in the same lift?

*Answer:* Its period stays the same: $2\pi\sqrt{\frac mk}$ has no $g$. Only its middle shifts.

**Step 1 (easy).** A pendulum has $T=2$ s. Find $T$ in a lift that accelerates upward with $4.4\ \mathrm{m/s^2}$.

*Answer:* $2\sqrt{\frac{10}{14.4}}=\mathbf{1.67}$ **s**.

**Step 2 (medium).** The same pendulum in a bus with $a=7.5\ \mathrm{m/s^2}$.

*Answer:* $g_{eff}=\sqrt{100+56.25}=12.5$: $T=2\sqrt{\frac{10}{12.5}}=\mathbf{1.79}$ **s**. It swings about a line that is $37^\circ$ slanted.

**Step 3 (hard).** The same pendulum hangs in a cart that rolls freely down a smooth slope of $37^\circ$. How does it hang, and what is $T$?

*Answer:* The cart has $a=g\sin37^\circ$ along the slope. This takes away exactly the part of $g$ along the slope.

Left: $g\cos37^\circ=8$, at a **right angle** to the slope. So the string hangs at a right angle to the slope.

$T=2\sqrt{\frac{10}8}=\mathbf{2.24}$ **s**.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--pendulum-on-the-move) · [P27](./03-practice.md#p27--lift-going-down) · [A13](./02-solved-numericals.md#a13--the-string-is-cut)

---

<a id="l10"></a>
## 10. Find the period of anything

![10. Find the period of anything](./assets/learn/l10.webp)

🎬 **Moving picture.** Water in a bent pipe swings. The higher column on one side pushes all the water back.

![Moving picture: utube](./assets/anim/utube.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A floating bottle bobs up and down. Water sloshes in a pipe. A ruler swings on a nail. No spring anywhere, and still each has its own period. One recipe finds them all.


**🤔 Think**

1. Find the place of **rest**.
2. Move it a little by $x$. Which force is now **left over**?
3. Write it as $F=-Kx$. The number $K$ is the "spring".
4. What **moves**? This is $M$.
5. $\omega^2=\frac KM$. For turning bodies: angle for $x$, torque for $F$, $I$ for $M$.

**Example, floating block** (area $S$, depth $d$ in the water): pressed down by $x$, it displaces $Sx$ more water: $F=-\rho gS\cdot x$. Its mass is the displaced water at rest: $\rho Sd$. So $\omega^2=\frac{\rho gS}{\rho Sd}=\frac gd$.

**⭐ Result**

$$\boxed{\omega^2=\frac{\text{pulling back per metre}}{\text{what moves}}}$$

For a body on a nail: $T=2\pi\sqrt{\dfrac I{mgD}}$, $D$ = distance from the nail to the centre of mass.

**🔍 Test it**

Bob on a string: $I=mL^2$, $D=L$: $T=2\pi\sqrt{\frac Lg}$. The old pendulum. Correct.

**⚠️ A common wrong idea**

Forgetting that **all** the water in the pipe moves, although only the piece $2x$ pushes. Force and mass belong to different parts.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must $x$ be small in many of these problems?

*Answer:* Because only then the force grows evenly with $x$. Near the rest place almost every curve looks like a straight line.

**Step 1 (easy).** A wooden block floats with $0.4$ m in the water. Find the period of its bobbing.

*Answer:* $T=2\pi\sqrt{\frac{0.4}{10}}=\mathbf{1.26}$ **s**.

**Step 2 (medium).** In a U-tube the water column is $0.2$ m long in total. Find the period.

*Answer:* One side rises by $x$, the other sinks by $x$: difference $2x$. Force: $\rho gS\cdot2x$. Moving: $\rho S\cdot0.2$.

$\omega^2=\frac{2g}L=100$: $T=\mathbf{0.63}$ **s**.

**Step 3 (hard).** A $1.5$ m long rod swings about its end. Find $T$. How long is the simple pendulum with the same period?

*Answer:* $I=\frac13mL^2$, $D=\frac L2$: $T=2\pi\sqrt{\frac{2L}{3g}}=2\pi\sqrt{0.1}=\mathbf{2.0}$ **s**.

Simple pendulum: $\frac23L=\mathbf1$ **m**. If you hang a small bob beside the rod at this length, both swing together.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--swinging-rod) · [M14](./02-solved-numericals.md#m14--from-the-potential-energy) · [M15](./02-solved-numericals.md#m15--liquid-in-a-u-tube) · [P24](./03-practice.md#p24--ring-on-a-nail) · [P33](./03-practice.md#p33--rod-on-a-nail) · [P34](./03-practice.md#p34--shortest-period) · [P37](./03-practice.md#p37--disc-on-its-rim) · [P38](./03-practice.md#p38--rolling-ball-and-spring) · [A3](./02-solved-numericals.md#a3--ball-in-a-bowl) · [A4](./02-solved-numericals.md#a4--rolling-cylinder-and-spring) · [A6](./02-solved-numericals.md#a6--matching-periods) · [A10](./02-solved-numericals.md#a10--gas-as-a-spring)

---

<a id="l11"></a>
## 11. Two swings at once: add the arrows

![11. Two swings at once: add the arrows](./assets/learn/l11.webp)

🎬 **Moving picture.** Two turning arrows and their sum. The sum arrow turns with them. Its height is the sum of both oscillations.

![Moving picture: arrows](./assets/anim/arrows.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two loudspeakers move the same air. Each alone would make it swing with $3$ and $4$ units. Together: $7$? Or $1$? Or $5$? All are possible!


**🤔 Think**

1. Each oscillation is the shadow of a turning arrow (lesson 2). Its length is $A$.
2. Same $\omega$: both arrows turn together. The angle between them, $\varphi$, stays.
3. Add the arrows like forces. The sum arrow turns with them.
4. Its shadow is the sum of the shadows. So: again a harmonic motion with the same $\omega$.

**⭐ Result**

$$\boxed{A=\sqrt{A_1^2+A_2^2+2A_1A_2\cos\varphi}}$$

**At right angles** ($x$ and $y$ at the same time): the body draws a line ($\varphi=0$ or $180^\circ$), a circle ($90^\circ$ and equal amplitudes) or an ellipse.

**🔍 Test it**

$\varphi=0$: $A_1+A_2$. $180^\circ$: $|A_1-A_2|$. $90^\circ$: Pythagoras. Correct.

**⚠️ A common wrong idea**

"Amplitudes add." Displacements add at every moment. Amplitudes only if both are **in step**.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can two sounds together make silence?

*Answer:* Yes: equal amplitudes, phase difference $180^\circ$. This is how headphones against noise work.

**Step 1 (easy).** $A_1=3$, $A_2=4$. Find the sum for $\varphi=0$, $180^\circ$, $90^\circ$.

*Answer:* $\mathbf7$, $\mathbf1$, $\mathbf5$.

**Step 2 (medium).** Two equal oscillations $A$ have the phase difference $60^\circ$, then $120^\circ$. Find the sums.

*Answer:* $A\sqrt{2+2\cos60^\circ}=\mathbf{1.73A}$. $A\sqrt{2-1}=\mathbf A$: as large as one alone!

**Step 3 (hard).** $x=\sin\omega t+\sqrt3\cos\omega t$. Find amplitude and phase.

*Answer:* $\cos$ is $90^\circ$ ahead: the arrows $1$ and $\sqrt3$ stand at a right angle. $A=\sqrt{1+3}=\mathbf2$.

$\tan\varphi=\frac{\sqrt3}1$: $\varphi=\mathbf{60^\circ}$. $x=2\sin(\omega t+60^\circ)$. Check at $t=0$: $\sqrt3$. Correct.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--adding-two-oscillations) · [P25](./03-practice.md#p25--one-sum) · [A11](./02-solved-numericals.md#a11--motion-in-two-directions)

---

<a id="l12"></a>
## 12. Dying away and being pushed

![12. Dying away and being pushed](./assets/learn/l12.webp)

🎬 **Moving picture.** One bar shakes three pendulums. Only the one with the right length answers strongly.

![Moving picture: resonance](./assets/anim/resonance.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A swing left alone gets smaller and smaller. But a small child can bring a heavy adult on a swing very high, with little pushes. The secret is not force. It is the **moment**.


**🤔 Think**

**Dying away**

1. Air friction takes the same **part** of the energy in each swing, not the same amount.
2. So the amplitude falls by the same factor in equal times: $1,\frac12,\frac14,\frac18$ …

**Being pushed**

3. A push helps if it points along the motion. Then each push adds a little.
4. Pushes at the wrong rhythm help one time and brake the next time.
5. So the amplitude gets very large when the rhythm is that of the swing itself: **resonance**. Only friction limits it.

**⭐ Result**

$$\boxed{A(t)=A_0e^{-\gamma t}\qquad\text{resonance: }f_{driver}\approx f_{own}}$$

The energy goes with $A^2$: $E\propto e^{-2\gamma t}$. After a while the body swings with the frequency of the **driver**, not its own.

**🔍 Test it**

A radio: hundreds of stations shake its circuit. It answers only to the one with its own frequency. Correct.

**⚠️ A common wrong idea**

"Friction makes the swings slower." It makes them **smaller**. The period hardly changes.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must soldiers not march in step over a bridge?

*Answer:* If their step has the bridge's own frequency, each step adds energy. The bridge can swing until it breaks.

**Step 1 (easy).** The amplitude halves in $10$ s. What is left after $30$ s, of the amplitude and of the energy?

*Answer:* $\left(\frac12\right)^3=\mathbf{\frac18}$ and $\left(\frac18\right)^2=\mathbf{\frac1{64}}$.

**Step 2 (medium).** A road has a bump every $10$ m. The springs of a car swing with $0.5$ s. At which speed does it shake most?

*Answer:* One bump per period: $\frac{10}{0.5}=\mathbf{20}$ **m/s**. Drive faster or slower.

**Step 3 (hard).** After $5$ swings the amplitude is halved. How much is left after $20$ swings? Which part of the energy is lost in **one** swing?

*Answer:* $20=4\cdot5$: $\left(\frac12\right)^4=\mathbf{\frac1{16}}$.

One swing: amplitude $\cdot\thinspace0.5^{1/5}=0.871$, energy $\cdot\thinspace0.871^2=0.758$: $\mathbf{24\thinspace\%}$ lost, each time.

</details>

🎯 **More of this kind:** [M12](./02-solved-numericals.md#m12--dying-away) · [P28](./03-practice.md#p28--damping) · [P29](./03-practice.md#p29--bumps-in-the-road) · [A9](./02-solved-numericals.md#a9--oscillation-with-dry-friction)

---

<a id="l13"></a>
## 13. Something changes on the way

![13. Something changes on the way](./assets/learn/l13.webp)

🎬 **Moving picture.** A lump falls on a swinging block. In the middle: speed is lost, the swings get smaller. At the end: the amplitude stays. Both times it gets slower.

![Moving picture: lump](./assets/anim/lump.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A $1$ kg block swings on a spring ($100$ N/m) with $A=10$ cm. A $3$ kg lump of clay falls on it and sticks. What happens to the amplitude? It depends on **where** it falls!


**🤔 Think**

One recipe for all such problems:

1. **New centre?** Where is the total force zero now?
2. **New $\omega$?** New mass or new spring.
3. **Place and speed at this moment.** The place cannot jump. The speed can, in a hit: use momentum.
4. **New amplitude:** $A_{new}=\sqrt{x^2+\frac{v^2}{\omega_{new}^2}}$, with $x$ from the **new** centre.

**In the middle:** $x=0$, $v=A\omega=1$ m/s. Momentum: $1\cdot1=4\cdot v'$, $v'=0.25$. $\omega_{new}=\sqrt{\frac{100}4}=5$. $A_{new}=\frac{0.25}5=5$ cm.

**At the end:** $v=0$ before and after. $x=10$ cm stays: $A_{new}=10$ cm.

**⭐ Result**

$$\boxed{\text{new centre}\to\text{new }\omega\to x\text{ and }v\text{ now}\to A_{new}}$$

**🔍 Test it**

Energy, middle: before $\frac12\cdot100\cdot0.01=0.5$ J, after $0.125$ J. The rest became heat in the hit. At the end: no loss. Correct.

**⚠️ A common wrong idea**

"The energy stays, so the amplitude stays." In the middle something **sticks**: energy is lost (Work & Energy, lesson 10).

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is no energy lost when the lump lands at the end?

*Answer:* There the block stands still for a moment. The lump falls straight down and has no speed along the floor. So no sideways speeds have to become equal.

**Step 1 (easy).** Find the new period in both cases.

*Answer:* $\omega_{new}=5$: $T=\frac{2\pi}5=\mathbf{1.26}$ **s** both times (before $0.63$ s). The place of the hit does not matter.

**Step 2 (medium).** A block rests on a spring with $100$ N/m. Suddenly a constant force of $5$ N pulls it outward and stays. How far does it go?

*Answer:* New centre: $\frac5{100}=5$ cm. Now it is $5$ cm away from it, at rest: $A=5$ cm.

Farthest point: $\mathbf{10}$ **cm**, twice as far as with a slow pull.

**Step 3 (hard).** A block on a spring has the period $T$ and starts at $-A$. At $x=+\frac A2$ stands a hard wall that throws it back elastically. Find the new period.

*Answer:* From $-A$ to the centre: $\frac T4$. From the centre to $\frac A2$: $\frac T{12}$ (lesson 2). Together $\frac T3$.

At the wall only the direction changes, so the way back takes the same time: $\mathbf{\frac23T}$. The wall simply cuts a piece out of the circle.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3--a-lump-falls-on-the-block) · [M4](./02-solved-numericals.md#m4--box-on-a-shaking-table) · [M5](./02-solved-numericals.md#m5--coin-on-a-platform) · [P26](./03-practice.md#p26--shifted-centre) · [P31](./03-practice.md#p31--wall-at-the-centre) · [P32](./03-practice.md#p32--falling-on-a-spring) · [P35](./03-practice.md#p35--what-is-true) · [P39](./03-practice.md#p39--bouncing-ball) · [P41](./03-practice.md#p41--force-with-x-cubed) · [P45](./03-practice.md#p45--breathing-stars) · [A1](./02-solved-numericals.md#a1--pendulum-and-wall) · [A2](./02-solved-numericals.md#a2--bullet-into-the-block) · [A5](./02-solved-numericals.md#a5--statements-about-harmonic-motion) · [A8](./02-solved-numericals.md#a8--force-for-a-short-time)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
