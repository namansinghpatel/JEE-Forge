# Structure of Atom — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> Handy numbers: photon energy $E=\dfrac{1240}{\lambda\text{ in nm}}$ eV, hydrogen $-13.6$ eV and $0.529$ Å for $n=1$.

> 🎮 **Play the chapter:** [The city of light](https://namansinghpatel.github.io/JEE-Forge/play/structure-of-atom.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [The empty atom](#the-empty-atom)
2. [Light comes in packets](#5-photoelectric)
3. [Steps, not a ramp](#1-bohr-derivation)
4. [The fingerprint](#3-counting-lines)
5. [The electron is a wave](#4-photon-or-particle)
6. [Why atoms do not collapse](#6-uncertainty)
7. [The shape of the cloud](#7-graphs)
8. [Moving in, moving out](#8-the-4s-and-3d-puzzle)
9. [Reading starlight](#9-astronomy)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="the-empty-atom"></a>
## 🤿 1. The empty atom

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** matter is made of atoms.<br>
**The next question:** what is inside?

🎬 Helium nuclei fly through a gold atom. Only the one that comes very near is thrown back.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Most fly through, one comes back">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Nucleus and electrons">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Rutherford shot helium nuclei at a thin gold foil. Nearly all went straight through: the atom is **almost empty**.

**Step 2.** About one in ten thousand came back. So plus charge and mass sit in a tiny **nucleus**.

**Step 3.** Nucleus: $10^{-15}$ m. Atom: $10^{-10}$ m. A fly in a large stadium.

**Step 4.** **$Z$**: number of protons. It decides which element it is. **$A$**: protons and neutrons.

**Step 5.** Neutrons $=A-Z$. Electrons $=Z-$ charge.

**⭐ Result.** neutrons $=A-Z\qquad$ electrons $=Z-$ charge

**📎 Also useful.**

- **Isotopes:** same $Z$. **Isobars:** same $A$. **Isotones:** same number of neutrons. **Isoelectronic:** same number of electrons.
- Radius of a nucleus: $1.2\cdot A^{1/3}\cdot10^{-15}$ m. So all nuclei have the same density.
- **The riddle:** an electron on a circle should radiate and fall into the nucleus within $10^{-11}$ s. It does not. The next depths explain why.

</details>

> 🟡 **Key idea:** $Z$ names the element. Neutrons and electrons may change, the element stays.

> 🟢 **Tip:** Isoelectronic row with $10$ electrons: $\mathrm{N^{3-},O^{2-},F^-,Ne,Na^+,Mg^{2+},Al^{3+}}$.

> 🔴 **Careful:** Negative ion: **more** electrons than protons.



### ✋ Your turn

How many protons, neutrons and electrons has $^{32}_{16}\mathrm{S}^{2-}$?

<details><summary>💡 Hint</summary>

Charge $-2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{16,\ 16,\ 18}$.

</details>

### 🎓 Exam level

An ion with the mass number $56$ has the charge $+3$ and $30.4\thinspace\%$ more neutrons than electrons. Which ion is it?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Let $x$ be the electrons.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** Protons $x+3$, neutrons $1.304x$.

**Step 2.** $x+3+1.304x=56$: $x=23$.

**Step 3.** $26$ protons: $\mathbf{^{56}_{26}Fe^{3+}}$.

**🔍 Test.** $30$ neutrons, $30/23=1.304$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [M14](./02-solved-numericals.md#m14) · [P1](./03-practice.md#p1) · [P12](./03-practice.md#p12) · [P26](./03-practice.md#p26)

⬇️ **Why go deeper?** The key to the riddle is light. Light itself behaves strangely.

---

<a id="5-photoelectric"></a>
## 🤿 2. Light comes in packets

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** light is a wave.<br>
**The next question:** why does weak blue light free electrons from a metal, but strong red light never does?

🎬 Red packets are too small. Each blue packet frees one electron, and the change is its speed.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: One photon, one electron">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Photoelectric effect">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Think of a machine that takes **one** coin of at least ₹10. A thousand ₹5 coins do not start it. One ₹20 coin does, and gives change.

**Step 2.** Light comes in packets, **photons**: $E=h\nu=\dfrac{hc}\lambda=\dfrac{1240}{\lambda\text{ (nm)}}$ eV.

**Step 3.** Price: the work function $W_0$ of the metal.

**Step 4.** Change: $K=h\nu-W_0$, the energy of the electron.

**Step 5.** More light means more coins: **more** electrons, not faster ones.

**⭐ Result.** $$h\nu=W_0+\frac12mv^2\qquad E=\frac{1240}\lambda\ \mathrm{eV}$$

**📎 Also useful.**

**What waves could not explain:**

1. There is a threshold frequency, $\nu_0=\frac{W_0}h$.
2. Electrons come out **at once**, even in weak light.
3. Their energy does not depend on the brightness.

- Two wavelengths, one metal: write $\frac{1240}{\lambda}-W_0=K$ twice and subtract. $W_0$ disappears.
- Graph of $K$ against $\nu$: a line with the steepness $h$.
- One mole of photons: $\frac{0.1196}{\lambda\text{ (m)}}$ J.

</details>

> 🟡 **Key idea:** One photon, one electron. Photons do not work together here.

> 🟢 **Tip:** Visible light: $400$ nm is $3.1$ eV, $700$ nm is $1.8$ eV.

> 🔴 **Careful:** For a speed change eV into joule first: $\times1.6\cdot10^{-19}$.



### ✋ Your turn

Light of $400$ nm falls on a metal with $2.1$ eV. Energy of the electrons?

<details><summary>💡 Hint</summary>

$\frac{1240}{400}$.

</details>

<details><summary>✅ Answer</summary>

$3.1-2.1=\mathbf{1.0}$ **eV**.

</details>

### 🎓 Exam level

Light of $248$ nm gives the electrons of a metal twice as much energy as light of $310$ nm. Find the work function and the longest wavelength that still works.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$5.0$ eV and $4.0$ eV.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $5-W=2(4-W)$: $W=\mathbf3$ **eV**.

**Step 2.** $\lambda_0=\dfrac{1240}3=\mathbf{413}$ **nm**.

**🔍 Test.** Energies $2$ and $1$ eV. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [A1](./02-solved-numericals.md#a1) · [A2](./02-solved-numericals.md#a2) · [A12](./02-solved-numericals.md#a12) · [P2](./03-practice.md#p2) · [P3](./03-practice.md#p3) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P37](./03-practice.md#p37) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** Packets also leave the atom. But only very special ones. Why?

---

<a id="1-bohr-derivation"></a>
## 🤿 3. Steps, not a ramp

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** photons and the riddle of the atom.<br>
**The next question:** why does hydrogen send only certain colours?

🎬 The electron circles in the second orbit, jumps to the first, and a packet of 10.2 eV flies away.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: A jump down makes light">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Bohr atom">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Bohr:** only some circles are allowed. On them the electron does not radiate. Light comes only from **jumps**.

**Step 2.** Electric pull keeps it on the circle: $mv^2=\dfrac{kZe^2}r$.

**Step 3.** Allowed are $mvr=\dfrac{nh}{2\pi}$. Both together: $r=\dfrac{n^2h^2}{4\pi^2mkZe^2}$.

**Step 4.** Energy: $K=\dfrac{kZe^2}{2r}$, $U=-\dfrac{kZe^2}r$, sum $E=-\dfrac{kZe^2}{2r}$.

**Step 5.** So $E\propto-\dfrac{Z^2}{n^2}$: a ladder whose steps get smaller towards the top.

**⭐ Result.** $$E_n=-13.6\frac{Z^2}{n^2}\ \mathrm{eV}\qquad r_n=0.529\frac{n^2}Z\ \text{Å}$$

**📎 Also useful.**

**Scale from hydrogen, do not recalculate:**

| Hydrogen, $n=1$ | Multiply by |
|---|---|
| $E=-13.6$ eV | $\frac{Z^2}{n^2}$ |
| $r=0.529$ Å | $\frac{n^2}Z$ |
| $v=2.18\cdot10^6$ m/s | $\frac Zn$ |

- $13.6$ eV $=2.18\cdot10^{-18}$ J per atom $=1312$ kJ per mole.
- $U=-2K$, $E=-K$. This needs only the circle and the electric force.
- The mass stands in the formulas: a muon, $207$ times heavier, circles $207$ times closer.

</details>

> 🟡 **Key idea:** If $\frac Zn$ is equal for two ions, their energies and speeds are equal.

> 🟢 **Tip:** Tearing off the electron from $n$ costs $+13.6\frac{Z^2}{n^2}$ eV.

> 🔴 **Careful:** Only for **one** electron: H, $\mathrm{He^+}$, $\mathrm{Li^{2+}}$. And $Z^2$ for the energy, not $Z$.



### ✋ Your turn

Energy of $\mathrm{He^+}$ in the ground state?

<details><summary>💡 Hint</summary>

$Z=2$.

</details>

<details><summary>✅ Answer</summary>

$-13.6\cdot4=\mathbf{-54.4}$ **eV**.

</details>

### 🎓 Exam level

Compare $\mathrm{Li^{2+}}$ with $n=3$ and hydrogen with $n=1$: energy, speed, radius, time for one round.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\frac Zn$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Energy** $\times\dfrac99$: **equal**. **Speed** $\times\dfrac33$: **equal**. **Radius** $\times\dfrac93$: $\mathbf3$ **times**.

**Time** $\dfrac{2\pi r}v$: $\mathbf3$ **times**.

**🔍 Test.** General rule $T\propto\frac{n^3}{Z^2}=\frac{27}9=3$. Right.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B6](./02-solved-numericals.md#b6) · [M6](./02-solved-numericals.md#m6) · [M11](./02-solved-numericals.md#m11) · [A5](./02-solved-numericals.md#a5) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P14](./03-practice.md#p14) · [P27](./03-practice.md#p27) · [P33](./03-practice.md#p33) · [P38](./03-practice.md#p38) · [JM5](./06-iit-jee.md#jm5) · [JA1](./06-iit-jee.md#ja1) · [JA4](./06-iit-jee.md#ja4)

⬇️ **Why go deeper?** A jump gives a photon. Many atoms, many jumps: the fingerprint of an element.

---

<a id="3-counting-lines"></a>
## 🤿 4. The fingerprint

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $E_n=-13.6\frac{Z^2}{n^2}$ eV.<br>
**The next question:** which lines appear, and how many?

<img src="./assets/deep/depth4.webp" width="600" alt="4. Spectral lines">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Photon $=$ difference of two steps: $\Delta E=13.6Z^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ eV.

**Step 2.** In wavelengths: $\dfrac1\lambda=RZ^2\left(\dfrac1{n_1^2}-\dfrac1{n_2^2}\right)$ with $\dfrac1R=91.2$ nm.

**Step 3.** Landing on $1$: **Lyman**, ultraviolet. On $2$: **Balmer**, visible. On $3$: **Paschen**, infrared.

**Step 4.** Smallest jump: longest wavelength, the **first line**. From infinity: shortest, the **limit**.

**Step 5.** Many atoms falling from $n$ to $1$: every pair of steps occurs: $\dfrac{n(n-1)}2$ lines.

**⭐ Result.** $$\frac1\lambda=RZ^2\left(\frac1{n_1^2}-\frac1{n_2^2}\right)$$

**📎 Also useful.**

| Question | Answer |
|---|---|
| many atoms, $n\to1$ | $\frac{n(n-1)}2$ |
| many atoms, $n_2\to n_1$ and all between | $\frac{(n_2-n_1)(n_2-n_1+1)}2$ |
| **one** atom, most photons | $n-1$ |
| **one** atom, fewest photons | $1$ |
| Lyman lines from $n$ | $n-1$ |
| Balmer lines from $n$ | $n-2$ |

- **Same line from another ion:** multiply both $n$ by $Z$. H $2\to1$ is $\mathrm{He^+}$ $4\to2$.
- Going up, an atom takes only a photon that fits **exactly**. A hitting electron may give any part of its energy.

</details>

> 🟡 **Key idea:** Each element has its own ladder, so its own colours. That is how we know what is in a star.

> 🟢 **Tip:** Limit of a series: $\lambda=91.2\cdot\frac{n_1^2}{Z^2}$ nm.

> 🔴 **Careful:** First line of the Balmer series is $3\to2$, not $2\to1$. The second is $4\to2$.



### ✋ Your turn

Many hydrogen atoms are in $n=5$. How many lines at most, and how many of them in the Balmer series?

<details><summary>💡 Hint</summary>

Pairs.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{10}$, and $\mathbf3$.

</details>

### 🎓 Exam level

Hydrogen in the ground state takes light of $12.75$ eV. How many lines does it send out? Find the longest and the shortest wavelength.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Which step is reached?

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $-13.6+12.75=-0.85=-\dfrac{13.6}{16}$: $n=4$. So $\mathbf6$ lines.

**Step 2.** Longest $4\to3$: $1.51-0.85=0.66$ eV: $\mathbf{1876}$ **nm**.

**Step 3.** Shortest $4\to1$: $\dfrac{1240}{12.75}=\mathbf{97.3}$ **nm**.

**🔍 Test.** One infrared, one ultraviolet, as in the picture. Right.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3) · [B7](./02-solved-numericals.md#b7) · [B8](./02-solved-numericals.md#b8) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M5](./02-solved-numericals.md#m5) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A11](./02-solved-numericals.md#a11) · [P6](./03-practice.md#p6) · [P16](./03-practice.md#p16) · [P18](./03-practice.md#p18) · [P19](./03-practice.md#p19) · [P28](./03-practice.md#p28) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P34](./03-practice.md#p34) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JM4](./06-iit-jee.md#jm4) · [JA2](./06-iit-jee.md#ja2) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Bohr only ordered that $mvr=\frac{nh}{2\pi}$. Why should the electron obey?

---

<a id="4-photon-or-particle"></a>
## 🤿 5. The electron is a wave

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** light is wave and packet.<br>
**The next question:** are electrons also both?

🎬 Left the wave closes in itself and can stay. Right it does not fit and destroys itself.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Only whole waves fit">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Matter waves">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **De Broglie:** everything that moves has a wavelength, $\lambda=\dfrac h{mv}$.

**Step 2.** On a circle the wave must close: $2\pi r=n\lambda$. Put $\lambda$ in: $mvr=\dfrac{nh}{2\pi}$. **That is Bohr's rule!**

**Step 3.** So on the $n$th circle there are exactly $n$ waves.

**Step 4.** Electrons after a voltage $V$: $K=eV$, and $\lambda=\dfrac h{\sqrt{2mK}}=\dfrac{12.27}{\sqrt V}$ Å.

**Step 5.** A flying ball has $\lambda\approx10^{-34}$ m. Nobody will ever notice.

**⭐ Result.** $$\lambda=\frac h{mv}=\frac h{\sqrt{2mK}}\qquad\lambda=\frac{12.27}{\sqrt V}\ \text{Å (electron)}$$

**📎 Also useful.**

| | Photon | Electron, other particles |
|---|---|---|
| energy | $E=\frac{hc}\lambda$ | $K=\frac{h^2}{2m\lambda^2}$ |
| momentum | $p=\frac h\lambda$ | $p=\frac h\lambda$ |
| speed | always $c$ | less than $c$ |
| shortcut | $\frac{1240}{\lambda\text{ (nm)}}$ eV | $V=\left(\frac{12.27}{\lambda\text{ (Å)}}\right)^2$ volt |

**Only** $p=\frac h\lambda$ **is common to both.**

- At $1$ nm: photon $1240$ eV, electron $1.5$ eV. This is why electron microscopes see such small things.
- In hydrogen: $\lambda=2\pi a_0n$.

</details>

> 🟡 **Key idea:** The steps of the atom are like the tones of a string: only waves that fit can stay.

> 🟢 **Tip:** Same kinetic energy: $\lambda\propto\frac1{\sqrt m}$. Same speed: $\propto\frac1m$. Same voltage: $\propto\frac1{\sqrt{mq}}$.

> 🔴 **Careful:** Never use $\frac{hc}\lambda$ for an electron.



### ✋ Your turn

Through which voltage must electrons run to get $1$ Å?

<details><summary>💡 Hint</summary>

$12.27^2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{150}$ **V**.

</details>

### 🎓 Exam level

Find the wavelength of the electron in hydrogen with $n=3$, once from the circle and once from the speed.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$r=9a_0$, $v=\frac{v_1}3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Circle.** $\dfrac{2\pi\cdot9\cdot0.529}3=\mathbf{9.97}$ **Å**.

**Speed.** $\dfrac{6.63\cdot10^{-34}}{9.11\cdot10^{-31}\cdot7.27\cdot10^5}=\mathbf{1.0\cdot10^{-9}}$ **m**.

**🔍 Test.** Both ways the same. Right.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9) · [M4](./02-solved-numericals.md#m4) · [M7](./02-solved-numericals.md#m7) · [A13](./02-solved-numericals.md#a13) · [P11](./03-practice.md#p11) · [P20](./03-practice.md#p20) · [P21](./03-practice.md#p21) · [P36](./03-practice.md#p36) · [P39](./03-practice.md#p39) · [JM10](./06-iit-jee.md#jm10) · [JA3](./06-iit-jee.md#ja3)

⬇️ **Why go deeper?** But a wave is not at one point. So where is the electron?

---

<a id="6-uncertainty"></a>
## 🤿 6. Why atoms do not collapse

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** the electron is a wave.<br>
**The next question:** why does it not simply fall into the nucleus?

🎬 The dot looks for the lowest point of the green curve. There is the size of the atom.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Nature makes a deal">

<img src="./assets/deep/depth6.webp" width="600" alt="6. Uncertainty">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A short wave packet needs many wavelengths, so many speeds. A clear speed needs a long wave.

**Step 2.** **Heisenberg:** $\Delta x\cdot\Delta p\ge\dfrac h{4\pi}$. This is not a fault of our instruments.

**Step 3.** Squeeze the electron into a small space: its momentum **must** become large. Squeezing costs energy, $\propto\dfrac1{r^2}$.

**Step 4.** The pull of the nucleus gives energy, but only $\propto\dfrac1r$.

**Step 5.** So there is a best size: $0.53$ Å. Smaller would be too expensive.

**⭐ Result.** $$\Delta x\cdot m\Delta v\ge\frac h{4\pi}=5.3\cdot10^{-35}\ \mathrm{J\ s}$$

**📎 Also useful.**

- In the nucleus $\Delta x\approx10^{-15}$ m, so $\Delta p\ge5\cdot10^{-20}$ kg m/s: about $100$ million eV. No electric pull in an atom could hold such an electron.
- So electrons cannot live inside the nucleus. Those from $\beta$ decay are made at the moment of the decay.
- Bohr's exact circles are therefore wrong: place and speed would both be known. But his energies for hydrogen are right.

</details>

> 🟡 **Key idea:** Atoms have their size because a small cage makes the electron fast.

> 🟢 **Tip:** For an electron: $\Delta v\ge\frac{5.8\cdot10^{-5}}{\Delta x}$ in SI units.

> 🔴 **Careful:** $4\pi$, not $2\pi$. And $\Delta p=m\Delta v$: do not forget the mass.



### ✋ Your turn

The place of an electron is known to $1$ Å. How uncertain is its speed at least?

<details><summary>💡 Hint</summary>

$\frac{5.8\cdot10^{-5}}{10^{-10}}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{5.8\cdot10^5}$ **m/s**.

</details>

### 🎓 Exam level

For hydrogen the energy (in eV, $r$ in Å) is about $E(r)=\dfrac{3.81}{r^2}-\dfrac{14.4}r$: motion and pull. Find the best size and the energy.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Derivative zero.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $-\dfrac{7.62}{r^3}+\dfrac{14.4}{r^2}=0$: $r=\mathbf{0.529}$ **Å**.

**Step 2.** $13.6-27.2=\mathbf{-13.6}$ **eV**.

**🔍 Test.** Exactly Bohr's values, without any circle. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [M15](./02-solved-numericals.md#m15) · [P22](./03-practice.md#p22)

⬇️ **Why go deeper?** No circles then, but clouds. What do they look like?

---

<a id="7-graphs"></a>
## 🤿 7. The shape of the cloud

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** we can only say how likely a place is.<br>
**The next question:** how do you describe such a cloud?

<img src="./assets/deep/depth7.webp" width="600" alt="7. Orbitals and nodes">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Schrödinger's equation gives waves in three dimensions, the **orbitals**. Each has an address of three numbers.

**Step 2.** **$n$**: size and energy. **$l$** from $0$ to $n-1$: shape (s ball, p dumb-bell, d clover leaf). **$m_l$** from $-l$ to $+l$: direction.

**Step 3.** **$m_s=\pm\dfrac12$**: spin of the electron. Two per orbital.

**Step 4.** Subshell: $2l+1$ orbitals. Shell: $n^2$ orbitals, $2n^2$ electrons.

**Step 5.** Zeros (nodes): $l$ flat ones, $n-l-1$ ball-shaped ones. Together $n-1$.

**⭐ Result.** radial nodes $n-l-1\qquad$ angular $l\qquad$ total $n-1$

**📎 Also useful.**

**Reading the shell graph** $4\pi r^2\psi^2$:

1. Touches zero between start and end: $n-l-1$ times.
2. Peaks: $n-l$.
3. You need one more fact ($l$ from the shape, or $n$ from the size).

| Graph shows | Could be |
|---|---|
| $1$ peak | $1s$, $2p$, $3d$, $4f$ |
| $2$ peaks | $2s$, $3p$, $4d$ |
| $3$ peaks | $3s$, $4p$, $5d$ |

- **Graph of** $\psi$: each crossing of the axis is a radial node. Starts high: an s orbital. Starts at zero: $l\ge1$.
- Angular momentum: $\sqrt{l(l+1)}\frac h{2\pi}$. Zero for s!

</details>

> 🟡 **Key idea:** An orbital is a place to live, not a path.

> 🟢 **Tip:** Letters for $l$: s p d f $=0,1,2,3$.

> 🔴 **Careful:** $\psi^2$ is largest **at** the nucleus for $1s$. The most likely **distance** is $a_0$. Both are true: a thin shell near $r=0$ has almost no volume.



### ✋ Your turn

How many radial and angular nodes has $4d$?

<details><summary>💡 Hint</summary>

$l=2$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ and $\mathbf2$.

</details>

### 🎓 Exam level

$1s$: $\psi\propto e^{-r/a_0}$. At which distance is the electron most often? $2s$: $\psi\propto\left(2-\dfrac r{a_0}\right)e^{-r/2a_0}$. Where is the node?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Most often: $r^2\psi^2$ has its maximum.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$1s$.** $\dfrac d{dr}\left(r^2e^{-2r/a_0}\right)=0$: $2r=\dfrac{2r^2}{a_0}$: $r=\mathbf{a_0}$.

**$2s$.** The bracket is zero at $r=\mathbf{2a_0}$.

**🔍 Test.** $a_0$ is just Bohr's first radius. And $2s$ has $2-0-1=1$ radial node. Right.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11) · [B12](./02-solved-numericals.md#b12) · [B13](./02-solved-numericals.md#b13) · [M8](./02-solved-numericals.md#m8) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A8](./02-solved-numericals.md#a8) · [A10](./02-solved-numericals.md#a10) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P9](./03-practice.md#p9) · [P13](./03-practice.md#p13) · [P24](./03-practice.md#p24) · [P35](./03-practice.md#p35) · [P45](./03-practice.md#p45) · [JM2](./06-iit-jee.md#jm2) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM9](./06-iit-jee.md#jm9) · [JA5](./06-iit-jee.md#ja5) · [JA6](./06-iit-jee.md#ja6) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** One electron is solved. How do $26$ electrons share the addresses?

---

<a id="8-the-4s-and-3d-puzzle"></a>
## 🤿 8. Moving in, moving out

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** orbitals and their addresses.<br>
**The next question:** who lives where? And why is $4s$ filled first and also emptied first?

<img src="./assets/deep/depth8.webp" width="600" alt="8. Electron configuration">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Lowest energy first.** Order by $n+l$; if equal, the smaller $n$: 1s 2s 2p 3s 3p 4s 3d 4p 5s 4d …

**Step 2.** **Pauli:** no two electrons with the same four numbers. So two per orbital, with opposite spin.

**Step 3.** **Hund:** equal orbitals are first taken one by one, with equal spin. Like passengers in a bus.

**Step 4.** Half full and full subshells are extra stable: Cr $3d^54s^1$, Cu $3d^{10}4s^1$.

**Step 5.** **Ions** of the d metals: first the electrons with the largest $n$ go, so $4s$.

**⭐ Result.** atoms: $n+l$ rule $\qquad$ ions: largest $n$ leaves first

**📎 Also useful.**

**The puzzle explained:**

- In K and Ca $4s$ lies below $3d$. The electrons go to $4s$.
- From Sc on, the growing nuclear charge pulls $3d$ down. In these atoms $3d$ lies **below** $4s$.
- Still two electrons stay in $4s$, because the small $3d$ orbitals are crowded and electrons there repel each other strongly.
- On ionising, the electron that is easiest to remove is the outer, higher one: $4s$.

$\mathrm{Ti^{2+}}$ is $3d^2$, $\mathrm{Ni^{2+}}$ $3d^8$, $\mathrm{Zn^{2+}}$ $3d^{10}$.

- **Magnetic moment** with $x$ lonely electrons: $\mu=\sqrt{x(x+2)}$: $1.73,\ 2.83,\ 3.87,\ 4.90,\ 5.92$.
- **Exchange pairs** of equal spin: $d^4$: $6$, $d^5$: $10$. That is why half full is good.

</details>

> 🟡 **Key idea:** For writing atoms use $n+l$. For ions take away the highest $n$ first. You never need more in the exam.

> 🟢 **Tip:** Hydrogen has no such problem: with one electron the energy depends only on $n$, so $2s=2p$.

> 🔴 **Careful:** Cr and Cu: count lonely electrons from the **real** configuration.



### ✋ Your turn

How many lonely electrons has a Cr atom?

<details><summary>💡 Hint</summary>

$3d^54s^1$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf6$.

</details>

### 🎓 Exam level

An ion $\mathrm{M^{2+}}$ of the first d row has the magnetic moment $3.87$. Which metals are possible?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$x=3$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**Step 1.** $\sqrt{3\cdot5}=3.87$: three lonely electrons.

**Step 2.** $3d^3$ or $3d^7$.

**Step 3.** $Z=18+2+3=23$ or $18+2+7=27$: $\mathbf{V^{2+}}$ or $\mathbf{Co^{2+}}$.

**🔍 Test.** $d^7$: two pairs and three alone. Right.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [M12](./02-solved-numericals.md#m12) · [M13](./02-solved-numericals.md#m13) · [A9](./02-solved-numericals.md#a9) · [P10](./03-practice.md#p10) · [P23](./03-practice.md#p23) · [P25](./03-practice.md#p25) · [P29](./03-practice.md#p29) · [P30](./03-practice.md#p30) · [P40](./03-practice.md#p40) · [P41](./03-practice.md#p41) · [JM3](./06-iit-jee.md#jm3) · [JM6](./06-iit-jee.md#jm6) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** With this fingerprint people read the stars.

---

<a id="9-astronomy"></a>
## 🤿 9. Reading starlight

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** each element has its own lines.<br>
**The next question:** what does light tell us about places nobody can visit?

🎬 The lower spectrum comes from a galaxy. The whole pattern moves to the red.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: The same lines, moved to the red">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Spectra of stars">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** The cool outer gas of a star takes out exactly the colours that it could send: **dark lines**.

**Step 2.** Pattern: which atoms are there. So helium was found in the Sun ($1868$) before it was found on Earth.

**Step 3.** Lines moved to longer waves: the source flies away, $\dfrac{\Delta\lambda}\lambda\approx\dfrac vc$.

**Step 4.** Nearly all galaxies are red-shifted: **the universe expands**.

**⭐ Result.** $$\frac{\Delta\lambda}\lambda\approx\frac vc$$

**📎 Also useful.**

| We see | We learn |
|---|---|
| dark lines in the rainbow of a star | which atoms are in its outer layers |
| lines at **longer** wavelength (red) | the source moves away |
| lines at **shorter** wavelength (blue) | it comes nearer |
| strength of the hydrogen lines | the temperature |

- *Helios* is the Greek word for the Sun.
- Balmer lines are strongest in stars of about $10\thinspace000$ K. In cooler stars too few atoms are in $n=2$. In hotter ones most hydrogen is ionised.

</details>

> 🟡 **Key idea:** All we know about what stars are made of comes from this chapter.

> 🔵 **Note:** Balmer lines need atoms that are already in $n=2$. So they work as a thermometer.



### ✋ Your turn

The red hydrogen line ($656$ nm) of a galaxy is found at $722$ nm. How fast does it fly away?

<details><summary>💡 Hint</summary>

$\frac{66}{656}$.

</details>

<details><summary>✅ Answer</summary>

$10\thinspace\%$ of $c$: about $\mathbf{30\thinspace000}$ **km/s**.

</details>

### 🎓 Exam level

In a hot star lines were found almost exactly where hydrogen has its Balmer lines, but with one more between each two. Bohr said: this is $\mathrm{He^+}$, falling to $n=4$. Check it for $6\to4$ and $7\to4$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\frac1\lambda=4R\left(\frac1{16}-\frac1{n^2}\right)$, $\frac1R=91.2$ nm.

</details>

<details><summary>✅ <b>Solution</b></summary>

**$6\to4$:** $4\left(\dfrac1{16}-\dfrac1{36}\right)=\dfrac14-\dfrac19$, like H $3\to2$: $\mathbf{656}$ **nm**.

**$7\to4$:** $\dfrac14-\dfrac4{49}=0.168$: $\mathbf{542}$ **nm**, between the hydrogen lines at $656$ and $486$.

**🔍 Test.** Even numbers fall on hydrogen lines, odd numbers between them. Right.

</details>

🎯 **More of this kind:** [A14](./02-solved-numericals.md#a14) · [A15](./02-solved-numericals.md#a15) · [P42](./03-practice.md#p42)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Packets and steps | 1, 2, 3, 4, 9 | Light is the difference of two steps. |
| Waves | 5, 6 | Only waves that fit can stay, and small cages make fast electrons. |
| Addresses | 7, 8 | Three numbers for the room, a fourth for the guest, lowest energy first. |

### 🏁 The last dive

A $\mathrm{He^+}$ ion falls from $n=2$ to $n=1$. Its photon hits a hydrogen atom in the ground state and frees the electron. Find the energy and wavelength of the photon, the energy and speed of the electron, and its de Broglie wavelength.

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Steps of $\mathrm{He^+}$: $Z=2$ (depths 3, 4).
2. Price of hydrogen $13.6$ eV, the rest is change (depth 2).
3. Speed in SI, wavelength with $12.27$ (depth 5).

</details>

<details><summary>✅ <b>Solution</b></summary>

**Photon (depths 3, 4).** $54.4\left(1-\dfrac14\right)=\mathbf{40.8}$ **eV**, $\lambda=\dfrac{1240}{40.8}=\mathbf{30.4}$ **nm**.

**Electron (depth 2).** $40.8-13.6=\mathbf{27.2}$ **eV**. $v=\sqrt{\dfrac{2\cdot27.2\cdot1.6\cdot10^{-19}}{9.11\cdot10^{-31}}}=\mathbf{3.1\cdot10^6}$ **m/s**.

**Wave (depth 5).** $\dfrac{12.27}{\sqrt{27.2}}=\mathbf{2.35}$ **Å**.

**🔍 Does it make sense?** $30.4$ nm is the strongest line that satellites use to photograph the hot outer gas of the Sun. ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The city of light](https://namansinghpatel.github.io/JEE-Forge/play/structure-of-atom.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Sign.** Bound electron: energy negative. Photon: always positive.
- **Range.** Lyman is ultraviolet (below $122$ nm), Balmer lies between $365$ and $656$ nm.
- **Photon between two steps** of hydrogen: never more than $13.6$ eV.
- **Quantum numbers.** $l\lt n$, $|m_l|\le l$.
- **Electrons.** Count them: the sum must be $Z-$ charge.

</details>

> 🟢 **Tip:** Work in eV, nm and Å: $1240$, $13.6$, $0.529$, $12.27$. These four numbers answer most questions.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] **Bohr's formulas:** one-electron species only.
> - [ ] **$Z^2$** for energy, not $Z$.
> - [ ] **First line** $=$ longest wavelength. Limit $=$ shortest.
> - [ ] **One atom or many atoms?** It changes the number of lines.
> - [ ] **Work function in eV,** speed in SI: change to joule before $\frac12mv^2$.
> - [ ] **$\frac{hc}\lambda$** only for photons.
> - [ ] **$\Delta x\ \Delta p$:** $4\pi$, not $2\pi$.
> - [ ] **Radial nodes** $=n-l-1$. **Total** $=n-1$.
> - [ ] **Orbital:** three quantum numbers. Electron: four.
> - [ ] **Angular momentum:** $\frac{nh}{2\pi}$ in Bohr's orbit, $\sqrt{l(l+1)}\frac h{2\pi}$ in an orbital.
> - [ ] **Ions of d metals:** $4s$ goes first.
> - [ ] **Cr, Cu:** count lonely electrons from the **real** configuration.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
