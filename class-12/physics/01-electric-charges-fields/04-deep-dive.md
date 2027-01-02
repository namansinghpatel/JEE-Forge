# Electric Charges and Fields — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> We take $g=10\ \mathrm{m/s^2}$.

> 🎮 **Play the chapter:** [Spark island](https://namansinghpatel.github.io/JEE-Forge/play/electric-field.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Charge: the other gravity](#2-coulomb-and-newton-the-same)
2. [Arrows, not numbers](#1-a-plan-for-every-question)
3. [The field: empty space that pushes](#the-field)
4. [Cut it into pieces](#4-cutting-into-pieces-without)
5. [Plus and minus together](#6-dipole-at-any-angle)
6. [Counting lines: Gauss](#gauss)
7. [Balls, wires, sheets](#3-why-the-shell-has-no-field-i)
8. [The quiet inside of a metal](#7-inside-a-conductor-why-zero)
9. [Electricity in the sky](#9-electric-fields-in-the-sky)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="2-coulomb-and-newton-the-same"></a>
## 🤿 1. Charge: the other gravity

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** masses pull each other with $\frac{GMm}{r^2}$.<br>
**The next question:** a rubbed comb lifts paper against the whole Earth. Which force is that?

🎬 Red: plus, blue: minus. The green arrows are the forces. Nearer: much stronger.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Equal charges push, unlike charges pull, and distance counts squared">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Coulomb's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** There are two kinds of charge. Equal ones push each other away, unlike ones pull.

**Step 2.** Charge comes in packets: $q=ne$ with $e=1.6\cdot10^{-19}$ C. Rubbing makes none, it only moves **electrons**.

**Step 3.** The sum of all charges never changes.

**Step 4.** **Coulomb:** $F=\dfrac{kq_1q_2}{r^2}$, the same form as gravity. $k=\dfrac1{4\pi\varepsilon_0}=9\cdot10^9$.

**Step 5.** For two protons it is $10^{36}$ times as strong as gravity! We do not notice it, because plus and minus cancel almost exactly.

**⭐ Result.** $$F=\frac1{4\pi\varepsilon_0}\frac{q_1q_2}{r^2}\qquad q=ne$$

**📎 Also useful.**

| | Electric | Gravity |
|---|---|---|
| force | $\frac{kq_1q_2}{r^2}$ | $\frac{Gm_1m_2}{r^2}$ |
| sign | push or pull | only pull |
| shield | yes, with metal | no |
| two protons | $10^{36}$ | $1$ |

- All results of Gravitation can be used again: hollow ball, solid ball, tunnel, ring. Put $kQ$ in the place of $GM$.
- In a material: $F$ becomes $\frac FK$. Water: $K=80$.
- Equal metal balls that touch share the charge equally.

</details>

> 🟡 **Key idea:** Write the strength with positive numbers. Find the direction from "equal push, unlike pull".

> 🟢 **Tip:** µC and cm: $F=\frac{90\ q_1q_2}{r^2}$ in N, with $q$ in µC and $r$ in cm.

> 🔴 **Careful:** A neutral piece of paper is pulled, too: its charges shift a little, and the nearer ones win.



### ✋ Your turn

Two charges of $1$ µC are $30$ cm apart. Force?

<details><summary>💡 Hint</summary>

Tip above, or SI.

</details>

<details><summary>✅ Answer</summary>

$\frac{9\cdot10^9\cdot10^{-12}}{0.09}=\mathbf{0.1}$ **N**: the weight of $10$ g.

</details>

### 🎓 Exam level

Two equal small metal balls carry $+4q$ and $-2q$. They touch and go back to the same distance. Compare the force before and after.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Sum of the charges, then equal shares.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Before: $4\cdot2=8$, pull.

**Step 2.** Together $+2q$, each $+q$. After: $1\cdot1=1$, push.

**Step 3.** An **eighth**, and now a push instead of a pull.

**🔍 Test.** Charge before $+2q$, after $+2q$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [A15](./02-solved-numericals.md#a15) · [JM1](./06-iit-jee.md#jm1)

⬇️ **Why go deeper?** Two charges are easy. But three, four, a whole ring?

---

<a id="1-a-plan-for-every-question"></a>
## 🤿 2. Arrows, not numbers

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** Coulomb for two charges.<br>
**The next question:** several charges act on one. How do you put them together?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Adding electric forces">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Each pair acts as if the others were not there (**superposition**).

**Step 2.** So draw one arrow per charge and add **arrows**.

**Step 3.** First look for **symmetry**: which parts cancel?

**Step 4.** **Zero place** of two charges on their line: equal signs: between them, nearer to the smaller. Unlike: outside, beyond the smaller.

**Step 5.** **In balance:** every force sum is zero. Is it stable? Push in thought: does it come back?

**⭐ Result.** superposition: $\vec F=\vec F_1+\vec F_2+\dots$

**📎 Also useful.**

**A plan for every question:**

1. What is asked: **force** on a charge, **field** at a point, or **flux**?
2. Draw the point and one arrow for every charge.
3. Which parts cancel?
4. Choose the tool:

| Situation | Tool |
|---|---|
| a few point charges | add arrows |
| ring, arc, finite wire | cut into $dq$ |
| ball, long wire, large sheet | Gauss |
| flux through part of a surface | symmetry or cone |
| balance | all forces zero, then stable? |

- Two equal balls on strings: $\tan\theta=\frac F{mg}$.

</details>

> 🟡 **Key idea:** Draw before you calculate. Half of the work disappears by symmetry.

> 🟢 **Tip:** For zero places take the root: $\frac{\sqrt{q_1}}{x}=\frac{\sqrt{q_2}}{d-x}$.

> 🔴 **Careful:** With electric forces alone **nothing** can rest in a stable way (Earnshaw).



### ✋ Your turn

$+4q$ and $+q$ are $90$ cm apart. Where does a charge feel no force?

<details><summary>💡 Hint</summary>

Roots: $2:1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{60}$ **cm** from $+4q$.

</details>

### 🎓 Exam level

$+4q$ and $+q$ are free, at the distance $L$. Which third charge must be put where, so that **all three** rest?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Zero place first. Then the balance of one of the others.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Third charge $Q$ at $\dfrac{2L}3$ from $4q$.

**Step 2.** Balance of $+q$: push of $4q$: $\dfrac{4q^2}{L^2}$, pull of $Q$: $\dfrac{|Q|q}{(L/3)^2}$.

**Step 3.** $|Q|=\dfrac49q$, so $Q=\mathbf{-\dfrac49q}$.

**🔍 Test.** Balance of $4q$: $\dfrac{4q^2}{L^2}$ against $\dfrac{4q\cdot\frac49q}{(2L/3)^2}=\dfrac{4q^2}{L^2}$ ✓. But the balance is not stable. Right.

</details>

🎯 **More of this kind:** [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M5](./02-solved-numericals.md#m5) · [A10](./02-solved-numericals.md#a10) · [A11](./02-solved-numericals.md#a11) · [P16](./03-practice.md#p16) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [JM2](./06-iit-jee.md#jm2) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** Force needs two bodies. But what does a charge do to the **empty** place around it?

---

<a id="the-field"></a>
## 🤿 3. The field: empty space that pushes

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $F=\frac{kQq}{r^2}$.<br>
**The next question:** the charge $Q$ is alone. Is there nothing at the distance $r$?

<img src="./assets/deep/depth3.webp" width="600" alt="3. Electric field lines">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Put a small test charge there. The force is in proportion to it. So divide: $\vec E=\dfrac{\vec F}q$, in N/C.

**Step 2.** The **field** is there even without the test charge. Around a point charge $E=\dfrac{kQ}{r^2}$, away from plus, towards minus.

**Step 3.** Then every charge in it feels $\vec F=q\vec E$. **Minus** is pushed against the field.

**Step 4.** Field **lines** show the direction, and where they are dense the field is strong. They never cross and begin at plus.

**Step 5.** In an even field the force is constant: the charge flies like a thrown ball, on a **parabola**.

**⭐ Result.** $$\vec E=\frac{\vec F}q\qquad E=\frac{kQ}{r^2}\qquad a=\frac{qE}m$$

**📎 Also useful.**

- Between plates, entering sideways with $v$: $y=\frac12\frac{qE}m\left(\frac\ell v\right)^2$, $\tan\theta=\frac{qE\ell}{mv^2}$.
- Drop that floats (Millikan): $qE=mg$.
- Pendulum in a field: felt gravity $\sqrt{g^2+(qE/m)^2}$ if the field is sideways.

</details>

> 🟡 **Key idea:** First the field of all others, then $F=qE$ for the one you ask about. A charge does not feel its own field.

> 🟢 **Tip:** For electrons gravity can be forgotten: $eE$ is far larger.

> 🔴 **Careful:** Field lines are not the paths of charges (only if they start at rest and the lines are straight).



### ✋ Your turn

Which acceleration has an electron in $1000$ N/C? ($\frac em=1.76\cdot10^{11}$ C/kg)

<details><summary>💡 Hint</summary>

$a=\frac{eE}m$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.8\cdot10^{14}}\ \mathrm{m/s^2}$.

</details>

### 🎓 Exam level

An electron with $2\cdot10^7$ m/s flies sideways into plates of $10$ cm length. The field is $4550$ N/C. By how much is it moved aside at the end?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Time in the field, then free fall with $a=\frac{eE}m$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $t=\dfrac{0.1}{2\cdot10^7}=5\cdot10^{-9}$ s.

**Step 2.** $a=1.76\cdot10^{11}\cdot4550=8\cdot10^{14}\ \mathrm{m/s^2}$.

**Step 3.** $y=\dfrac12at^2=0.01$ m $=\mathbf1$ **cm**.

**🔍 Test.** In the same time it falls by gravity only $10^{-16}$ m. So we may forget $g$. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [B15](./02-solved-numericals.md#b15) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A9](./02-solved-numericals.md#a9) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P11](./03-practice.md#p11) · [P24](./03-practice.md#p24) · [P25](./03-practice.md#p25) · [P41](./03-practice.md#p41) · [JM7](./06-iit-jee.md#jm7) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Point charges are clear. But real bodies are rings, rods and plates with very many charges.

---

<a id="4-cutting-into-pieces-without"></a>
## 🤿 4. Cut it into pieces

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** field of a point charge, and symmetry.<br>
**The next question:** what is the field of a charged ring or rod?

🎬 The two blue pieces wander round the ring. Their sideways parts always cancel.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Cut the ring into pieces">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Field of a ring">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Cut the body into pieces $dq$ so small that each is a point charge. Rod $\lambda\ dx$, arc $\lambda R\ d\theta$.

**Step 2.** Field of one piece: $dE=\dfrac{k\ dq}{r^2}$.

**Step 3.** Symmetry: which part is left? On the axis of a ring only the part along the axis, $dE\cos\theta$.

**Step 4.** Add up. For the ring all pieces have the same $r$ and $\theta$: $E=\dfrac{kQ}{r^2}\cdot\dfrac xr$ with $r^2=x^2+R^2$.

**Step 5.** Check far away: it must become $\dfrac{kQ}{x^2}$.

**⭐ Result.** $$E_{\text{ring}}=\frac{kQx}{(x^2+R^2)^{3/2}}\qquad E_{\text{half ring}}=\frac{2k\lambda}R$$

**📎 Also useful.**

- Arc with the opening angle $\alpha$: $\frac{2k\lambda}R\sin\frac\alpha2$.
- **Short cut:** a straight wire gives at P the same field as the arc with the radius $d$ (centre P) between the same two rays, with the same $\lambda$.
- In line with a rod of the length $L$, distance $a$ from its end: $\frac{kQ}{a(a+L)}$.
- Long wire: $\frac{2k\lambda}d$. At its end: $\sqrt2\frac{k\lambda}d$, at $45°$.

</details>

> 🟡 **Key idea:** Piece, direction, symmetry, sum. Always in this order.

> 🟢 **Tip:** Ring: zero in the centre, greatest at $x=\frac R{\sqrt2}$.

> 🔴 **Careful:** Do not add $dE$ before you have taken the part in the right direction.



### ✋ Your turn

Which field has an evenly charged full ring in its centre?

<details><summary>💡 Hint</summary>

Opposite pieces.

</details>

<details><summary>✅ Answer</summary>

$\mathbf0$.

</details>

### 🎓 Exam level

Where on the axis of a ring is the field strongest? How large is it there, compared with $\dfrac{kQ}{R^2}$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Derivative of $x(x^2+R^2)^{-3/2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $(x^2+R^2)-3x^2=0$: $x=\mathbf{\dfrac R{\sqrt2}}$.

**Step 2.** $x^2+R^2=\dfrac32R^2$, to the power $\dfrac32$: $1.84R^3$.

**Step 3.** $E=\dfrac{0.707}{1.84}\dfrac{kQ}{R^2}=\mathbf{0.385}\ \dfrac{kQ}{R^2}$.

**🔍 Test.** Zero in the centre and zero far away: there must be a top between. Right.

</details>

🎯 **More of this kind:** [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [A1](./02-solved-numericals.md#a1) · [A4](./02-solved-numericals.md#a4) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P23](./03-practice.md#p23) · [P31](./03-practice.md#p31) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** There is one body of only two charges that is everywhere: in water, in air, in you.

---

<a id="6-dipole-at-any-angle"></a>
## 🤿 5. Plus and minus together

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** fields add as arrows.<br>
**The next question:** plus and minus close together: neutral. Do they have a field at all?

🎬 The field pulls the plus to the right and the minus to the left. The dipole swings into the field.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: A dipole is turned into the field">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Dipole">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Close by they do not cancel completely, because one is a bit nearer. **Dipole moment** $p=q\cdot2a$, from minus to plus.

**Step 2.** On the axis: $\dfrac{kq}{(r-a)^2}-\dfrac{kq}{(r+a)^2}\approx\dfrac{2kp}{r^3}$.

**Step 3.** In the middle plane: $\dfrac{kp}{r^3}$, **against** $\vec p$.

**Step 4.** So it falls with $\dfrac1{r^3}$, much faster than that of a point charge.

**Step 5.** In an even field: forces $+qE$ and $-qE$. No push, but a **turning**: $\tau=pE\sin\theta$.

**⭐ Result.** $$E_{\text{axis}}=\frac{2kp}{r^3}\qquad E_{\text{middle}}=\frac{kp}{r^3}\qquad\tau=pE\sin\theta$$

**📎 Also useful.**

**At any angle:** split $\vec p$ into a part along $\vec r$ and one across: $E=\frac{kp}{r^3}\sqrt{1+3\cos^2\theta}$.

| $\theta$ | $E$ in $\frac{kp}{r^3}$ | Direction |
|---|---|---|
| $0°$ | $2$ | along $\vec p$ |
| $54.7°$ | $1.41$ | at a right angle to $\vec p$ |
| $90°$ | $1$ | against $\vec p$ |

- A family: charge $\frac1{r^2}$, dipole $\frac1{r^3}$, four charges in a square with changing signs $\frac1{r^4}$.
- Small swings: $T=2\pi\sqrt{\frac I{pE}}$.
- Uneven field: it is also pulled, to where the field is stronger: $F=p\frac{dE}{dx}$.

</details>

> 🟡 **Key idea:** Two charges, one arrow: $\vec p$ from minus to plus.

> 🟢 **Tip:** Axis : middle plane $=2:1$. Ask for the angle first.

> 🔴 **Careful:** Is $2a$ or $d$ given as the distance? Read it twice.



### ✋ Your turn

You go three times as far away from a dipole. How much weaker is its field?

<details><summary>💡 Hint</summary>

$r^3$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{27}$ **times**.

</details>

### 🎓 Exam level

$+1$ µC and $-1$ µC are $2$ mm apart. Find the field at $20$ cm, on the axis and in the middle plane. How strongly is the dipole turned in $10^5$ N/C at $30°$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$p$ first.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $p=2\cdot10^{-9}$ C m.

**Step 2.** Axis: $\dfrac{2\cdot9\cdot10^9\cdot2\cdot10^{-9}}{8\cdot10^{-3}}=\mathbf{4500}$ **N/C**. Middle plane: $\mathbf{2250}$ **N/C**, against $\vec p$.

**Step 3.** $\tau=2\cdot10^{-9}\cdot10^5\cdot0.5=\mathbf{10^{-4}}$ **N m**.

**🔍 Test.** One charge alone would give $225\thinspace000$ N/C there. The other one takes $98\ \%$ away. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [M15](./02-solved-numericals.md#m15) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [P10](./03-practice.md#p10) · [P12](./03-practice.md#p12) · [P22](./03-practice.md#p22) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JM3](./06-iit-jee.md#jm3) · [JA2](./06-iit-jee.md#ja2) · [JA7](./06-iit-jee.md#ja7) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Cutting into pieces is hard work. Is there a short cut, if the body is very regular?

---

<a id="gauss"></a>
## 🤿 6. Counting lines: Gauss

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** lines begin at plus and end at minus.<br>
**The next question:** can you find a charge without seeing it, only by counting lines?

🎬 The lines run outwards. Whatever closed surface you draw round the charge, all of them go through.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Every line that starts inside goes out">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Flux and Gauss's law">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Flux:** field times area that stands across it: $\Phi=EA\cos\theta$, with $\theta$ to the **normal**. It counts the lines.

**Step 2.** Ball with the radius $r$ round a charge: $\dfrac{kq}{r^2}\cdot4\pi r^2=\dfrac q{\varepsilon_0}$. The radius has gone!

**Step 3.** Any other closed surface: the same lines go through. So always $\Phi=\dfrac{q_{in}}{\varepsilon_0}$.

**Step 4.** A charge outside: its lines go in and out again, zero.

**Step 5.** **To find $E$:** choose a surface on which $E$ is equal everywhere by symmetry: ball, cylinder, box. Then $E\cdot A=\dfrac{q_{in}}{\varepsilon_0}$.

**⭐ Result.** $$\oint\vec E\cdot d\vec A=\frac{q_{in}}{\varepsilon_0}\qquad E_{\text{wire}}=\frac\lambda{2\pi\varepsilon_0r}$$

**📎 Also useful.**

- Charge in the centre of a cube: each face $\frac q{6\varepsilon_0}$.
- Cone with the half angle $\theta$: the part $\frac{1-\cos\theta}2$ of all lines.
- Even field through a half ball: the same as through its flat disc, $E\pi R^2$.
- For gravity: $\oint\vec g\cdot d\vec A=-4\pi Gm_{in}$.

</details>

> 🟡 **Key idea:** Flux comes only from the charge **inside**. But $E$ on the surface comes from **all** charges.

> 🟢 **Tip:** Charge at a corner, edge or face: add cubes until it sits inside. Corner: $8$ cubes.

> 🔴 **Careful:** Gauss is always true, but it gives $E$ only for ball, cylinder and plane.



### ✋ Your turn

A charge sits in the centre of a cube. Which part of its lines goes through one face?

<details><summary>💡 Hint</summary>

Six equal faces.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac16}$, so $\frac q{6\varepsilon_0}$.

</details>

### 🎓 Exam level

A charge $q$ sits at a **corner** of a cube. Find the flux through the whole cube and through each face.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

How many cubes do you need to enclose it? Which faces touch the charge?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $8$ cubes: one gets $\mathbf{\dfrac q{8\varepsilon_0}}$.

**Step 2.** Three faces meet at the corner: the lines run **along** them, flux $\mathbf0$.

**Step 3.** The other three share it: $\mathbf{\dfrac q{24\varepsilon_0}}$ each.

**🔍 Test.** $3\cdot\frac1{24}=\frac18$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [M11](./02-solved-numericals.md#m11) · [M12](./02-solved-numericals.md#m12) · [A5](./02-solved-numericals.md#a5) · [A13](./02-solved-numericals.md#a13) · [P26](./03-practice.md#p26) · [P27](./03-practice.md#p27) · [P32](./03-practice.md#p32) · [P43](./03-practice.md#p43) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** With this tool, balls, wires and sheets need one line each. And a riddle from Gravitation comes back.

---

<a id="3-why-the-shell-has-no-field-i"></a>
## 🤿 7. Balls, wires, sheets

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** Gauss: $E\cdot A=\frac{q_{in}}{\varepsilon_0}$.<br>
**The next question:** you sit inside a hollow charged ball. What do you feel?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Fields of symmetric bodies">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Hollow ball, inside:** no charge inside your surface, so $E=0$.

**Step 2.** In pictures: look through a narrow double cone. The far piece is larger ($r^2$), its push weaker ($\dfrac1{r^2}$): both cancel.

**Step 3.** **Outside:** as if all charge sat in the centre, $\dfrac{kQ}{r^2}$.

**Step 4.** **Solid ball, inside:** only the charge below you, $Q\dfrac{r^3}{R^3}$: $E=\dfrac{kQr}{R^3}=\dfrac{\rho r}{3\varepsilon_0}$, a straight line.

**Step 5.** **Large sheet:** a box through it: $E\cdot2A=\dfrac{\sigma A}{\varepsilon_0}$, so $E=\dfrac\sigma{2\varepsilon_0}$, equal at every distance.

**⭐ Result.** $$E_{\text{sheet}}=\frac\sigma{2\varepsilon_0}\qquad E_{\text{in solid ball}}=\frac{\rho r}{3\varepsilon_0}$$

**📎 Also useful.**

- Two sheets $\pm\sigma$: between them $\frac\sigma{\varepsilon_0}$, outside $0$.
- **A hole is a negative body:** body with a hole $=$ full body $+$ small body with the opposite charge. Ring with a small gap $d\ell$: field in the centre $\frac{k\lambda\ d\ell}{R^2}$, towards the gap. Regular polygon with one charge missing: $\frac{kq}{r^2}$ towards the empty corner. Sheet with a round hole: $\frac\sigma{2\varepsilon_0}\frac x{\sqrt{x^2+R^2}}$.
- No charge was ever found inside a hollow conductor. So the exponent in Coulomb's law is $2$, with an error below $10^{-15}$: one of the most exact tests in physics.

</details>

> 🟡 **Key idea:** Point $\frac1{r^2}$, line $\frac1r$, sheet constant.

> 🟢 **Tip:** Nearly symmetric? Think of the symmetric body first, then take something away.

> 🔴 **Careful:** Charge density that changes with $r$: integrate $\rho\cdot4\pi r^2dr$ to get $q_{in}$.



### ✋ Your turn

Two large sheets carry $+\sigma$ and $-\sigma$. Field between them and outside?

<details><summary>💡 Hint</summary>

Add arrows.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{\dfrac\sigma{\varepsilon_0}}$ between, $\mathbf0$ outside.

</details>

### 🎓 Exam level

In an evenly charged ball (density $\rho$) there is a round empty hole. Its centre lies at $\vec a$ from the centre of the ball. Find the field inside the hole.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Full ball plus a small ball with $-\rho$. Use vectors.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Full ball: $\dfrac{\rho\vec r}{3\varepsilon_0}$.

**Step 2.** Small ball with $-\rho$: $-\dfrac{\rho(\vec r-\vec a)}{3\varepsilon_0}$.

**Step 3.** Sum: $\mathbf{\dfrac{\rho\vec a}{3\varepsilon_0}}$: the same everywhere in the hole!

**🔍 Test.** Hole in the centre ($a=0$): no field, like a hollow ball. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [B14](./02-solved-numericals.md#b14) · [M6](./02-solved-numericals.md#m6) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A2](./02-solved-numericals.md#a2) · [A3](./02-solved-numericals.md#a3) · [A6](./02-solved-numericals.md#a6) · [A12](./02-solved-numericals.md#a12) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P34](./03-practice.md#p34) · [P35](./03-practice.md#p35) · [P42](./03-practice.md#p42) · [JM8](./06-iit-jee.md#jm8) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** In all these bodies the charges were fixed. In a **metal** they can run.

---

<a id="7-inside-a-conductor-why-zero"></a>
## 🤿 8. The quiet inside of a metal

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** charges are pushed by a field.<br>
**The next question:** why are you safe in a car during a thunderstorm?

🎬 The blue electrons run until the field inside has gone. This really takes less than a billionth of a second.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: In a conductor the charges move until the field is gone">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Conductor in a field">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** If there were a field inside, the free electrons would run. They run until there is none: $E=0$ inside.

**Step 2.** Gauss: no field, so **no** extra charge inside. All of it sits on the surface.

**Step 3.** Outside the field stands at a **right angle** to the surface. Otherwise the charges would still run along it.

**Step 4.** A flat box at the surface: field on one side only: $E=\dfrac\sigma{\varepsilon_0}$.

**Step 5.** At sharp points the charge is dense, the field strong: **lightning rod**.

**⭐ Result.** inside $E=0\qquad$ just outside $E=\dfrac\sigma{\varepsilon_0}\qquad$ charge only on the surface

**📎 Also useful.**

- **Cavity** with a charge $q$: inner wall $-q$, outer surface $+q$ more.
- Empty cavity: no field in it, whatever happens outside. The car protects you by the **metal** around you, not by its rubber tyres.
- **How endless is endless?** Disc of the radius $R$ at the distance $x$, compared with $\frac\sigma{2\varepsilon_0}$:

| $\frac xR$ | $0.01$ | $0.1$ | $1$ | $10$ |
|---|---|---|---|---|
| $E$ | $99\ \%$ | $90\ \%$ | $29\ \%$ | $0.5\ \%$ |

- Wire of the length $L$ at the distance $d$ from its middle: factor $\frac L{\sqrt{L^2+4d^2}}$. For $L=10d$: $98\ \%$. "Large" always means: large compared with the distance.

</details>

> 🟡 **Key idea:** Conductor at rest: field zero inside, charge outside. Everything else follows.

> 🟢 **Tip:** Own half, others' half: at the surface $\frac\sigma{\varepsilon_0}=\frac\sigma{2\varepsilon_0}$ (this piece) $+\frac\sigma{2\varepsilon_0}$ (all the rest). So the surface is pushed with $\frac{\sigma^2}{2\varepsilon_0}$.

> 🔴 **Careful:** Sheet $\frac\sigma{2\varepsilon_0}$, conductor $\frac\sigma{\varepsilon_0}$. Solid **insulating** ball inside $\propto r$, metal ball $0$.



### ✋ Your turn

A metal surface carries $8.85\cdot10^{-10}\ \mathrm{C/m^2}$. Field just outside?

<details><summary>💡 Hint</summary>

$\frac\sigma{\varepsilon_0}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{100}$ **N/C**, like outside in fair weather.

</details>

### 🎓 Exam level

A hollow metal ball has the charge $+5$ µC. In its cavity sits a point charge of $+2$ µC that does not touch it. Find the charges on the inner and the outer surface. What changes outside if the inner charge is moved aside?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Gauss surface **in** the metal.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** In the metal $E=0$, so inside the surface the sum must be zero: inner wall $\mathbf{-2}$ **µC**.

**Step 2.** Together $+5$: outer surface $\mathbf{+7}$ **µC**.

**Step 3.** Moved aside: only the **inner** charge spreads differently. Outside **nothing** changes.

**🔍 Test.** From far away one sees $5+2=7$ µC. Right.

</details>

🎯 **More of this kind:** [A14](./02-solved-numericals.md#a14) · [P15](./03-practice.md#p15) · [P30](./03-practice.md#p30) · [P39](./03-practice.md#p39) · [JM5](./06-iit-jee.md#jm5)

⬇️ **Why go deeper?** So metals shield. And the largest conductor we know is under our feet.

---

<a id="9-electric-fields-in-the-sky"></a>
## 🤿 9. Electricity in the sky

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** field of a ball $\frac{kQ}{R^2}$.<br>
**The next question:** is the Earth charged? And the Moon, the Sun?

🎬 In fair weather the field points down. Flashes bring the minus back to the ground.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The Earth is charged">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Field of the Earth">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** In fair weather there are about $100$ N/C at the ground, pointing **down**. So the Earth is negative.

**Step 2.** Its charge follows from $E=\dfrac{kQ}{R^2}$: about $-5\cdot10^5$ C. Thunderstorms recharge it all the time.

**Step 3.** **Moon:** sunlight knocks electrons out of the dust. The ground becomes positive, very fine grains are pushed up and float. So one explains a faint glow over the horizon, seen by early probes.

**Step 4.** **Sun:** if a few more electrons than protons left it, it would soon be so positive that it held them back. So the solar wind stays neutral.

**Step 5.** **Stars** hold together by gravity, although the electric force is $10^{36}$ times stronger: they are neutral.

**⭐ Result.** electric force rules atoms, gravity rules stars, because stars are neutral

**📎 Also useful.**

- Rings of Saturn: dark "spokes" run over them, probably fine charged dust that is lifted.
- Atom: the electron of hydrogen feels $5\cdot10^{11}$ N/C.
- Air becomes conducting at about $3\cdot10^6$ N/C: a spark.

</details>

> 🟡 **Key idea:** Mass never cancels, charge does. So the weakest force builds the largest things.

> 🟢 **Tip:** $Q=\frac{ER^2}k$: a small field over a large ball is a large charge.

> 🔵 **Note:** You live in a field of $100$ N/C and feel nothing: your body is a conductor, inside it is zero.



### ✋ Your turn

In which direction does a positive ion in the air move in fair weather?

<details><summary>💡 Hint</summary>

Field points down.

</details>

<details><summary>✅ Answer</summary>

**Down**, to the ground. So the Earth would be neutral soon, without thunderstorms.

</details>

### 🎓 Exam level

Find the charge of the Earth from $E=100$ N/C and $R=6400$ km. How many electrons too many is that per square metre?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Ball. Then $\sigma=\varepsilon_0E$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $Q=\dfrac{100\cdot(6.4\cdot10^6)^2}{9\cdot10^9}=\mathbf{4.6\cdot10^5}$ **C**, negative.

**Step 2.** $\sigma=8.85\cdot10^{-12}\cdot100=8.9\cdot10^{-10}\ \mathrm{C/m^2}$.

**Step 3.** $\dfrac{8.9\cdot10^{-10}}{1.6\cdot10^{-19}}=\mathbf{5.5\cdot10^9}$ electrons per $\mathrm{m^2}$.

**🔍 Test.** One square metre of ground has more than $10^{19}$ atoms on its surface. So only a tiny part is charged. Right.

</details>

🎯 **More of this kind:** [P37](./03-practice.md#p37) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Arrows add | 1, 2, 4, 5 | Coulomb for each pair, symmetry first, then the sum. |
| The field | 3, 6, 7 | Space itself pushes, and closed surfaces count the charge inside. |
| Charges that can run | 8, 9 | In metals the field dies, and neutral stars obey gravity. |

### 🏁 The last dive

A small ball of $1$ g with $+1$ µC hangs on a thread beside a very large, evenly charged sheet. The thread makes $45°$ with the vertical. Find the field and the charge density of the sheet. Now the thread is cut: on which path and with which acceleration does the ball fly? Which point charge would make the same field at $30$ cm? You go twice as far from both: how do the two fields change?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Balance with $\tan45°$ (depths 2, 3).
2. Sheet by Gauss (depth 7).
3. Constant force from rest: what is the path (depth 3)?
4. Point against sheet (depths 3, 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Field (depths 2, 3).** $qE=mg=0.01$ N, $E=\mathbf{10^4}$ **N/C**.

**Sheet (depth 7).** $\sigma=2\varepsilon_0E=\mathbf{1.8\cdot10^{-7}}\ \mathrm{C/m^2}$, positive.

**Thread cut (depth 3).** Both forces are constant and it starts at rest: a **straight line** at $45°$, with $\sqrt2g=\mathbf{14}\ \mathrm{m/s^2}$.

**Point charge.** $\dfrac{kQ}{0.09}=10^4$: $Q=\mathbf{0.1}$ **µC**.

**Twice as far.** The point charge gives a **quarter**, the sheet gives the **same**.

**🔍 Does it make sense?** $10^4$ N/C is far below the spark limit of air. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [Spark island](https://namansinghpatel.github.io/JEE-Forge/play/electric-field.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Direction.** Plus along the field, minus against it.
- **Far away** every body must look like a point charge, $\frac{kQ}{r^2}$.
- **Symmetry.** In the centre of something regular the field is zero.
- **Size.** $1$ µC is a lot, $1$ C is gigantic. Strong fields in air end at $3\cdot10^6$ N/C.
- **Units.** N/C and V/m are the same.

</details>

> 🟢 **Tip:** Decide first: force, field or flux? Each one has its own tool, and mixing them costs the most marks.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Forces are vectors.** Do not add the numbers.
> - [ ] **Zero place** for unlike charges: outside, near the smaller one.
> - [ ] **$\vec p$** from $-$ to $+$. Field lines from $+$ to $-$.
> - [ ] **Dipole** $\frac1{r^3}$, not $\frac1{r^2}$.
> - [ ] **Flux:** angle to the normal, not to the plane.
> - [ ] **Gauss:** field from all charges, flux only from the inner ones.
> - [ ] **Sheet** $\frac\sigma{2\varepsilon_0}$, **conductor** $\frac\sigma{\varepsilon_0}$.
> - [ ] **Solid insulating ball:** inside $E\propto r$. **Metal ball:** inside $0$.
> - [ ] **Electron:** force against the field.
> - [ ] **$d$ and $2a$:** read which one is given.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
