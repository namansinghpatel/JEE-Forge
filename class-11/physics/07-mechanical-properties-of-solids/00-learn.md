# Mechanical Properties of Solids — Learn It Step by Step

> **Start here if the chapter is new for you.** From "steel is more elastic than rubber" to spinning rings and sagging wires.
> You need only: force, area, pressure, energy $\frac12kx^2$, and that a balanced body has no net force.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Inside a solid: millions of springs](#l1) 🎬
2. [Strain, and Young's modulus](#l2)
3. [A wire is a stiff spring](#l3)
4. [Pull until it breaks](#l4) 🎬
5. [Pressed from all sides](#l5) 🎬
6. [Pushed sideways: shear](#l6) 🎬
7. [Longer means thinner](#l7) 🎬
8. [Energy in a stretched wire](#l8) 🎬
9. [The rope carries itself](#l9) 🎬
10. [Moving bodies pull themselves apart](#l10) 🎬
11. [Heated, but not allowed to grow](#l11) 🎬
12. [Sharing a load, and the sagging wire](#l12) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Inside a solid: millions of springs

![1. Inside a solid: millions of springs](./assets/learn/l1.webp)

🎬 **Moving picture.** Atoms are held by springs. Pull: every layer opens a little. Let go: all go back.

![Moving picture: atoms](./assets/anim/atoms.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Hang a bag on a wire. The wire does not tear, it holds. But how does it make an upward force? It must become a little **longer**, so little that you do not see it.


**🤔 Think**

1. Think of the atoms as balls with springs between them. Pull: each spring opens a little and pulls back.
2. Cut the wire in thought. The upper part pulls the lower part with exactly the load $F$.
3. This force is shared by all atoms of the **cross-section**. A thick wire has more of them: each one carries less.
4. So the force alone says nothing about danger. The force **per area** does: the **stress**.

**⭐ Result**

$$\boxed{\text{stress }\sigma=\frac FA\qquad\text{unit: N/m}^2=\text{Pa}}$$

A wire breaks at a fixed stress, not at a fixed force.

**🔍 Test it**

Twice as thick (diameter): $4$ times the area: it carries $4$ times the load. Correct.

**⚠️ A common wrong idea**

"A longer wire breaks earlier." With a light wire the length does not matter: each cross-section carries the same load.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Stress has the unit of pressure. What is the difference?

*Answer:* Pressure comes from outside, always pushes, and always perpendicular. Stress is the force **inside** a body. It may pull, push or shear.

**Step 1 (easy).** A load of $314$ N hangs on a wire with the radius $1$ mm. Find the stress.

*Answer:* $A=3.14\cdot10^{-6}\ \mathrm{m^2}$: $\sigma=\mathbf{10^8}$ **Pa**.

**Step 2 (medium).** Steel breaks at $5\cdot10^8$ Pa. A rope must carry $2000$ kg and be $5$ times safer than needed ($g=10$). Which area does it need?

*Answer:* Allowed stress $10^8$ Pa. $A=\frac{20000}{10^8}=2\cdot10^{-4}\ \mathrm{m^2}=\mathbf{2}$ $\mathbf{cm^2}$.

**Step 3 (hard).** An elephant is $3$ times as long, high and wide as a pony of the same shape. How many times larger is the stress in its leg bones? What does nature do?

*Answer:* Weight $\propto$ volume: $27$. Area: $9$. Stress $\mathbf3$ times larger.

So large animals cannot have the same shape: they get **thicker** legs.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--stress) · [B11](./02-solved-numericals.md#b11--breaking-force) · [P1](./03-practice.md#p1--stress) · [P10](./03-practice.md#p10--thicker-rope) · [P13](./03-practice.md#p13--concrete-column) · [P15](./03-practice.md#p15--safe-load)

---

<a id="l2"></a>
## 2. Strain, and Young's modulus

![2. Strain, and Young's modulus](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two steel wires, one $1$ m, one $10$ m long, carry the same load. The long one gets $10$ times more millimetres. Is it softer? No, it only has $10$ times more layers of atoms, and each opens a little.


**🤔 Think**

1. So compare the extension with the length: **strain** $\frac{\Delta L}L$. It is a pure number.
2. Small strains: the atoms behave like springs: twice the stress, twice the strain (**Hooke**).
3. The ratio is the same for all wires of one material: **Young's modulus** $Y$.
4. Large $Y$: stiff. You need a large stress for a small strain.
5. Solve for the extension: $\Delta L=\frac{FL}{AY}$.

**⭐ Result**

$$\boxed{Y=\frac{\text{stress}}{\text{strain}}=\frac{F/A}{\Delta L/L}\qquad\Delta L=\frac{FL}{AY}}$$

Steel $2\cdot10^{11}$ Pa, copper $1.1\cdot10^{11}$, rubber about $10^6$ to $10^7$.

**🔍 Test it**

$1$ m of steel, $1\ \mathrm{mm^2}$, $100$ N: $\frac{100}{10^{-6}\cdot2\cdot10^{11}}=0.5$ mm. You can just see it. Correct.

**⚠️ A common wrong idea**

"Rubber is more elastic than steel." In physics it is the other way round: steel pulls back much more strongly for the same strain.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You cut a wire in half. Does its $Y$ change? And its extension for the same load?

*Answer:* $Y$ belongs to the material: it stays. The extension is halved, because there are half as many layers.

**Step 1 (easy).** A copper wire ($Y=1.1\cdot10^{11}$ Pa) of $2.2$ m and $2\ \mathrm{mm^2}$ carries $100$ N. Find its extension.

*Answer:* $\frac{100\cdot2.2}{2\cdot10^{-6}\cdot1.1\cdot10^{11}}=10^{-3}$ m $=\mathbf{1}$ **mm**.

**Step 2 (medium).** Two wires of the same steel and the same load: the second is twice as long and has twice the diameter. Compare the extensions.

*Answer:* $\Delta L\propto\frac L{d^2}$: $\frac24=\mathbf{\frac12}$ of the first.

**Step 3 (hard).** Two wires of the same steel have the same **volume**. The second is twice as long. Compare the extensions for the same load.

*Answer:* Twice as long: half the area. $\frac LA$: $2\cdot2=\mathbf4$ times. In general with fixed volume $\Delta L\propto L^2$.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--strain) · [B3](./02-solved-numericals.md#b3--how-much-longer) · [B5](./02-solved-numericals.md#b5--longer-and-thicker) · [B14](./02-solved-numericals.md#b14--steel-or-rubber) · [P2](./03-practice.md#p2--strain) · [P3](./03-practice.md#p3--copper-wire) · [P4](./03-practice.md#p4--twice-the-radius) · [P8](./03-practice.md#p8--dimensions) · [P14](./03-practice.md#p14--hookes-law) · [A7](./02-solved-numericals.md#a7--matching-length)

---

<a id="l3"></a>
## 3. A wire is a stiff spring

![3. A wire is a stiff spring](./assets/learn/l3.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$F=\frac{YA}L\cdot\Delta L$. Look at it for a moment. Force equals a constant times the extension: that is a **spring**. So all you know about springs you may use here.


**🤔 Think**

1. Spring constant of a wire: $k=\frac{YA}L$: thick is stiff, long is soft.
2. Cut it into thirds: each third has $\frac L3$, so $3k$.
3. **One behind the other:** the same force in both. The extensions add.
4. **Side by side**, ends fixed together: the same extension. The forces add.

**⭐ Result**

$$\boxed{k=\frac{YA}L\qquad\text{in a row: }\frac1k=\frac1{k_1}+\frac1{k_2}\qquad\text{side by side: }k=k_1+k_2}$$

**🔍 Test it**

Cut a wire in the middle and put the halves side by side: $2k+2k=4k$. As one wire: half the length, twice the area: $4k$. Correct.

**⚠️ A common wrong idea**

"In a row the stiffer wire carries more." In a row both carry the **same** force. The softer one only stretches more.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Two wires hang side by side and are pulled equally far. Which one carries more?

*Answer:* The stiffer one: $F=k\Delta L$ with equal $\Delta L$.

**Step 1 (easy).** A steel wire ($2\cdot10^{11}$ Pa) has $1$ m and $1\ \mathrm{mm^2}$. Find its spring constant.

*Answer:* $\frac{2\cdot10^{11}\cdot10^{-6}}1=\mathbf{2\cdot10^5}$ **N/m**.

**Step 2 (medium).** A steel and a copper wire, both $1$ m and $1\ \mathrm{mm^2}$, one behind the other, carry $110$ N. ($Y$: $2.2$ and $1.1\cdot10^{11}$.) Find the total extension.

*Answer:* $\frac{110}{2.2\cdot10^5}+\frac{110}{1.1\cdot10^5}=0.5+1.0=\mathbf{1.5}$ **mm**.

**Step 3 (hard).** A wire has the length $L_1$ when it carries $T_1$, and $L_2$ with $T_2$. Find its natural length.

*Answer:* Same $k$ (a fixed number for this wire): $\frac{T_1}{L_1-L}=\frac{T_2}{L_2-L}$.

$T_1L_2-T_1L=T_2L_1-T_2L$: $L=\mathbf{\frac{T_2L_1-T_1L_2}{T_2-T_1}}$.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--half-a-wire) · [B15](./02-solved-numericals.md#b15--a-wire-is-a-spring) · [M3](./02-solved-numericals.md#m3--two-wires-in-a-row) · [M4](./02-solved-numericals.md#m4--two-wires-side-by-side) · [M13](./02-solved-numericals.md#m13--same-steel-new-wire) · [P6](./03-practice.md#p6--a-third) · [P17](./03-practice.md#p17--equal-extension) · [P18](./03-practice.md#p18--side-by-side) · [P19](./03-practice.md#p19--end-to-end) · [P20](./03-practice.md#p20--natural-length)

---

<a id="l4"></a>
## 4. Pull until it breaks

![4. Pull until it breaks](./assets/learn/l4.webp)

🎬 **Moving picture.** The machine pulls. First the wire returns. Behind the elastic limit it stays longer. Then a neck forms, and it breaks.

![Moving picture: curve](./assets/anim/curve.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Bend a paper clip a little: it springs back. Bend it more: it stays bent. Once more, and more: it breaks. The whole life of a metal is in one curve.


**🤔 Think**

Walk along the curve:

1. **Straight:** Hooke's law. The slope is $Y$.
2. **Up to the elastic limit (yield point):** no longer quite straight at the end, but still it returns.
3. **Beyond:** layers of atoms slide over each other. Let go now, and it keeps a **permanent** extension.
4. **Highest point:** the ultimate strength. From here a neck forms.
5. **Break.** Far behind the limit: **ductile** (copper: can be drawn into wires). Soon behind it: **brittle** (glass).

**⭐ Result**

$$\boxed{\text{slope}=Y\qquad\text{highest point}=\text{strength}\qquad\text{length of the curve: ductile or brittle}}$$

**🔍 Test it**

Steel and glass have $Y$ of similar size (glass about a third), but you cannot tie a knot in glass. Stiff, strong and ductile are three different things. Correct.

**⚠️ A common wrong idea**

"The steeper curve is the stronger material." Steeper means **stiffer**. Stronger means: the curve reaches **higher**.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Rubber can be stretched to several times its length and returns. But its curve is not straight. Has it a Young's modulus?

*Answer:* Not one single value. It is elastic without obeying Hooke's law. Elastic means only: it returns.

**Step 1 (easy).** On a stress–strain graph the straight part passes $(0.002;\ 4\cdot10^8\ \mathrm{Pa})$. Find $Y$.

*Answer:* $\frac{4\cdot10^8}{0.002}=\mathbf{2\cdot10^{11}}$ **Pa**.

**Step 2 (medium).** This material yields at a strain of $0.002$. How far can a $5$ m wire be stretched so that it still returns?

*Answer:* $0.002\cdot5=\mathbf{1}$ **cm**.

**Step 3 (hard).** A wire is stretched beyond the limit to a strain of $0.010$ at a stress of $4\cdot10^8$ Pa and then let go ($Y=2\cdot10^{11}$). Which strain stays?

*Answer:* On the way back it follows a line **parallel** to the straight part: it loses $\frac{4\cdot10^8}{2\cdot10^{11}}=0.002$.

$0.010-0.002=\mathbf{0.008}$ stays for ever.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--from-the-graph) · [M14](./02-solved-numericals.md#m14--reading-a-graph) · [P35](./03-practice.md#p35--what-is-true) · [A6](./02-solved-numericals.md#a6--statements-about-elasticity)

---

<a id="l5"></a>
## 5. Pressed from all sides

![5. Pressed from all sides](./assets/learn/l5.webp)

🎬 **Moving picture.** A ball sinks into the sea. The pressure comes from all sides and grows with depth. The ball gets smaller but stays a ball.

![Moving picture: squeeze](./assets/anim/squeeze.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Take a foam ball deep under water. It is pressed from above, from below, from all sides. It keeps its shape and gets smaller. Even a steel ball does so, only much less.


**🤔 Think**

1. Here the stress is simply the pressure increase $p$.
2. The strain is the change of the **volume**: $\frac{\Delta V}V$.
3. The ratio is the **bulk modulus** $K$. The minus makes it positive, because $\Delta V$ is negative.
4. The inverse $\frac1K$ is the **compressibility**.
5. Liquids and gases have a bulk modulus, too. For a gas at constant temperature $K=p$; pressed quickly $K=\gamma p$.

**⭐ Result**

$$\boxed{K=-\frac p{\Delta V/V}\qquad\frac{\Delta V}V=-\frac pK\qquad\frac{\Delta\rho}\rho\approx\frac pK}$$

Water $2.2\cdot10^9$, steel $1.6\cdot10^{11}$ Pa.

**🔍 Test it**

$1$ km deep: $p=10^7$ Pa. Water: $\frac{10^7}{2.2\cdot10^9}=0.45\thinspace\%$. That is why one calls water incompressible. Correct.

**⚠️ A common wrong idea**

"The pressure pushes the ball down." Pressure acts from all sides. It squeezes. (Only the small **difference** between below and above pushes, upwards.)

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a gas so much easier to compress than a liquid?

*Answer:* In a gas the molecules have much free space between them. In a liquid they already touch.

**Step 1 (easy).** What pressure reduces the volume of water by $1\thinspace\%$?

*Answer:* $0.01\cdot2.2\cdot10^9=\mathbf{2.2\cdot10^7}$ **Pa**, $220$ times the air pressure.

**Step 2 (medium).** How deep must a rubber ball ($K=10^8$ Pa) sink to lose $0.5\thinspace\%$ of its volume? ($g=10$)

*Answer:* $p=5\cdot10^5$ Pa $=\rho gh$: $h=\mathbf{50}$ **m**.

**Step 3 (hard).** A metal ball is heated by $\Delta T$. Which outer pressure keeps its volume constant? ($K$, linear expansion $\alpha$)

*Answer:* Heat wants $\frac{\Delta V}V=3\alpha\Delta T$. The pressure must take away the same: $p=\mathbf{3K\alpha\Delta T}$.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6--pressing-water) · [B13](./02-solved-numericals.md#b13--compressibility) · [M9](./02-solved-numericals.md#m9--at-the-bottom-of-the-ocean) · [P5](./03-practice.md#p5--pressed-steel) · [P27](./03-practice.md#p27--diving-ball) · [P28](./03-practice.md#p28--denser) · [P41](./03-practice.md#p41--air-pump) · [P42](./03-practice.md#p42--heat-and-pressure) · [A11](./02-solved-numericals.md#a11--bulk-modulus-of-a-gas) · [A15](./02-solved-numericals.md#a15--sphere-in-a-press)

---

<a id="l6"></a>
## 6. Pushed sideways: shear

![6. Pushed sideways: shear](./assets/learn/l6.webp)

🎬 **Moving picture.** The top of the block is pushed along. The layers slide like a pack of cards. The volume stays, the shape changes.

![Moving picture: shear](./assets/anim/shear.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put your hand on a thick book and push the cover sideways. The book becomes slanted. Nothing is longer, nothing is thicker. The **pages** have moved against each other.


**🤔 Think**

1. The force lies **in** the area, not perpendicular to it. Stress $=\frac FA$, with $A$ the area **along** which it pushes.
2. The strain is the angle: $\theta\approx\frac{\Delta x}h$ (small, in radians).
3. The ratio is the **shear modulus** $G$.
4. Liquids cannot resist: their layers slide away. So $G=0$ for liquids and gases. Only solids have a shape.

**⭐ Result**

$$\boxed{G=\frac{F/A}\theta\qquad\theta=\frac{\Delta x}h}$$

**🔍 Test it**

A thin, wide block (small $h$, large $A$): $\Delta x=\frac{Fh}{AG}$ is tiny. A high, narrow one moves far. Correct.

**⚠️ A common wrong idea**

Taking the front face as the area. The right area is the one that is **rubbed**: the top.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A punch cuts a round hole out of a sheet. Which area is sheared?

*Answer:* The **edge** of the hole, like the wall of a low cylinder: $2\pi r\cdot$ thickness. Not the circle.

**Step 1 (easy).** A rubber cube ($10$ cm, $G=10^6$ Pa) is pushed along the top with $100$ N. How far does the top move?

*Answer:* $\theta=\frac{100/0.01}{10^6}=0.01$. $\Delta x=0.01\cdot10$ cm $=\mathbf{1}$ **mm**.

**Step 2 (medium).** A hole of diameter $2$ cm is punched into a steel sheet of $3$ mm. Steel shears at $3.5\cdot10^8$ Pa. Which force is needed?

*Answer:* $A=\pi\cdot0.02\cdot0.003=1.88\cdot10^{-4}\ \mathrm{m^2}$: $F=\mathbf{6.6\cdot10^4}$ **N**: the weight of $6.6$ tonnes.

**Step 3 (hard).** Two plates are held by **one** bolt of $1\ \mathrm{cm^2}$; in another joint one plate lies between two others, with the same bolt. The bolt shears at $4\cdot10^8$ Pa. Which pulling force can each joint bear?

*Answer:* First: one cut surface: $4\cdot10^8\cdot10^{-4}=\mathbf{4\cdot10^4}$ **N**.

Second: the bolt must be cut at **two** places: $\mathbf{8\cdot10^4}$ **N**.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--shear) · [M15](./02-solved-numericals.md#m15--punching-a-hole) · [P9](./03-practice.md#p9--rubber-block) · [P12](./03-practice.md#p12--liquids) · [P29](./03-practice.md#p29--shearing-a-bolt) · [P36](./03-practice.md#p36--matching-which-modulus)

---

<a id="l7"></a>
## 7. Longer means thinner

![7. Longer means thinner](./assets/learn/l7.webp)

🎬 **Moving picture.** The bar is pulled. It becomes longer and at the same time thinner. The effect is shown much too large.

![Moving picture: thin](./assets/anim/thin.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pull a rubber band: it becomes thinner. A cork, however, hardly changes its thickness when you press it. That is why it can be pushed into a bottle so well.


**🤔 Think**

1. Pull along: strain $\varepsilon=\frac{\Delta L}L$. Across it shrinks: $\frac{\Delta d}d=-\nu\varepsilon$. The number $\nu$ is **Poisson's ratio**.
2. Volume $\propto L\cdot d^2$. Relative changes add: $\varepsilon-2\nu\varepsilon$.
3. So $\frac{\Delta V}V=(1-2\nu)\varepsilon$.
4. Pulling does not make the volume smaller. So $\nu\le\frac12$. For $\nu=\frac12$ the volume stays (rubber nearly).
5. The four constants $Y,K,G,\nu$ are not independent: two of them fix the others.

**⭐ Result**

$$\boxed{\nu=-\frac{\Delta d/d}{\Delta L/L}\qquad\frac{\Delta V}V=(1-2\nu)\varepsilon\qquad Y=3K(1-2\nu)=2G(1+\nu)}$$

**🔍 Test it**

$\nu=\frac12$: $K=\frac Y{3(1-2\nu)}\to\infty$: cannot be compressed: the volume stays. Correct.

**⚠️ A common wrong idea**

"$\nu=1$: it becomes thinner as much as it becomes longer." Then the volume would **shrink** when you pull. For ordinary materials $\nu$ lies between $0$ and $0.5$, metals about $0.3$.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where does $\frac9Y=\frac3G+\frac1K$ come from?

*Answer:* Write $\frac{3}{G}=\frac{6(1+\nu)}Y$ and $\frac1K=\frac{3(1-2\nu)}Y$. The sum is $\frac9Y$: the $\nu$ cancels.

**Step 1 (easy).** A steel rod ($\nu=0.3$) of $10$ mm diameter gets a strain of $10^{-3}$. How much thinner does it become?

*Answer:* $0.3\cdot10^{-3}\cdot10$ mm $=\mathbf{0.003}$ **mm**.

**Step 2 (medium).** $Y=2.0\cdot10^{11}$, $G=0.8\cdot10^{11}$ Pa. Find $\nu$ and $K$.

*Answer:* $\nu=\frac Y{2G}-1=\mathbf{0.25}$. $K=\frac Y{3(1-0.5)}=\mathbf{1.33\cdot10^{11}}$ **Pa**.

**Step 3 (hard).** A wire of area $A$ is pulled with the force $F$. By how much does its volume grow, and which quantity of the wire does **not** matter?

*Answer:* $\Delta V=(1-2\nu)\frac F{AY}\cdot AL=\mathbf{\frac{(1-2\nu)FL}Y}$.

The **area** cancels: a thick and a thin wire gain the same volume.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--thinner-while-longer) · [M10](./02-solved-numericals.md#m10--volume-of-a-stretched-wire) · [M11](./02-solved-numericals.md#m11--from-two-constants-to-four) · [P11](./03-practice.md#p11--diameter) · [P22](./03-practice.md#p22--third-constant) · [P23](./03-practice.md#p23--no-change-of-volume) · [P24](./03-practice.md#p24--per-cent-of-volume)

---

<a id="l8"></a>
## 8. Energy in a stretched wire

![8. Energy in a stretched wire](./assets/learn/l8.webp)

🎬 **Moving picture.** Left: the load is lowered slowly. Right: it is let go suddenly and swings down to twice the extension.

![Moving picture: sudden](./assets/anim/sudden.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A stone in a catapult: you pull slowly, then let go, and the stone flies. The energy was stored in the rubber. A wire is a spring, too, so it can store energy.


**🤔 Think**

1. While you pull, the force grows evenly from $0$ to $F$. The mean is $\frac F2$.
2. Work $=\frac12F\Delta L$. This is stored.
3. Per volume: $\frac12\frac FA\cdot\frac{\Delta L}L=\frac12$ stress × strain: the **area** under the straight line of the graph.
4. A weight $F$ that sinks **slowly** by $\Delta L$ gives $F\Delta L$. Only half is stored; the other half went into your hand (or into heat).
5. Let go **suddenly**: nothing is taken away. All goes into the wire: $Fx=\frac12kx^2$: $x=\frac{2F}k$: **twice** as far!

**⭐ Result**

$$\boxed{U=\tfrac12F\Delta L=\frac{F^2L}{2AY}\qquad\frac UV=\tfrac12\cdot\text{stress}\cdot\text{strain}=\frac{\sigma^2}{2Y}}$$

**🔍 Test it**

As a spring: $\frac12kx^2=\frac12\frac{YA}L\Delta L^2$. With $\Delta L=\frac{FL}{AY}$: $\frac{F^2L}{2AY}$. Correct.

**⚠️ A common wrong idea**

"Pulled twice as hard: twice the energy." Force **and** way double: **four** times.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must one never load a crane rope with a jerk?

*Answer:* A sudden load stretches it twice as far. So for a moment the stress is **twice** that of the resting load. If the load even falls a little, still more.

**Step 1 (easy).** A wire is stretched by $2$ mm by $200$ N. How much energy is stored?

*Answer:* $\frac12\cdot200\cdot0.002=\mathbf{0.2}$ **J**.

**Step 2 (medium).** Two wires of the same steel and the same length, diameters $1:2$, carry the same load. Compare their energies.

*Answer:* $U=\frac{F^2L}{2AY}\propto\frac1A$: $\mathbf{4:1}$. The **thin** one stores more, because it gives way more.

**Step 3 (hard).** A mass $m$ falls from the height $h$ on a plate at the end of a wire (constant $k$). Find the greatest extension $x$.

*Answer:* Energy: $mg(h+x)=\frac12kx^2$. With $x_0=\frac{mg}k$: $x^2-2x_0x-2x_0h=0$.

$x=\mathbf{x_0\left(1+\sqrt{1+\frac{2h}{x_0}}\right)}$. For $h=0$: $2x_0$. Correct.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--energy-in-a-wire) · [B10](./02-solved-numericals.md#b10--energy-per-volume) · [M12](./02-solved-numericals.md#m12--the-next-millimetre) · [P7](./03-practice.md#p7--energy) · [P25](./03-practice.md#p25--energy-ratio) · [P26](./03-practice.md#p26--same-stress) · [P30](./03-practice.md#p30--catapult) · [P37](./03-practice.md#p37--suddenly) · [A5](./02-solved-numericals.md#a5--falling-only-a-little)

---

<a id="l9"></a>
## 9. The rope carries itself

![9. The rope carries itself](./assets/learn/l9.webp)

🎬 **Moving picture.** A hanging rope. Marks at equal distances: above they move apart, below hardly. The stress grows from bottom to top.

![Moving picture: own](./assets/anim/own.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A rope hangs from a high tower, without a load. Where will it break? At the top: there it carries everything that hangs below. The bottom carries nothing.


**🤔 Think**

1. At the height $x$ above the lower end hangs only the piece below: $T=\rho gA\thinspace x$.
2. So the tension grows evenly from $0$ to the full weight $W$.
3. Mean tension $\frac W2$. So the extension is that of a light wire with **half** the weight: $\frac{(W/2)L}{AY}$.
4. With $W=\rho gAL$: $\frac{\rho gL^2}{2Y}$: the area cancels.
5. It breaks when the stress on top $\rho gL$ reaches the strength.

**⭐ Result**

$$\boxed{\Delta L=\frac{WL}{2AY}=\frac{\rho gL^2}{2Y}\qquad L_{max}=\frac{\sigma_{break}}{\rho g}}$$

**🔍 Test it**

Steel, $10$ m: $\frac{7800\cdot10\cdot100}{2\cdot2\cdot10^{11}}=0.02$ mm. Tiny. For a rope of $1$ km: $10^4$ times more: $0.2$ m. Correct.

**⚠️ A common wrong idea**

"A thicker rope can hang longer." Twice the area carries twice as much, but it also **weighs** twice as much. The greatest length does not depend on it.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why must the cable of a very deep mine be thicker at the top?

*Answer:* There it carries the load and all of the cable below. If the area grows upwards in step with the tension, the stress stays the same everywhere.

**Step 1 (easy).** Steel breaks at $7.8\cdot10^8$ Pa, $\rho=7800\ \mathrm{kg/m^3}$, $g=10$. How long can a hanging rope be?

*Answer:* $\frac{7.8\cdot10^8}{78000}=\mathbf{10^4}$ **m** $=10$ km.

**Step 2 (medium).** A heavy rope (weight $W$, length $L$) also carries a load $W$ at its end. Find the extension.

*Answer:* Load: $\frac{WL}{AY}$. Own weight: half: together $\mathbf{\frac{3WL}{2AY}}$.

**Step 3 (hard).** A solid cone (length $L$) hangs from its base, with the tip down. Find the extension by its own weight and compare with a cylinder.

*Answer:* At the height $x$ above the tip the area is $a$. Below hangs a small cone: weight $\frac13\rho g\thinspace a\thinspace x$. Stress $\frac13\rho gx$.

One third of the cylinder everywhere: $\Delta L=\mathbf{\frac{\rho gL^2}{6Y}}$.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1--stretched-by-its-own-weight) · [M2](./02-solved-numericals.md#m2--longest-rope) · [P16](./03-practice.md#p16--own-weight) · [P34](./03-practice.md#p34--hanging-cone) · [P39](./03-practice.md#p39--under-water) · [P44](./03-practice.md#p44--highest-mountain) · [P45](./03-practice.md#p45--mountains-on-mars) · [A2](./02-solved-numericals.md#a2--tapered-rod) · [A12](./02-solved-numericals.md#a12--energy-of-a-hanging-rope)

---

<a id="l10"></a>
## 10. Moving bodies pull themselves apart

![10. Moving bodies pull themselves apart](./assets/learn/l10.webp)

🎬 **Moving picture.** A ring spins. Each piece must be pulled inwards, so the ring is under tension. It grows with the square of the speed.

![Moving picture: ring](./assets/anim/ring.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A grinding wheel that turns too fast bursts. Nobody pulls at it! But every piece wants to fly straight on. The neighbours must hold it back. So there is a stress inside.


**🤔 Think**

1. **Always:** find the tension $T(x)$ first with $F=ma$ for a **part** of the body. Then stress, then extension.
2. **Lift** going up with $a$: $T=m(g+a)$.
3. **Pulled block or rod:** the tension behind a cut must accelerate everything that is behind it.
4. **Rotating rod** (around one end): the piece outside $x$ needs $T=\int_x^L\rho A\omega^2x'dx'=\frac12\rho A\omega^2(L^2-x^2)$. Greatest at the axis.
5. **Ring:** a small piece with the angle $\varphi$: two tensions give $T\varphi$ inwards $=(\rho AR\varphi)\frac{v^2}R$.

**⭐ Result**

$$\boxed{\text{ring: }\sigma=\rho v^2\qquad\text{rod: }\sigma_{max}=\tfrac12\rho\omega^2L^2,\ \Delta L=\frac{\rho\omega^2L^3}{3Y}}$$

**🔍 Test it**

Rod: $\Delta L=\int\frac T{AY}dx=\frac{\rho\omega^2}{2Y}\left(L^3-\frac{L^3}3\right)=\frac{\rho\omega^2L^3}{3Y}$. Correct.

**⚠️ A common wrong idea**

"The outermost part of the rod is under the greatest stress, because it moves fastest." It has nobody to pull behind it: there the tension is **zero**.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does a larger ring (same material, same rim speed) burst earlier?

*Answer:* No. $\sigma=\rho v^2$ contains neither the radius nor the thickness. Only the speed of the rim counts.

**Step 1 (easy).** A steel ring ($\rho=7800$) bears $7.8\cdot10^8$ Pa. Which rim speed is possible?

*Answer:* $v=\sqrt{\frac{7.8\cdot10^8}{7800}}=\mathbf{316}$ **m/s**.

**Step 2 (medium).** A mass of $4$ kg is whirled in a **vertical** circle ($r=1$ m, wire $1\ \mathrm{mm^2}$, $Y=2\cdot10^{11}$), with $5$ m/s at the lowest point. Find the extension there ($g=10$).

*Answer:* $T=mg+\frac{mv^2}r=40+100=140$ N. $\Delta L=\frac{140\cdot1}{10^{-6}\cdot2\cdot10^{11}}=\mathbf{0.7}$ **mm**.

**Step 3 (hard).** A rod (mass $M$, length $L$) lies on a smooth table and is pulled at one end with $F$. Find its extension.

*Answer:* At the distance $x$ from the free end the tension accelerates only this part: $T=F\frac xL$. Mean $\frac F2$.

$\Delta L=\mathbf{\frac{FL}{2AY}}$: like a hanging rope.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--rope-of-a-lift) · [M8](./02-solved-numericals.md#m8--whirled-in-a-circle) · [P32](./03-practice.md#p32--fastest-rod) · [P33](./03-practice.md#p33--pulled-on-both-sides) · [P43](./03-practice.md#p43--copper-ring) · [A3](./02-solved-numericals.md#a3--rotating-rod) · [A4](./02-solved-numericals.md#a4--pulled-over-a-smooth-table) · [A10](./02-solved-numericals.md#a10--pendulum-on-a-wire) · [A14](./02-solved-numericals.md#a14--how-fast-may-a-ring-turn)

---

<a id="l11"></a>
## 11. Heated, but not allowed to grow

![11. Heated, but not allowed to grow](./assets/learn/l11.webp)

🎬 **Moving picture.** Left the rod may grow. Right it is clamped between two walls: it presses against them.

![Moving picture: heat](./assets/anim/heat.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

On a hot day railway lines without gaps can bend like snakes. No train has pushed them. The metal wanted to become longer, and there was no room.


**🤔 Think**

1. Free rod: it grows by $\alpha L\Delta T$, without any stress.
2. Clamped: the walls push it back by exactly this. So the strain is $\alpha\Delta T$.
3. Stress $=Y\cdot$ strain $=Y\alpha\Delta T$.
4. Neither length nor area appear in the **stress**. The **force** is $Y\alpha\Delta T\cdot A$.
5. Two rods between walls: the same **force** in both. Together: growth by heat = shrinking by force.

**⭐ Result**

$$\boxed{\sigma=Y\alpha\Delta T}$$

**🔍 Test it**

Steel, $\Delta T=50$ K: $2\cdot10^{11}\cdot1.2\cdot10^{-5}\cdot50=1.2\cdot10^8$ Pa: enormous, a quarter of the breaking stress. Correct: rails do bend.

**⚠️ A common wrong idea**

"A longer rod presses harder." It wants to grow more, but it is also softer ($k=\frac{YA}L$). Both cancel.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A wire is clamped and **cooled**. What happens?

*Answer:* It wants to become shorter and may not: it is under **tension**, $Y\alpha\Delta T$. Overhead lines are therefore hung with a sag.

**Step 1 (easy).** A steel wire of $1\ \mathrm{mm^2}$ is clamped without tension and cooled by $25$ K ($Y=2\cdot10^{11}$, $\alpha=1.2\cdot10^{-5}$). Find the tension force.

*Answer:* $2\cdot10^{11}\cdot1.2\cdot10^{-5}\cdot25\cdot10^{-6}=\mathbf{60}$ **N**.

**Step 2 (medium).** The rod has a gap of $0.3$ mm to the wall. Length $1$ m, steel, heated by $75$ K. Find the stress.

*Answer:* Free growth $0.9$ mm. $0.3$ is allowed, $0.6$ must be pushed back: strain $6\cdot10^{-4}$: $\sigma=\mathbf{1.2\cdot10^8}$ **Pa**.

**Step 3 (hard).** Two rods of equal length and area stand end to end between fixed walls and are heated by $\Delta T$. $Y_1,\alpha_1$ and $Y_2,\alpha_2$. Find the stress. When does the joint not move?

*Answer:* Same force, so the same $\sigma$. Total length fixed: $(\alpha_1+\alpha_2)\Delta T=\sigma\left(\frac1{Y_1}+\frac1{Y_2}\right)$.

$\sigma=\mathbf{\frac{(\alpha_1+\alpha_2)\Delta T\ Y_1Y_2}{Y_1+Y_2}}$. Joint rests if $\alpha_1\Delta T=\frac\sigma{Y_1}$: $\mathbf{Y_1\alpha_1=Y_2\alpha_2}$.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7--heated-between-walls) · [P21](./03-practice.md#p21--cooling) · [P38](./03-practice.md#p38--bimetal-strip) · [A8](./02-solved-numericals.md#a8--two-rods-between-walls) · [A9](./02-solved-numericals.md#a9--core-and-tube)

---

<a id="l12"></a>
## 12. Sharing a load, and the sagging wire

![12. Sharing a load, and the sagging wire](./assets/learn/l12.webp)

🎬 **Moving picture.** A weight hangs in the middle of a tight wire. Twice the sag needs eight times the weight.

![Moving picture: sag](./assets/anim/sag.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A lamp hangs in the middle of a wire across the street. However hard you tighten the wire, it is never perfectly straight. A straight horizontal wire cannot pull **up** at all.


**🤔 Think**

**Sag.** Half length $\ell$, sag $x$ (small).

1. Each half has the length $\sqrt{\ell^2+x^2}\approx\ell+\frac{x^2}{2\ell}$. Strain $\frac{x^2}{2\ell^2}$.
2. Tension $T=YA\frac{x^2}{2\ell^2}$. Upward part of both halves: $2T\frac x\ell$.
3. Balance: $W=YA\frac{x^3}{\ell^3}$: the **cube**!

**Shared load.** A stiff beam on two wires: forces must fit (sum) and turning moments must fit. For a beam that stays level both wires stretch equally: $F\propto\frac{YA}L$.

**⭐ Result**

$$\boxed{x=\ell\left(\frac W{YA}\right)^{1/3}\qquad\text{beam: }F_1a=F_2b,\ F_1+F_2=W}$$

**🔍 Test it**

Small $W$: the sag is not small in the same way: $W$ $1000$ times smaller, sag only $10$ times smaller. That is why the wire never looks straight. Correct.

**⚠️ A common wrong idea**

Using Hooke's "twice the load, twice the sag". The **strain** follows Hooke. The sag does not, because of the geometry.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where must a load hang on a beam, so that both wires have the same **stress**, and where for the same **extension**?

*Answer:* Same stress: forces like the areas. Same extension: forces like $\frac{YA}L$. In both cases the load is nearer to the wire with the larger force.

**Step 1 (easy).** A light beam of $1.2$ m hangs on two wires at its ends. A load hangs $0.4$ m from the left one. Which part of it does each wire carry?

*Answer:* Left $\frac{0.8}{1.2}=\mathbf{\frac23}$, right $\mathbf{\frac13}$: the nearer wire carries more.

**Step 2 (medium).** Steel wire: $2\ell=2$ m, $A=1\ \mathrm{mm^2}$, $Y=2\cdot10^{11}$, load $1.6$ N in the middle. Find the sag (no tension before).

*Answer:* $x=1\cdot\left(\frac{1.6}{2\cdot10^5}\right)^{1/3}=(8\cdot10^{-6})^{1/3}=0.02$ m $=\mathbf{2}$ **cm**.

**Step 3 (hard).** Left wire: steel ($Y=2\cdot10^{11}$, $1\ \mathrm{mm^2}$). Right wire: brass ($10^{11}$, $2\ \mathrm{mm^2}$). Equal lengths, beam of length $L$. Where must a load hang for (a) equal stress, (b) equal strain? ($x$ from the left.)

*Answer:* $F_1(x)=F_2(L-x)$.

(a) $F_1:F_2=1:2$: $x=2(L-x)$: $x=\mathbf{\frac{2L}3}$.

(b) $F\propto YA$: $2\cdot1:1\cdot2$, equal: $x=\mathbf{\frac L2}$.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5--where-to-hang-the-load) · [P31](./03-practice.md#p31--sag) · [P40](./03-practice.md#p40--horizontal-bar) · [A1](./02-solved-numericals.md#a1--a-sagging-wire) · [A13](./02-solved-numericals.md#a13--beam-on-two-wires)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
