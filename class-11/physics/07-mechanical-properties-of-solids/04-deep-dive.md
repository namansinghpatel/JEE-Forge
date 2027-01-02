# Mechanical Properties of Solids — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [The bridge workshop](https://namansinghpatel.github.io/JEE-Forge/play/solids.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Tiny springs](#1-what-happens-inside)
2. [Thick or thin, long or short](#2-which-modulus-do-i-need)
3. [Until it breaks](#stress-strain-curve)
4. [Wires as a team](#wires-in-a-row-and-side-by-side)
5. [Ropes that carry themselves](#5-tapered-bodies)
6. [Slowly or suddenly](#4-where-does-the-other-half-of)
7. [Heat that pushes](#7-heat-stress-in-daily-life)
8. [Pressed from all sides](#3-where-do-the-links-between-t)
9. [Pushed sideways: beams and mountains](#6-beams-why-an-i)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="1-what-happens-inside"></a>
## 🤿 1. Tiny springs

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** until now all bodies were rigid. Springs pull back with $kx$.<br>
**The next question:** a table pushes back when you put a book on it. How does it "know" how strongly?

🎬 The distance swings round a quiet place. The force always points back to it.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Atoms hold each other like balls on springs">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Atoms as balls on springs">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Atoms sit at a distance where attraction and repulsion are in balance.

**Step 2.** Pull them apart a little: attraction wins, they pull back. Press them: repulsion wins, they push back.

**Step 3.** So the table gives way a tiny bit, until its push is just as large as the weight of the book.

**Step 4.** Look closely at **any** smooth curve near its quiet point: it is almost a straight line. So force $\propto$ stretch, for nearly all solids.

**Step 5.** That is Hooke's law. It holds only for **small** changes: for metals up to about $0.1$ to $0.5\ \%$.

**⭐ Result.** small stretch: force $\propto$ stretch

**📎 Also useful.**

- **Elastic:** the atoms go back to their places.
- **Plastic:** whole layers have slipped over each other. They stay there.
- Steel is **more** elastic than rubber in physics: it needs more force for the same stretch and comes back exactly.

</details>

> 🟡 **Key idea:** A solid is a huge net of springs. Everything in this chapter is $kx$, sorted well.

> 🔵 **Note:** A bell rings because of this: the net swings. The speed of sound in a steel rod, $\sqrt{\frac Y\rho}\approx5000$ m/s, tells how stiff the tiny springs are.

> 🔴 **Careful:** "Elastic" does not mean "easy to stretch".



### ✋ Your turn

A wire of $1$ m gets $2$ mm longer and springs back exactly. By how many per cent did the distance of its atoms grow?

<details><summary>💡 Hint</summary>

Every distance grows by the same part.

</details>

<details><summary>✅ Answer</summary>

$\frac{2}{1000}=\mathbf{0.2\ \%}$.

</details>

### 🎓 Exam level

In the net of springs: the same force on two wires of the same metal. One has twice as many rows of atoms side by side, the other has twice as many atoms in a row. Compare their stretch with that of the single wire.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Springs side by side share the force. Springs in a row each feel the whole force.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Twice the rows:** each row carries half: $\mathbf{\dfrac12}$ of the stretch.

**Twice the length:** same force in each spring, twice as many springs: $\mathbf2$ **times** the stretch.

**🔍 Test.** Cut a rubber band in two: half the length is harder to stretch. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [P14](./03-practice.md#p14) · [A6](./02-solved-numericals.md#a6)

⬇️ **Why go deeper?** Side by side and in a row: that is area and length. Now make it a law for real wires.

---

<a id="2-which-modulus-do-i-need"></a>
## 🤿 2. Thick or thin, long or short

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** more rows: less stretch. Longer: more stretch.<br>
**The next question:** how do you describe the **material**, without the size of the wire?

🎬 The same load on three wires of the same steel.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Long wires stretch more, thick wires less">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Young's modulus">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Share the force over the rows: **stress** $\sigma=\dfrac FA$, in Pa.

**Step 2.** Share the stretch over the length: **strain** $\varepsilon=\dfrac{\Delta L}L$, a pure number.

**Step 3.** Hooke for the material: $\sigma=Y\varepsilon$. Young's modulus $Y$ belongs to the material, not to the wire.

**Step 4.** Put together: $\Delta L=\dfrac{FL}{YA}$.

**Step 5.** Compare with $F=kx$: a wire is a spring with $k=\dfrac{YA}L$.

**⭐ Result.** $$\sigma=\frac FA\qquad\varepsilon=\frac{\Delta L}L\qquad Y=\frac\sigma\varepsilon\qquad k=\frac{YA}L$$

**📎 Also useful.**

| The question says | Constant |
|---|---|
| wire, rope, rod, column | $Y$ |
| from all sides, under water, gas | $K$ |
| force along a face, twisting, cutting | $G$ |
| thinner while longer | $\nu$ |

Steel has $Y=2\cdot10^{11}$ Pa. $1\ \mathrm{mm^2}=10^{-6}\ \mathrm{m^2}$.

</details>

> 🟡 **Key idea:** Stress and strain belong to the material. Force and extension belong to the wire.

> 🟢 **Tip:** For steel with $1\ \mathrm{mm^2}$: $YA=2\cdot10^5$ N. Learn this number, and most wires go in your head.

> 🔴 **Careful:** Diameter or radius? Twice the diameter is **four** times the area.



### ✋ Your turn

A steel wire, $2$ m, $1\ \mathrm{mm^2}$, carries $10$ kg. How much longer does it get?

<details><summary>💡 Hint</summary>

$YA=2\cdot10^5$ N.

</details>

<details><summary>✅ Answer</summary>

$\Delta L=\frac{100\cdot2}{2\cdot10^5}=\mathbf1$ **mm**.

</details>

### 🎓 Exam level

A steel wire ($1\ \mathrm{mm^2}$) is fixed straight, but without tension, between two walls $2$ m apart. A load of $1.6$ N hangs in its middle. How far does the middle sink?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

For a small angle: forces up $2T\frac y\ell$, and how much longer is each half ($\ell=1$ m)?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Longer: $\sqrt{\ell^2+y^2}-\ell\approx\dfrac{y^2}{2\ell}$, strain $\dfrac{y^2}{2\ell^2}$.

**Step 2.** $W=2T\dfrac y\ell=2YA\dfrac{y^2}{2\ell^2}\cdot\dfrac y\ell=YA\dfrac{y^3}{\ell^3}$.

**Step 3.** $y^3=\dfrac{1.6}{2\cdot10^5}=8\cdot10^{-6}$: $y=0.02$ m $=\mathbf2$ **cm**.

**🔍 Test.** Strain $0.02\ \%$: far inside Hooke's law. A straight wire cannot carry anything sideways without sinking. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B5](./02-solved-numericals.md#b5) · [B12](./02-solved-numericals.md#b12) · [M13](./02-solved-numericals.md#m13) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P11](./03-practice.md#p11) · [P31](./03-practice.md#p31) · [A1](./02-solved-numericals.md#a1) · [JM1](./06-iit-jee.md#jm1) · [JM2](./06-iit-jee.md#jm2) · [JM10](./06-iit-jee.md#jm10) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** More load, more stretch. But not for ever. What happens before a wire breaks?

---

<a id="stress-strain-curve"></a>
## 🤿 3. Until it breaks

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $\sigma=Y\varepsilon$ for small strain.<br>
**The next question:** you go on pulling. How does a wire die?

🎬 Left the curve, right the sample. At the end it gets a narrow neck and breaks there.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Pulled until it breaks">

<img src="./assets/deep/depth3.webp" width="600" alt="3. The stress-strain curve">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Straight part:** Hooke. The slope is $Y$. A steeper line is a stiffer material.

**Step 2.** **Elastic limit:** a little farther it still springs back. After that, part of the stretch stays.

**Step 3.** **Plastic part:** layers slip. A small extra stress gives much stretch. Ductile metals (copper) have a long one, brittle bodies (glass) almost none.

**Step 4.** **Greatest stress,** then a neck grows and it breaks.

**Step 5.** The breaking **stress** belongs to the material. The breaking **force** is stress times area, and the length does not matter.

**⭐ Result.** $$F_{max}=\sigma_{max}A\qquad\text{safe stress}=\frac{\text{breaking stress}}{\text{safety factor}}$$

**📎 Also useful.**

- Area under the curve: energy per volume until it breaks. A tough material has a large area.
- Rubber stretches to several times its length, but its curve is not straight. Loading and unloading differ: the area between them is heat. That is why car tyres get warm.

</details>

> 🟡 **Key idea:** Slope: stiff. Height: strong. Width: ductile. Three different things.

> 🟢 **Tip:** Look at the axes first. If stress lies on the **x** axis, the slope is $\frac1Y$.

> 🔴 **Careful:** Use $\sigma=Y\varepsilon$ only up to the proportional limit, not at the breaking point.



### ✋ Your turn

A steel rope breaks at $1000$ N. When does a rope of the same steel break, with twice the diameter and three times the length?

<details><summary>💡 Hint</summary>

What counts?

</details>

<details><summary>✅ Answer</summary>

Only the area: four times. $\mathbf{4000}$ **N**.

</details>

### 🎓 Exam level

A lift with $1000$ kg is pulled up with at most $2\ \mathrm{m/s^2}$. The stress in its steel rope may be $6\cdot10^7$ Pa at most. Find the smallest radius of the rope.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Newton first, then stress.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $T=m(g+a)=12\thinspace000$ N.

**Step 2.** $A=\dfrac{12000}{6\cdot10^7}=2\cdot10^{-4}\ \mathrm{m^2}$.

**Step 3.** $r=\sqrt{\dfrac A\pi}=\mathbf8$ **mm**.

**🔍 Test.** $2\ \mathrm{cm^2}$ for $1.2$ tonnes, with a large safety factor. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B11](./02-solved-numericals.md#b11) · [M6](./02-solved-numericals.md#m6) · [M14](./02-solved-numericals.md#m14) · [P10](./03-practice.md#p10) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [JA2](./06-iit-jee.md#ja2) · [JA8](./06-iit-jee.md#ja8)

⬇️ **Why go deeper?** One wire is clear. Real bridges hang on many, from different metals. Who carries how much?

---

<a id="wires-in-a-row-and-side-by-side"></a>
## 🤿 4. Wires as a team

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** a wire is a spring with $k=\frac{YA}L$.<br>
**The next question:** two wires work together. How do they share the load?

🎬 The same springs and the same load: in a row they give way four times as much as side by side.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: In a row or side by side">

<img src="./assets/deep/depth4.webp" width="600" alt="4. In a row and side by side">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **In a row:** the same force goes through both. The extensions add: $\dfrac1k=\dfrac1{k_1}+\dfrac1{k_2}$.

**Step 2.** **Side by side** with a stiff bar that stays level: the same **extension**. The forces add: $k=k_1+k_2$.

**Step 3.** Side by side the stiffer wire carries more: $F_1:F_2=k_1:k_2$.

**Step 4.** Same length: $F_1:F_2=Y_1A_1:Y_2A_2$. The **stress** is then in the ratio $Y_1:Y_2$.

**Step 5.** Is the bar level? Where the load hangs decides. Use torque (Rotation, depth 3).

**⭐ Result.** row: same $F$, $\Delta L$ add. Side by side: same $\Delta L$, $F$ add.

**📎 Also useful.**

- Level bar on two wires of equal length: $F_1x_1=F_2x_2$ with $F\propto YA$.
- Same stress in both wires: $F\propto A$.
- A rod in a tube: the same strain for both.

</details>

> 🟡 **Key idea:** Ask first: what is **the same** for both, the force or the extension?

> 🟢 **Tip:** Equal extension is the third equation when forces and torques are not enough.

> 🔴 **Careful:** Springs in a row are **softer** than one alone: $\frac1k$ adds, not $k$.



### ✋ Your turn

Two equal wires side by side stretch by $1$ mm under a load. How much would they stretch in a row, under the same load?

<details><summary>💡 Hint</summary>

Each feels twice the force. And there are two of them.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$ **mm**.

</details>

### 🎓 Exam level

A $40$ kg load hangs on three parallel wires of the same length and thickness: steel in the middle, copper on both sides. It hangs level. $Y_{steel}:Y_{copper}=2:1$. Find the tension in each wire.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Level means: same extension. So how do the forces compare?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Same $\Delta L$, $L$ and $A$: $F_s=2F_c$.

**Step 2.** $2F_c+2F_c=400$ N.

**Step 3.** Copper $\mathbf{100}$ **N** each, steel $\mathbf{200}$ **N**.

**🔍 Test.** The steel wire alone carries as much as both copper wires. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A13](./02-solved-numericals.md#a13) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P20](./03-practice.md#p20) · [JM4](./06-iit-jee.md#jm4) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** So far the wire itself had no weight. What about a rope that hangs a kilometre down?

---

<a id="5-tapered-bodies"></a>
## 🤿 5. Ropes that carry themselves

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** $\Delta L=\frac{FL}{YA}$ for the same force everywhere.<br>
**The next question:** in a hanging rope the force is different at every place. What now?

<img src="./assets/deep/depth5.webp" width="600" alt="5. Stretched by its own weight">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Cut the rope at the height $x$ above its lower end. The cut must carry everything below: $F=\rho Axg$.

**Step 2.** The stress is $\rho gx$: zero at the bottom, $\rho gL$ at the top. The area does not matter.

**Step 3.** A thin slice gets longer by $\dfrac{\rho gx}Ydx$.

**Step 4.** Add all slices: $\Delta L=\dfrac{\rho gL^2}{2Y}$. Or shorter: the **mean** stress is half of the greatest.

**Step 5.** It breaks at the top when $\rho gL=\sigma_{max}$. So there is a longest rope: for good steel about $5$ km.

**⭐ Result.** $$\Delta L=\frac{\rho gL^2}{2Y}\qquad L_{max}=\frac{\sigma_{max}}{\rho g}$$

**📎 Also useful.**

- **Tapered rod** with a force $F$: slices again, $\Delta L=\frac{FL}{\pi r_1r_2Y}$. It acts like a rod with the radius $\sqrt{r_1r_2}$.
- **Hanging cone:** a third, $\frac{\rho gL^2}{6Y}$.
- **Rotating rod:** the same idea with $\omega^2r$ in the place of $g$.
- **Equal stress everywhere:** the area grows upwards like $e^{\rho gx/\sigma}$.

</details>

> 🟡 **Key idea:** Different force at every place: cut, look at one slice, add.

> 🟢 **Tip:** Hang a load on a heavy rope: add both extensions, $\frac{FL}{YA}+\frac{\rho gL^2}{2Y}$.

> 🔴 **Careful:** Own weight has the factor $\frac12$. A load at the end has not.



### ✋ Your turn

A rope gets $4$ mm longer under its own weight. How much would a rope of the same material do, twice as long and twice as thick?

<details><summary>💡 Hint</summary>

Which sizes stand in the formula?

</details>

<details><summary>✅ Answer</summary>

Only $L^2$: $\mathbf{16}$ **mm**.

</details>

### 🎓 Exam level

A steel rod of $2$ m has the radius $1$ mm at one end and $2$ mm at the other. It is pulled with $100$ N. Find its extension and check the size.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Radius of the equal cylinder: $\sqrt{r_1r_2}$. For the check, take both extreme cylinders.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\Delta L=\dfrac{FL}{\pi r_1r_2Y}=\dfrac{200}{\pi\cdot2\cdot10^{-6}\cdot2\cdot10^{11}}$.

**Step 2.** $=1.6\cdot10^{-4}$ m $=\mathbf{0.16}$ **mm**.

**🔍 Test.** A cylinder with $1$ mm would give $0.32$, with $2$ mm $0.08$. We lie between them. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M8](./02-solved-numericals.md#m8) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A14](./02-solved-numericals.md#a14) · [P16](./03-practice.md#p16) · [P33](./03-practice.md#p33) · [P34](./03-practice.md#p34) · [P40](./03-practice.md#p40) · [A12](./02-solved-numericals.md#a12)

⬇️ **Why go deeper?** The load does work while the wire gets longer. Where does this energy go? And what if you let go suddenly?

---

<a id="4-where-does-the-other-half-of"></a>
## 🤿 6. Slowly or suddenly

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** energy of a spring: $\frac12kx^2$.<br>
**The next question:** you let a load down slowly, or you just let it go. Is the wire pulled equally strongly?

🎬 Left: let down by hand. Right: let go. It sinks twice as deep and then swings.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Let down slowly or let go suddenly">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Energy in a wire">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Stored in the wire: $\dfrac12F\Delta L$. Per volume: $u=\dfrac12\sigma\varepsilon=\dfrac{\sigma^2}{2Y}$.

**Step 2.** The load loses $mg\Delta L$. Only **half** of it is stored.

**Step 3.** **Slowly:** your hand takes the other half.

**Step 4.** **Suddenly:** nobody takes it. It becomes speed, and the load runs on, down to $2\Delta L$. There the wire pulls with $2mg$!

**Step 5.** It swings and finally rests at $\Delta L$. The other half is heat now.

**⭐ Result.** $$U=\frac12F\Delta L\qquad u=\frac12\sigma\varepsilon\qquad\text{let go suddenly: twice the force}$$

**📎 Also useful.**

- Falls freely by $h$ before the wire gets tight: $mg(h+x)=\frac12kx^2$.
- The same $\frac12$ comes back when you charge a capacitor (Class 12).

</details>

> 🟡 **Key idea:** Sudden load: use **energy**, not balance. At the lowest point the speed is zero, the force is not.

> 🟢 **Tip:** A climbing rope must be soft: small $k$, long way, small force.

> 🔴 **Careful:** $\frac12$ in the energy! Force grows from $0$ to $F$, the mean is half.



### ✋ Your turn

A wire holds at most $400$ N. How heavy may the load be if it is let go suddenly (wire just straight)?

<details><summary>💡 Hint</summary>

Twice.

</details>

<details><summary>✅ Answer</summary>

$2mg=400$: $\mathbf{20}$ **kg**.

</details>

### 🎓 Exam level

A $2$ kg ring hangs at the end of a steel wire ($2$ m, $1\ \mathrm{mm^2}$). It slides down along the wire from $24$ cm above the end and is stopped by a plate at the end. How much does the wire stretch? How strongly is it pulled?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Spring constant of the wire first. Then energy from the release to the lowest point.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $k=\dfrac{2\cdot10^5}2=10^5$ N/m.

**Step 2.** $20(0.24+x)=\dfrac12\cdot10^5x^2$: $x=0.01$ m $=\mathbf{10}$ **mm**. (Check: $20\cdot0.25=5$ J on both sides.)

**Step 3.** $kx=\mathbf{1000}$ **N**.

**🔍 Test.** At rest it stretches $0.2$ mm with $20$ N. A small fall makes it $50$ times as strong! That is why ropes break with a jerk. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [B10](./02-solved-numericals.md#b10) · [A5](./02-solved-numericals.md#a5) · [A10](./02-solved-numericals.md#a10) · [P7](./03-practice.md#p7) · [P25](./03-practice.md#p25) · [P37](./03-practice.md#p37) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** There is a way to pull a wire without any load: change its **temperature**.

---

<a id="7-heat-stress-in-daily-life"></a>
## 🤿 7. Heat that pushes

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** a free rod grows by $\alpha L\Delta T$.<br>
**The next question:** the rod stands between two walls and **cannot** grow. What happens?

🎬 Above: free, it grows. Below: held, it pushes against the walls.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Heated: free rod and held rod">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Thermal stress">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Think in two steps. First let it grow freely: $\alpha L\Delta T$.

**Step 2.** Then press it back to its old length. That needs the strain $\varepsilon=\alpha\Delta T$.

**Step 3.** So the stress is $\sigma=Y\alpha\Delta T$, and $F=YA\alpha\Delta T$.

**Step 4.** The length is gone: a long rail pushes as strongly as a short one.

**Step 5.** Steel, $50$ K: $1.2\cdot10^8$ Pa. On only $1\ \mathrm{cm^2}$ that is the weight of more than a tonne.

**⭐ Result.** $$\sigma=Y\alpha\Delta T\qquad F=YA\alpha\Delta T$$

**📎 Also useful.**

- There is a gap: only the part that does **not fit** counts.
- Two rods between walls: the same force in both, the lengths together stay.
- Hot tea in a thick glass: the inside grows first, the outside is pulled, it cracks.
- Steel in concrete works because both have nearly the same $\alpha$.

</details>

> 🟡 **Key idea:** First let it grow freely, then push it back. That solves every heat question.

> 🟢 **Tip:** Cooling a held wire pulls it instead: same formula, tension.

> 🔴 **Careful:** A free body gets **no** stress by heating, even if it grows a lot.



### ✋ Your turn

Why do old railway lines have gaps?

<details><summary>💡 Hint</summary>

Force per area when held.

</details>

<details><summary>✅ Answer</summary>

Without gaps $50$ K more would press with $1.2\cdot10^8$ Pa. The rails would bend out sideways.

</details>

### 🎓 Exam level

A steel rod of $1$ m stands between two walls with a gap of $0.3$ mm ($\alpha=1.2\cdot10^{-5}$ /K). It is heated by $50$ K. Find the stress.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

How much would it grow? How much of this has room?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Free: $\alpha L\Delta T=0.6$ mm.

**Step 2.** Room for $0.3$ mm, so $0.3$ mm are pushed back: $\varepsilon=3\cdot10^{-4}$.

**Step 3.** $\sigma=2\cdot10^{11}\cdot3\cdot10^{-4}=\mathbf{6\cdot10^7}$ **Pa**.

**🔍 Test.** Half of the value without a gap. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [P21](./03-practice.md#p21) · [P38](./03-practice.md#p38) · [P43](./03-practice.md#p43) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** So far only one direction. Now press from **all** sides, as in the deep sea.

---

<a id="3-where-do-the-links-between-t"></a>
## 🤿 8. Pressed from all sides

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** $Y$ for one direction.<br>
**The next question:** how much smaller does a ball get in the deep sea? Do we need a new constant?

🎬 Left: water presses from all sides. Right: a rod that gets longer gets thinner, too.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Pressed from all sides, and pulled at the ends">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Bulk modulus and Poisson's ratio">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** For volumes: $\dfrac{\Delta V}V=-\dfrac pK$. The **bulk modulus** $K$ tells how hard it is to press.

**Step 2.** A pulled rod gets **thinner**: cross strain $=-\nu\cdot$ long strain. For metals $\nu\approx0.3$.

**Step 3.** Volume of a pulled rod: $\dfrac{\Delta V}V=\varepsilon(1-2\nu)$. With $\nu=0.5$ nothing changes (rubber, nearly).

**Step 4.** Now press a cube from all sides. One edge: $-\dfrac pY$ from its own direction, $+2\nu\dfrac pY$ from the two others.

**Step 5.** Three edges make the volume: $\dfrac{3p}Y(1-2\nu)=\dfrac pK$. So $Y=3K(1-2\nu)$: **no** new constant, they are linked.

**⭐ Result.** $$K=-V\frac{dp}{dV}\qquad Y=3K(1-2\nu)\qquad Y=2G(1+\nu)$$

**📎 Also useful.**

- Density grows by the same part: $\frac{\Delta\rho}\rho=\frac pK$.
- Ball or cube: $\frac{\Delta V}V=3\frac{\Delta R}R$.
- **Gas:** $K=p$ at constant temperature, $K=\gamma p$ without heat exchange. Sound is that fast: $v=\sqrt{\frac K\rho}$ with $\gamma p$.
- $K\gt0$ needs $\nu\lt0.5$.

</details>

> 🟡 **Key idea:** Learn this one derivation. It uses only Hooke and "longer means thinner".

> 🔵 **Note:** Liquids have only $K$. $Y$ and $G$ need a shape that springs back.

> 🔴 **Careful:** $\frac{\Delta V}V$ is three times the strain of an edge, not equal to it.



### ✋ Your turn

By how many per cent is water denser at $1000$ m depth? ($K=2\cdot10^9$ Pa)

<details><summary>💡 Hint</summary>

Pressure of the water: $\rho gh$.

</details>

<details><summary>✅ Answer</summary>

$p=10^7$ Pa: $\frac{10^7}{2\cdot10^9}=\mathbf{0.5\ \%}$. Water is nearly incompressible.

</details>

### 🎓 Exam level

Steel has $Y=2\cdot10^{11}$ Pa and $\nu=0.3$. Find $K$ and $G$. Which change of volume does a steel wire show at a strain of $0.1\ \%$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Both links, then $\varepsilon(1-2\nu)$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $K=\dfrac Y{3(1-2\nu)}=\dfrac{2\cdot10^{11}}{1.2}=\mathbf{1.7\cdot10^{11}}$ **Pa**.

**Step 2.** $G=\dfrac Y{2(1+\nu)}=\dfrac{2\cdot10^{11}}{2.6}=\mathbf{7.7\cdot10^{10}}$ **Pa**.

**Step 3.** $0.1\ \%\cdot0.4=\mathbf{0.04\ \%}$ larger.

**🔍 Test.** $G\lt K\lt Y$ for $\nu=0.3$: it is easiest to push a body out of shape. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B8](./02-solved-numericals.md#b8) · [B13](./02-solved-numericals.md#b13) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P28](./03-practice.md#p28) · [P39](./03-practice.md#p39) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** One push is left: **along** the surface. It bends, twists and cuts. And it decides how high mountains can be.

---

<a id="6-beams-why-an-i"></a>
## 🤿 9. Pushed sideways: beams and mountains

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** pull and press act at right angles to the face.<br>
**The next question:** what happens when the force acts **along** the face?

🎬 Left: the block leans over. Right: a beam is pressed on top and pulled below.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Pushed along the face, and a beam that bends">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Shear and beams">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The block becomes slanted by the small angle $\theta=\dfrac{\text{shift}}{\text{height}}$.

**Step 2.** Shear stress $\dfrac FA$, with the area **along** which the force acts. $G=\dfrac{F/A}\theta$.

**Step 3.** Liquids flow away: $G=0$. Shear waves cannot pass a liquid.

**Step 4.** A **bending** beam: top pressed, bottom pulled, the middle keeps its length and does almost nothing.

**Step 5.** So height is precious: the sinking is $\delta=\dfrac{WL^3}{4bd^3Y}$. Twice as high: $8$ times stiffer. Steel beams look like an **I**.

**⭐ Result.** $$G=\frac{F/A}\theta\qquad\delta=\frac{WL^3}{4bd^3Y}$$

**📎 Also useful.**

- **Punching** a hole: the cut area is the **side** wall, $2\pi r\cdot$ thickness.
- **How high can a mountain be?** Its foot must carry it: $\rho gh\le\sigma$. Earth: about $10$ km. Mars has a smaller $g$: Olympus Mons is about $22$ km high.
- **Why are planets round?** Their own pressure, about $\rho^2GR^2$, is larger than the strength of rock from a few hundred km radius on. Small asteroids look like potatoes.
- **The core of the Earth:** shear waves of earthquakes do not get through the outer core. So it is liquid. The probe InSight did the same on Mars.

</details>

> 🟡 **Key idea:** Shear: ask which area slides along.

> 🟢 **Tip:** A ruler bends easily when it lies flat, and hardly when it stands on its edge: $d^3$.

> 🔴 **Careful:** Shear strain is an **angle** in radians, not a longer length.



### ✋ Your turn

A ruler is $3$ cm wide and $3$ mm thick. How many times stiffer is it on its edge than flat?

<details><summary>💡 Hint</summary>

$bd^3$ in both positions.

</details>

<details><summary>✅ Answer</summary>

$\left(\frac{30}3\right)^2=\mathbf{100}$ **times**.

</details>

### 🎓 Exam level

A machine stands on four rubber blocks, each $10\times10$ cm and $5$ cm high ($G=10^6$ Pa). It is pushed sideways with $800$ N. How far does it move?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Force per block, stress, angle, shift.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Each block $200$ N on $0.01\ \mathrm{m^2}$: $2\cdot10^4$ Pa.

**Step 2.** $\theta=\dfrac{2\cdot10^4}{10^6}=0.02$.

**Step 3.** Shift $0.02\cdot5$ cm $=\mathbf1$ **mm**.

**🔍 Test.** Thicker blocks would move more: they soften shaking. Houses in earthquake countries stand on such blocks. Right.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7) · [M15](./02-solved-numericals.md#m15) · [P9](./03-practice.md#p9) · [P29](./03-practice.md#p29) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45) · [JM6](./06-iit-jee.md#jm6) · [JM9](./06-iit-jee.md#jm9) · [JA4](./06-iit-jee.md#ja4) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| A solid is a net of springs | 1, 2, 4 | Force per area, stretch per length: the rest is $kx$. |
| Look at one slice | 3, 5, 9 | The weakest place decides, and slices add up. |
| Energy and heat | 6, 7, 8 | Half is stored, a jerk doubles, and what may not grow pushes. |

### 🏁 The last dive

A $10$ kg load hangs at rest on a steel wire ($2$ m, $1\ \mathrm{mm^2}$, $Y=2\cdot10^{11}$ Pa, $\alpha=1.2\cdot10^{-5}$ /K). Find its extension and the stored energy. By how much must you cool the wire so that the load is back at the height of the unstretched wire? The steel breaks at $4\cdot10^8$ Pa: which load can you let go suddenly?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Extension (depth 2) and energy (depth 6).
2. Cooling: heat strain $=$ load strain (depth 7).
3. Suddenly: twice the force (depths 3 and 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Extension (depth 2).** $\Delta L=\dfrac{100\cdot2}{2\cdot10^5}=\mathbf1$ **mm**.

**Energy (depth 6).** $\dfrac12\cdot100\cdot0.001=\mathbf{0.05}$ **J**.

**Cooling (depth 7).** $\alpha\Delta T=\varepsilon=5\cdot10^{-4}$: $\Delta T=\mathbf{42}$ **K**.

**Suddenly (depths 3, 6).** The wire holds $4\cdot10^8\cdot10^{-6}=400$ N. $2mg=400$: $m=\mathbf{20}$ **kg**.

**🔍 Does it make sense?** Slowly it could carry $40$ kg. The jerk costs half. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The bridge workshop](https://namansinghpatel.github.io/JEE-Forge/play/solids.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** Stress and all moduli in Pa. $1\ \mathrm{N/mm^2}=10^6$ Pa.
- **Size.** Strain of a metal stays below $0.5\ \%$. A wire of $1$ m gets longer by millimetres, not by centimetres.
- **Direction.** Longer: more stretch. Thicker: less. Stiffer wire: more load.
- **Extreme values.** $r_1=r_2$ must give the normal formula. No gap: full heat stress.
- **Breaking.** Is your stress really below the limit?

</details>

> 🟢 **Tip:** Put in $YA$ once as one number (for $1\ \mathrm{mm^2}$ steel: $2\cdot10^5$ N). Then powers of ten cannot run away.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **$\mathrm{mm^2}$ into $\mathrm{m^2}$:** $10^{-6}$.
> - [ ] **Diameter or radius?**
> - [ ] **$Y$ and breaking stress** do not depend on the size.
> - [ ] **Own weight:** factor $\frac12$.
> - [ ] **Energy:** factor $\frac12$.
> - [ ] **In a row:** same force. **Side by side:** same extension.
> - [ ] **Punching:** side area.
> - [ ] **Hooke's law** only up to the proportional limit.
> - [ ] **Sudden load:** energy, not balance.
> - [ ] **Ball:** $\frac{\Delta V}V=3\frac{\Delta R}R$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
