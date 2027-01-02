# Dual Nature of Radiation and Matter — Deep Dive

> **Start at the surface and go down, one step at a time.** Every depth answers a question that the depth above left open. Nothing falls from the sky.
> At each depth: look at the picture, follow the steps, then do **✋ Your turn** on paper. Did it work? Go deeper. Did it not? Go up one depth.
> $hc=1240$ eV nm, $h=6.63\times10^{-34}$ J s, $e=1.6\times10^{-19}$ C, electron $m=9.1\times10^{-31}$ kg, proton $1.67\times10^{-27}$ kg.

> 🎮 **Play the chapter:** [The thief of electrons](https://namansinghpatel.github.io/JEE-Forge/play/dual-nature.html) joins the ideas in one story, with points and a boss. It opens in the browser, on the laptop and on the phone.

> 🖨️ **Print it in colour:** [deep-dive.pdf](./assets/deep-dive.pdf)

## 📑 The way down

<img src="./assets/deep/map.webp" width="600" alt="Map of the dive">

1. [What a wave cannot do](#what-waves-cannot)
2. [Einstein's bill](#einstein)
3. [Stop them with a voltage](#2-is-only-the-largest)
4. [Two knobs, two graphs](#1-the-same-brightness-another)
5. [Count them, feel them](#counting-photons)
6. [Everything has a wave](#5-fast-or-slow-for-a-long-wave)
7. [A wave made to measure](#3-photon-and-electron-with-the)
8. [Seen!](#4-which-angle)
9. [Locked in](#box-and-uncertainty)
10. [The bottom: everything together](#bottom)
11. [Check your answer in ten seconds](#8-checks)
12. [Exam traps checklist](#9-exam-traps)

New here? Begin with [Learn](./00-learn.md). Related: [Concepts](./01-concepts.md) · [Solved Numericals](./02-solved-numericals.md) · [Formula Sheet](./05-formula-recap.md)

---

<a id="what-waves-cannot"></a>
## 🤿 1. What a wave cannot do

🟦⬜⬜⬜⬜⬜⬜⬜⬜

**You know:** light is a wave with energy $\propto E_0^2$.<br>
**The next question:** why does weak violet light throw electrons out of a metal, but bright red light does not?

🎬 Left: a lot of red light, nothing happens. Right: little violet light, electrons at once.

<img src="./assets/deep/depth1.svg" width="600" alt="Moving picture: Red light and violet light">

<img src="./assets/deep/depth1.webp" width="600" alt="1. Photoelectric effect">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** **Colour decides:** below a threshold frequency $\nu_0$ nothing comes out, however bright the light is.

**Step 2.** **At once:** under $10^{-9}$ s, even in very weak light.

**Step 3.** **Brighter light:** more electrons, but not faster ones.

**Step 4.** A wave would spread its energy over all atoms. In weak light it would need hours to collect enough.

**Step 5.** Einstein 1905: light comes in portions, the **photons**. One photon, one electron.

**⭐ Result.** one photon gives its whole energy $h\nu$ to one electron

**📎 Also useful.**

- Millikan wanted to prove Einstein wrong. After ten years of work he had proved him right.
- Energy of a photon in eV: $\dfrac{1240}{\lambda\text{ in nm}}$.
- Other ways out of a metal: heat (glowing wire), strong field.

</details>

> 🟡 **Key idea:** It is not the amount of light that counts, but the size of each portion.

> 🟢 **Tip:** Think of a machine that takes only 5-rupee coins: a bag of 1-rupee coins does not help.

> 🔴 **Careful:** Not every photon frees an electron. Most only make heat.



### ✋ Your turn

Energy of a photon with $620$ nm and with $310$ nm?

<details><summary>💡 Hint</summary>

$1240\div$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf2$ **eV** and $\mathbf4$ **eV**.

</details>

### 🎓 Exam level

Weak light: $10^{-3}\ \mathrm{W/m^2}$. An atom covers about $10^{-19}\ \mathrm{m^2}$. How long would a **wave** need to give one atom $2$ eV?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Energy $=I\cdot A\cdot t$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$t=\dfrac{3.2\times10^{-19}}{10^{-3}\cdot10^{-19}}=3200$ s: nearly $\mathbf1$ **hour**.

**🔍 Test.** The electrons come out in less than $10^{-9}$ s: the wave picture fails by more than a factor $10^{12}$. Right.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1) · [B7](./02-solved-numericals.md#b7) · [B14](./02-solved-numericals.md#b14) · [P1](./03-practice.md#p1) · [P2](./03-practice.md#p2) · [P4](./03-practice.md#p4) · [P5](./03-practice.md#p5) · [P16](./03-practice.md#p16) · [JM4](./06-iit-jee.md#jm4)

⬇️ **Why go deeper?** If each electron gets one portion: what does it do with it?

---

<a id="einstein"></a>
## 🤿 2. Einstein's bill

🟦🟦⬜⬜⬜⬜⬜⬜⬜

**You know:** photon energy $h\nu$.<br>
**The next question:** how fast are the electrons outside?

🎬 The purple bar is the photon. First the red price is paid, the green rest is motion.

<img src="./assets/deep/depth2.svg" width="600" alt="Moving picture: The energy bill">

<img src="./assets/deep/depth2.webp" width="600" alt="2. Photoelectric equation">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** To leave the metal costs at least the **work function** $\phi$.

**Step 2.** What is left is motion: $K_{\max}=h\nu-\phi$.

**Step 3.** Threshold: $h\nu_0=\phi$, $\lambda_0=\dfrac{1240}\phi$.

**Step 4.** So $K_{\max}=h(\nu-\nu_0)$.

**Step 5.** Speed: $v=\sqrt{\dfrac{2K}m}$, about $6\times10^5$ m/s for $1$ eV.

**⭐ Result.** $K_{\max}=h\nu-\phi=1240\left(\dfrac1\lambda-\dfrac1{\lambda_0}\right)$ eV

**📎 Also useful.**

- Two colours, one metal: subtract both equations, $\phi$ falls out.
- Small change of $\lambda$: $\Delta K=\dfrac{hc}{\lambda^2}\Delta\lambda$.
- Typical $\phi$: Cs $2.1$, Na $2.3$, Zn $4.3$, Pt $5.6$ eV.

</details>

> 🟡 **Key idea:** Photon in, price off, rest is motion.

> 🟢 **Tip:** Work in eV and nm all the time. Go to joule only for a speed.

> 🔴 **Careful:** Double $\nu$ gives **more** than double $K_{\max}$.



### ✋ Your turn

$400$ nm on a metal with $\phi=2.1$ eV. $K_{\max}$ and $v$?

<details><summary>💡 Hint</summary>

$3.1$ eV.

</details>

<details><summary>✅ Answer</summary>

$\mathbf1$ **eV**, $\mathbf{5.9\times10^5}$ **m/s**.

</details>

### 🎓 Exam level

With $\lambda$ the electrons have $K$, with $\dfrac\lambda2$ they have $3K$. (a) $\phi$ in units of $K$? (b) Threshold wavelength?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two bills.

</details>

<details><summary>✅ <b>Solution</b></summary>

$E-\phi=K$, $2E-\phi=3K$: $E=2K$, $\phi=\mathbf K$.

$\lambda_0=\dfrac{hc}\phi=\mathbf{2\lambda}$.

**🔍 Test.** $\dfrac E\phi=2$: the threshold photon has half the energy, so twice the wavelength. Right.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2) · [B3](./02-solved-numericals.md#b3) · [B4](./02-solved-numericals.md#b4) · [B5](./02-solved-numericals.md#b5) · [B15](./02-solved-numericals.md#b15) · [M1](./02-solved-numericals.md#m1) · [M2](./02-solved-numericals.md#m2) · [M3](./02-solved-numericals.md#m3) · [M4](./02-solved-numericals.md#m4) · [M13](./02-solved-numericals.md#m13) · [M14](./02-solved-numericals.md#m14) · [A3](./02-solved-numericals.md#a3) · [A4](./02-solved-numericals.md#a4) · [A5](./02-solved-numericals.md#a5) · [P19](./03-practice.md#p19) · [P25](./03-practice.md#p25) · [P27](./03-practice.md#p27) · [P30](./03-practice.md#p30) · [P34](./03-practice.md#p34) · [P45](./03-practice.md#p45) · [JM2](./06-iit-jee.md#jm2) · [JM6](./06-iit-jee.md#jm6) · [JM7](./06-iit-jee.md#jm7) · [JM8](./06-iit-jee.md#jm8) · [JM10](./06-iit-jee.md#jm10) · [JA1](./06-iit-jee.md#ja1)

⬇️ **Why go deeper?** How do you measure such an energy? With a voltage that stops them.

---

<a id="2-is-only-the-largest"></a>
## 🤿 3. Stop them with a voltage

🟦🟦🟦⬜⬜⬜⬜⬜⬜

**You know:** $K_{\max}$.<br>
**The next question:** why does the current fall slowly and not in one step?

🎬 The voltage against the electrons grows. First the slow ones turn back, at last even the fastest.

<img src="./assets/deep/depth3.svg" width="600" alt="Moving picture: Climbing against a voltage">

<img src="./assets/deep/depth3.webp" width="600" alt="3. Stopping potential">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** A voltage against them: to get across they must pay $eV$.

**Step 2.** At the **stopping voltage**: $eV_0=K_{\max}$.

**Step 3.** $K_{\max}$ is only the **largest** energy: $\phi$ is for the electrons that sit highest in the metal. Deeper ones need more and come out slower.

**Step 4.** So all energies from $0$ to $K_{\max}$ appear. That is why the current falls slowly from $V=0$ to $-V_0$.

**Step 5.** With a forward voltage all are collected: **saturation**.

**⭐ Result.** $eV_0=K_{\max}=h\nu-\phi$

**📎 Also useful.**

- $K_{\max}=1.5$ eV means $V_0=1.5$ V: the same number.
- A metal **ball** alone in space loses electrons until its voltage is $V_0$. Then no one leaves any more.
- Different metals as plates: the contact voltage moves the curve.

</details>

> 🟡 **Key idea:** $V_0$ tells the energy of the fastest, the saturation current tells the number.

> 🟢 **Tip:** eV divided by $e$ is volt: no calculation at all.

> 🔴 **Careful:** $eV_0=\phi$ is wrong.



### ✋ Your turn

$\phi=2$ eV, photons of $5$ eV. Stopping voltage?

<details><summary>💡 Hint</summary>

Bill.

</details>

<details><summary>✅ Answer</summary>

$\mathbf3$ **V**.

</details>

### 🎓 Exam level

A silver ball ($r=1$ cm, $\phi=4.7$ eV) hangs in a vacuum in light of $200$ nm. How many electrons does it lose?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Until its potential is $V_0$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$V_0=6.2-4.7=1.5$ V. $Q=4\pi\varepsilon_0rV=\dfrac{0.01\cdot1.5}{9\times10^9}=1.67\times10^{-12}$ C.

$N=\dfrac Qe=\mathbf{1.0\times10^7}$.

**🔍 Test.** Ten million, and yet only $1.5$ V: $e$ is tiny. Right.

</details>

🎯 **More of this kind:** [B6](./02-solved-numericals.md#b6) · [A2](./02-solved-numericals.md#a2) · [A12](./02-solved-numericals.md#a12) · [P6](./03-practice.md#p6) · [P33](./03-practice.md#p33) · [P36](./03-practice.md#p36) · [P42](./03-practice.md#p42) · [P43](./03-practice.md#p43)

⬇️ **Why go deeper?** Two knobs on the lamp: brightness and colour. What does each of them change?

---

<a id="1-the-same-brightness-another"></a>
## 🤿 4. Two knobs, two graphs

🟦🟦🟦🟦⬜⬜⬜⬜⬜

**You know:** $eV_0=h\nu-\phi$.<br>
**The next question:** how can you read Planck's constant from a straight line?

🎬 The frequency wanders. Below its threshold each metal stays at zero.

<img src="./assets/deep/depth4.svg" width="600" alt="Moving picture: Stopping voltage against frequency">

<img src="./assets/deep/depth4.webp" width="600" alt="4. Graphs of the photoelectric effect">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** $V_0=\dfrac he\nu-\dfrac\phi e$: a straight line.

**Step 2.** Slope $\dfrac he=4.14\times10^{-15}$ V s: the same for **all** metals.

**Step 3.** Cuts the $\nu$ axis at $\nu_0$, the $V_0$ axis at $-\dfrac\phi e$.

**Step 4.** **Brightness** up: more photons, larger saturation current, same $V_0$.

**Step 5.** **Frequency** up: larger $V_0$.

**⭐ Result.** slope $=\dfrac he$, same for every metal

**📎 Also useful.**

**The same brightness, another colour.** "Same intensity" can mean two things. Same **watt** per area, higher frequency: fewer photons (each one costs more), so a smaller saturation current if the yield per photon is the same. Same **number** of photons: same saturation current. School books mean the second one. Read the question.

- $K_{\max}$ against $\lambda$: a falling curve, zero at $\lambda_0$.
- Lamp moved to twice the distance: a quarter of the current, same $V_0$.

</details>

> 🟡 **Key idea:** Number of photons → current. Size of photons → stopping voltage.

> 🟢 **Tip:** Two points of the line give $h$ **and** $\phi$.

> 🔴 **Careful:** $K_{\max}$ is **not** proportional to $\nu$: the line does not go through zero.



### ✋ Your turn

The lamp moves from $1$ m to $2$ m. $V_0$ and saturation current?

<details><summary>💡 Hint</summary>

Number, size.

</details>

<details><summary>✅ Answer</summary>

$V_0$ **the same**, current $\mathbf{\dfrac14}$.

</details>

### 🎓 Exam level

Measured: $V_0=0.48$ V at $6\times10^{14}$ Hz and $1.31$ V at $8\times10^{14}$ Hz. Find $h$ and $\phi$.

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Slope, then one point.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\dfrac he=\dfrac{0.83}{2\times10^{14}}=4.15\times10^{-15}$: $h=\mathbf{6.6\times10^{-34}}$ **J s**.

$\phi=4.15\times10^{-15}\cdot6\times10^{14}-0.48=\mathbf{2.0}$ **eV**.

**🔍 Test.** Second point: $3.32-2.0=1.32$ V. Right.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13) · [M6](./02-solved-numericals.md#m6) · [M12](./02-solved-numericals.md#m12) · [P7](./03-practice.md#p7) · [P8](./03-practice.md#p8) · [P22](./03-practice.md#p22) · [P28](./03-practice.md#p28) · [JA2](./06-iit-jee.md#ja2) · [JA3](./06-iit-jee.md#ja3) · [JA9](./06-iit-jee.md#ja9)

⬇️ **Why go deeper?** How many photons are in a beam, and how do they push?

---

<a id="counting-photons"></a>
## 🤿 5. Count them, feel them

🟦🟦🟦🟦🟦⬜⬜⬜⬜

**You know:** energy $\dfrac{hc}\lambda$.<br>
**The next question:** how many photons does a laser pointer send each second?

🎬 Above: the photons bounce off the mirror. Below: the black wall swallows them, and feels only half the push.

<img src="./assets/deep/depth5.svg" width="600" alt="Moving picture: Light as a stream of balls">

<img src="./assets/deep/depth5.webp" width="600" alt="5. Photon number and momentum">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Number each second: $N=\dfrac P{hc/\lambda}$.

**Step 2.** If a part $\eta$ frees electrons: current $i=\eta Ne$.

**Step 3.** Momentum of one photon: $p=\dfrac h\lambda=\dfrac Ec$. Rest mass zero.

**Step 4.** Push: black wall $\dfrac Pc$, mirror $\dfrac{2P}c$.

**Step 5.** At distance $r$ from a lamp: photons spread over $4\pi r^2$.

**⭐ Result.** $N=\dfrac{P\lambda}{hc},\qquad p=\dfrac h\lambda$

**📎 Also useful.**

- An atom that sends a photon is pushed back: $v=\dfrac h{M\lambda}$.
- Photons in a beam: number per volume $=\dfrac I{c\cdot h\nu}$.
- One photon becomes two: the energies add: $\dfrac1\lambda=\dfrac1{\lambda_1}+\dfrac1{\lambda_2}$.

</details>

> 🟡 **Key idea:** Watt divided by energy of one piece = pieces per second.

> 🟢 **Tip:** $1$ W of light with $1$ eV photons: $6.25\times10^{18}$ per second.

> 🔴 **Careful:** eV into joule before you divide watt by it.



### ✋ Your turn

$2$ mW with $620$ nm. Photons each second?

<details><summary>💡 Hint</summary>

$2$ eV $=3.2\times10^{-19}$ J.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{6.25\times10^{15}}$.

</details>

### 🎓 Exam level

This beam falls on a metal with $\phi\lt2$ eV. One photon in a thousand frees an electron. (a) Current? (b) Push of the beam on a mirror?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\eta Ne$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $6.25\times10^{12}\cdot1.6\times10^{-19}=\mathbf{1\ \mu A}$.

**(b)** $\dfrac{2\cdot2\times10^{-3}}{3\times10^8}=\mathbf{1.3\times10^{-11}}$ **N**.

**🔍 Test.** (a) Quick: watt by eV: $\dfrac{2\text{ mW}}{2\text{ eV}}=1$ mA if all worked, a thousandth of it: $1\ \mathrm{\mu A}$. Right.

</details>

🎯 **More of this kind:** [M5](./02-solved-numericals.md#m5) · [A1](./02-solved-numericals.md#a1) · [A8](./02-solved-numericals.md#a8) · [A9](./02-solved-numericals.md#a9) · [A11](./02-solved-numericals.md#a11) · [A15](./02-solved-numericals.md#a15) · [P3](./03-practice.md#p3) · [P13](./03-practice.md#p13) · [P18](./03-practice.md#p18) · [P26](./03-practice.md#p26) · [P31](./03-practice.md#p31) · [P32](./03-practice.md#p32) · [P35](./03-practice.md#p35) · [P41](./03-practice.md#p41) · [P44](./03-practice.md#p44) · [JM1](./06-iit-jee.md#jm1) · [JA4](./06-iit-jee.md#ja4) · [JA6](./06-iit-jee.md#ja6) · [JA8](./06-iit-jee.md#ja8) · [JA10](./06-iit-jee.md#ja10)

⬇️ **Why go deeper?** Light has momentum like a ball. Does a ball have a wavelength like light?

---

<a id="5-fast-or-slow-for-a-long-wave"></a>
## 🤿 6. Everything has a wave

🟦🟦🟦🟦🟦🟦⬜⬜⬜

**You know:** photon: $p=\dfrac h\lambda$.<br>
**The next question:** is that true for an electron, too?

🎬 The slow electron has a long wave, the fast one a short wave.

<img src="./assets/deep/depth6.svg" width="600" alt="Moving picture: Fast and slow electrons">

<img src="./assets/deep/depth6.webp" width="600" alt="6. de Broglie waves">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** de Broglie 1924: turn it round: $\lambda=\dfrac hp=\dfrac h{mv}$ for **everything** that moves.

**Step 2.** A **slow, light** particle has the long wave.

**Step 3.** Electron with $10^6$ m/s: $0.73$ nm, like the distance of atoms. So crystals can show it.

**Step 4.** Cricket ball: $10^{-34}$ m. No slit is so narrow: nobody will ever see it.

**Step 5.** Gas particle at temperature $T$: $\lambda=\dfrac h{\sqrt{3mkT}}$.

**⭐ Result.** $\lambda=\dfrac h{mv}=\dfrac h{\sqrt{2mK}}$

**📎 Also useful.**

- Fast particles have short waves; electron microscopes need them to see small things.
- Same $\lambda$ = same momentum.
- In a magnetic field the speed stays: $\lambda$ stays. In an electric field it changes.
- Near the speed of light: use $p=\gamma mv$.

</details>

> 🟡 **Key idea:** Momentum is the key: find $p$, then $\lambda=\dfrac hp$.

> 🟢 **Tip:** Same kinetic energy: $\lambda\propto\dfrac1{\sqrt m}$. Same speed: $\propto\dfrac1m$.

> 🔴 **Careful:** At rest: $p=0$, no wavelength to speak of (infinite).



### ✋ Your turn

Electron and proton with the same kinetic energy. Which has the longer wave?

<details><summary>💡 Hint</summary>

$\dfrac h{\sqrt{2mK}}$.

</details>

<details><summary>✅ Answer</summary>

The **electron**, $\sqrt{1836}\approx43$ times.

</details>

### 🎓 Exam level

Neutrons from a reactor are cooled to $300$ K ($m=1.67\times10^{-27}$ kg). Wavelength? Are they good for crystals with $0.2$ nm between the atoms?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$K=\dfrac32kT$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$p=\sqrt{3\cdot1.67\times10^{-27}\cdot1.38\times10^{-23}\cdot300}=4.55\times10^{-24}$: $\lambda=\mathbf{0.146}$ **nm**. **Yes**.

**🔍 Test.** Same size as X-rays used for crystals. Right.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10) · [B11](./02-solved-numericals.md#b11) · [M8](./02-solved-numericals.md#m8) · [M9](./02-solved-numericals.md#m9) · [M10](./02-solved-numericals.md#m10) · [A6](./02-solved-numericals.md#a6) · [A7](./02-solved-numericals.md#a7) · [A13](./02-solved-numericals.md#a13) · [A14](./02-solved-numericals.md#a14) · [P9](./03-practice.md#p9) · [P12](./03-practice.md#p12) · [P14](./03-practice.md#p14) · [P15](./03-practice.md#p15) · [P17](./03-practice.md#p17) · [P20](./03-practice.md#p20) · [P23](./03-practice.md#p23) · [P24](./03-practice.md#p24) · [P38](./03-practice.md#p38) · [P40](./03-practice.md#p40) · [JM3](./06-iit-jee.md#jm3) · [JM5](./06-iit-jee.md#jm5) · [JM9](./06-iit-jee.md#jm9) · [JA7](./06-iit-jee.md#ja7)

⬇️ **Why go deeper?** How do you make electrons with exactly the wave you want?

---

<a id="3-photon-and-electron-with-the"></a>
## 🤿 7. A wave made to measure

🟦🟦🟦🟦🟦🟦🟦⬜⬜

**You know:** $K=qV$.<br>
**The next question:** which voltage gives which wavelength?

🎬 More voltage, shorter wave, but only with the root.

<img src="./assets/deep/depth7.svg" width="600" alt="Moving picture: Wavelength against voltage">

<img src="./assets/deep/depth7.webp" width="600" alt="7. Wavelength after a voltage">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** After the voltage $V$: $K=qV$, $p=\sqrt{2mqV}$.

**Step 2.** So $\lambda=\dfrac h{\sqrt{2mqV}}$.

**Step 3.** Electron: $\lambda=\dfrac{1.227\text{ nm}}{\sqrt V}$. Learn this one.

**Step 4.** Proton and alpha, same voltage: $\dfrac{\lambda_p}{\lambda_\alpha}=\sqrt{\dfrac{4\cdot2}{1\cdot1}}=\sqrt8$.

**Step 5.** Photon: $E=\dfrac{hc}\lambda$. Electron: $K=\dfrac{h^2}{2m\lambda^2}$. Do **not** mix them.

**⭐ Result.** electron: $\lambda=\dfrac{1.227}{\sqrt V}$ nm

**📎 Also useful.**

| | Photon | Electron |
|---|---|---|
| momentum | $\frac h\lambda$ | $\frac h\lambda$: the same |
| energy | $\frac{hc}\lambda$ | $\frac{h^2}{2m\lambda^2}$ |
| for $1$ nm | $1240$ eV | $1.5$ eV |

Never use $E=\frac{hc}\lambda$ for an electron.

- Same energy $E$: $\dfrac{\lambda_{\text{photon}}}{\lambda_e}=c\sqrt{\dfrac{2m}E}$, much larger than $1$.
- **X-ray tube:** the shortest wave is $\dfrac{1240}V$ nm: one electron gives everything to one photon.

</details>

> 🟡 **Key idea:** Energy first, momentum second, wavelength last.

> 🟢 **Tip:** $150$ V: $0.1$ nm.

> 🔴 **Careful:** $1.227/\sqrt V$ is only for electrons.



### ✋ Your turn

Electron after $100$ V?

<details><summary>💡 Hint</summary>

$\dfrac{1.227}{10}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.123}$ **nm**.

</details>

### 🎓 Exam level

(a) Which voltage gives electrons with $0.05$ nm? (b) Which energy has a **photon** with $0.05$ nm? (c) An X-ray tube works with $40$ kV. Shortest wave?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

Two formulas.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $V=\left(\dfrac{1.227}{0.05}\right)^2=\mathbf{602}$ **V**.

**(b)** $\dfrac{1240}{0.05}=\mathbf{24.8}$ **keV**.

**(c)** $\dfrac{1240}{40000}=\mathbf{0.031}$ **nm**.

**🔍 Test.** For the same wave the photon needs $41$ times the energy. Right.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8) · [B9](./02-solved-numericals.md#b9) · [B12](./02-solved-numericals.md#b12) · [M7](./02-solved-numericals.md#m7) · [M11](./02-solved-numericals.md#m11) · [P10](./03-practice.md#p10) · [P11](./03-practice.md#p11) · [P21](./03-practice.md#p21) · [JA5](./06-iit-jee.md#ja5)

⬇️ **Why go deeper?** A beautiful formula. Has anybody seen the wave?

---

<a id="4-which-angle"></a>
## 🤿 8. Seen!

🟦🟦🟦🟦🟦🟦🟦🟦⬜

**You know:** waves reflected by many layers add up at certain angles.<br>
**The next question:** how do you prove that electrons are waves?

🎬 The green detector swings round the crystal. At $50^\circ$ there is a strong beam.

<img src="./assets/deep/depth8.svg" width="600" alt="Moving picture: Electrons on a nickel crystal">

<img src="./assets/deep/depth8.webp" width="600" alt="8. Davisson and Germer">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Davisson and Germer 1927: electrons of $54$ V fall on a nickel crystal.

**Step 2.** At $50^\circ$ there is a strong beam, like with X-rays.

**Step 3.** The planes lie so that both rays make the angle $65^\circ$ with them: $180-50=130$, half of it.

**Step 4.** Bragg: $2d\sin\theta=n\lambda$: $2\cdot0.091\cdot\sin65^\circ=0.165$ nm.

**Step 5.** de Broglie: $\dfrac{1.227}{\sqrt{54}}=0.167$ nm. **The same.**

**⭐ Result.** $2d\sin\theta=n\lambda$

**📎 Also useful.**

In the experiment one measures the angle $50^\circ$ between the incoming direction (turned around) and the detector. $2d\sin50^\circ$ would give $0.139$ nm: wrong.

- G. P. Thomson sent electrons through thin foils and saw rings. His father had found the electron as a particle.
- One electron at a time through two slits: single dots, and after thousands of them, stripes.

</details>

> 🟡 **Key idea:** Bragg's angle is measured from the **plane**, not from the normal.

> 🟢 **Tip:** Scattering angle $\varphi$: $\theta=90^\circ-\dfrac\varphi2$.

> 🔴 **Careful:** Higher voltage: shorter wave: smaller angle $\theta$.



### ✋ Your turn

$d=0.2$ nm, first order at $\theta=30^\circ$. Wavelength?

<details><summary>💡 Hint</summary>

$2d\sin\theta$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf{0.2}$ **nm**.

</details>

### 🎓 Exam level

Which voltage must the electrons of the last question have? And at which $\theta$ do electrons with four times this voltage give the first order?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\left(\dfrac{1.227}\lambda\right)^2$.

</details>

<details><summary>✅ <b>Solution</b></summary>

$\left(\dfrac{1.227}{0.2}\right)^2=\mathbf{37.6}$ **V**.

Four times the voltage: $\lambda=0.1$ nm: $\sin\theta=\dfrac14$: $\mathbf{14.5^\circ}$.

**🔍 Test.** At $30^\circ$ they give the **second** order then: $2\cdot0.1=0.2$. Right.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15) · [P29](./03-practice.md#p29)

⬇️ **Why go deeper?** A wave that is locked in can only swing in certain ways. What does that do to an electron?

---

<a id="box-and-uncertainty"></a>
## 🤿 9. Locked in

🟦🟦🟦🟦🟦🟦🟦🟦🟦

**You know:** standing waves on a string.<br>
**The next question:** why can an electron in an atom not have any energy it likes?

🎬 Only whole numbers of half waves fit between the walls.

<img src="./assets/deep/depth9.svg" width="600" alt="Moving picture: Electron in a box">

<img src="./assets/deep/depth9.webp" width="600" alt="9. Particle in a box">

<details><summary>📝 Text version (copy / search)</summary>

**Step 1.** Box with the length $L$: $n\dfrac\lambda2=L$, so $p=\dfrac{nh}{2L}$.

**Step 2.** Energy $E_n=\dfrac{p^2}{2m}=\dfrac{n^2h^2}{8mL^2}$: only **steps**.

**Step 3.** The lowest step is not zero: a locked-in particle can never rest.

**Step 4.** Tighter box: more energy, like $\dfrac1{L^2}$.

**Step 5.** **Heisenberg:** $\Delta x\cdot\Delta p\ge\dfrac h{4\pi}$: a sharp place costs a blurred momentum.

**⭐ Result.** $E_n=\dfrac{n^2h^2}{8mL^2},\qquad\Delta x\thinspace\Delta p\ge\dfrac h{4\pi}$

**📎 Also useful.**

- This is the next chapter in one picture: atoms have levels because electrons are waves.
- Electron in $1$ nm: $E_1=0.38$ eV. In a nucleus ($10^{-15}$ m) it would need far more than any force there could hold: so there are no electrons in the nucleus.

</details>

> 🟡 **Key idea:** Waves in a cage have only certain shapes. That is why nature has steps.

> 🔵 **Note:** Tiny crystals ("quantum dots") shine in a colour that depends only on their size: smaller, bluer.



### ✋ Your turn

The box becomes half as long. $E_1$?

<details><summary>💡 Hint</summary>

$\dfrac1{L^2}$.

</details>

<details><summary>✅ Answer</summary>

$\mathbf4$ **times**.

</details>

### 🎓 Exam level

An electron sits in a box of $1$ nm. (a) $E_1$ and $E_2$? (b) Wavelength of the photon when it falls from $2$ to $1$?

<details><summary>🧭 <b>Strategy: how to think</b> (the answer is not inside)</summary>

$\dfrac{h^2}{8mL^2}$.

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $\dfrac{4.4\times10^{-67}}{8\cdot9.1\times10^{-31}\cdot10^{-18}}=6.04\times10^{-20}$ J $=\mathbf{0.38}$ **eV**, $E_2=\mathbf{1.51}$ **eV**.

**(b)** $3E_1=1.13$ eV: $\mathbf{1100}$ **nm**.

**🔍 Test.** $\lambda_1=2$ nm: $K=\dfrac{1.5}{4}=0.38$ eV with the table of depth 7. Right.

</details>

🎯 **More of this kind:** [A10](./02-solved-numericals.md#a10) · [P37](./03-practice.md#p37) · [P39](./03-practice.md#p39)

⬇️ **Why go deeper?** You are at the bottom. One dive is left: everything together.

---

<a id="bottom"></a>
## 💎 10. The bottom: everything together

🟦🟦🟦🟦🟦🟦🟦🟦🟦 💎

Nine depths, but only **three ideas**:

| Idea | Depths | In one sentence |
|---|---|---|
| Light comes in portions | 1, 2, 3, 4 | One photon, one electron: photon in, price off, rest is motion. |
| Portions have momentum | 5 | Count them by power, feel them by $\frac h\lambda$. |
| Matter has waves | 6, 7, 8, 9 | $\lambda=\frac hp$ for everything; locked-in waves make steps. |

### 🏁 The last dive

Light of $248$ nm ($5$ mW) falls on a metal with $\phi=3$ eV. One photon in $500$ frees an electron. (a) $K_{\max}$ and $V_0$? (b) Saturation current? (c) Shortest de Broglie wavelength of the electrons? (d) The lamp moves to half the distance: what changes? (e) The electrons enter a field of $10^{-4}$ T at a right angle. Largest radius? (f) Afterwards they run through $98$ V more. Wavelength of the fastest?

<details><summary>🧭 <b>Strategy: which depths do I need?</b></summary>

1. Bill (depth 2, 3).
2. Counting (depth 5).
3. $\dfrac{1.227}{\sqrt V}$ (depth 7).
4. Two knobs (depth 4).
5. $r=\dfrac{mv}{qB}$.
6. Energies add (depth 7).

</details>

<details><summary>✅ <b>Solution</b></summary>

**(a)** $5-3=\mathbf2$ **eV**, $\mathbf2$ **V**.

**(b)** $\dfrac{5\text{ mW}}{5\text{ eV}}=1$ mA if all worked; $\div500$: $\mathbf{2\ \mu A}$.

**(c)** $\dfrac{1.227}{\sqrt2}=\mathbf{0.87}$ **nm**.

**(d)** Current $\mathbf4$ **times**, $K_{\max}$ and $V_0$ **the same**.

**(e)** $p=\sqrt{2\cdot9.1\times10^{-31}\cdot3.2\times10^{-19}}=7.6\times10^{-25}$; $r=\dfrac p{eB}=\mathbf{4.8}$ **cm**.

**(f)** $2+98=100$ eV: $\mathbf{0.123}$ **nm**.

**🔍 Does it make sense?** (c) and (e) agree: $\dfrac hp=\dfrac{6.63\times10^{-34}}{7.6\times10^{-25}}=0.87$ nm ✓

</details>

🎮 **Solved it alone? Now play the boss:** [The thief of electrons](https://namansinghpatel.github.io/JEE-Forge/play/dual-nature.html)

---

<a id="8-checks"></a>
## 🔍 11. Check your answer in ten seconds

<img src="./assets/deep/checks.webp" width="600" alt="Check your answer in ten seconds">

<details><summary>📝 Text version (copy / search)</summary>

- **Units.** nm with $1240$, answer in eV?
- **Photon or particle?** Which energy formula?
- **Threshold.** Is the photon larger than $\phi$ at all?
- **Number or size?** Brightness or colour?
- **Size.** Photoelectrons: a few eV, $10^5$ to $10^6$ m/s. Electron waves: about $0.1$ nm.

</details>

> 🟢 **Tip:** $1240$ and $1.227$: two numbers solve most questions of this chapter.

---

<a id="9-exam-traps"></a>
## ⚠️ 12. Exam traps checklist

<img src="./assets/deep/traps.webp" width="600" alt="Exam traps checklist">

<details><summary>📝 Text version (copy / search)</summary>

> 🔴 **Careful:**
>
> - [ ] $1240$ needs nm and gives eV.
> - [ ] $K_{max}\propto\nu$? No: straight line, but not through $0$.
> - [ ] Twice the frequency: **more** than twice $K_{max}$.
> - [ ] $\phi=eV_0$? No. $eV_0=h\nu-\phi$.
> - [ ] $12.27/\sqrt V$: only for electrons (in Å).
> - [ ] $\alpha$ particle: $q=2e$, $m=4m_p$.
> - [ ] Mirror: twice the push.
> - [ ] Saturation current counts electrons, not energy.

</details>

---

**Back to:** [Concepts](./01-concepts.md) · [Practice](./03-practice.md) · [IIT-JEE Zone](./06-iit-jee.md)
