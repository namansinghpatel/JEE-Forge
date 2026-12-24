# Rotational Motion — Solved Numericals

> **45 worked problems**: 🟢 Basic (15) · 🟡 Medium (15, JEE Main level) · 🔴 Advanced (15, two or three ideas in one problem).
> Cover the solution, try for 5 minutes (10 for Advanced), then read **Think first** before the steps.
> **Print it in colour:** [solved-numericals.pdf](./assets/solved-numericals.pdf)

> **Convention:** $g = 10\ \mathrm{m/s^2}$. Strings are light and do not slip. Bodies are uniform unless stated.

Related: [Concepts](./01-concepts.md) · [Practice Range](./03-practice.md) · [Deep Dive](./04-deep-dive.md) · [Formula Sheet](./05-formula-recap.md)

---

## 📑 Index

**🟢 Basic** — [B1](#b1) Two masses on a line · [B2](#b2) Three masses on a triangle · [B3](#b3) Velocity of the centre of mass · [B4](#b4) Stopping a wheel · [B5](#b5) Point on the rim · [B6](#b6) Pushing a door · [B7](#b7) Torque as a cross product · [B8](#b8) Four masses on a square · [B9](#b9) Parallel axis for a rod · [B10](#b10) Two tangents to a disc · [B11](#b11) Torque on a flywheel · [B12](#b12) Power of a motor · [B13](#b13) Skater · [B14](#b14) Moving in a straight line · [B15](#b15) Rolling sphere

**🟡 Medium** — [M1](#m1) Disc with a hole · [M2](#m2) Walking on a boat · [M3](#m3) Shell bursts at the top · [M4](#m4) Block on a heavy pulley · [M5](#m5) Atwood machine, real pulley · [M6](#m6) Rolling down a slope · [M7](#m7) A rod swings down · [M8](#m8) The race down the slope · [M9](#m9) Ring dropped on a disc · [M10](#m10) Walking to the centre · [M11](#m11) Unwinding cylinder · [M12](#m12) From sliding to rolling · [M13](#m13) Ladder on a smooth wall · [M14](#m14) Rolling up a slope · [M15](#m15) Beam on two supports

**🔴 Advanced** — [A1](#a1) Hinged rod: force at the hinge · [A2](#a2) Particle sticks to a free rod · [A3](#a3) Pulling a spool · [A4](#a4) Ball with backspin · [A5](#a5) Clay on a hanging rod · [A6](#a6) The sweet spot · [A7](#a7) Sphere on a loop · [A8](#a8) Cylinder pulled by a falling block · [A9](#a9) Slide or topple? · [A10](#a10) Points on a rolling disc · [A11](#a11) What is conserved? · [A12](#a12) Matching: the race · [A13](#a13) Moment of inertia with a hole · [A14](#a14) Ladder that loses the wall · [A15](#a15) Two discs rub at their rims

**⭐ My own** — [JEE Questions by Me](#jee-questions-by-me)

---

<a id="basic"></a>
## 🟢 Basic

<a id="b1"></a>
### B1 · Two masses on a line

![B1 Two masses on a line](./assets/cards/b1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Masses of $2$ kg and $3$ kg are $5$ m apart. How far is their centre of mass from the $2$ kg mass?

**Step 1.** $x_{cm}=\dfrac{2(0)+3(5)}{2+3}$.

**✅ Answer.** $3$ m (closer to the heavier mass)

</details>

---

<a id="b2"></a>
### B2 · Three masses on a triangle

![B2 Three masses on a triangle](./assets/cards/b2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Masses $1$, $2$ and $3$ kg are at the corners $(0,0)$, $(1,0)$ and $\left(\tfrac12,\tfrac{\sqrt3}{2}\right)$ of a triangle (metres). Find the centre of mass.

**Step 1.** $x=\dfrac{0+2(1)+3(0.5)}{6}$.

**Step 2.** $y=\dfrac{0+0+3(0.866)}{6}$.

**✅ Answer.** $(0.583,\ 0.433)$ m

</details>

---

<a id="b3"></a>
### B3 · Velocity of the centre of mass

![B3 Velocity of the centre of mass](./assets/cards/b3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $2$ kg body moves east at $8$ m/s and a $3$ kg body moves north at $3$ m/s. Find the velocity of their centre of mass.

**Step 1.** $\vec v_{cm}=\dfrac{2(8\hat i)+3(3\hat j)}{5}=3.2\hat i+1.8\hat j$.

**Step 2.** $\sqrt{3.2^2+1.8^2}$.

**✅ Answer.** $3.67$ m/s, $29.4°$ north of east

</details>

---

<a id="b4"></a>
### B4 · Stopping a wheel

![B4 Stopping a wheel](./assets/cards/b4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A wheel turning at $300$ rpm is stopped uniformly in $10$ s. Find its angular acceleration and the number of turns it makes.

**Step 1.** $\omega_0=300\times\dfrac{2\pi}{60}=10\pi$ rad/s. $\alpha=-\dfrac{10\pi}{10}$.

**Step 2.** $\theta=\dfrac{10\pi+0}{2}(10)=50\pi$ rad.

**✅ Answer.** $-\pi\ \mathrm{rad/s^2}$; $25$ turns

</details>

---

<a id="b5"></a>
### B5 · Point on the rim

![B5 Point on the rim](./assets/cards/b5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A disc of radius $0.5$ m has $\omega=2$ rad/s and $\alpha=4\ \mathrm{rad/s^2}$ at some instant. Find the acceleration of a point on its rim.

**Step 1.** $a_t=R\alpha=2$, $\thickspace a_c=\omega^2R=2\ \mathrm{m/s^2}$.

**Step 2.** $a=\sqrt{a_t^2+a_c^2}$.

**✅ Answer.** $2.83\ \mathrm{m/s^2}$, at $45°$ to the radius

</details>

---

<a id="b6"></a>
### B6 · Pushing a door

![B6 Pushing a door](./assets/cards/b6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A door is $0.8$ m wide. You push at its edge with $20$ N, at $30°$ to the plane of the door. Find the torque about the hinges.

**Step 1.** $\tau=rF\sin\theta=0.8(20)(0.5)$.

**✅ Answer.** $8$ N m

</details>

---

<a id="b7"></a>
### B7 · Torque as a cross product

![B7 Torque as a cross product](./assets/cards/b7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A force $\vec F=(4\hat i-\hat j)$ N acts at $\vec r=(2\hat i+3\hat j)$ m. Find its torque about the origin.

**Step 1.** $\vec\tau=\vec r\times\vec F=(xF_y-yF_x)\hat k$.

**Step 2.** $=[2(-1)-3(4)]\hat k$.

**✅ Answer.** $-14\hat k$ N m (clockwise)

</details>

---

<a id="b8"></a>
### B8 · Four masses on a square

![B8 Four masses on a square](./assets/cards/b8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Four $1$ kg masses are at the corners of a light square frame of side $2$ m. Find the moment of inertia about (i) the axis through the centre perpendicular to the frame, (ii) a diagonal.

**Step 1.** (i) Each is $\sqrt2$ m away: $4(1)(2)$.

**Step 2.** (ii) Two masses lie on the diagonal. The other two are $\sqrt2$ m away: $2(1)(2)$.

**✅ Answer.** $8\ \mathrm{kg\thinspace m^2}$; $4\ \mathrm{kg\thinspace m^2}$

</details>

---

<a id="b9"></a>
### B9 · Parallel axis for a rod

![B9 Parallel axis for a rod](./assets/cards/b9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Find the moment of inertia of a uniform rod ($3$ kg, $1$ m) about an axis through one end, perpendicular to the rod, starting from $\tfrac1{12}ML^2$.

**Step 1.** $I=\dfrac{3(1)^2}{12}+3(0.5)^2=0.25+0.75$.

**✅ Answer.** $1\ \mathrm{kg\thinspace m^2}$, the same as $\tfrac13ML^2$

</details>

---

<a id="b10"></a>
### B10 · Two tangents to a disc

![B10 Two tangents to a disc](./assets/cards/b10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A disc has mass $2$ kg and radius $0.4$ m. Find its moment of inertia about a tangent (i) in its plane, (ii) perpendicular to its plane.

**Step 1.** $MR^2=0.32$. (i) $\tfrac14MR^2+MR^2=\tfrac54MR^2$.

**Step 2.** (ii) $\tfrac12MR^2+MR^2=\tfrac32MR^2$.

**✅ Answer.** $0.40$ and $0.48\ \mathrm{kg\thinspace m^2}$

</details>

---

<a id="b11"></a>
### B11 · Torque on a flywheel

![B11 Torque on a flywheel](./assets/cards/b11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A torque of $20$ N m acts on a flywheel of $I=4\ \mathrm{kg\thinspace m^2}$, starting from rest. Find its angular velocity and kinetic energy after $6$ s.

**Step 1.** $\alpha=\dfrac{20}{4}=5$, $\thickspace \omega=5(6)$.

**Step 2.** $K=\tfrac12(4)(30)^2$.

**✅ Answer.** $30$ rad/s; $1800$ J

</details>

---

<a id="b12"></a>
### B12 · Power of a motor

![B12 Power of a motor](./assets/cards/b12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A motor delivers a torque of $50$ N m at $120$ rad/s. Find its power.

**Step 1.** $P=\tau\omega=50(120)$.

**✅ Answer.** $6000$ W $=6$ kW

</details>

---

<a id="b13"></a>
### B13 · Skater

![B13 Skater](./assets/cards/b13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A skater spins at $2$ rad/s with $I=6\ \mathrm{kg\thinspace m^2}$. She pulls her arms in and $I$ becomes $2\ \mathrm{kg\thinspace m^2}$. Find the new angular velocity and both kinetic energies.

**Step 1.** No outside torque: $6(2)=2\omega$.

**Step 2.** $K_1=\tfrac12(6)(4)$, $\thickspace K_2=\tfrac12(2)(36)$.

**✅ Answer.** $6$ rad/s; $12$ J becomes $36$ J (her muscles do the work)

</details>

---

<a id="b14"></a>
### B14 · Moving in a straight line

![B14 Moving in a straight line](./assets/cards/b14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $0.5$ kg particle moves at $4$ m/s along a straight line that passes $2$ m from a point O. Find its angular momentum about O. Does it change?

**Step 1.** $L=mv\times$ (perpendicular distance) $=0.5(4)(2)$.

**Step 2.** The perpendicular distance to the line stays the same.

**✅ Answer.** $4\ \mathrm{kg\thinspace m^2/s}$; it stays constant

</details>

---

<a id="b15"></a>
### B15 · Rolling sphere

![B15 Rolling sphere](./assets/cards/b15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A solid sphere of mass $2$ kg rolls without slipping at $5$ m/s. Find its total kinetic energy and the fraction that is rotational.

**Step 1.** $K=\tfrac12Mv^2\left(1+\tfrac25\right)=25(1.4)$.

**Step 2.** Fraction $=\dfrac{2/5}{1+2/5}$.

**✅ Answer.** $35$ J; $\tfrac27$

</details>

---

<a id="medium"></a>
## 🟡 Medium (JEE Main level)

<a id="m1"></a>
### M1 · Disc with a hole

![M1 Disc with a hole](./assets/cards/m1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A disc of radius $\tfrac R2$ is cut from a uniform disc of radius $R$, so that the hole touches the edge. Where is the centre of mass of what is left?

> [!TIP]
> 🧭 **Think first.** Treat the hole as a **negative mass**. Masses are proportional to areas.

**Step 1.** Areas: whole $1$ unit at $0$, hole $-\tfrac14$ unit at $+\tfrac R2$.

**Step 2.** $x=\dfrac{1(0)-\frac14\cdot\frac R2}{1-\frac14}=\dfrac{-R/8}{3/4}$.

**✅ Answer.** $\tfrac R6$ from the centre, on the side away from the hole

> [!WARNING]
> **Trap.** Dividing by the full mass. Divide by the mass that is left.

</details>

---

<a id="m2"></a>
### M2 · Walking on a boat

![M2 Walking on a boat](./assets/cards/m2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $60$ kg man walks $4$ m along a $140$ kg boat that floats at rest. How far does the boat move, and how far does he move relative to the shore? (No water resistance)

> [!TIP]
> 🧭 **Think first.** No outside horizontal force, and all at rest at first. So the centre of mass does not move.

**Step 1.** Let the boat move $x$ back. The man moves $4-x$ forward.

**Step 2.** $60(4-x)=140x\Rightarrow x=\dfrac{240}{200}$.

**✅ Answer.** $1.2$ m; $2.8$ m

> [!WARNING]
> **Trap.** Writing $60(4)=140x$. The $4$ m is measured on the boat, not from the shore.

</details>

---

<a id="m3"></a>
### M3 · Shell bursts at the top

![M3 Shell bursts at the top](./assets/cards/m3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A shell would have a range of $80$ m. At its highest point it bursts into two equal parts. One part falls straight down. Where does the other one land?

> [!TIP]
> 🧭 **Think first.** The burst is an internal force. Both parts land together here, so follow the centre of mass.

**Step 1.** The centre of mass still lands at $80$ m.

**Step 2.** The first part lands at $40$ m.

**Step 3.** $\dfrac{40+x}{2}=80$.

**✅ Answer.** $120$ m from the gun

> [!WARNING]
> **Trap.** Forgetting that the centre of mass follows the old path only while no part has hit the ground.

</details>

---

<a id="m4"></a>
### M4 · Block on a heavy pulley

![M4 Block on a heavy pulley](./assets/cards/m4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A $2$ kg block hangs from a string wound on a disc of mass $4$ kg that can turn freely about its axle. Find the acceleration, the tension, and the speed after falling $2$ m.

> [!TIP]
> 🧭 **Think first.** The tension is less than the weight, and it is the tension that turns the disc.

**Step 1.** Block: $20-T=2a$.

**Step 2.** Disc: $TR=\tfrac12(4)R^2\cdot\dfrac aR\Rightarrow T=2a$.

**Step 3.** $a=5$. $\thickspace v=\sqrt{2(5)(2)}$.

**✅ Answer.** $5\ \mathrm{m/s^2}$; $10$ N; $4.47$ m/s

> [!WARNING]
> **Trap.** Using $mg$ as the force that turns the disc.

</details>

---

<a id="m5"></a>
### M5 · Atwood machine, real pulley

![M5 Atwood machine, real pulley](./assets/cards/m5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** Masses of $3$ kg and $5$ kg hang over a disc pulley of mass $4$ kg. The string does not slip. Find the acceleration and the two tensions.

> [!TIP]
> 🧭 **Think first.** The tensions must differ, or the pulley could not speed up.

**Step 1.** $T_1-30=3a$ and $50-T_2=5a$.

**Step 2.** $(T_2-T_1)R=\tfrac12(4)R^2\dfrac aR\Rightarrow T_2-T_1=2a$.

**Step 3.** Add: $20=10a$.

**✅ Answer.** $2\ \mathrm{m/s^2}$; $36$ N and $40$ N

> [!WARNING]
> **Trap.** Taking the same tension on both sides. That needs a light or frictionless pulley.

</details>

---

<a id="m6"></a>
### M6 · Rolling down a slope

![M6 Rolling down a slope](./assets/cards/m6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A solid cylinder rolls without slipping down a $30°$ slope. Find its acceleration and the least coefficient of friction needed.

> [!TIP]
> 🧭 **Think first.** $a=\dfrac{g\sin\theta}{1+k^2/R^2}$ with $\dfrac{k^2}{R^2}=\tfrac12$. Friction makes up the difference.

**Step 1.** $a=\dfrac{10(0.5)}{1.5}=3.33\ \mathrm{m/s^2}$.

**Step 2.** $Mg\sin\theta-f=Ma\Rightarrow f=\tfrac13Mg\sin\theta$.

**Step 3.** $f\le\mu Mg\cos\theta\Rightarrow\mu\ge\tfrac13\tan30°$.

**✅ Answer.** $3.33\ \mathrm{m/s^2}$; $0.19$

> [!WARNING]
> **Trap.** Writing $f=\mu N$ at once. Static friction is only as large as needed.

</details>

---

<a id="m7"></a>
### M7 · A rod swings down

![M7 A rod swings down](./assets/cards/m7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A uniform rod $1.2$ m long is hinged at one end. It is held horizontal and released. Find its angular velocity and the speed of its free end when it is vertical.

> [!TIP]
> 🧭 **Think first.** Energy: the centre of mass falls by $\tfrac L2$.

**Step 1.** $Mg\dfrac L2=\dfrac12\cdot\dfrac{ML^2}{3}\omega^2\Rightarrow\omega=\sqrt{\dfrac{3g}{L}}$.

**Step 2.** $\omega=\sqrt{25}$, $\thickspace v=\omega L$.

**✅ Answer.** $5$ rad/s; $6$ m/s

> [!WARNING]
> **Trap.** Using a fall of $L$. Gravity acts at the centre of mass.

</details>

---

<a id="m8"></a>
### M8 · The race down the slope

![M8 The race down the slope](./assets/cards/m8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A solid sphere and a ring start together from rest and roll down the same slope. Find the ratio of their times. Does the size matter?

> [!TIP]
> 🧭 **Think first.** Same distance from rest: $t\propto\dfrac1{\sqrt a}$.

**Step 1.** $a\propto\dfrac{1}{1+k^2/R^2}$: sphere $\dfrac1{1.4}$, ring $\dfrac12$.

**Step 2.** $\dfrac{t_s}{t_r}=\sqrt{\dfrac{1.4}{2}}$.

**✅ Answer.** $0.84:1$; mass and radius do not matter

> [!WARNING]
> **Trap.** Thinking that a heavier body wins.

</details>

---

<a id="m9"></a>
### M9 · Ring dropped on a disc

![M9 Ring dropped on a disc](./assets/cards/m9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A disc ($I=0.2\ \mathrm{kg\thinspace m^2}$) spins at $50$ rad/s. A ring ($I=0.3\ \mathrm{kg\thinspace m^2}$) at rest is dropped gently on it, on the same axis. Find the common angular velocity and the heat produced.

> [!TIP]
> 🧭 **Think first.** Friction between them is internal. $L$ is conserved, energy is not.

**Step 1.** $0.2(50)=0.5\omega\Rightarrow\omega=20$ rad/s.

**Step 2.** $\tfrac12(0.2)(2500)-\tfrac12(0.5)(400)=250-100$.

**✅ Answer.** $20$ rad/s; $150$ J

> [!WARNING]
> **Trap.** Equating kinetic energies before and after.

</details>

---

<a id="m10"></a>
### M10 · Walking to the centre

![M10 Walking to the centre](./assets/cards/m10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A platform ($I=100\ \mathrm{kg\thinspace m^2}$, radius $2$ m) turns freely at $2$ rad/s with a $50$ kg man at its rim. He walks to the centre. Find the new angular velocity and the work he does.

> [!TIP]
> 🧭 **Think first.** Treat the man as a point mass. At the centre his $I$ is zero.

**Step 1.** $I_1=100+50(4)=300$, $\thickspace I_2=100$.

**Step 2.** $300(2)=100\omega\Rightarrow\omega=6$ rad/s.

**Step 3.** Work $=\tfrac12(100)(36)-\tfrac12(300)(4)=1800-600$.

**✅ Answer.** $6$ rad/s; $1200$ J

> [!WARNING]
> **Trap.** Leaving the man out of the first moment of inertia.

</details>

---

<a id="m11"></a>
### M11 · Unwinding cylinder

![M11 Unwinding cylinder](./assets/cards/m11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A string is wound on a $3$ kg solid cylinder and its free end is fixed to the ceiling. The cylinder falls as the string unwinds. Find its acceleration and the tension.

> [!TIP]
> 🧭 **Think first.** It is like rolling down a vertical wall: $a=R\alpha$.

**Step 1.** $Mg-T=Ma$.

**Step 2.** $TR=\tfrac12MR^2\dfrac aR\Rightarrow T=\tfrac12Ma$.

**Step 3.** $a=\tfrac23g$, $\thickspace T=\tfrac13Mg$.

**✅ Answer.** $6.67\ \mathrm{m/s^2}$; $10$ N

> [!WARNING]
> **Trap.** Taking $T=Mg$. It is accelerating downward.

</details>

---

<a id="m12"></a>
### M12 · From sliding to rolling

![M12 From sliding to rolling](./assets/cards/m12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A solid sphere is thrown along a rough floor at $7$ m/s without spin. $\mu=0.2$. Find its speed when it starts pure rolling, the time this takes, and the distance slid.

> [!TIP]
> 🧭 **Think first.** Friction acts at the floor. So $L$ about a point **on the floor line** is conserved.

**Step 1.** $Mv_0R=MvR+\tfrac25MR^2\cdot\dfrac vR\Rightarrow v=\tfrac57v_0=5$ m/s.

**Step 2.** $a=-\mu g=-2$: $t=\dfrac{7-5}{2}=1$ s.

**Step 3.** $s=\dfrac{7+5}{2}(1)$.

**✅ Answer.** $5$ m/s; $1$ s; $6$ m

> [!WARNING]
> **Trap.** Conserving kinetic energy. Kinetic friction produces heat until rolling starts.

</details>

---

<a id="m13"></a>
### M13 · Ladder on a smooth wall

![M13 Ladder on a smooth wall](./assets/cards/m13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A uniform ladder leans on a smooth wall at $53°$ to a rough floor. Find the least coefficient of friction for which it stays. $(\tan53°=\tfrac43)$

> [!TIP]
> 🧭 **Think first.** Take torques about the foot. Two unknown forces drop out.

**Step 1.** Vertical: $N=Mg$. Horizontal: $f=N_w$.

**Step 2.** Foot: $N_wL\sin\theta=Mg\dfrac L2\cos\theta\Rightarrow N_w=\dfrac{Mg}{2\tan\theta}$.

**Step 3.** $\mu\ge\dfrac{f}{N}=\dfrac{1}{2\tan\theta}$.

**✅ Answer.** $0.375$

> [!WARNING]
> **Trap.** Giving the smooth wall a friction force.

</details>

---

<a id="m14"></a>
### M14 · Rolling up a slope

![M14 Rolling up a slope](./assets/cards/m14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A solid cylinder rolls without slipping up a $30°$ slope with initial speed $6$ m/s. How far along the slope does it go?

> [!TIP]
> 🧭 **Think first.** No slipping, so no energy is lost. Include the rotational energy.

**Step 1.** $\tfrac34Mv^2=Mgh\Rightarrow h=\dfrac{0.75(36)}{10}=2.7$ m.

**Step 2.** $s=\dfrac{h}{\sin30°}$.

**✅ Answer.** $5.4$ m

> [!WARNING]
> **Trap.** Using $\tfrac12Mv^2=Mgh$, which gives $3.6$ m.

</details>

---

<a id="m15"></a>
### M15 · Beam on two supports

![M15 Beam on two supports](./assets/cards/m15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** A uniform $20$ kg beam, $6$ m long, rests on supports A and B at its ends. A $40$ kg boy stands $1.5$ m from A. Find the force from each support.

> [!TIP]
> 🧭 **Think first.** Take torques about A, then balance the vertical forces.

**Step 1.** About A: $6F_B=200(3)+400(1.5)=1200$.

**Step 2.** $F_A=600-200$.

**✅ Answer.** $F_A=400$ N, $F_B=200$ N

> [!WARNING]
> **Trap.** Sharing the boy's weight equally between the supports.

</details>

---

<a id="advanced"></a>
## 🔴 Advanced (JEE Advanced pattern)

<a id="a1"></a>
### A1 · Hinged rod: force at the hinge

![A1 Hinged rod: force at the hinge](./assets/cards/a1.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform rod ($2$ kg, $1.5$ m) hinged at one end is released from the horizontal. Find (i) the acceleration of its free end just after release, (ii) the hinge force at that instant, (iii) the hinge force when it is vertical.

> [!TIP]
> 🧭 **Think first.** Torque about the hinge gives $\alpha$. Then apply $F=Ma$ to the **centre of mass** to get the hinge force.

**Step 1.** $Mg\dfrac L2=\dfrac{ML^2}{3}\alpha\Rightarrow\alpha=\dfrac{3g}{2L}=10\ \mathrm{rad/s^2}$. End: $\alpha L=15\ \mathrm{m/s^2}$.

**Step 2.** Centre: $a=\alpha\dfrac L2=7.5$. $\thickspace Mg-H=Ma\Rightarrow H=2(10-7.5)=5$ N, up.

**Step 3.** Vertical: $\omega^2=\dfrac{3g}{L}=20$. $\thickspace H-Mg=M\omega^2\dfrac L2=30\Rightarrow H=50$ N.

**✅ Answer.** $15\ \mathrm{m/s^2}$; $5$ N; $50$ N

> [!WARNING]
> **Trap.** Saying the end cannot fall faster than $g$. The rod is rigid, so the rest of the rod pushes its end down.

</details>

---

<a id="a2"></a>
### A2 · Particle sticks to a free rod

![A2 Particle sticks to a free rod](./assets/cards/a2.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform rod ($3$ kg, $1$ m) lies at rest on a smooth table. A $1$ kg particle moving at $10$ m/s at right angles to the rod hits one end and sticks. Find the velocity of the centre of mass, the angular velocity and the energy lost.

> [!TIP]
> 🧭 **Think first.** There is no hinge. Conserve linear momentum **and** angular momentum about the **new** centre of mass.

**Step 1.** $v_{cm}=\dfrac{1(10)}{4}=2.5$ m/s. New centre of mass: $\dfrac{1(0.5)}{4}=0.125$ m from the middle, so $0.375$ m from the particle.

**Step 2.** $I=\dfrac{3}{12}+3(0.125)^2+1(0.375)^2=0.4375\ \mathrm{kg\thinspace m^2}$.

**Step 3.** $1(10)(0.375)=0.4375\thinspace \omega\Rightarrow\omega=8.57$ rad/s.

**Step 4.** Loss $=50-\tfrac12(4)(2.5)^2-\tfrac12(0.4375)(8.57)^2=50-12.5-16.1$.

**✅ Answer.** $2.5$ m/s; $8.57$ rad/s; $21.4$ J

> [!WARNING]
> **Trap.** Taking $I$ about the middle of the rod. After sticking, the body turns about its new centre of mass.

</details>

---

<a id="a3"></a>
### A3 · Pulling a spool

![A3 Pulling a spool](./assets/cards/a3.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A spool of mass $2$ kg has outer radius $0.10$ m, inner radius $0.05$ m and $I_{cm}=0.02\ \mathrm{kg\thinspace m^2}$. A thread comes off the **bottom** of the inner part and is pulled horizontally with $6$ N. It rolls without slipping. Find its acceleration and the friction. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** Take torque about the contact point. Friction drops out, and you see at once which way it turns.

**Step 1.** Contact point: $F(R-r)=(I_{cm}+MR^2)\alpha$.

**Step 2.** $6(0.05)=(0.02+0.02)\alpha\Rightarrow\alpha=7.5$, $\thickspace a=R\alpha=0.75\ \mathrm{m/s^2}$, **towards the pull**.

**Step 3.** $F-f=Ma\Rightarrow f=6-1.5=4.5$ N, backward.

**✅ Answer.** $0.75\ \mathrm{m/s^2}$ towards the pull; $4.5$ N backward

> [!WARNING]
> **Trap.** Thinking that the thread unwinds and the spool runs away. It rolls towards you and **winds up** the thread.

</details>

---

<a id="a4"></a>
### A4 · Ball with backspin

![A4 Ball with backspin](./assets/cards/a4.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A solid ball is thrown forward at $7$ m/s with a backspin such that $R\omega_0=14$ m/s. Find its final velocity when it rolls. How large must $R\omega_0$ be for the ball to come back?

> [!TIP]
> 🧭 **Think first.** Angular momentum about a point on the floor is conserved. Backspin counts with the opposite sign.

**Step 1.** $Mv_0R-\tfrac25MR^2\omega_0=\tfrac75MvR$.

**Step 2.** $v=\dfrac{7-0.4(14)}{1.4}=1$ m/s, still forward.

**Step 3.** It comes back if $v<0$: $0.4R\omega_0>7$.

**✅ Answer.** $1$ m/s forward; more than $17.5$ m/s

> [!WARNING]
> **Trap.** Adding the spin part instead of subtracting it.

</details>

---

<a id="a5"></a>
### A5 · Clay on a hanging rod

![A5 Clay on a hanging rod](./assets/cards/a5.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform rod ($0.9$ kg, $1$ m) hangs from a hinge at its top. A $0.1$ kg lump of clay hits its lower end horizontally and sticks. The rod swings up to $60°$. Find the speed of the clay.

> [!TIP]
> 🧭 **Think first.** Two steps. The hit: conserve $L$ about the hinge. The swing: conserve energy.

**Step 1.** $I=\tfrac13(0.9)(1)^2+0.1(1)^2=0.4\ \mathrm{kg\thinspace m^2}$.

**Step 2.** Swing: $\tfrac12(0.4)\omega^2=\left[0.9(0.5)+0.1(1)\right](10)(1-\cos60°)=2.75\Rightarrow\omega=3.71$ rad/s.

**Step 3.** Hit: $0.1(v)(1)=0.4(3.71)$.

**✅ Answer.** $14.8$ m/s

> [!WARNING]
> **Trap.** Conserving linear momentum in the hit. The hinge also pushes on the rod.

</details>

---

<a id="a6"></a>
### A6 · The sweet spot

![A6 The sweet spot](./assets/cards/a6.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform rod is $1.2$ m long. (i) It hangs from a hinge at its top. Where must it be hit so that the hinge feels no jerk? (ii) It lies free on smooth ice and is hit at one end. Which point is at rest just after the hit?

> [!TIP]
> 🧭 **Think first.** (i) No hinge impulse means that the hit alone gives both $v_{cm}$ and $\omega$. (ii) Find where $v_{cm}=\omega x$.

**Step 1.** (i) Hit $J$ at distance $x$ from the hinge: $Jx=\dfrac{ML^2}{3}\omega$ and $J=M\omega\dfrac L2$. So $x=\tfrac23L$.

**Step 2.** (ii) $J=Mv_{cm}$ and $J\dfrac L2=\dfrac{ML^2}{12}\omega\Rightarrow\omega=\dfrac{6v_{cm}}{L}$.

**Step 3.** At rest: $\dfrac{v_{cm}}{\omega}=\dfrac L6$ from the centre, on the far side.

**✅ Answer.** $0.8$ m below the hinge; $0.2$ m beyond the centre, that is $0.8$ m from the end that was hit

> [!WARNING]
> **Trap.** Thinking that a free rod hit at one end turns about its other end.

</details>

---

<a id="a7"></a>
### A7 · Sphere on a loop

![A7 Sphere on a loop](./assets/cards/a7.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A small solid sphere rolls without slipping down a track and round a vertical loop of radius $R$. Find the least starting height. From that height, find the force of the track on it when it is level with the centre of the loop.

> [!TIP]
> 🧭 **Think first.** At the top $\dfrac{v^2}{R}=g$. The energy is $\tfrac7{10}mv^2$, not $\tfrac12mv^2$.

**Step 1.** $mgh=mg(2R)+\tfrac7{10}m(gR)\Rightarrow h=2.7R$.

**Step 2.** Level with the centre: $\tfrac7{10}v^2=g(2.7R-R)\Rightarrow v^2=\tfrac{17}{7}gR$.

**Step 3.** $N=\dfrac{mv^2}{R}$.

**✅ Answer.** $2.7R$; $\tfrac{17}{7}mg=2.43mg$

> [!WARNING]
> **Trap.** Using $2.5R$, which is for a body sliding without friction.

</details>

---

<a id="a8"></a>
### A8 · Cylinder pulled by a falling block

![A8 Cylinder pulled by a falling block](./assets/cards/a8.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A $2$ kg solid cylinder on a rough table has a thread wound on it. The thread leaves from the **top**, runs horizontally over a light pulley and holds a $1$ kg block. The cylinder rolls without slipping. Find the acceleration of the block, the tension and the friction. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** The top of a rolling body moves twice as fast as its centre. So the block has twice the cylinder's acceleration.

**Step 1.** Cylinder, about the contact point: $T(2R)=\tfrac32MR^2\alpha\Rightarrow T=\tfrac34Ma=1.5a$.

**Step 2.** Block: $10-T=1(2a)\Rightarrow10=3.5a$, $\thickspace a=2.86\ \mathrm{m/s^2}$.

**Step 3.** $T=4.29$ N. $\thickspace T+f=Ma=5.71\Rightarrow f=1.43$ N, **forward**.

**✅ Answer.** Block $5.71\ \mathrm{m/s^2}$; $4.29$ N; $1.43$ N forward

> [!WARNING]
> **Trap.** Assuming that friction always acts backward. Here it helps.

</details>

---

<a id="a9"></a>
### A9 · Slide or topple?

![A9 Slide or topple?](./assets/cards/a9.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform block is $0.2$ m wide, $0.4$ m high and has mass $10$ kg. $\mu=0.6$. (i) The board under it is slowly tilted. What happens first, and at what angle? (ii) On a level floor it is pushed horizontally at height $h$. For which $h$ does it slide instead of toppling?

> [!TIP]
> 🧭 **Think first.** Just before toppling, the normal force acts at the lower edge.

**Step 1.** (i) Topples at $\tan\theta=\dfrac{\text{width}}{\text{height}}=0.5$. Slides at $\tan\theta=0.6$. Toppling comes first.

**Step 2.** (ii) To slide: $F=\mu Mg=60$ N. Torque about the front edge: $Fh<Mg(0.1)=10$ N m.

**Step 3.** $h<\dfrac{10}{60}$.

**✅ Answer.** Topples at $26.6°$; $h<0.167$ m

> [!WARNING]
> **Trap.** Taking the normal force through the middle of the base at all times.

</details>

---

<a id="a10"></a>
### A10 · Points on a rolling disc

![A10 Points on a rolling disc](./assets/cards/a10.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* A disc of mass $M$ rolls without slipping at constant speed $v$.<br>(A) The top point moves at $2v$.<br>(B) A rim point level with the centre moves at $\sqrt2\thinspace v$.<br>(C) The lowest point has zero acceleration.<br>(D) The kinetic energy is $\tfrac34Mv^2$.

> [!TIP]
> 🧭 **Think first.** Add the velocity of the centre to the velocity due to spin. Do the same for accelerations.

**Step 1.** Top: $v+R\omega=2v$. **(A) true.**

**Step 2.** Level: $v$ forward and $v$ vertical, at right angles. **(B) true.**

**Step 3.** Lowest point: velocity zero, but acceleration $\dfrac{v^2}{R}$ towards the centre. **(C) false.**

**Step 4.** $\tfrac12Mv^2+\tfrac12\cdot\tfrac12Mv^2$. **(D) true.**

**✅ Answer.** A, B, D

> [!WARNING]
> **Trap.** Concluding that zero velocity means zero acceleration.

</details>

---

<a id="a11"></a>
### A11 · What is conserved?

![A11 What is conserved?](./assets/cards/a11.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(One or more correct)* A bullet hits a rod at right angles, away from its centre, and stays in it.<br>(A) If the rod is hinged, angular momentum about the hinge is conserved.<br>(B) If the rod is hinged, linear momentum is always conserved.<br>(C) Kinetic energy is conserved if the rod is free on a smooth table.<br>(D) If the rod is free on a smooth table, linear and angular momentum are both conserved.

> [!TIP]
> 🧭 **Think first.** Ask each time: is there an outside force, or an outside torque, during the hit?

**Step 1.** The hinge force passes through the hinge: no torque about it. **(A) true.**

**Step 2.** The hinge usually gives an impulse. **(B) false.**

**Step 3.** Sticking always loses kinetic energy. **(C) false.**

**Step 4.** No outside horizontal force or torque. **(D) true.**

**✅ Answer.** A, D

> [!WARNING]
> **Trap.** Conserving linear momentum for a hinged body.

</details>

---

<a id="a12"></a>
### A12 · Matching: the race

![A12 Matching: the race](./assets/cards/a12.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Matching)* Each body rolls from rest down the same slope without slipping. Match it with its acceleration divided by $g\sin\theta$.
>
> | Body | $a/(g\sin\theta)$ |
> |---|---|
> | (P) Solid sphere | (1) $\dfrac12$ |
> | (Q) Solid cylinder | (2) $\dfrac35$ |
> | (R) Hollow sphere | (3) $\dfrac57$ |
> | (S) Ring | (4) $\dfrac23$ |

> [!TIP]
> 🧭 **Think first.** $\dfrac{1}{1+k^2/R^2}$.

**Step 1.** P: $\dfrac1{1+2/5}=\dfrac57$ → 3. Q: $\dfrac1{1+1/2}=\dfrac23$ → 4.

**Step 2.** R: $\dfrac1{1+2/3}=\dfrac35$ → 2. S: $\dfrac1{1+1}=\dfrac12$ → 1.

**✅ Answer.** P→3, Q→4, R→2, S→1

> [!WARNING]
> **Trap.** Mixing up the solid sphere ($\tfrac25$) and the hollow sphere ($\tfrac23$).

</details>

---

<a id="a13"></a>
### A13 · Moment of inertia with a hole

![A13 Moment of inertia with a hole](./assets/cards/a13.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* A uniform disc had mass $M$ and radius $R$. A disc of radius $\tfrac R2$ is cut out so that the hole touches the edge. Find the moment of inertia of what is left about the axis through the centre of the big disc, perpendicular to it.

> [!TIP]
> 🧭 **Think first.** Moments of inertia about the **same axis** can be subtracted. Shift the small disc with the parallel axis theorem.

**Step 1.** Mass removed: $\tfrac M4$.

**Step 2.** Its $I$ about the big centre: $\tfrac12\cdot\tfrac M4\cdot\tfrac{R^2}4+\tfrac M4\cdot\tfrac{R^2}4=\tfrac{1}{32}MR^2+\tfrac{2}{32}MR^2$.

**Step 3.** $\tfrac{16}{32}MR^2-\tfrac{3}{32}MR^2$.

**✅ Answer.** $\tfrac{13}{32}MR^2$

> [!WARNING]
> **Trap.** Subtracting $\tfrac12\cdot\tfrac M4\cdot\tfrac{R^2}{4}$ only. That is about the centre of the hole.

</details>

---

<a id="a14"></a>
### A14 · Ladder that loses the wall

![A14 Ladder that loses the wall](./assets/cards/a14.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Paragraph)* A uniform ladder of length $3$ m stands almost vertical against a smooth wall on a smooth floor. It slips from rest. The top slides down the wall until it loses contact. Find the height of the top at that moment, and the angular velocity then. *(See the figure on the card.)*

> [!TIP]
> 🧭 **Think first.** While both ends touch, the centre moves on a circle of radius $\tfrac L2$ about the corner. The wall force becomes zero when the **horizontal** speed of the centre stops growing.

**Step 1.** Angle $\theta$ with the floor. Energy: $Mg\dfrac L2(1-\sin\theta)=\dfrac12\cdot\dfrac{ML^2}{3}\omega^2\Rightarrow\omega^2=\dfrac{3g}{L}(1-\sin\theta)$.

**Step 2.** Horizontal speed of the centre: $\dfrac L2\omega\sin\theta$. Its square is proportional to $(1-\sin\theta)\sin^2\theta$.

**Step 3.** Greatest when $\sin\theta=\tfrac23$. Height $=3\cdot\tfrac23$. $\thickspace \omega^2=\dfrac{30}{3}\cdot\dfrac13$.

**✅ Answer.** $2$ m; $1.83$ rad/s

> [!WARNING]
> **Trap.** Assuming that the ladder touches the wall all the way down.

</details>

---

<a id="a15"></a>
### A15 · Two discs rub at their rims

![A15 Two discs rub at their rims](./assets/cards/a15.webp)

<details><summary>📝 Text version (copy / search)</summary>

> ❓ **Question.** *(Numerical)* Disc 1 ($R_1=0.2$ m, $I_1=0.08\ \mathrm{kg\thinspace m^2}$) spins at $30$ rad/s. Disc 2 ($R_2=0.1$ m, $I_2=0.01\ \mathrm{kg\thinspace m^2}$) is at rest. Their axles are parallel and fixed. The rims are pressed together until slipping stops. Find the final angular velocities.

> [!TIP]
> 🧭 **Think first.** The axles push on the discs. So $I_1\omega_1+I_2\omega_2$ is **not** conserved. Use the friction impulse on each disc.

**Step 1.** No slipping: $0.2\omega_1=0.1\omega_2\Rightarrow\omega_2=2\omega_1$.

**Step 2.** Impulse $J$ at the rims: $0.08(30-\omega_1)=0.2J$ and $0.01\omega_2=0.1J$.

**Step 3.** $J=0.2\omega_1\Rightarrow2.4-0.08\omega_1=0.04\omega_1$.

**✅ Answer.** $20$ rad/s and $40$ rad/s, in opposite senses

> [!WARNING]
> **Trap.** Using $I_1\omega_1+I_2\omega_2=$ constant. That is for discs on the **same** axle.

</details>

---

<a id="jee-questions-by-me"></a>
## ⭐ JEE Questions by Me

> **Your personal log.** Whenever you hit a tough or interesting rotational-motion
> question during practice — a PYQ, a coaching-sheet problem, a doubt from a mock —
> drop it here (or just paste it to Claude) and I'll add it below with a full,
> plain-English, step-by-step solution in the same style as above.
>
> **How to add one:** paste the question and say *"add this to JEE Questions by Me
> in Rotational Motion."* I'll number it **MY-1, MY-2, …**, keep the 🧭 Strategy →
> Steps → ✅ Answer format, and tag the source/year if you tell me.

<!-- New solved questions will be appended below this line. Keep this comment. -->

*(No entries yet — add your first one!)*

---

**Next:** [Practice Range →](./03-practice.md)
