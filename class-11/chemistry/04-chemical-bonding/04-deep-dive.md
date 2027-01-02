# Chemical Bonding — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Energies in kJ/mol, lengths in pm, dipole moments in debye (D).

> 🎮 **Play the chapter:** [The molecule workshop](https://namansinghpatel.github.io/JEE-Forge/play/chemical-bonding.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The valley](#why-atoms-bond)
2. [Counting electrons](#3-counting)
3. [Everybody keeps distance](#2-recipe)
4. [The best seats](#4-equator)
5. [Mixed orbitals](#sigma-pi)
6. [Arrows that cancel](#5-symmetry)
7. [Waves that add](#6-mixing)
8. [Weak but many](#8-forces)
9. [Molecules in space](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="why-atoms-bond"></a>
## 🤿 1. The valley

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** atoms attract and repel electrons.<br>
**The next question:** why do two atoms stay together at all?

🎬 The blue ball is the distance of the two atoms. It swings and comes to rest at the lowest point.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: The valley between two atoms">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Why atoms bond">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two atoms come nearer: each nucleus also pulls the electrons of the other. The energy **falls**.

**Step 2.** Too near: the nuclei and the inner shells push. The energy rises steeply.

**Step 3.** In between is a valley. Its place is the **bond length**, its depth the **bond energy**.

**Step 4.** **Covalent:** both atoms hold the same electrons. Short and strong, with a direction.

**Step 5.** **Ionic:** one atom gives, one takes. Plus and minus pull from all sides, in a crystal.

**⭐ Result.** bond length: bottom of the valley $\qquad$ bond energy: its depth

**📎 Also useful.**

**Which theory answers which question?**

| Question | Use |
|---|---|
| How many bonds and lone pairs? | Lewis structure |
| Which of several structures is best? | formal charge |
| Shape and approximate angle? | VSEPR |
| Which orbitals, $\sigma$ or $\pi$, can it rotate? | valence bond, hybridisation |
| Magnetic? Bond order of an ion like $\mathrm{O_2^-}$? | molecular orbitals |
| Exact angle in $\mathrm{PH_3}$ against $\mathrm{NH_3}$? | electronegativity and size |
| Melting point of a salt? | lattice enthalpy, then Fajans |

No theory is "the right one". Each is a tool for certain questions.

- **Lattice enthalpy** grows with the charges and with small ions: $\propto\frac{q_1q_2}{r_++r_-}$.

</details>

> 🟡 **Key idea:** A bond exists because together the energy is lower. The octet is only a handy rule.

> 🟢 **Tip:** More bonds between the same atoms: shorter and stronger. C–C $154$, C=C $134$, C≡C $120$ pm.

> 🔴 **Careful:** Breaking a bond always **costs** energy. Forming it gives energy.



### ✋ Your turn

Which has the stronger lattice: NaF or MgO?

<details><summary>💡 Hint</summary>

Charges.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{MgO}$: $2\cdot2$ against $1\cdot1$, about four times as strong.

</details>

### 🎓 Exam level

Find the lattice enthalpy of NaCl: formation $-411$, vaporising Na $108$, ionising $496$, splitting $\frac12\mathrm{Cl_2}$ $121$, electron gain of Cl $-349$ (kJ/mol).

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two ways from the elements to the salt.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Long way:** $108+496+121-349=+376$. Then the ions fall together: $U$.

**Short way:** $-411$.

$376+U=-411$: $U=\mathbf{-787}$ **kJ/mol**.

**🔍 Test.** Without the lattice the salt would cost $376$. The crystal pays for all. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B9](./02-solved-numericals.md#b9) · [B13](./02-solved-numericals.md#b13) · [P9](./03-practice.md#p9) · [P37](./03-practice.md#p37) · [JM6](./06-iit-jee.md#jm6)

⬇️ **Why go deeper?** So atoms share electrons. Who gets how many?

---

<a id="3-counting"></a>
## 🤿 2. Counting electrons

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** shared pairs bind.<br>
**The next question:** how do you find the bonds and lone pairs of any molecule?

<img src="./assets/deep/depth2.webp" width="600" alt="2. Lewis structures and formal charge">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Add all outer electrons. Ion: $-$ charge adds, $+$ charge takes away.

**Step 2.** Put a single bond to each neighbour, then give the outer atoms $8$. The rest goes to the middle atom.

**Step 3.** Middle atom has less than $8$? Make double bonds.

**Step 4.** **Formal charge** $=$ outer electrons $-$ lone electrons $-$ bonds. Best: near $0$, minus on the more electronegative atom.

**Step 5.** Several equally good pictures? The truth is in between: **resonance**.

**⭐ Result.** formal charge $=$ outer $-$ lone electrons $-$ bonds

**📎 Also useful.**

**Counting without drawing.** Places around the middle atom $=\frac12(V+M-q)$, with $V$ its outer electrons, $M$ partners with one bond (H, halogens), $q$ the charge:

| Species | $V$ | $M$ | $-q$ | Places | Atoms around | Lone pairs |
|---|---|---|---|---|---|---|
| $\mathrm{SO_4^{2-}}$ | $6$ | $0$ | $+2$ | $4$ | $4$ | $0$ |
| $\mathrm{ICl_4^-}$ | $7$ | $4$ | $+1$ | $6$ | $4$ | $2$ |
| $\mathrm{NO_2^+}$ | $5$ | $0$ | $-1$ | $2$ | $2$ | $0$ |
| $\mathrm{XeO_3}$ | $8$ | $0$ | $0$ | $4$ | $3$ | $1$ |

- Lone pairs in the whole molecule: half of all outer electrons $-$ number of bonds.
- **Rule breakers:** too few ($\mathrm{BF_3}$, $\mathrm{BeCl_2}$), odd (NO, $\mathrm{NO_2}$), too many ($\mathrm{PCl_5}$, $\mathrm{SF_6}$, from period $3$ on).

</details>

> 🟡 **Key idea:** Count first, draw afterwards.

> 🟢 **Tip:** Bond order with resonance $=\frac{\text{bonds}}{\text{places for them}}$: $\mathrm{CO_3^{2-}}$ $\frac43$, $\mathrm{O_3}$ $\frac32$.

> 🔴 **Careful:** C, N, O, F never have more than four pairs.



### ✋ Your turn

Formal charge of the middle O in ozone?

<details><summary>💡 Hint</summary>

One lone pair, three bonds.

</details>

<details><summary>✅ Answer</summary>

$6-2-3=\mathbf{+1}$.

</details>

### 🎓 Exam level

For the ion $\mathrm{OCN^-}$ (order O–C–N) there are three pictures: $\mathrm{N\equiv C-O}$, $\mathrm{N=C=O}$, $\mathrm{N-C\equiv O}$. Which is best?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Formal charges of N and O.

</details>

<details><summary>✅ <b>Solution</b></summary>

| | N | O |
|---|---|---|
| $\mathrm{N\equiv C-O}$ | $0$ | $-1$ |
| $\mathrm{N=C=O}$ | $-1$ | $0$ |
| $\mathrm{N-C\equiv O}$ | $-2$ | $+1$ |

The **first**: the minus sits on the more electronegative O.

**🔍 Test.** The sum is $-1$ in every row. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [M2](./02-solved-numericals.md#m2) · [M10](./02-solved-numericals.md#m10) · [A12](./02-solved-numericals.md#a12) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P17](./03-practice.md#p17) · [P24](./03-practice.md#p24) · [P36](./03-practice.md#p36) · [JM1](./06-iit-jee.md#jm1) · [JM7](./06-iit-jee.md#jm7) · [JA6](./06-iit-jee.md#ja6)

⬇️ **Why go deeper?** Now we know the bonds. But a drawing on paper is flat. What does the molecule look like?

---

<a id="2-recipe"></a>
## 🤿 3. Everybody keeps distance

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** bonds and lone pairs around the middle atom.<br>
**The next question:** how are they arranged?

<img src="./assets/deep/depth3.webp" width="600" alt="3. Shapes of molecules">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Groups of electrons push each other. They go as far apart as possible (**VSEPR**).

**Step 2.** A group is a bond (single, double or triple) **or** a lone pair.

**Step 3.** $2$ straight, $3$ triangle, $4$ tetrahedron, $5$ double pyramid, $6$ octahedron.

**Step 4.** Lone pairs are held by only one nucleus, so they are wider and squeeze the others: $109.5°$, $107°$, $104.5°$.

**Step 5.** Say the shape **without** the lone pairs: water is bent, ammonia a pyramid.

**⭐ Result.** groups $=$ neighbours $+$ lone pairs $\to$ arrangement $\to$ shape

**📎 Also useful.**

**One recipe for every molecule.** Example $\mathrm{XeOF_4}$:

1. Outer electrons of the middle atom: Xe $8$.
2. Bonds use: O $2$, four F $4$. Left: $2$, so **one lone pair**.
3. Places: $5$ atoms $+1$ lone pair $=6$: octahedral arrangement, $sp^3d^2$.
4. Take away the lone pair: **square pyramid**.
5. O needs more room (double bond): it stands on top, the lone pair opposite below.
6. Dipole: not symmetrical, so polar.

Do it in this order every time. After ten molecules you need twenty seconds.

- Double bonds also need more room than single ones.
- Middle atom less electronegative or larger: smaller angle. $\mathrm{NH_3}\ 107°$, $\mathrm{PH_3}\ 93.5°$.
- Partners pull harder: smaller angle. $\mathrm{NF_3}\ 102°$.

</details>

> 🟡 **Key idea:** Pushing order: lone–lone $\gt $ lone–bond $\gt $ bond–bond.

> 🟢 **Tip:** Same number of atoms and outer electrons: same shape. $\mathrm{CO_2,\ N_2O,\ NO_2^+,\ N_3^-}$ are all straight.

> 🔴 **Careful:** Double bond $=$ **one** place.



### ✋ Your turn

Shape of $\mathrm{ClO_3^-}$?

<details><summary>💡 Hint</summary>

Places $\frac{7+1}2=4$.

</details>

<details><summary>✅ Answer</summary>

One lone pair: **trigonal pyramid**.

</details>

### 🎓 Exam level

Order $\mathrm{NO_2^+,\ NO_2,\ NO_2^-}$ by their angle and give reasons.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$0$, $1$, $2$ lone electrons at N.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mathrm{NO_2^+}$: no lone electrons, two groups: $180°$.

$\mathrm{NO_2}$: a **single** lone electron pushes only a little: $134°$.

$\mathrm{NO_2^-}$: a full lone pair pushes strongly: $115°$.

So $\mathbf{NO_2^+\gt NO_2\gt NO_2^-}$.

**🔍 Test.** More electrons at N, smaller angle. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [A6](./02-solved-numericals.md#a6) · [A14](./02-solved-numericals.md#a14) · [P3](./03-practice.md#p3) · [P11](./03-practice.md#p11) · [P16](./03-practice.md#p16) · [P20](./03-practice.md#p20) · [P33](./03-practice.md#p33) · [P35](./03-practice.md#p35) · [JM4](./06-iit-jee.md#jm4) · [JA2](./06-iit-jee.md#ja2) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** With five groups the places are not equal. Who sits where?

---

<a id="4-equator"></a>
## 🤿 4. The best seats

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** lone pairs need the most room.<br>
**The next question:** where do they sit in a double pyramid?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Five groups">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Five places: two at the poles (axial), three on the equator.

**Step 2.** A pole has **three** neighbours at $90°$. An equator place has only **two** (and two at $120°$, which hardly disturb).

**Step 3.** So lone pairs take the equator.

**Step 4.** One: $\mathrm{SF_4}$, see-saw. Two: $\mathrm{ClF_3}$, T. Three: $\mathrm{XeF_2}$, straight line.

**Step 5.** Six places are all equal. Two lone pairs sit opposite each other: $\mathrm{XeF_4}$, flat square.

**⭐ Result.** five groups: lone pairs and double bonds to the **equator**

**📎 Also useful.**

| Place | Neighbours at $90°$ | Neighbours at $120°$ |
|---|---|---|
| axial | $3$ | $0$ |
| equatorial | $2$ | $2$ |

- The same rule places double bonds: in $\mathrm{SOF_4}$ the O is on the equator.
- Axial bonds are longer ($\mathrm{PCl_5}$: $240$ against $202$ pm), because they are pushed by three.
- More electronegative partners go to the poles ($\mathrm{PCl_3F_2}$: both F axial).
- Solid $\mathrm{PCl_5}$ is $\mathrm{[PCl_4]^+[PCl_6]^-}$.

</details>

> 🟡 **Key idea:** Count the neighbours at $90°$. Everything else follows.

> 🟢 **Tip:** $5$ places: $\mathrm{PCl_5,\ SF_4,\ ClF_3,\ XeF_2}$. $6$ places: $\mathrm{SF_6,\ BrF_5,\ XeF_4}$. Each step one partner less.

> 🔴 **Careful:** $\mathrm{SF_4}$ and $\mathrm{XeF_4}$ are not tetrahedra, and $\mathrm{I_3^-}$ is straight.



### ✋ Your turn

Shape of $\mathrm{I_3^-}$?

<details><summary>💡 Hint</summary>

Places $\frac{7+2+1}2=5$.

</details>

<details><summary>✅ Answer</summary>

Three lone pairs on the equator: **straight line**.

</details>

### 🎓 Exam level

For $\mathrm{ClF_3}$ count the pushes at $90°$ between lone pairs (LL) and between lone pair and bond (LB) for three cases: both lone pairs on the equator, both at the poles, one of each.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Draw and count.

</details>

<details><summary>✅ <b>Solution</b></summary>

| Lone pairs | LL at $90°$ | LB at $90°$ |
|---|---|---|
| both equator | $0$ | $4$ |
| both poles | $0$ | $6$ |
| one of each | $1$ | $3$ |

LL is the worst. So **both on the equator** wins: a T.

**🔍 Test.** Measured angle F–Cl–F: $87.5°$, a T with bent arms, as the two lone pairs push. Right.

</details>

🎯 **More of this kind:** [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M12](./02-solved-numericals.md#m12) · [A5](./02-solved-numericals.md#a5) · [A13](./02-solved-numericals.md#a13) · [A15](./02-solved-numericals.md#a15) · [P28](./03-practice.md#p28) · [P29](./03-practice.md#p29) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Shapes are explained. But which orbitals can make such directions?

---

<a id="sigma-pi"></a>
## 🤿 5. Mixed orbitals

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** s is a ball, p has three directions at right angles.<br>
**The next question:** how can carbon make four equal bonds at $109.5°$?

🎬 The σ bond does not mind turning. The π bond loses its overlap and breaks.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Turning breaks the π bond">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Hybridisation, sigma and pi">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Bond $=$ overlap of two orbitals. The more overlap, the stronger.

**Step 2.** One s and three p mix to four equal ones, **$sp^3$**. One s and two p: $sp^2$. One s and one p: $sp$.

**Step 3.** Number of mixed orbitals $=$ number of places: $4\ sp^3$, $3\ sp^2$, $2\ sp$, $5\ sp^3d$, $6\ sp^3d^2$.

**Step 4.** **$\sigma$**: head on, can turn. **$\pi$**: side by side, from pure p orbitals, cannot turn.

**Step 5.** Single bond $1\sigma$. Double $1\sigma+1\pi$. Triple $1\sigma+2\pi$.

**⭐ Result.** places $\to$ hybridisation $\qquad$ first bond $\sigma$, all others $\pi$

**📎 Also useful.**

- **More s, more pull:** $sp$ ($50\thinspace\%$ s) is more electronegative than $sp^2$ ($33$) and $sp^3$ ($25$). So H on $\mathrm{C\equiv C}$ is acidic.
- **s part from the angle:** $\cos\theta=\frac s{s-1}$. For $109.5°$: $\frac{0.25}{-0.75}=-\frac13$.
- $\mathrm{PH_3}$: $93.5°$, so nearly pure p orbitals, and the lone pair sits in an s orbital.
- $\mathrm{NO_2}$: places $2.5$, take $sp^2$ with a single electron in one place.
- **Back bond:** in $\mathrm{BF_3}$ F gives a pair into the empty p orbital of B. So $\mathrm{BF_3}$ is the **weakest** Lewis acid: $\mathrm{BF_3\lt BCl_3\lt BBr_3\lt BI_3}$.

</details>

> 🟡 **Key idea:** Because $\pi$ cannot turn, there are cis and trans forms.

> 🟢 **Tip:** C with four single bonds $sp^3$, one double bond $sp^2$, triple or two double bonds $sp$.

> 🔴 **Careful:** Hybridisation does not cause the shape. It describes it.



### ✋ Your turn

How many $\sigma$ and $\pi$ bonds has propyne $\mathrm{CH_3-C\equiv CH}$?

<details><summary>💡 Hint</summary>

Four C–H.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6\ \sigma$ and $\mathbf2\ \pi$.

</details>

### 🎓 Exam level

Allene $\mathrm{CH_2=C=CH_2}$: hybridisation of each C, number of $\sigma$ and $\pi$ bonds. Do all four H lie in one plane?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

The middle C has two p orbitals left.

</details>

<details><summary>✅ <b>Solution</b></summary>

Outer C: $\mathbf{sp^2}$, middle C: $\mathbf{sp}$. $\sigma$: $4+2=\mathbf6$, $\pi$: $\mathbf2$.

The two $\pi$ bonds of the middle C use two p orbitals at a **right angle**. So the two $\mathrm{CH_2}$ groups are turned by $90°$: **not** in one plane.

**🔍 Test.** In $\mathrm{CH_2=C=C=CH_2}$ one more right angle comes: flat again. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M11](./02-solved-numericals.md#m11) · [A3](./02-solved-numericals.md#a3) · [A7](./02-solved-numericals.md#a7) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P25](./03-practice.md#p25) · [P32](./03-practice.md#p32) · [JM5](./06-iit-jee.md#jm5) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** Shape known, bonds known. Now: does the molecule have a plus side and a minus side?

---

<a id="5-symmetry"></a>
## 🤿 6. Arrows that cancel

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** the more electronegative atom pulls the pair.<br>
**The next question:** why is water polar and carbon dioxide not?

🎬 The molecule opens like scissors. The more it opens, the smaller the red sum.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Two arrows, one sum">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Dipole moment">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Each polar bond is an arrow. $\mu=q\cdot d$.

**Step 2.** Add the arrows like forces: $\mu=2\mu_b\cos\dfrac\theta2$ for two equal ones.

**Step 3.** Equal partners in a symmetrical shape: sum **zero**.

**Step 4.** Shape bent, pyramid, see-saw, T, or one partner different: not zero.

**Step 5.** Lone pairs also have an arrow. In $\mathrm{NH_3}$ it helps, in $\mathrm{NF_3}$ it works against the bonds.

**⭐ Result.** $$\mu=2\mu_b\cos\frac\theta2\qquad\text{ionic part}=\frac{\mu_{measured}}{e\cdot d}$$

**📎 Also useful.**

**Zero** for equal partners: linear, trigonal planar, tetrahedral, trigonal bipyramidal, octahedral, and also **square planar** and linear with three lone pairs.

| Pair | Which is polar? |
|---|---|
| $\mathrm{BF_3}$, $\mathrm{NF_3}$ | $\mathrm{NF_3}$ (pyramid) |
| $\mathrm{SF_4}$, $\mathrm{XeF_4}$ | $\mathrm{SF_4}$ (see-saw) |
| cis- and trans-CHCl=CHCl | cis |
| $\mathrm{CO_2}$, $\mathrm{SO_2}$ | $\mathrm{SO_2}$ |

- Charge $e$ at $100$ pm: $4.8$ D.
- **Fajans:** small, highly charged cation and large anion: the cloud is pulled over, the salt gets covalent. $\mathrm{AlCl_3}$ is more covalent than NaCl, AgI more than AgF.

</details>

> 🟡 **Key idea:** A measured dipole moment is a proof of shape. $\mu=0$ for $\mathrm{CO_2}$ **proves** that it is straight.

> 🟢 **Tip:** Dichlorobenzene: ortho $60°$, meta $120°$, para $180°$: $\sqrt3\mu,\ \mu,\ 0$.

> 🔴 **Careful:** More Cl is not more polar: $\mathrm{CHCl_3}$ ($1.0$) is less polar than $\mathrm{CH_3Cl}$ ($1.9$).



### ✋ Your turn

Polar or not: $\mathrm{CCl_4}$, $\mathrm{NH_3}$, $\mathrm{BeCl_2}$, $\mathrm{SF_4}$?

<details><summary>💡 Hint</summary>

Symmetry.

</details>

<details><summary>✅ Answer</summary>

Polar: $\mathbf{NH_3}$ and $\mathbf{SF_4}$.

</details>

### 🎓 Exam level

HCl has $1.03$ D and the bond length $127$ pm. What part of the bond is ionic? And which moment has one O–H bond, if water has $1.85$ D and $104.5°$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$4.8$ D per $100$ pm.

</details>

<details><summary>✅ <b>Solution</b></summary>

**HCl.** Fully ionic: $4.8\cdot1.27=6.1$ D. Part $\dfrac{1.03}{6.1}=\mathbf{17\thinspace\%}$.

**Water.** $\mu_b=\dfrac{1.85}{2\cos52.25°}=\mathbf{1.51}$ **D**.

**🔍 Test.** O pulls harder than Cl, and $1.51\gt 1.03$. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [B14](./02-solved-numericals.md#b14) · [M7](./02-solved-numericals.md#m7) · [M8](./02-solved-numericals.md#m8) · [M13](./02-solved-numericals.md#m13) · [M15](./02-solved-numericals.md#m15) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A9](./02-solved-numericals.md#a9) · [P8](./03-practice.md#p8) · [P15](./03-practice.md#p15) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P27](./03-practice.md#p27) · [P31](./03-practice.md#p31) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [P45](./03-practice.md#p45) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** One fact does not fit: liquid oxygen sticks to a magnet. Lewis says all its electrons are paired.

---

<a id="6-mixing"></a>
## 🤿 7. Waves that add

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** electrons are waves.<br>
**The next question:** why is oxygen magnetic?

🎬 Each dot position is one molecule more. Up to 14 electrons the bond gets stronger, then weaker.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: The 14-electron mountain">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Molecular orbitals">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Two atomic waves can add or cancel. Add: much electron between the nuclei, **bonding**. Cancel: a node, **antibonding** (star).

**Step 2.** Fill the new orbitals like an atom: lowest first, two each, equal ones first one by one.

**Step 3.** Bond order $=\dfrac{\text{bonding}-\text{antibonding}}2$.

**Step 4.** Oxygen: the last two electrons go alone into two equal $\pi^*$ orbitals. **Two lonely electrons: magnetic.**

**Step 5.** Order of filling: up to $\mathrm{N_2}$ $\pi_{2p}$ below $\sigma_{2p}$. From $\mathrm{O_2}$ on $\sigma_{2p}$ below $\pi_{2p}$.

**⭐ Result.** bond order $=\dfrac{N_b-N_a}2=3-\dfrac{|\text{electrons}-14|}2$

**📎 Also useful.**

| Electrons | 10 | 11 | 12 | 13 | **14** |
|---|---|---|---|---|---|
| Bond order | $1$ | $1.5$ | $2$ | $2.5$ | **3** |
| Examples | $\mathrm{B_2}$ | | $\mathrm{C_2}$ | $\mathrm{N_2^+}$, CN | $\mathrm{N_2}$, CO, $\mathrm{NO^+}$, $\mathrm{CN^-}$ |

| Electrons | 15 | 16 | 17 | 18 |
|---|---|---|---|---|
| Bond order | $2.5$ | $2$ | $1.5$ | $1$ |
| Examples | NO, $\mathrm{O_2^+}$ | $\mathrm{O_2}$ | $\mathrm{O_2^-}$ | $\mathrm{F_2}$, $\mathrm{O_2^{2-}}$ |

(Total electrons, with $1s$.) Odd number: always magnetic. Even: not magnetic, except $\mathrm{B_2}$ and $\mathrm{O_2}$.

**Why the order changes after nitrogen:** $\sigma_{2s}$ and $\sigma_{2p}$ have the same symmetry. If $2s$ and $2p$ are close in energy, they push each other apart, and $\sigma_{2p}$ goes **up**. The gap grows from B to F, so the mixing ends. **The proof:** $\mathrm{B_2}$ is magnetic. That is only possible if its last two electrons are in the two $\pi$ orbitals. The bond order does not depend on this, the magnetism does.

</details>

> 🟡 **Key idea:** Learn the line with $14$ in the middle, and nearly every question about bond order takes five seconds.

> 🟢 **Tip:** Higher bond order: shorter and stronger.

> 🔴 **Careful:** $\mathrm{N_2^+}$ is longer than $\mathrm{N_2}$, but $\mathrm{O_2^+}$ is **shorter** than $\mathrm{O_2}$: here an antibonding electron leaves.



### ✋ Your turn

Bond order of the superoxide ion $\mathrm{O_2^-}$? Magnetic?

<details><summary>💡 Hint</summary>

$17$ electrons.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{1.5}$, and yes: **one** lonely electron.

</details>

### 🎓 Exam level

Order $\mathrm{O_2^{2-},\ O_2^-,\ O_2,\ O_2^+}$ by bond length. Which of them is not magnetic? Is it easier to take an electron from $\mathrm{O_2}$ or from an O atom?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$18,17,16,15$ electrons.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Bond orders** $1,\ 1.5,\ 2,\ 2.5$. Length: $\mathbf{O_2^{2-}\gt O_2^-\gt O_2\gt O_2^+}$.

**Not magnetic:** $\mathrm{O_2^{2-}}$, all $\pi^*$ full.

**Easier from $\mathrm{O_2}$:** its last electron sits in an antibonding orbital, higher than in the atom. ($1175$ against $1314$ kJ/mol.)

**🔍 Test.** Measured: $149,\ 134,\ 121,\ 112$ pm. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [M5](./02-solved-numericals.md#m5) · [M6](./02-solved-numericals.md#m6) · [A4](./02-solved-numericals.md#a4) · [A11](./02-solved-numericals.md#a11) · [P7](./03-practice.md#p7) · [P12](./03-practice.md#p12) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P30](./03-practice.md#p30) · [P34](./03-practice.md#p34) · [P44](./03-practice.md#p44) · [JM3](./06-iit-jee.md#jm3) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JM10](./06-iit-jee.md#jm10) · [JA7](./06-iit-jee.md#ja7) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Inside the molecule all is strong. What holds the molecules to each other?

---

<a id="8-forces"></a>
## 🤿 8. Weak but many

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** polar and nonpolar molecules.<br>
**The next question:** why is water liquid, though it is so light?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Forces between molecules">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **All** molecules stick a little: electron clouds swing together (London). More electrons, stickier.

**Step 2.** Polar molecules also pull with plus and minus sides.

**Step 3.** **Hydrogen bond:** H on F, O or N is almost a bare proton. It pulls at a lone pair of another F, O or N.

**Step 4.** Without it water would boil at about $-80$ °C. There would be no life.

**Step 5.** Water has two H and two lone pairs: a net in all directions. HF has only one H, so it forms chains.

**⭐ Result.** boiling breaks the forces **between**, never the bonds **inside**

**📎 Also useful.**

| Force | Between | About |
|---|---|---|
| dispersion (London) | all molecules, grows with size | $1$ to $40$ kJ/mol |
| dipole–dipole | polar molecules | $2$ to $10$ kJ/mol |
| hydrogen bond | H on F, O, N | $10$ to $40$ kJ/mol |
| for comparison: covalent bond | atoms | $150$ to $950$ kJ/mol |

- $\mathrm{I_2}$ is solid and $\mathrm{Cl_2}$ a gas, although the bond in $\mathrm{Cl_2}$ is stronger.
- **Ice floats:** the net of hydrogen bonds keeps the molecules apart. Lakes freeze from above, the fish live on.
- **Inside** a molecule (o-nitrophenol) the hydrogen bond is used up: lower boiling point than the para form.
- Most hydrogen bonds: $\mathrm{H_2O}$. Strongest single one: $\mathrm{F-H\cdots F^-}$.

</details>

> 🟡 **Key idea:** First ask: what is broken? Melting salt: ions. Boiling water: hydrogen bonds. Boiling methane: London.

> 🟢 **Tip:** HF boils higher than HCl, but water beats HF: two bonds per molecule against one.

> 🔴 **Careful:** "Water boils at $100$ °C because the O–H bond is strong" is wrong. Steam is still $\mathrm{H_2O}$.



### ✋ Your turn

Which boils higher: o-nitrophenol or p-nitrophenol?

<details><summary>💡 Hint</summary>

Inside or between?

</details>

<details><summary>✅ Answer</summary>

**p-nitrophenol**: its hydrogen bonds go to other molecules.

</details>

### 🎓 Exam level

Turning $1$ mol of ice into vapour costs $51$ kJ. About $11$ kJ of it belong to other forces. Each molecule has four hydrogen bonds to neighbours. How strong is one?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

A bond belongs to two molecules.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Four bonds, each shared by two: $2$ mol of bonds per mol of ice.

**Step 2.** $\dfrac{51-11}2=\mathbf{20}$ **kJ/mol**.

**🔍 Test.** The O–H bond has $463$: about $20$ times stronger. Steam is still water. Right.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12) · [M9](./02-solved-numericals.md#m9) · [A10](./02-solved-numericals.md#a10) · [P10](./03-practice.md#p10) · [P13](./03-practice.md#p13) · [P14](./03-practice.md#p14) · [P21](./03-practice.md#p21) · [P26](./03-practice.md#p26) · [P38](./03-practice.md#p38) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** Molecules also swim between the stars.

---

<a id="9-astronomy"></a>
## 🤿 9. Molecules in space

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** dipole moments and bond orders.<br>
**The next question:** what have they to do with the sky and with our climate?

🎬 The same molecule swings in three ways. Only two of them catch heat rays.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Why carbon dioxide keeps the Earth warm">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Molecules and infrared light">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Light is a field that swings. It can shake a molecule only if its dipole moment **changes**.

**Step 2.** $\mathrm{N_2}$ and $\mathrm{O_2}$: always zero. They let heat rays through.

**Step 3.** $\mathrm{CO_2}$: zero at rest, but not when it bends. It swallows heat rays, and so does water.

**Step 4.** So these few molecules keep the Earth $33$ °C warmer than it would be.

**Step 5.** Astronomers find cold gas by the radio waves of CO.

**⭐ Result.** infrared is absorbed if $\mu$ **changes** during the vibration

**📎 Also useful.**

More than $300$ kinds of molecules are known between the stars.

- $\mathrm{HeH^+}$ was the **first molecule** of the universe. It was seen in space only in $2019$. Bond order $1$, although helium "does not bond".
- $\mathrm{H_3^+}$, a triangle with only two electrons, starts most of the chemistry in cold clouds.
- **CO** has the strongest bond of all diatomic molecules ($1072$ kJ/mol). It survives the light of stars, so astronomers use it to map cold gas.
- $\mathrm{H_2}$ and $\mathrm{N_2}$ have no dipole moment. They hardly send radio waves and are difficult to see. CO has a small one, so it gives a signal.
- Number of vibrations of $N$ atoms: $3N-5$ (straight), $3N-6$ (bent).

</details>

> 🟡 **Key idea:** Symmetry, dipole, vibration: three small ideas explain the greenhouse effect.

> 🔵 **Note:** Without any greenhouse effect the Earth would have an average of $-18$ °C. Venus has very much $\mathrm{CO_2}$: $460$ °C.



### ✋ Your turn

How many electrons has $\mathrm{HeH^+}$, and what is its bond order?

<details><summary>💡 Hint</summary>

Both go into the bonding orbital.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ electrons, bond order $\mathbf1$.

</details>

### 🎓 Exam level

Which of $\mathrm{N_2,\ O_2,\ Ar,\ H_2O,\ CO_2,\ CH_4}$ can absorb infrared light? How many vibrations has $\mathrm{CO_2}$, and how many of them do it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Does $\mu$ change?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Absorb:** $\mathrm{\mathbf{H_2O,\ CO_2,\ CH_4}}$. Methane has $\mu=0$ at rest, but unsymmetrical vibrations.

**$\mathrm{CO_2}$:** $3\cdot3-5=\mathbf4$: one symmetric stretch, one unsymmetrical, two bendings (in two directions). **Three** of them absorb.

**🔍 Test.** $99\thinspace\%$ of the air ($\mathrm{N_2}$, $\mathrm{O_2}$, Ar) does nothing. Right.

</details>

🎯 **More of this kind:** [P44](./03-practice.md#p44)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Count and arrange | 2, 3, 4 | Count the electrons, give each group its room, lone pairs take the best seats. |
| Overlap of waves | 1, 5, 7 | Bonds are valleys of energy, made by waves that add. |
| Symmetry and sides | 6, 8, 9 | Plus and minus sides decide about boiling, solving and heat rays. |

### 🏁 The last dive

Three molecules with four fluorine atoms: $\mathrm{CF_4}$, $\mathrm{SF_4}$, $\mathrm{XeF_4}$. For each find the number of outer electrons, lone pairs on the middle atom, hybridisation, shape, dipole moment (zero or not), and the number of F–X–F angles of about $90°$.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Count (depth 2): places $=\frac12(V+4)$.
2. Arrange, lone pairs on the best seats (depths 3, 4).
3. Hybridisation from the places (depth 5).
4. Symmetry (depth 6).

</details>

<details><summary>✅ <b>Solution</b></summary>

| | $\mathrm{CF_4}$ | $\mathrm{SF_4}$ | $\mathrm{XeF_4}$ |
|---|---|---|---|
| outer electrons | $32$ | $34$ | $36$ |
| places | $4$ | $5$ | $6$ |
| lone pairs | $0$ | $1$ | $2$ |
| hybridisation | $sp^3$ | $sp^3d$ | $sp^3d^2$ |
| shape | tetrahedron | see-saw | flat square |
| $\mu$ | $0$ | **not** $0$ | $0$ |
| angles of about $90°$ | $0$ | $4$ | $4$ |

**$\mathrm{SF_4}$:** two axial F, each at $90°$ to two equatorial F: $2\cdot2=4$. **$\mathrm{XeF_4}$:** the four corners.

**🔍 Does it make sense?** The same four partners, three shapes. Two more electrons each time change everything. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The molecule workshop](https://namansinghpatel.github.io/JEE-Forge/play/chemical-bonding.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Electrons.** Bonds and lone pairs together must use exactly all outer electrons.
- **Formal charges.** Their sum is the charge of the particle.
- **Places.** $2$ to $6$, a whole number (half only with a single electron).
- **Dipole.** Turn the molecule in your mind. Looks the same? Then zero.
- **Bond order.** Same number of electrons, same bond order.

</details>

> 🟢 **Tip:** Learn six molecules well: $\mathrm{CO_2,\ BF_3,\ CH_4,\ NH_3,\ H_2O,\ XeF_4}$. Most others are their relatives.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Shape** names the atoms only, not the lone pairs.
> - [ ] **$\mathrm{SF_4}$** is not tetrahedral, $\mathrm{XeF_4}$ is not tetrahedral, $\mathrm{I_3^-}$ is linear.
> - [ ] **Double bond** $=$ one place.
> - [ ] **$\mathrm{B_2}$ and $\mathrm{C_2}$:** $\pi$ below $\sigma$.
> - [ ] **$\mathrm{O_2^+}$** is shorter than $\mathrm{O_2}$, $\mathrm{N_2^+}$ longer than $\mathrm{N_2}$.
> - [ ] **$\mathrm{NF_3}$** has a smaller dipole moment than $\mathrm{NH_3}$.
> - [ ] **More Cl is not more polar:** $\mathrm{CHCl_3}$ is less polar than $\mathrm{CH_3Cl}$.
> - [ ] **Hydrogen bond inside** a molecule does not raise the boiling point.
> - [ ] **$\mathrm{BF_3}$** is the weakest Lewis acid of the boron halides.
> - [ ] **Chlorides of small, highly charged cations** are covalent.
> - [ ] **No more than four bonds** for C, N, O, F.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
