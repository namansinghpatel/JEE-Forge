# Atoms — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $E_1=-13.6$ eV, $r_1=0.0529$ nm, $v_1=2.19\times10^6$ m/s, $\dfrac1R=91.2$ nm, $hc=1240$ eV nm, $\dfrac{e^2}{4\pi\varepsilon_0}=1.44$ MeV fm.

> 🎮 **Play the chapter:** [The firework factory](https://namansinghpatel.github.io/JEE-Forge/play/atoms.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [Shooting at atoms](#rutherford)
2. [Two rules, one atom](#1-radius-and-energy-in-four-li)
3. [Three energies](#2-why-and)
4. [The ladder](#3-levels-of-hydrogen)
5. [The colours of hydrogen](#series)
6. [All or nothing](#4-absorption-at-room-temperatu)
7. [Relatives of hydrogen](#other-atoms)
8. [Why whole numbers?](#wave-on-the-orbit)
9. [The light from deep inside](#moseley)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="rutherford"></a>
## 🤿 1. Shooting at atoms

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** equal charges push each other.<br>
**The next question:** how do you look into an atom without a microscope?

🎬 Alpha particles fly in from the left. Only those aimed at the centre come back.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Shooting at the nucleus">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Rutherford scattering">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rutherford 1911: alpha particles on a thin gold foil. Most fly straight on: the atom is nearly **empty**.

**Step 2.** About one in $8000$ turns back. So plus charge and mass sit in a tiny **nucleus**.

**Step 3.** Head on: all kinetic energy becomes potential energy: $K=\dfrac{1}{4\pi\varepsilon_0}\dfrac{2Ze^2}{r_0}$.

**Step 4.** Handy: $r_0=\dfrac{2Z\cdot1.44}K$ in fm, with $K$ in MeV.

**Step 5.** Counts at the angle $\theta$: $N\propto\dfrac{Z^2}{K^2\sin^4\frac\theta2}$.

**⭐ Result.** $r_0=\dfrac{2Z\cdot1.44\text{ MeV fm}}K$

**📎 Also useful.**

- Aimed beside by $b$: $\tan\dfrac\theta2=\dfrac{r_0}{2b}$.
- Atom: $10^{-10}$ m, nucleus: $10^{-15}$ to $10^{-14}$ m. If the atom were a stadium, the nucleus would be a pea.
- Free target that flies away: use the energy in the centre of mass: $K\dfrac M{m+M}$.
- **Problem:** an electron on a circle should radiate and fall into the nucleus within $10^{-11}$ s. It does not. So something new was needed.

</details>

> 🟡 **Key idea:** Energy in = potential energy at the turning point.

> 🟢 **Tip:** Proton instead of alpha: $Z\cdot1.44$ without the $2$.

> 🔴 **Careful:** $r_0$ is the closest way, not the radius of the nucleus.



### ✋ Your turn

An alpha particle with $7.7$ MeV flies straight at gold ($Z=79$). $r_0$?

<details><summary>💡 Hint</summary>

$\dfrac{2\cdot79\cdot1.44}{7.7}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{29.5}$ **fm**.

</details>

### 🎓 Exam level

At $\theta=180^\circ$ you count $10$ alphas each minute. How many at $90^\circ$ and at $60^\circ$ (same detector, same distance)?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac1{\sin^4\frac\theta2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\sin^445^\circ=\dfrac14$: $\mathbf{40}$. $\sin^430^\circ=\dfrac1{16}$: $\mathbf{160}$.

**🔍 Test.** Smaller angle, more particles. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M14](./02-solved-numericals.md#m14) · [A14](./02-solved-numericals.md#a14) · [P33](./03-practice.md#p33) · [P42](./03-practice.md#p42) · [P44](./03-practice.md#p44) · [P45](./03-practice.md#p45)

⬇️ **Why go deeper?** The electron does not fall into the nucleus. Bohr made two rules.

---

<a id="1-radius-and-energy-in-four-li"></a>
## 🤿 2. Two rules, one atom

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** circle: $\dfrac{mv^2}r=$ electric force.<br>
**The next question:** which orbits are allowed?

🎬 Inside: small and fast. Outside: large and slow.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: Only certain orbits">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Bohr model">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Rule 1:** only orbits with $mvr=n\dfrac h{2\pi}$. There the electron does not radiate. **Rule 2:** a jump makes a photon $h\nu=E_2-E_1$.

**Step 2.** Circle: $mv^2=\dfrac{Ze^2}{4\pi\varepsilon_0r}$. Divide by rule 1: $v=\dfrac{Ze^2}{2\varepsilon_0nh}$.

**Step 3.** $v=2.19\times10^6\thinspace\dfrac Zn$ m/s, $\dfrac1{137}$ of the speed of light.

**Step 4.** $r=0.0529\thinspace\dfrac{n^2}Z$ nm.

**Step 5.** $E=-\dfrac12mv^2=-13.6\thinspace\dfrac{Z^2}{n^2}$ eV.

**⭐ Result.** $r\propto\dfrac{n^2}Z,\quad v\propto\dfrac Zn,\quad E\propto-\dfrac{Z^2}{n^2}$

**📎 Also useful.**

The form $-\frac{2\pi^2me^4}{n^2h^2}$ belongs to another unit system (cgs). With SI units: $E=-\dfrac{mZ^2e^4}{8\varepsilon_0^2n^2h^2}$.

- Time for a round $T\propto\dfrac{n^3}{Z^2}$ ($1.5\times10^{-16}$ s in the first orbit).
- Ring current $i=\dfrac eT\propto\dfrac{Z^2}{n^3}$, field at the nucleus $B\propto\dfrac{Z^3}{n^5}$.
- Acceleration $\propto\dfrac{Z^3}{n^4}$.

</details>

> 🟡 **Key idea:** Learn three proportions. Everything else ($T$, $i$, $B$, $a$) is put together from them.

> 🟢 **Tip:** $Z^2$ in the energy, $Z$ in the speed, $\dfrac1Z$ in the radius.

> 🔴 **Careful:** First **excited** state is $n=2$.



### ✋ Your turn

He$^+$, $n=2$: radius, speed, energy?

<details><summary>💡 Hint</summary>

$Z=2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.106}$ **nm**, $\mathbf{2.19\times10^6}$ **m/s**, $\mathbf{-13.6}$ **eV**.

</details>

### 🎓 Exam level

By which factor does the time for a round change from $n=1$ to $n=2$? How often does the electron run round in $n=2$ before it falls after $10^{-8}$ s?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$T\propto n^3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mathbf8$ times: $1.2\times10^{-15}$ s.

$\dfrac{10^{-8}}{1.2\times10^{-15}}=\mathbf{8\times10^6}$ **rounds**.

**🔍 Test.** $\dfrac{2\pi r}v=\dfrac{6.28\cdot2.12\times10^{-10}}{1.1\times10^6}=1.2\times10^{-15}$ s. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B2](./02-solved-numericals.md#b2) · [B11](./02-solved-numericals.md#b11) · [B15](./02-solved-numericals.md#b15) · [M7](./02-solved-numericals.md#m7) · [P1](./03-practice.md#p1) · [P5](./03-practice.md#p5) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P22](./03-practice.md#p22) · [P23](./03-practice.md#p23) · [P29](./03-practice.md#p29) · [JM2](./06-iit-jee.md#jm2) · [JM3](./06-iit-jee.md#jm3) · [JM4](./06-iit-jee.md#jm4) · [JM10](./06-iit-jee.md#jm10)

⬇️ **Why go deeper?** Why is the energy negative, and what is $K$, what is $U$?

---

<a id="2-why-and"></a>
## 🤿 3. Three energies

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $E=-\dfrac{13.6}{n^2}$.<br>
**The next question:** why are $U=2E$ and $K=-E$?

🎬 The electron goes to larger orbits and back. All three bars get shorter together.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Three energies">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Kinetic, potential, total energy">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Circle: $mv^2=\dfrac{Ze^2}{4\pi\varepsilon_0r}$. The right side is $-U$.

**Step 2.** So $K=\dfrac12mv^2=-\dfrac U2$.

**Step 3.** $E=K+U=\dfrac U2=-K$.

**Step 4.** $E\lt0$: bound. You must pay $-E$ to set the electron free.

**Step 5.** This holds for every force $\propto\dfrac1{r^2}$ on a circle, also for satellites.

**⭐ Result.** $K=-E,\qquad U=2E$

**📎 Also useful.**

- Spring force: different: $K=U$, $E=2K$.
- **Another zero:** if somebody puts $U=0$ in the first orbit, all energies move up by $27.2$ eV. The differences (and so the light) stay.

</details>

> 🟡 **Key idea:** Know one of the three and you know all.

> 🟢 **Tip:** Hydrogen, $n=1$: $K=13.6$, $U=-27.2$, $E=-13.6$ eV.

> 🔴 **Careful:** Larger orbit: $K$ **falls**, although energy was put in. $U$ rises twice as much.



### ✋ Your turn

$E=-3.4$ eV. $K$ and $U$?

<details><summary>💡 Hint</summary>

$-E$, $2E$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{3.4}$ **eV**, $\mathbf{-6.8}$ **eV**.

</details>

### 🎓 Exam level

Somebody sets $U=0$ in the ground state of hydrogen. Total energy in $n=1$, in $n=2$ and of the free electron at rest?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Everything $+27.2$ eV.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\mathbf{13.6}$, $\mathbf{23.8}$ and $\mathbf{27.2}$ **eV**.

**🔍 Test.** $23.8-13.6=10.2$ eV, as always. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [M12](./02-solved-numericals.md#m12) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P4](./03-practice.md#p4) · [JM1](./06-iit-jee.md#jm1) · [JM9](./06-iit-jee.md#jm9)

⬇️ **Why go deeper?** The energies form a ladder. How do you climb it?

---

<a id="3-levels-of-hydrogen"></a>
## 🤿 4. The ladder

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $E_n=-\dfrac{13.6}{n^2}$.<br>
**The next question:** which jumps are possible, and what do they cost?

🎬 Up costs energy, down gives a photon. The electron always stands on a rung.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: The ladder of hydrogen">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Energy levels">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rungs: $-13.6$, $-3.40$, $-1.51$, $-0.85$ eV … closer and closer to $0$.

**Step 2.** Up: energy must come from outside. Down: a photon takes the difference.

**Step 3.** Ionisation from $n$: $\dfrac{13.6}{n^2}$ eV.

**Step 4.** Many atoms in state $n$: $\dfrac{n(n-1)}2$ different lines.

**Step 5.** One single atom: at most $n-1$ photons.

**⭐ Result.** lines $=\dfrac{n(n-1)}2$

**📎 Also useful.**

| $n$ | 1 | 2 | 3 | 4 | 5 | 6 |
|---|---|---|---|---|---|---|
| $E$ (eV) | $-13.6$ | $-3.40$ | $-1.51$ | $-0.85$ | $-0.54$ | $-0.38$ |

Useful gaps: $10.2$ (2→1), $12.09$ (3→1), $12.75$ (4→1), $1.89$ (3→2), $2.55$ (4→2), $0.66$ (4→3).

</details>

> 🟡 **Key idea:** Learn four rungs: $13.6$, $3.4$, $1.51$, $0.85$. The rest is subtraction.

> 🟢 **Tip:** Ten lines: $\dfrac{n(n-1)}2=10$: $n=5$.

> 🔴 **Careful:** Sample or one atom? Read the question.



### ✋ Your turn

Hydrogen atoms in $n=4$. How many lines, and the largest photon?

<details><summary>💡 Hint</summary>

$4\to1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6$ lines, $\mathbf{12.75}$ **eV**.

</details>

### 🎓 Exam level

Hydrogen in the ground state swallows a photon and sends six different lines afterwards. Which photon was it? How many of the six are visible?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Six lines: $n=4$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$12.75$ eV: $\mathbf{97.3}$ **nm**.

Visible: those down to $2$: $4\to2$ ($486$ nm) and $3\to2$ ($656$ nm): $\mathbf2$.

**🔍 Test.** Three go to $1$ (UV), one is $4\to3$ (infrared): $3+2+1=6$. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B12](./02-solved-numericals.md#b12) · [M1](./02-solved-numericals.md#m1) · [M5](./02-solved-numericals.md#m5) · [A15](./02-solved-numericals.md#a15) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P19](./03-practice.md#p19) · [P25](./03-practice.md#p25) · [JM5](./06-iit-jee.md#jm5) · [JM7](./06-iit-jee.md#jm7)

⬇️ **Why go deeper?** Which colours do we see?

---

<a id="series"></a>
## 🤿 5. The colours of hydrogen

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** photon = difference.<br>
**The next question:** why does hydrogen shine in four thin lines and not like a rainbow?

🎬 Each fall to rung 2 makes one line: red, blue-green, blue, violet.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Where the colours come from">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Spectral series">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $\dfrac1\lambda=RZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$, $\dfrac1R=91.2$ nm.

**Step 2.** Lower rung gives the series: $1$ Lyman (UV), $2$ **Balmer** (visible), $3$ Paschen, $4$ Brackett, $5$ Pfund (infrared).

**Step 3.** First line of a series: smallest jump, **longest** wave.

**Step 4.** Limit: from $\infty$: $\lambda=\dfrac{91.2\thinspace n_1^2}{Z^2}$ nm, the shortest.

**Step 5.** Balmer: $656$, $486$, $434$, $410$ nm … limit $365$ nm.

**⭐ Result.** $\dfrac1\lambda=RZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$

**📎 Also useful.**

- Lyman: $121.6$ nm, $102.6$ … limit $91.2$.
- First line: $\lambda=\dfrac{n_1^2(n_1+1)^2}{(2n_1+1)R}$.
- Lyman and Balmer do not overlap. From Paschen on, the series overlap.
- **Recoil:** the atom flies back with $v=\dfrac{h}{M\lambda}$, about $3.3$ m/s for $10.2$ eV.

</details>

> 🟡 **Key idea:** Ratios of wavelengths: only the brackets count, $R$ falls out.

> 🟢 **Tip:** $\lambda=\dfrac{91.2}{\text{bracket}}$ nm. Brackets: $\dfrac34$, $\dfrac89$, $\dfrac5{36}$, $\dfrac3{16}$.

> 🔴 **Careful:** "Second line of Balmer" is $4\to2$.



### ✋ Your turn

Wavelength of $2\to1$ and of $3\to2$?

<details><summary>💡 Hint</summary>

$\dfrac{91.2}{3/4}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{121.6}$ **nm** and $\mathbf{657}$ **nm**.

</details>

### 🎓 Exam level

The first Balmer line of hydrogen has $656$ nm. Without $R$: wavelength of the third Balmer line and of the first Lyman line?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Brackets $\dfrac5{36}$, $\dfrac{21}{100}$, $\dfrac34$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Third ($5\to2$): $656\cdot\dfrac{5/36}{21/100}=\mathbf{434}$ **nm**.

Lyman: $656\cdot\dfrac{5/36}{3/4}=\mathbf{121.5}$ **nm**.

**🔍 Test.** Both agree with the list. Right.

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [B7](./02-solved-numericals.md#b7) · [M2](./02-solved-numericals.md#m2) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [A1](./02-solved-numericals.md#a1) · [P7](./03-practice.md#p7) · [P13](./03-practice.md#p13) · [P17](./03-practice.md#p17) · [P18](./03-practice.md#p18) · [P28](./03-practice.md#p28) · [P40](./03-practice.md#p40) · [JA5](./06-iit-jee.md#ja5) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** And the other way round: what can an atom swallow?

---

<a id="4-absorption-at-room-temperatu"></a>
## 🤿 6. All or nothing

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** ladder.<br>
**The next question:** what happens if the energy does not fit?

🎬 The photon with $11$ eV flies through. The electron with $11$ eV pays only what is needed.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Photon or electron">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Absorption and collisions">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Photon:** all or nothing. It is swallowed only if it fits **exactly** a jump (or is larger than the ionisation energy).

**Step 2.** **Electron:** it may give a part and keep the rest.

**Step 3.** Cold hydrogen sits in $n=1$. So it absorbs only the **Lyman** lines.

**Step 4.** Balmer absorption is seen only in hot gas, for example in stars.

**Step 5.** Photon above $13.6$ eV: the electron leaves with $K=h\nu-13.6$ eV.

**⭐ Result.** photon: exact fit. Electron: at least $10.2$ eV

**📎 Also useful.**

- Franck and Hertz 1914: electrons in mercury vapour lose $4.9$ eV each time: the steps are real.
- **Atom hits atom** (equal masses, one at rest): only half of the energy can be used: $K\ge20.4$ eV for the first lift.
- General: usable $=K\dfrac M{m+M}$.

</details>

> 🟡 **Key idea:** Ask who comes: a photon or a particle with mass?

> 🟢 **Tip:** Electron of $12.5$ eV: reaches $n=3$ ($12.09$), not $n=4$ ($12.75$).

> 🔴 **Careful:** Photon $11$ eV: not absorbed. Electron $11$ eV: gives $10.2$.



### ✋ Your turn

Cold hydrogen. Which of these photons are swallowed: $10.2$, $11$, $12.09$, $15$ eV?

<details><summary>💡 Hint</summary>

Fit or free?

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10.2}$, $\mathbf{12.09}$, and $\mathbf{15}$ (the electron leaves with $1.4$ eV).

</details>

### 🎓 Exam level

Cold hydrogen is hit by electrons of $12.5$ eV. Which wavelengths can it send afterwards?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Up to $n=3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

Three lines: $3\to1$: $\mathbf{103}$ **nm**, $2\to1$: $\mathbf{122}$ **nm**, $3\to2$: $\mathbf{656}$ **nm**.

**🔍 Test.** Photons of $12.5$ eV instead would give nothing at all. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M11](./02-solved-numericals.md#m11) · [A2](./02-solved-numericals.md#a2) · [A6](./02-solved-numericals.md#a6) · [A11](./02-solved-numericals.md#a11) · [A12](./02-solved-numericals.md#a12) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P39](./03-practice.md#p39) · [JM6](./06-iit-jee.md#jm6) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** Does the same ladder work for other atoms?

---

<a id="other-atoms"></a>
## 🤿 7. Relatives of hydrogen

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $Z^2$.<br>
**The next question:** what changes for He$^+$, for a muon, for an electron with a positron?

🎬 One electron each time. Twice the charge: smaller and faster. Equal partners: both turn.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Relatives of hydrogen">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Hydrogen-like systems">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** One electron, charge $Z$: all energies $\times Z^2$, radii $\div Z$. He$^+$: $54.4$ eV, Li$^{2+}$: $122.4$ eV.

**Step 2.** Same line as hydrogen: $\dfrac{n}{Z}$ the same: He$^+$ $4\to2$ = H $2\to1$.

**Step 3.** Partner not much heavier: take the **reduced mass** $\mu=\dfrac{mM}{m+M}$.

**Step 4.** Energy $\propto\mu$, radius $\propto\dfrac1\mu$.

**Step 5.** Positronium: $\mu=\dfrac m2$: $-6.8$ eV, double distance. Muon ($207m$): $186$ times more energy, $186$ times smaller.

**⭐ Result.** $E=-13.6\thinspace\dfrac{Z^2}{n^2}\dfrac\mu m$ eV

**📎 Also useful.**

- Heavy hydrogen: lines shifted by $0.03\ \%$: this is how deuterium was found.
- **Other forces, same rule** ($mvr=n\hbar$ and circle):

| Force | $r$ | $E$ |
|---|---|---|
| $\frac1{r^2}$ (atom) | $n^2$ | $-\frac1{n^2}$ |
| constant | $n^{2/3}$ | $n^{2/3}$ |
| spring $kr$ | $n^{1/2}$ | $n$ |
| $\frac1r$ | $n$ | $\ln n$ + const. |

</details>

> 🟡 **Key idea:** Write the two equations again (circle and $mvr=n\hbar$) whenever the force is new.

> 🟢 **Tip:** He$^+$: all even rungs fall on the rungs of hydrogen.

> 🔴 **Careful:** Atoms with more than one electron do not obey these formulas.



### ✋ Your turn

First Lyman line of Li$^{2+}$?

<details><summary>💡 Hint</summary>

$\div Z^2$.

</details>

<details><summary>✅ Answer</summary>

$\dfrac{121.6}9=\mathbf{13.5}$ **nm**.

</details>

### 🎓 Exam level

Electron and positron circle each other. (a) Energy of the ground state? (b) Wavelength of $2\to1$? (c) Distance between them?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\mu=\dfrac m2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\mathbf{-6.8}$ **eV**. **(b)** $5.1$ eV: $\mathbf{243}$ **nm**. **(c)** $\mathbf{0.106}$ **nm**.

**🔍 Test.** Exactly double of $121.6$ nm. Right.

</details>

🎯 **More of this kind:** [M3](./02-solved-numericals.md#m3) · [M6](./02-solved-numericals.md#m6) · [M8](./02-solved-numericals.md#m8) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P12](./03-practice.md#p12) · [P26](./03-practice.md#p26) · [P30](./03-practice.md#p30) · [P31](./03-practice.md#p31) · [P35](./03-practice.md#p35) · [P41](./03-practice.md#p41) · [P43](./03-practice.md#p43) · [JM8](./06-iit-jee.md#jm8) · [JA3](./06-iit-jee.md#ja3) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** Why just whole numbers? Bohr could not say. De Broglie could.

---

<a id="wave-on-the-orbit"></a>
## 🤿 8. Why whole numbers?

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** the electron is a wave, $\lambda=\dfrac h{mv}$.<br>
**The next question:** where does the $n$ come from?

🎬 Left the wave closes after one round and swings for ever. Right it does not fit and kills itself.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: The wave must close">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Standing wave on an orbit">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A wave that runs round must meet itself **in step**: $2\pi r=n\lambda$.

**Step 2.** Put in $\lambda=\dfrac h{mv}$: $mvr=\dfrac{nh}{2\pi}$: exactly Bohr's rule.

**Step 3.** So $n$ counts the waves on the orbit.

**Step 4.** Standing wave: nothing moves to and fro in the mean, so nothing radiates.

**Step 5.** The circling charge is a small magnet: $\mu=\dfrac{eL}{2m}=n\cdot9.27\times10^{-24}\ \mathrm{A\thinspace m^2}$ (Bohr magneton).

**⭐ Result.** $2\pi r=n\lambda$

**📎 Also useful.**

- $\lambda_n=n\lambda_1$ with $\lambda_1=2\pi\cdot0.0529=0.33$ nm.
- What Bohr cannot do: more electrons, brightness of lines, fine splitting. Today the circle is replaced by a cloud (orbital), but the energies of hydrogen stay right.

</details>

> 🟡 **Key idea:** Steps in nature come from waves that are locked in.

> 🟢 **Tip:** Magnetic moment and angular momentum: ratio $\dfrac e{2m}$, always.



### ✋ Your turn

De Broglie wavelength of the electron in $n=3$?

<details><summary>💡 Hint</summary>

$\dfrac{2\pi r_3}3$.

</details>

<details><summary>✅ Answer</summary>

$2\pi\cdot0.0529\cdot3=\mathbf{1.0}$ **nm**.

</details>

### 🎓 Exam level

Hydrogen, first orbit: (a) ring current? (b) Magnetic moment from $iA$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$i=\dfrac eT$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{1.6\times10^{-19}}{1.52\times10^{-16}}=\mathbf{1.05}$ **mA**.

**(b)** $1.05\times10^{-3}\cdot\pi(5.29\times10^{-11})^2=\mathbf{9.2\times10^{-24}\ A\thinspace m^2}$.

**🔍 Test.** One Bohr magneton. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [A9](./02-solved-numericals.md#a9) · [A10](./02-solved-numericals.md#a10) · [P14](./03-practice.md#p14) · [P32](./03-practice.md#p32) · [P34](./03-practice.md#p34) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** Deep inside heavy atoms the steps are thousands of eV. Their light are X-rays.

---

<a id="moseley"></a>
## 🤿 9. The light from deep inside

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** $Z^2$ in the energy.<br>
**The next question:** why does every metal have its own X-ray lines?

🎬 The voltage changes: the left end of the hill wanders, the two peaks stay.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: X-ray spectrum">

<img src="./assets/deep/depth9.webp" width="600" alt="9. X-rays and Moseley">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Fast electrons are stopped in a metal: a broad hill with a sharp end: $\lambda_{\min}=\dfrac{1240}V$ nm.

**Step 2.** Some knock an electron out of the innermost shell ($K$). Another one falls in: a sharp line.

**Step 3.** From $L$ to $K$: $K_\alpha$. From $M$ to $K$: $K_\beta$ (shorter).

**Step 4.** One inner electron is left and hides one charge: $E(K_\alpha)=\dfrac34\cdot13.6\thinspace(Z-1)^2=10.2\thinspace(Z-1)^2$ eV.

**Step 5.** **Moseley:** $\sqrt\nu$ against $Z$ is a straight line. So $Z$, not the weight, orders the elements.

**⭐ Result.** $E(K_\alpha)=10.2\thinspace(Z-1)^2$ eV

**📎 Also useful.**

- $L_\alpha$: $\sqrt\nu\propto(Z-7.4)$.
- More heating current: more electrons, brighter. More voltage: harder rays.
- Two metals: $\dfrac{\lambda_1}{\lambda_2}=\dfrac{(Z_2-1)^2}{(Z_1-1)^2}$.

</details>

> 🟡 **Key idea:** Hill: from the voltage. Peaks: from the metal.

> 🟢 **Tip:** Copper ($Z=29$): $28^2\cdot10.2=8$ keV, $0.155$ nm.

> 🔴 **Careful:** Voltage moves $\lambda_{\min}$, not the peaks. But it must be large enough to make them at all.



### ✋ Your turn

An X-ray tube runs on $31$ kV. Shortest wave?

<details><summary>💡 Hint</summary>

$1240\div$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.04}$ **nm**.

</details>

### 🎓 Exam level

The $K_\alpha$ line of molybdenum ($Z=42$) has $0.071$ nm. Which element sends $K_\alpha$ with $0.154$ nm?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\lambda(Z-1)^2$ constant.

</details>

<details><summary>✅ <b>Solution</b></summary>

$(Z-1)^2=\dfrac{0.071}{0.154}\cdot41^2=775$: $Z-1=27.8$: $Z=\mathbf{29}$: copper.

**🔍 Test.** $10.2\cdot28^2=8.0$ keV: $0.155$ nm. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M15](./02-solved-numericals.md#m15) · [A8](./02-solved-numericals.md#a8) · [P15](./03-practice.md#p15) · [P24](./03-practice.md#p24) · [P27](./03-practice.md#p27) · [P36](./03-practice.md#p36) · [P37](./03-practice.md#p37) · [P38](./03-practice.md#p38) · [JA2](./06-iit-jee.md#ja2)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| A tiny nucleus | 1 | Alphas that come back show where the charge sits. |
| A ladder | 2, 3, 4, 5, 6, 7, 9 | $E=-13.6\frac{Z^2}{n^2}$ eV: light is the difference of two rungs. |
| Waves make steps | 8 | Only whole waves fit on the orbit. |

### 🏁 The last dive

Cold hydrogen is hit by electrons of $12.9$ eV. (a) Up to which $n$? How many lines? (b) Shortest and longest wavelength among them? (c) $K$, $U$, radius and speed of the atomic electron in the highest state? (d) How many waves lie on its orbit? (e) Can the photon from $4\to1$ free electrons from a metal with $\phi=4.75$ eV? Stopping voltage? (f) Which jump of He$^+$ gives the same photon as $4\to1$ of hydrogen?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Ladder (depths 4, 6).
2. Brackets (depth 5).
3. Proportions and $K=-E$ (depths 2, 3).
4. $n$ (depth 8).
5. Photoelectric effect (last chapter).
6. $\dfrac nZ$ (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $12.75\lt12.9\lt13.06$: $n=\mathbf4$, $\mathbf6$ lines.

**(b)** $4\to1$: $\mathbf{97.3}$ **nm**; $4\to3$: $0.66$ eV: $\mathbf{1876}$ **nm**.

**(c)** $0.85$ eV, $-1.7$ eV, $0.0529\cdot16=\mathbf{0.85}$ **nm**, $\dfrac{2.19\times10^6}4=\mathbf{5.5\times10^5}$ **m/s**.

**(d)** $\mathbf4$.

**(e)** Yes: $12.75-4.75=8$ eV: $\mathbf8$ **V**.

**(f)** $\mathbf{8\to2}$.

**🔍 Does it make sense?** (f) $54.4\left(\dfrac14-\dfrac1{64}\right)=12.75$ eV ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The firework factory](https://namansinghpatel.github.io/JEE-Forge/play/atoms.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Which $n$?** First excited state is $2$, second line of Balmer is $4\to2$.
- **$Z$.** Squared in energy, once in speed, below in radius?
- **Band.** Lyman UV, Balmer visible, Paschen infrared?
- **Photon or electron?** Exact fit or part?
- **Sum.** $E=K+U$, $E$ negative?

</details>

> 🟢 **Tip:** Draw the ladder with the numbers at the edge of your paper as soon as you see the word hydrogen.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $Z^2$ in the energy, $Z$ in the speed, $\frac1Z$ in the radius.
> - [ ] First **excited** state: $n=2$.
> - [ ] Second line of Balmer: $4\to2$.
> - [ ] Sample or one atom: $\frac{n(n-1)}2$ or $n-1$.
> - [ ] Photon $11$ eV: not absorbed. Electron $11$ eV: gives $10.2$.
> - [ ] Balmer limit $365$ nm is already ultraviolet.
> - [ ] $K$ is positive; $K$ becomes smaller for larger $n$.
> - [ ] X-rays: voltage moves $\lambda_{min}$, not the peaks.
> - [ ] $K_\alpha$: $Z-1$; energy $\frac34\cdot13.6$.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
