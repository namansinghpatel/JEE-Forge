# Gravitation — Learn It Step by Step

> **Start here if the chapter is new for you.** From a falling apple to satellites, double stars and a tunnel through the Earth.
> You need only: $F=ma$, the circle rule $a=\frac{v^2}r$, and energy $K+U$. We take $g=9.8\ \mathrm{m/s^2}$ and the Earth's radius $R=6400$ km.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [The apple and the Moon](#l1) 🎬
2. [Weighing the Earth with a stone](#l2)
3. [Up the mountain, down the mine](#l3) 🎬
4. [The turning Earth makes you lighter](#l4)
5. [The gravity well](#l5) 🎬
6. [A map with heights: the potential](#l6)
7. [Never to come back: escape speed](#l7) 🎬
8. [A satellite is always falling](#l8) 🎬
9. [Brake, and you get faster](#l9) 🎬
10. [Kepler: equal areas](#l10) 🎬
11. [On an ellipse: two laws are enough](#l11) 🎬
12. [Two stars dance](#l12) 🎬
13. [Through the Earth: everything together](#l13) 🎬

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. The apple and the Moon

![1. The apple and the Moon](./assets/learn/l1.webp)

🎬 **Moving picture.** Without gravity the Moon would fly straight on. It falls a little all the time, and so it stays on its circle.

![Moving picture: moon](./assets/anim/moon.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An apple falls. The Moon does not fall on us. Newton asked: is it perhaps the **same** force, only weaker far away? He could test it with two numbers.


**🤔 Think**

1. The apple falls $4.9$ m in the first second.
2. The Moon goes round us. Without a force it would go straight on. So it **falls** from the straight line, too: $1.4$ mm in one second.
3. The Moon is $60$ times farther from the Earth's centre than the apple. And $\frac{4.9\ \mathrm m}{1.4\ \mathrm{mm}}\approx3600=60^2$.
4. So the force gets weaker with the **square** of the distance.
5. By the third law both bodies pull equally. So both masses must be in the formula.

**⭐ Result**

$$\boxed{F=\frac{Gm_1m_2}{r^2}\qquad G=6.67\cdot10^{-11}\ \mathrm{\frac{N\thinspace m^2}{kg^2}}}$$

$r$ is measured between the **centres**. Several masses: add the forces as arrows.

**🔍 Test it**

Twice as far: a quarter. Three times: a ninth. In the picture the same "amount" spreads over a ball surface that grows like $r^2$. Correct.

**⚠️ A common wrong idea**

"The Earth pulls the apple harder than the apple pulls the Earth." **Equal** forces. But the Earth has so much mass that its acceleration cannot be measured.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do you not feel the pull of your neighbour on the bench?

*Answer:* $G$ is tiny. Two people of $60$ kg, $1$ m apart, pull with $2.4\cdot10^{-7}$ N: about the weight of one fine grain of sand. Only a mass like the Earth makes it large.

**Step 1 (easy).** Two bodies pull each other with $12$ N. Now the distance is doubled and one mass is doubled. Find the force.

*Answer:* $\frac14\cdot2=\frac12$: $\mathbf6$ **N**.

**Step 2 (medium).** The Earth has $81$ times the mass of the Moon, distance $384\thinspace000$ km. Where between them do both pull a spaceship equally?

*Answer:* $\frac{81}{x^2}=\frac1{(d-x)^2}$. Take the root: $\frac9x=\frac1{d-x}$, so $x=0.9d=\mathbf{346\thinspace000}$ **km** from the Earth.

**Step 3 (hard).** Three equal stars $m$ at the corners of a triangle with side $a$ go round their common centre. With which speed?

*Answer:* Each is pulled by two forces $\frac{Gm^2}{a^2}$ with $60^\circ$ between them: together $\sqrt3\frac{Gm^2}{a^2}$ toward the centre.

Radius of the circle: $\frac a{\sqrt3}$. $\sqrt3\frac{Gm^2}{a^2}=\frac{mv^2\sqrt3}a$: $v=\mathbf{\sqrt{\frac{Gm}a}}$.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--two-people) · [B2](./02-solved-numericals.md#b2--three-times-the-distance) · [M1](./02-solved-numericals.md#m1--three-equal-masses) · [P1](./03-practice.md#p1--distance-and-force) · [P14](./03-practice.md#p14--dimensions-of-g) · [P15](./03-practice.md#p15--zero-field) · [P21](./03-practice.md#p21--square-force)

---

<a id="l2"></a>
## 2. Weighing the Earth with a stone

![2. Weighing the Earth with a stone](./assets/learn/l2.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Nobody can put the Earth on scales. But Cavendish measured $G$ with lead balls in his room, and then he said: "Now I know the mass of the Earth." How?


**🤔 Think**

1. A stone near the ground: $mg=\frac{GMm}{R^2}$. The mass of the stone drops out.
2. So $g$ is the force on **each kilogram**: the **field** of the Earth.
3. We know $g$, $R$ and $G$. Only $M$ is missing.
4. Why may we put all the mass in the centre? Near parts pull more, far parts less, sideways parts cancel. For a **ball** this gives exactly the pull of a point in the centre (Newton's shell theorem).

**⭐ Result**

$$\boxed{g=\frac{GM}{R^2}}$$

Very useful: $GM=gR^2$. With the density $\rho$: $g=\frac43\pi G\rho R$.

**🔍 Test it**

$M=\frac{9.8\cdot(6.4\cdot10^6)^2}{6.67\cdot10^{-11}}=6.0\cdot10^{24}$ kg. The value in every table. Correct.

**⚠️ A common wrong idea**

"$g$ and $G$ are nearly the same." $G$ is the same in the whole universe. $g$ belongs to **one place**: on the Moon it is six times smaller.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A feather and a hammer fall equally fast on the Moon. Where do you see this in the formula?

*Answer:* The mass $m$ of the falling body has dropped out. $g$ depends only on the planet.

**Step 1 (easy).** A planet has the mass of the Earth and half its radius. Find $g$ there.

*Answer:* $R^2$ is four times smaller: $4\cdot9.8=\mathbf{39}\ \mathrm{m/s^2}$.

**Step 2 (medium).** How large is $g$ at the space station, $400$ km up?

*Answer:* $g'=9.8\left(\frac{6400}{6800}\right)^2=\mathbf{8.7}\ \mathrm{m/s^2}$: still $89\thinspace\%$!

People float there because they **fall together** with the station, not because gravity has gone.

**Step 3 (hard).** Find the mean density of the Earth from $g$. Rocks on the ground have about $2700\ \mathrm{kg/m^3}$. What follows?

*Answer:* $\rho=\frac{3g}{4\pi GR}=\frac{29.4}{4\pi\cdot6.67\cdot10^{-11}\cdot6.4\cdot10^6}=\mathbf{5480}\ \mathrm{kg/m^3}$.

Twice as much as the rocks: the inside must be much **heavier**. (It is an iron core.)

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--another-planet) · [B4](./02-solved-numericals.md#b4--a-quarter-of-g) · [B7](./02-solved-numericals.md#b7--weighing-the-earth) · [P2](./03-practice.md#p2--one-radius-up) · [P4](./03-practice.md#p4--moon) · [P5](./03-practice.md#p5--same-density) · [A12](./02-solved-numericals.md#a12--a-strange-planet)

---

<a id="l3"></a>
## 3. Up the mountain, down the mine

![3. Up the mountain, down the mine](./assets/learn/l3.webp)

🎬 **Moving picture.** A traveller moves from the centre outward. Inside only the blue mass below him pulls. Outside he only gets farther away.

![Moving picture: inside](./assets/anim/inside.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

You climb a mountain: $g$ gets a little smaller. You go down into a mine, nearer to the centre. Is $g$ larger there? No, also **smaller**!


**🤔 Think**

1. **Outside:** all mass is below you, but farther away: $g\propto\frac1{r^2}$.
2. **Inside a hollow shell:** you feel nothing. The near side pulls more strongly, but the far side has more mass in the same angle. Both cancel exactly.
3. So in a mine the shell **above** you does not count. Only the ball **below** you pulls.
4. This ball has the mass $\propto r^3$, the distance gives $\frac1{r^2}$. Together: $g\propto r$.

**⭐ Result**

$$\boxed{\text{height: }g'=g\left(\frac R{R+h}\right)^2\qquad\text{depth: }g'=g\left(1-\frac dR\right)}$$

Small height: $g'\approx g\left(1-\frac{2h}R\right)$.

**🔍 Test it**

At the centre $d=R$: $g'=0$. All sides pull equally. Correct.

**⚠️ A common wrong idea**

"At the centre of the Earth gravity would crush me." You would **float**. The rocks above would crush you, but not gravity on you.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** For the same small distance: where does $g$ change more, going up or going down?

*Answer:* Up: twice as much ($\frac{2h}R$ against $\frac dR$). Going down you also lose mass, but you come nearer, and this gives half of it back.

**Step 1 (easy).** How large is $g$ at a depth of a quarter of the Earth's radius?

*Answer:* $9.8\cdot\frac34=\mathbf{7.35}\ \mathrm{m/s^2}$.

**Step 2 (medium).** At which height is $g$ as large as at the depth $\frac R2$?

*Answer:* $\left(\frac R{R+h}\right)^2=\frac12$: $R+h=1.414R$, $h=0.414R=\mathbf{2650}$ **km**.

**Step 3 (hard).** A planet has a core of radius $\frac R2$ with three times the density of the rest. Compare $g$ at the surface and at the edge of the core.

*Answer:* Count mass in units of a full ball with the outer density. Core: $3\cdot\frac18=\frac38$. Outer part: $1-\frac18=\frac78$. Together $\frac{10}8$.

Surface: $\frac{10/8}{1}=1.25$. Edge of the core: $\frac{3/8}{(1/2)^2}=1.5$.

It is **larger inside**, $1.2$ times! "Deeper is weaker" holds only for equal density. (The real Earth does this, too.)

</details>

🎯 **More of this kind:** [B5](./02-solved-numericals.md#b5--one-per-cent-less) · [B6](./02-solved-numericals.md#b6--halfway-to-the-centre) · [B8](./02-solved-numericals.md#b8--no-force-here) · [M2](./02-solved-numericals.md#m2--same-g-above-and-below) · [P3](./03-practice.md#p3--going-down) · [P11](./03-practice.md#p11--inside-a-shell) · [P23](./03-practice.md#p23--small-change) · [P24](./03-practice.md#p24--shrinking-earth) · [A6](./02-solved-numericals.md#a6--matching-powers-of-r) · [A8](./02-solved-numericals.md#a8--sphere-inside-a-shell)

---

<a id="l4"></a>
## 4. The turning Earth makes you lighter

![4. The turning Earth makes you lighter](./assets/learn/l4.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The same person stands on the same scales: at the pole they show a little more than at the equator. Has he lost weight on the journey?


**🤔 Think**

1. At the equator you go round in a circle, $1670$ km/h fast. A circle needs a force toward the centre.
2. Gravity pays for it. Only the **rest** presses you on the scales.
3. $mg-N=m\omega^2R$, so $N=m(g-\omega^2R)$.
4. At the pole you only turn on the spot. No circle, no loss.
5. In between the circle is smaller: radius $R\cos\lambda$ at the latitude $\lambda$.

**⭐ Result**

$$\boxed{g'=g-\omega^2R\cos^2\lambda}$$

**🔍 Test it**

$\omega=\frac{2\pi}{86164\ \mathrm s}=7.3\cdot10^{-5}$: $\omega^2R=0.034\ \mathrm{m/s^2}$, only $0.35\thinspace\%$. That is why nobody notices. Correct.

**⚠️ A common wrong idea**

"The spin throws us outward." It only uses up a small part of gravity. If gravity stopped, you would fly off along the **tangent**, straight on.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why are rockets started near the equator and toward the east?

*Answer:* The ground there already moves east with $465$ m/s. The rocket gets this speed for nothing.

**Step 1 (easy).** By how many newton does the spin make a $60$ kg person lighter at the equator?

*Answer:* $60\cdot0.034=\mathbf{2.0}$ **N**, like $0.2$ kg.

**Step 2 (medium).** How large is the loss at the latitude $60^\circ$?

*Answer:* $\cos^260^\circ=\frac14$: $0.034\cdot\frac14=\mathbf{0.0085}\ \mathrm{m/s^2}$.

**Step 3 (hard).** How long would a day be if things at the equator were weightless? Show that for any planet this depends only on the density.

*Answer:* $\omega^2R=g$: $T=2\pi\sqrt{\frac Rg}=2\pi\sqrt{\frac{6.4\cdot10^6}{9.8}}=5080$ s $=\mathbf{85}$ **min**.

With $g=\frac43\pi G\rho R$: $T=\sqrt{\frac{3\pi}{G\rho}}$: the radius drops out. A star that spins faster than this flies apart.

</details>

🎯 **More of this kind:** [M6](./02-solved-numericals.md#m6--weightless-at-the-equator) · [M7](./02-solved-numericals.md#m7--effect-of-the-spin) · [P25](./03-practice.md#p25--faster-spin) · [A15](./02-solved-numericals.md#a15--if-the-earth-stood-still)

---

<a id="l5"></a>
## 5. The gravity well

![5. The gravity well](./assets/learn/l5.webp)

🎬 **Moving picture.** A body climbs out of the gravity well. Near the planet each step costs much energy, far away nearly nothing.

![Moving picture: well](./assets/anim/well.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

$U=mgh$ worked well in the room. Lift a satellite by $10\thinspace000$ km with it, and the result is far too large. What is wrong?


**🤔 Think**

1. $mgh$ assumes that $g$ is **constant**. High up it is not: each kilometre costs less than the one before.
2. Add small pieces: the area under $F=\frac{GMm}{r^2}$. From $r$ to infinity it is **finite**: $\frac{GMm}r$.
3. Where do we put $U=0$? At **infinity**, where the bodies do not know of each other.
4. Then every place nearer lies **lower**: $U$ is negative. The body sits in a well.

**⭐ Result**

$$\boxed{U=-\frac{GMm}r}$$

Lifting from the ground to the height $h$: $\Delta U=\dfrac{mgh}{1+\frac hR}$.

**🔍 Test it**

Small $h$: the bottom is $1$, and $mgh$ is back. Correct. The old formula is the beginning of the new one.

**⚠️ A common wrong idea**

"Negative energy makes no sense." It only means: you must **pay** to get out. $-60$ is like a debt. Zero means just free.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The formula has $\frac1r$, the force has $\frac1{r^2}$. How are they connected?

*Answer:* The force is the slope of $U$: $F=-\frac{dU}{dr}$. The slope of $-\frac1r$ is $\frac1{r^2}$. In the picture: a steep wall means a large force.

**Step 1 (easy).** Find $U$ of $1$ kg on the ground.

*Answer:* $U=-\frac{GMm}R=-mgR=-9.8\cdot6.4\cdot10^6=\mathbf{-62.7}$ **million J**.

**Step 2 (medium).** How much work lifts $1$ kg from the ground to the height $h=R$? Compare with $mgh$.

*Answer:* $\frac{mgR}{1+1}=\frac{mgR}2=\mathbf{31.4}$ **million J**: only **half** of $mgh$.

**Step 3 (hard).** A stone falls from rest from the height $h=R$. With which speed does it hit the ground (no air)?

*Answer:* $\frac12mv^2=\frac{mgR}2$: $v=\sqrt{gR}=\mathbf{7.9}$ **km/s**.

With $v=\sqrt{2gh}$ you would get $11.2$: too much, because $g$ is smaller up there.

</details>

🎯 **More of this kind:** [P6](./03-practice.md#p6--potential-at-the-surface) · [P8](./03-practice.md#p8--higher-orbit) · [P17](./03-practice.md#p17--lifting-work) · [M5](./02-solved-numericals.md#m5--fall-from-a-great-height) · [P34](./03-practice.md#p34--dropped-from-above)

---

<a id="l6"></a>
## 6. A map with heights: the potential

![6. A map with heights: the potential](./assets/learn/l6.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A walking map gives a height for each place. From it you know where water flows, without asking for any hiker. The gravity well has such a map, too.


**🤔 Think**

1. Divide $U$ by the mass of the visitor: energy per kilogram, $V=-\frac{GM}r$. It belongs to the **place**.
2. $V$ is a **number**, not an arrow. Several masses: simply add. No angles!
3. The field is the slope of the map: it pulls downhill, $g=-\frac{dV}{dr}$.
4. Inside a hollow shell there is no force. So the map is **flat** there: $V$ is constant, but not zero: $-\frac{GM}R$.
5. Inside a solid ball there still is a force, so it goes on downhill to the centre: $-\frac32\frac{GM}R$.

**⭐ Result**

$$\boxed{V=-\frac{GM}r\quad\text{add as numbers}\qquad v^2=2(V_1-V_2)}$$

(speed after moving from rest from place $1$ to place $2$)

**🔍 Test it**

Middle between two equal masses: the fields cancel, the potentials **add**. It is a pass between two valleys: flat, but deep. Correct.

**⚠️ A common wrong idea**

"No field, so no potential." Flat ground can lie at any height.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why is a problem with four masses at the corners of a square easier with $V$ than with $g$?

*Answer:* $V$ is four times the same number. For $g$ you must add four arrows with directions.

**Step 1 (easy).** Two masses $m$ are $d$ apart. Find field and potential in the middle.

*Answer:* Field $\mathbf0$. $V=2\cdot\left(-\frac{Gm}{d/2}\right)=\mathbf{-\frac{4Gm}d}$.

**Step 2 (medium).** A stone falls into a tunnel through the centre of the Earth. How fast is it in the centre?

*Answer:* $V_1-V_2=-\frac{GM}R+\frac32\frac{GM}R=\frac12\frac{GM}R=\frac12gR$.

$v=\sqrt{gR}=\mathbf{7.9}$ **km/s**.

**Step 3 (hard).** On the axis of a ring (mass $M$, radius $R$) a stone is released at the distance $\sqrt3R$ from the centre. Find its speed in the centre of the ring.

*Answer:* Every part of the ring is $\sqrt{R^2+3R^2}=2R$ away: $V_1=-\frac{GM}{2R}$. In the centre $V_2=-\frac{GM}R$.

$v^2=2\cdot\frac{GM}{2R}$: $v=\mathbf{\sqrt{\frac{GM}R}}$. With forces this would need an integral.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--field-and-potential-in-the-middle) · [P16](./03-practice.md#p16--up-and-down) · [P20](./03-practice.md#p20--square-energy) · [P29](./03-practice.md#p29--potential-with-a-hole) · [M13](./02-solved-numericals.md#m13--sphere-with-a-hole) · [P32](./03-practice.md#p32--field-of-a-rod) · [P33](./03-practice.md#p33--half-ring) · [A9](./02-solved-numericals.md#a9--on-the-axis-of-a-ring)

---

<a id="l7"></a>
## 7. Never to come back: escape speed

![7. Never to come back: escape speed](./assets/learn/l7.webp)

🎬 **Moving picture.** Three stones are thrown upward. The slow one returns. The one with exactly the escape speed gets slower and slower but never turns.

![Moving picture: escape](./assets/anim/escape.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Throw a stone up: it comes back. Throw it faster: it comes back later. Is there a speed with which it **never** comes back, although the Earth pulls for ever?


**🤔 Think**

1. The well has a finite depth: $\frac{GMm}R$.
2. So bring as much kinetic energy with you as the well is deep. Then you reach the edge, very far away, just with speed zero.
3. $\frac12mv^2=\frac{GMm}R$. The mass drops out: rocket or pea, the same speed.
4. The direction does not matter, either. Energy has no direction (only do not hit the ground).

**⭐ Result**

$$\boxed{v_e=\sqrt{\frac{2GM}R}=\sqrt{2gR}=11.2\ \mathrm{km/s}}$$

**Total energy** $E=K+U$ decides: $E\lt0$ caught, $E=0$ just free, $E\gt0$ free with speed left.

**🔍 Test it**

The Moon has a small $M$: $2.4$ km/s. Gas molecules are often as fast as this. That is why the Moon has no air. Correct.

**⚠️ A common wrong idea**

"A rocket must reach $11.2$ km/s to leave the Earth." Only if the motor stops at once. With a running motor it could leave as slowly as a lift.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At the escape speed the body gets slower for ever. Why does it not turn back one day?

*Answer:* Because gravity gets weaker so quickly. All its pulling, up to infinity, takes only the finite energy $\frac{GMm}R$. The body has just that much.

**Step 1 (easy).** A planet has $4$ times the mass and $2$ times the radius of the Earth. Find $v_e$.

*Answer:* $\sqrt{\frac42}=1.41$: $\mathbf{15.8}$ **km/s**.

**Step 2 (medium).** A stone is thrown up with half the escape speed. How high does it get?

*Answer:* $K$ is a quarter of the depth. So at the highest point $\frac{GMm}r=\frac34\frac{GMm}R$: $r=\frac43R$.

Height $\frac R3=\mathbf{2130}$ **km**.

**Step 3 (hard).** The Earth runs round the Sun with $30$ km/s. With which speed must a probe leave the ground so that it leaves the **Sun**, too?

*Answer:* At the Earth's distance, escape from the Sun needs $\sqrt2\cdot30=42.4$ km/s (next lesson). The Earth gives $30$. So $12.4$ km/s must be left **after** leaving the Earth's well.

Energies add: $v^2=12.4^2+11.2^2$: $v=\mathbf{16.7}$ **km/s**.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--escape-speed) · [B11](./02-solved-numericals.md#b11--escape-from-a-heavy-planet) · [M4](./02-solved-numericals.md#m4--half-the-escape-speed) · [P7](./03-practice.md#p7--escape-same-density) · [P10](./03-practice.md#p10--far-planet) · [P12](./03-practice.md#p12--on-the-moon) · [P18](./03-practice.md#p18--very-high-throw) · [P19](./03-practice.md#p19--twice-the-escape-speed) · [P30](./03-practice.md#p30--black-hole)

---

<a id="l8"></a>
## 8. A satellite is always falling

![8. A satellite is always falling](./assets/learn/l8.webp)

🎬 **Moving picture.** A cannon on a high mountain. Faster and faster shots land farther away, until one falls round the whole Earth.

![Moving picture: cannon](./assets/anim/cannon.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Fire a cannon from a very high mountain. The faster the ball, the farther it lands. The ground curves away under it. Make it fast enough, and it falls and falls, but the ground curves away just as quickly.


**🤔 Think**

1. Nothing "holds" a satellite up. Gravity is the **only** force, and it pulls it into the circle.
2. Force needed for the circle = gravity: $\frac{mv^2}r=\frac{GMm}{r^2}$.
3. So the radius **fixes** the speed. Higher up gravity is weaker: slower.
4. Period: longer way **and** slower, so it grows quickly: $T^2\propto r^3$.

**⭐ Result**

$$\boxed{v=\sqrt{\frac{GM}r}\qquad T=2\pi\sqrt{\frac{r^3}{GM}}}$$

$r=R+h$. Compare: $v_{escape}=\sqrt2\cdot v_{circle}$ at the same place.

**🔍 Test it**

Just above the ground: $v=\sqrt{gR}=7.9$ km/s, $T=85$ min. The space station, a little higher: $92$ min. Correct.

**⚠️ A common wrong idea**

"A heavier satellite needs more speed or a lower orbit." The mass drops out. A screw that comes loose flies on **beside** the station.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** The astronaut lets a pencil go. Why does it float beside him?

*Answer:* Both fall with the same acceleration on the same circle. Nothing presses them together.

**Step 1 (easy).** How long does a satellite need for one round at the height $h=R$?

*Answer:* $r=2R$: $T=85\cdot2^{3/2}=\mathbf{240}$ **min**, $4$ hours.

**Step 2 (medium).** Find the height of a satellite that always stands above the same place ($T=86164$ s).

*Answer:* $r^3=\frac{gR^2T^2}{4\pi^2}=\frac{4.01\cdot10^{14}\cdot7.42\cdot10^9}{39.5}=7.55\cdot10^{22}$, $r=4.23\cdot10^7$ m.

$h=42\thinspace300-6400\approx\mathbf{36\thinspace000}$ **km**. It must be above the **equator** and fly to the east.

**Step 3 (hard).** Two satellites go round in the same direction at $r_1$ and $r_2=4r_1$. The inner one needs $2$ h. Now one is just below the other. When does this happen again?

*Answer:* $T_2=2\cdot4^{3/2}=16$ h.

The inner one must gain one whole round: $\frac t2-\frac t{16}=1$: $t=\frac{16}7=\mathbf{2.29}$ **h**.

</details>

🎯 **More of this kind:** [B12](./02-solved-numericals.md#b12--low-orbit) · [M3](./02-solved-numericals.md#m3--thrown-up-with-orbital-speed) · [M8](./02-solved-numericals.md#m8--geostationary-orbit) · [M9](./02-solved-numericals.md#m9--into-orbit) · [M11](./02-solved-numericals.md#m11--four-times-as-far) · [P35](./03-practice.md#p35--geostationary-what-is-true) · [P44](./03-practice.md#p44--polar-satellite) · [A14](./02-solved-numericals.md#a14--two-satellites-meet)

---

<a id="l9"></a>
## 9. Brake, and you get faster

![9. Brake, and you get faster](./assets/learn/l9.webp)

🎬 **Moving picture.** Thin air brakes a satellite. It sinks to a lower orbit, and there it is faster than before.

![Moving picture: drag](./assets/anim/drag.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Thin air rubs on a satellite. It loses energy. And it becomes **faster**! This sounds impossible. The energy account shows the trick.


**🤔 Think**

1. On a circle $mv^2=\frac{GMm}r$. So $K=\frac{GMm}{2r}$: exactly half the size of $U=-\frac{GMm}r$.
2. Sum: $E=K+U=-\frac{GMm}{2r}=-K$.
3. Lose energy: $E$ gets more negative, so $r$ gets **smaller**, and $K$ gets **larger**.
4. It falls deeper into the well. The fall gives $2$ units, the air takes $1$, and $1$ goes into speed.

**⭐ Result**

$$\boxed{K=\frac{GMm}{2r},\qquad U=-2K,\qquad E=-K}$$

**🔍 Test it**

To set a satellite free, $E$ must become $0$: add exactly $K$. Double $K$ means $\sqrt2$ times the speed: the escape speed of lesson 8. Correct.

**⚠️ A common wrong idea**

"To catch up with the station ahead, the spaceship must speed up." Then it climbs higher and becomes **slower**. It must first brake, sink, run faster below, and climb again.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Which orbit has more total energy, the low one or the high one? Which has more kinetic energy?

*Answer:* The high one has more total energy (less negative). The low one has more kinetic energy.

**Step 1 (easy).** A satellite has the kinetic energy $5$ units. Find $U$, $E$ and the energy to set it free.

*Answer:* $U=\mathbf{-10}$, $E=\mathbf{-5}$, needed: $\mathbf5$ units.

**Step 2 (medium).** How much energy moves a satellite from the radius $r$ to $2r$? What happens to $K$ and $U$?

*Answer:* $E$: from $-\frac{GMm}{2r}$ to $-\frac{GMm}{4r}$: add $\mathbf{\frac{GMm}{4r}}$.

$K$ **falls** by $\frac{GMm}{4r}$, $U$ rises by $\frac{GMm}{2r}$: twice as much.

**Step 3 (hard).** A $200$ kg satellite goes from $2R$ to $3R$ (from the centre). Find the energy, and compare with bringing it from the ground (at rest) to the orbit $2R$.

*Answer:* Use $GM=gR^2$, $mgR=200\cdot9.8\cdot6.4\cdot10^6=1.25\cdot10^{10}$ J.

$2R\to3R$: $\frac{mgR}2\left(\frac12-\frac13\right)=\frac{mgR}{12}=\mathbf{1.05\cdot10^9}$ **J**.

Ground → $2R$: from $-mgR$ to $-\frac{mgR}4$: $\frac34mgR=\mathbf{9.4\cdot10^9}$ **J**. Nine times as much: the first step is the hard one.

</details>

🎯 **More of this kind:** [B14](./02-solved-numericals.md#b14--three-energies) · [M10](./02-solved-numericals.md#m10--changing-the-orbit) · [M12](./02-solved-numericals.md#m12--a-push-for-freedom) · [P9](./03-practice.md#p9--setting-free) · [P26](./03-practice.md#p26--leaving-an-orbit) · [A5](./02-solved-numericals.md#a5--satellite-in-thin-air) · [A11](./02-solved-numericals.md#a11--change-between-two-orbits) · [P41](./03-practice.md#p41--a-star-loses-mass) · [P45](./03-practice.md#p45--energy-of-a-star)

---

<a id="l10"></a>
## 10. Kepler: equal areas

![10. Kepler: equal areas](./assets/learn/l10.webp)

🎬 **Moving picture.** A planet on an ellipse. It is fast near the Sun and slow far away. Every coloured slice has the same area and takes the same time.

![Moving picture: kepler](./assets/anim/kepler.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Long before Newton, Kepler looked at tables of the planet Mars for years. He found three strange rules. Today we can say **why** they are true.


**🤔 Think**

1. **Ellipse:** planets run on slightly pressed circles. The Sun stands at one focus, not in the middle.
2. **Equal areas:** gravity points exactly to the Sun. So it has no turning effect about the Sun: angular momentum $mrv_\perp$ stays. Small $r$, large $v$.
3. In a short time the line to the Sun sweeps $\frac12\cdot r\cdot v_\perp\Delta t$: a triangle. $rv_\perp$ is constant, so the area is, too.
4. **Periods:** for a circle we know $T^2=\frac{4\pi^2}{GM}r^3$. For an ellipse the half long axis $a$ takes the place of $r$.

**⭐ Result**

$$\boxed{r_1v_1=r_2v_2\qquad T^2=\frac{4\pi^2}{GM}a^3}$$

($r_1$, $r_2$: nearest and farthest point.) For the Sun: $T$ in years, $a$ in Earth distances: $T^2=a^3$.

**🔍 Test it**

Jupiter: $a=5.2$: $\sqrt{5.2^3}=11.9$ years. Observed: $11.9$. Correct.

**⚠️ A common wrong idea**

"In summer the Earth is nearer to the Sun." In January it is **nearest**! Seasons come from the slanted axis. (But we do run faster in January.)

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Does the second law need the $\frac1{r^2}$ of gravity?

*Answer:* No. It holds for every force that points to a fixed centre. Only the ellipse and the third law need $\frac1{r^2}$.

**Step 1 (easy).** A small planet is $4$ times as far from the Sun as we are. How long is its year?

*Answer:* $\sqrt{4^3}=\mathbf8$ **years**.

**Step 2 (medium).** A comet returns every $27$ years. Its nearest point is $0.5$ Earth distances from the Sun. How far away does it go?

*Answer:* $a=27^{2/3}=9$. Long axis $18=0.5+r_2$: $r_2=\mathbf{17.5}$ Earth distances. It is $35$ times slower there.

**Step 3 (hard).** Find the mass of the Sun. (Earth: $a=1.5\cdot10^{11}$ m, $T=3.16\cdot10^7$ s)

*Answer:* $M=\frac{4\pi^2a^3}{GT^2}=\frac{39.5\cdot3.38\cdot10^{33}}{6.67\cdot10^{-11}\cdot9.99\cdot10^{14}}=\mathbf{2.0\cdot10^{30}}$ **kg**.

You weigh the **central** body, never the one that goes round.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--keplers-third-law) · [B15](./02-solved-numericals.md#b15--fast-and-slow) · [M14](./02-solved-numericals.md#m14--weighing-the-sun) · [P13](./03-practice.md#p13--area-per-second) · [P22](./03-practice.md#p22--period-and-density) · [P28](./03-practice.md#p28--distance-of-the-moon) · [P36](./03-practice.md#p36--matching-laws)

---

<a id="l11"></a>
## 11. On an ellipse: two laws are enough

![11. On an ellipse: two laws are enough](./assets/learn/l11.webp)

🎬 **Moving picture.** From a low to a high orbit with two short kicks. In between the ship coasts on half an ellipse, without a motor.

![Moving picture: transfer](./assets/anim/transfer.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A ship on a low orbit wants to go to a high one. It fires its motor **twice**, for a few minutes. In between it glides for hours. How fast must it be, and when?


**🤔 Think**

On an ellipse both change, $r$ and $v$. $F=\frac{mv^2}r$ with $r$ as radius does **not** hold there. But two sums stay:

1. **Angular momentum:** $r_1v_1=r_2v_2$ (at the nearest and farthest point $v$ is at a right angle to $r$).
2. **Energy:** $\frac{v_1^2}2-\frac{GM}{r_1}=\frac{v_2^2}2-\frac{GM}{r_2}$.

Two equations, two unknown speeds. Solved, they give a short formula with the half long axis $a=\frac{r_1+r_2}2$:

**⭐ Result**

$$\boxed{v^2=GM\left(\frac2r-\frac1a\right)\qquad E=-\frac{GMm}{2a}}$$

**🔍 Test it**

Circle: $a=r$: $v^2=\frac{GM}r$. Very long ellipse, $a\to\infty$: $v^2=\frac{2GM}r$, escape. Both correct.

**⚠️ A common wrong idea**

"At the farthest point the force and $\frac{mv^2}r$ are equal." There the ship is **too slow** for a circle. That is just why it comes back.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A satellite on a circle gets a short push forward. What does its new path look like?

*Answer:* An ellipse. The place of the push is now the **nearest** point. It comes back exactly there after each round.

**Step 1 (easy).** Nearest point $r$, farthest $3r$. How do the speeds compare?

*Answer:* $r\cdot v_1=3r\cdot v_2$: $v_1=\mathbf3v_2$.

**Step 2 (medium).** Just above the ground a body is fired horizontally with $v^2=1.5\thinspace\frac{GM}R$. How far does it get?

*Answer:* $1.5=2-\frac Ra$: $a=2R$. $R+r_2=4R$: $r_2=\mathbf{3R}$ from the centre.

**Step 3 (hard).** A ship goes from a circle with radius $r$ to one with $3r$. How large are the two kicks, compared with the first speed $v_0$?

*Answer:* Half ellipse: $a=2r$. Start: $v_1^2=\frac{GM}r\left(2-\frac12\right)$: $v_1=1.225v_0$. **First kick: $0.225v_0$.**

Arrival: $v_2=\frac{v_1}3=0.408v_0$. Circle there: $\frac{v_0}{\sqrt3}=0.577v_0$. **Second kick: $0.169v_0$.**

It was kicked forward twice, and still it is slower at the end than at the start.

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--elliptical-orbit) · [A4](./02-solved-numericals.md#a4--launched-at-an-angle) · [A10](./02-solved-numericals.md#a10--from-planet-to-planet) · [P27](./03-practice.md#p27--comet) · [P37](./03-practice.md#p37--end-of-the-minor-axis) · [P38](./03-practice.md#p38--horizontal-shot)

---

<a id="l12"></a>
## 12. Two stars dance

![12. Two stars dance](./assets/learn/l12.webp)

🎬 **Moving picture.** Two stars go round their common centre of mass. The heavy one makes the small circle. Both always stand opposite each other.

![Moving picture: double](./assets/anim/double.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

We said "the Moon goes round the Earth". Not quite. The Earth moves a little, too. With two stars of similar mass you can see it: both go round a point where there is **nothing**.


**🤔 Think**

1. No force from outside: the centre of mass stays at rest. Both go round **it**.
2. They are always opposite each other: same period, same $\omega$.
3. Lever rule: $m_1r_1=m_2r_2$. The heavy one has the small circle.
4. Force: with the **whole** distance $d$. Circle: with the **own** radius. For star 1: $\frac{Gm_1m_2}{d^2}=m_1\omega^2r_1$, and $r_1=\frac{m_2}{m_1+m_2}d$.

**⭐ Result**

$$\boxed{\omega^2=\frac{G(m_1+m_2)}{d^3}\qquad m_1r_1=m_2r_2}$$

**🔍 Test it**

One mass very small: $\omega^2=\frac{GM}{d^3}$: the satellite. Correct.

**⚠️ A common wrong idea**

Putting $d$ into both places, or $r_1$ into both. Always ask: **distance between the stars** (force) or **radius of my circle** (acceleration)?

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Many planets of other stars cannot be seen. How do astronomers find them?

*Answer:* The star itself goes round the common centre of mass. It moves to and fro a little, and its light shows this.

**Step 1 (easy).** Two stars, $1$ and $3$ units of mass, are $4$ units apart. Find the radii of their circles.

*Answer:* $1\cdot r_1=3\cdot r_2$, $r_1+r_2=4$: the light one $\mathbf3$, the heavy one $\mathbf1$.

**Step 2 (medium).** Two equal stars $m$ have the distance $d$. Find the period and compare with the wrong formula for "one goes round the other".

*Answer:* $T=2\pi\sqrt{\frac{d^3}{2Gm}}$. Without the motion of the second star you would get $2\pi\sqrt{\frac{d^3}{Gm}}$: $1.41$ times too long.

**Step 3 (hard).** Two equal bodies $m$ are released from rest at the distance $d$. How fast is each when the distance is $\frac d2$?

*Answer:* Energy: $U$ goes from $-\frac{Gm^2}d$ to $-\frac{2Gm^2}d$. Gain: $\frac{Gm^2}d$, shared by **both**.

$2\cdot\frac12mv^2=\frac{Gm^2}d$: $v=\mathbf{\sqrt{\frac{Gm}d}}$.

The trap: $F=ma$ with constant $a$. The force grows four times on the way.

</details>

🎯 **More of this kind:** [A2](./02-solved-numericals.md#a2--double-star) · [A7](./02-solved-numericals.md#a7--two-bodies-fall-together) · [A13](./02-solved-numericals.md#a13--stars-that-move-too-fast) · [P31](./03-practice.md#p31--equal-double-star) · [P39](./03-practice.md#p39--two-planets-collide) · [P42](./03-practice.md#p42--moon-stands-still) · [P43](./03-practice.md#p43--the-sun-moves-too)

---

<a id="l13"></a>
## 13. Through the Earth: everything together

![13. Through the Earth: everything together](./assets/learn/l13.webp)

🎬 **Moving picture.** A stone falls through a tunnel while a satellite goes round just above the ground. The stone is always the satellite's shadow.

![Moving picture: tunnel](./assets/anim/tunnel.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Dig a tunnel through the centre of the Earth and drop a stone. How long does it take to the other side? With all lessons together the answer comes in **three** ways.


**🤔 Think**

1. **Force** (lesson 3): inside $g'=g\frac rR$, always to the centre. So $a=-\frac gRx$: pulled back more the farther it is out. This is an oscillation with $\omega^2=\frac gR$.
2. **Period:** $T=2\pi\sqrt{\frac Rg}=85$ min. To the other side: half of it, $42$ min.
3. **Satellite** (lesson 8): just above the ground it has the same $T$. Seen from the side its shadow does exactly what the stone does.
4. **Energy** (lesson 6): in the centre $\sqrt{gR}$, the speed of this satellite. All fits.

**⭐ Result**


| Question | Tool |
|---|---|
| force at one place, circle | $\frac{GMm}{r^2}$, inside only the mass below |
| speed after a fall, how high | energy with $-\frac{GMm}r$ |
| speeds on an ellipse | energy **and** $r_1v_1=r_2v_2$ |
| times | $T^2\propto a^3$ |

$$\boxed{\text{first choose the tool, then write the equation}}$$

**🔍 Test it**

Light body or heavy body: no $m$ anywhere. Correct.

**⚠️ A common wrong idea**

"It falls with $g$ all the way: $t=\sqrt{\frac{2\cdot2R}g}=27$ min." In the centre there is no force at all, and after it the stone is braked.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What would happen in a tunnel that does **not** go through the centre, but straight from Delhi to London (smooth, no air)?

*Answer:* The same: the part of gravity along the tunnel is $\frac gRx$, with $x$ from the middle of the tunnel. Also $42$ min, for **every** straight tunnel.

**Step 1 (easy).** How long does the stone need from the surface to the centre?

*Answer:* A quarter of the period: $\frac{85}4=\mathbf{21}$ **min**.

**Step 2 (medium).** How fast is it halfway to the centre, at $r=\frac R2$?

*Answer:* Oscillation: $v=\omega\sqrt{R^2-\frac{R^2}4}=\frac{\sqrt3}2\sqrt{gR}=0.866\cdot7.9=\mathbf{6.9}$ **km/s**.

**Step 3 (hard).** The stone is dropped not from the ground, but from the height $R$ above the tunnel. How fast is it in the centre?

*Answer:* Potential (lesson 6): start $-\frac{GM}{2R}$, centre $-\frac32\frac{GM}R$. Difference: $\frac{GM}R=gR$.

$v=\sqrt{2gR}=\mathbf{11.2}$ **km/s**: just the escape speed.

It is **not** one single oscillation: outside the force is $\frac1{r^2}$, inside $\propto r$. Energy does not care.

</details>

🎯 **More of this kind:** [M15](./02-solved-numericals.md#m15--hole-through-the-earth) · [A3](./02-solved-numericals.md#a3--tunnel-beside-the-centre) · [P40](./03-practice.md#p40--pressure-at-the-centre)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
