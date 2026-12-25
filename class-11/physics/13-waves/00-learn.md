# Waves — Learn It Step by Step

> **Start here if the chapter is new for you.** From a stadium wave to pipes, strings, beats and the sound of a passing car.
> You need only: what a harmonic motion is ($x=A\sin\omega t$, phase, energy $\propto A^2$). For sound in air we take $v=340$ m/s.
> Already know it? Use [Concepts](./01-concepts.md) for revision.

> 🖨️ **Print it in colour:** [learn.pdf](./assets/learn.pdf)

## 📑 Lessons

1. [Something runs, but nobody runs](#l1) 🎬
2. [A photo and a film](#l2) 🎬
3. [Two speeds, do not mix them up](#l3) 🎬
4. [What makes a wave fast?](#l4) 🎬
5. [Loud and far away](#l5)
6. [Waves go through each other](#l6) 🎬
7. [Loud here, soft there](#l7) 🎬
8. [At the end of the rope](#l8) 🎬
9. [A wave that stands still](#l9) 🎬
10. [The guitar string](#l10) 🎬
11. [Air in a pipe](#l11) 🎬
12. [Two tones that nearly agree](#l12) 🎬
13. [The passing siren](#l13) 🎬
14. [Putting it together](#l14)

**How to use it:** one or two lessons a day. Guess before you read on. Solve the three steps on paper, then open the answers.

![The road of this chapter](./assets/learn/l0.webp)

---

<a id="l1"></a>
## 1. Something runs, but nobody runs

![1. Something runs, but nobody runs](./assets/learn/l1.webp)

🎬 **Moving picture.** A wave on a rope. The crests run to the right. Each red point only goes up and down.

![Moving picture: travel](./assets/anim/travel.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

In a stadium people stand up and sit down, one after the other. A wave runs round the stadium in half a minute. But no person has left his seat! What has moved?


**🤔 Think**

1. Each particle only swings about its place. It passes the movement on to its neighbour, a little later.
2. So what runs is the **shape** and the **energy**, not the matter.
3. While a particle makes **one** full swing (time $T$), the shape moves on by exactly **one** wavelength $\lambda$.
4. Speed = distance per time: $\frac\lambda T$.

**⭐ Result**

$$\boxed{v=\frac\lambda T=f\lambda}$$

- swinging **across**: transverse (rope, light)
- swinging **along**: longitudinal (sound: dense and thin zones)

The **source** decides $f$. The **material** decides $v$. $\lambda$ has to follow.

**🔍 Test it**

Voices from $100$ to $1000$ Hz: $3.4$ m to $34$ cm. A concert sounds the same in the last row: high and low tones arrive together, so $v$ does not depend on $f$. Correct.

**⚠️ A common wrong idea**

"If I shake the rope faster, the wave runs faster." The waves get **shorter**. The speed belongs to the rope.

</details>

### ✏️ Now you

![Now you: lesson 1](./assets/learn/l1-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 1](./assets/learn/l1-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why do you see the lightning before you hear the thunder?

*Answer:* Light needs almost no time. Sound needs $3$ s for one kilometre. Count the seconds and divide by $3$: the distance in km.

**Step 1 (easy).** A tone of $340$ Hz in air. Find its wavelength.

*Answer:* $\lambda=\frac{340}{340}=\mathbf1$ **m**.

**Step 2 (medium).** This tone goes into water, where sound has $1500$ m/s. What changes?

*Answer:* $f$ stays $\mathbf{340}$ **Hz**: at the surface each swing of the air makes one swing of the water.

$\lambda=\frac{1500}{340}=\mathbf{4.4}$ **m**.

**Step 3 (hard).** An earthquake sends two waves, with $8$ and $4.5$ km/s. At a station they arrive $70$ s apart. How far away was it?

*Answer:* $\frac d{4.5}-\frac d8=70$: $d\cdot(0.222-0.125)=70$: $d=\mathbf{720}$ **km**.

With three stations you find the place on the map.

</details>

🎯 **More of this kind:** [B1](./02-solved-numericals.md#b1--wavelength) · [B15](./02-solved-numericals.md#b15--echo) · [P1](./03-practice.md#p1--speed) · [P2](./03-practice.md#p2--period) · [P5](./03-practice.md#p5--in-space) · [P6](./03-practice.md#p6--shortest-echo) · [P7](./03-practice.md#p7--what-we-hear) · [P14](./03-practice.md#p14--into-the-water)

---

<a id="l2"></a>
## 2. A photo and a film

![2. A photo and a film](./assets/learn/l2.webp)

🎬 **Moving picture.** Above: a photo of the whole rope at one moment. Below: the film of the one red point. Both curves look alike, but they tell different things.

![Moving picture: film](./assets/anim/film.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A wave depends on two things: **where** you look and **when**. Take a photo: you see the whole rope at one moment. Or watch one point for a while: you see one point at all times. The two pictures look alike. That is the trap.


**🤔 Think**

1. **Photo** ($t$ fixed): a sine curve along $x$. From crest to crest: $\lambda$. So $y=A\sin(kx)$ with $k=\frac{2\pi}\lambda$.
2. **Film of one point** ($x$ fixed): a sine curve along $t$. From crest to crest: $T$.
3. Let the photo **run** to the right with $v$: the shape at the time $t$ is the old one moved by $vt$. So put $x-vt$ for $x$: $y=A\sin k(x-vt)$.
4. $kv=\frac{2\pi}\lambda\cdot\frac\lambda T=\omega$.

**⭐ Result**

$$\boxed{y=A\sin(kx-\omega t)\qquad k=\frac{2\pi}\lambda,\quad\omega=\frac{2\pi}T,\quad v=\frac\omega k}$$

**Minus: to the right. Plus: to the left.**

**🔍 Test it**

Follow a crest: $kx-\omega t$ must stay the same. When $t$ grows, $x$ must grow, too: to the right. Correct.

**⚠️ A common wrong idea**

"Minus means backward, so to the left." Just the opposite. Test it with the crest, every time.

</details>

### ✏️ Now you

![Now you: lesson 2](./assets/learn/l2-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 2](./assets/learn/l2-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** You see a sine curve in a book. How do you know if the distance of two crests is $\lambda$ or $T$?

*Answer:* Read the **axis**. $x$ in metres: a photo, $\lambda$. $t$ in seconds: a film, $T$. The curve itself does not tell.

**Step 1 (easy).** $y=0.02\sin(4\pi x-200\pi t)$ (m, s). Find $\lambda$, $f$ and $v$.

*Answer:* $k=4\pi$: $\lambda=\mathbf{0.5}$ **m**. $\omega=200\pi$: $f=\mathbf{100}$ **Hz**. $v=\frac{200}4=\mathbf{50}$ **m/s**, to the right.

**Step 2 (medium).** A wave runs to the left with $10$ m/s, amplitude $3$ cm, wavelength $2$ m. Write its equation.

*Answer:* $k=\pi$, $f=\frac{10}2=5$, $\omega=10\pi$: $y=\mathbf{0.03\sin(\pi x+10\pi t)}$.

**Step 3 (hard).** A pulse has the shape $y=\dfrac4{(x-3t)^2+2}$ (cm, s). Find its speed, its greatest height, and where its top is at $t=2$ s.

*Answer:* Every function of $x-vt$ is a running wave: $v=\mathbf3$ **cm/s** to the right.

Greatest when the bracket is zero: $\frac42=\mathbf2$ **cm**, at $x=3t=\mathbf6$ **cm**.

</details>

🎯 **More of this kind:** [B2](./02-solved-numericals.md#b2--reading-a-wave) · [M1](./02-solved-numericals.md#m1--write-the-equation) · [P16](./03-practice.md#p16--another-wave) · [A13](./02-solved-numericals.md#a13--a-running-pulse)

---

<a id="l3"></a>
## 3. Two speeds, do not mix them up

![3. Two speeds, do not mix them up](./assets/learn/l3.webp)

🎬 **Moving picture.** Where does each point go next? Look at the wave a moment later. In front of a crest the points go up, behind it they go down.

![Moving picture: points](./assets/anim/points.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

The wave runs with $50$ m/s to the right. How fast is a point of the rope? It never goes to the right at all. It goes up and down, sometimes fast, sometimes not at all.


**🤔 Think**

1. One point makes a harmonic motion: greatest speed $A\omega$, in the middle. At the crest it stands still.
2. Points along the rope do the same thing, but **later**. The delay is an angle: one $\lambda$ is $360^\circ$.
3. Which way does a point go next? Shift the photo a little in the running direction and look.
4. In numbers: the shape runs by with $v$. If the rope is steep, the point must move fast: $v_{point}=-v\cdot$ slope.

**⭐ Result**

$$\boxed{v_{point,max}=A\omega\qquad\Delta\varphi=\frac{2\pi}\lambda\Delta x}$$

**🔍 Test it**

Two points one $\lambda$ apart: $360^\circ$: they move together. Half a $\lambda$: $180^\circ$, always opposite. Correct.

**⚠️ A common wrong idea**

"$v=f\lambda$ is the speed of the particles." It is the speed of the **shape**. $f\lambda$ and $A\omega$ have nothing to do with each other.

</details>

### ✏️ Now you

![Now you: lesson 3](./assets/learn/l3-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 3](./assets/learn/l3-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Can a point move faster than the wave?

*Answer:* In the formula yes, if $A\omega\gt v$, that is $A\gt\frac\lambda{2\pi}$: a very steep wave. For normal small waves the points are much slower.

**Step 1 (easy).** Two points are a quarter wavelength apart. Find the phase difference.

*Answer:* $\frac{360^\circ}4=\mathbf{90^\circ}$. When one is at the top, the other is in the middle.

**Step 2 (medium).** $y=0.02\sin(4\pi x-200\pi t)$: compare the greatest speed of a point with the wave speed.

*Answer:* $A\omega=0.02\cdot628=\mathbf{12.6}$ **m/s**, the wave has $\mathbf{50}$ **m/s**.

**Step 3 (hard).** At one place this rope rises by $1$ cm per $10$ cm to the right. In which direction and how fast does this point move now?

*Answer:* Slope $+0.1$. The wave runs to the right: what is **left** of the point comes to it next, and there the rope is lower. So it moves **down**.

$v_{point}=-50\cdot0.1=\mathbf{-5}$ **m/s**.

</details>

🎯 **More of this kind:** [B3](./02-solved-numericals.md#b3--speed-of-a-particle) · [B5](./02-solved-numericals.md#b5--phase) · [P3](./03-practice.md#p3--twice-as-fast) · [P8](./03-practice.md#p8--half-a-wavelength) · [P42](./03-practice.md#p42--tiny-motion)

---

<a id="l4"></a>
## 4. What makes a wave fast?

![4. What makes a wave fast?](./assets/learn/l4.webp)

🎬 **Moving picture.** Sound in air. Dense zones run to the right. Each layer only swings about its own place.

![Moving picture: sound](./assets/anim/sound.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Put your ear on a railway track: you hear the train long before the air brings its sound. Pull a rope tighter: the pulse runs quicker. There are always the same two players.


**🤔 Think**

1. Each piece must pull its neighbour along. A **stiffer** connection does this more quickly.
2. **Heavier** pieces are slower to move.
3. So always: speed $=\sqrt{\frac{\text{stiffness}}{\text{inertia}}}$, like $\omega=\sqrt{\frac km}$.
4. Rope: stiffness = tension $T$, inertia = mass per metre $\mu$.
5. Gas: stiffness is $\gamma p$, inertia $\rho$. More pressure also means more density: it cancels. Left: only the **temperature** and the kind of gas.

**⭐ Result**

$$\boxed{v_{rope}=\sqrt{\frac T\mu}\qquad v_{gas}=\sqrt{\frac{\gamma RT}M}}$$

($T$ on the left is the tension, on the right the temperature in kelvin.) Water and steel: $\sqrt{\frac B\rho}$, $\sqrt{\frac Y\rho}$.

**🔍 Test it**

Air $340$, water $1500$, steel $5000$ m/s. Steel is much denser, but **much** stiffer. Correct.

**⚠️ A common wrong idea**

"Denser material, slower sound." Only if the stiffness is the same.

</details>

### ✏️ Now you

![Now you: lesson 4](./assets/learn/l4-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 4](./assets/learn/l4-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** On a mountain the air pressure is much lower. Is sound slower there because of this?

*Answer:* Not because of the pressure: density falls in the same way. But it is **colder** up there, and that makes it a little slower.

**Step 1 (easy).** A rope has $50$ g per metre and is pulled with $80$ N. Find the wave speed.

*Answer:* $\sqrt{\frac{80}{0.05}}=\mathbf{40}$ **m/s**.

**Step 2 (medium).** At $0$ °C sound has $331$ m/s. At which temperature is it $10\thinspace\%$ faster?

*Answer:* $v\propto\sqrt T$: $T=273\cdot1.1^2=330$ K $=\mathbf{57}$ **°C**. (Not $10\thinspace\%$ of the temperature, and never in °C!)

**Step 3 (hard).** Someone breathes in helium ($M=4$, $\gamma=1.67$) and talks (air: $M=29$, $\gamma=1.4$). How much faster is the sound in his throat? What happens to his voice?

*Answer:* $\sqrt{\frac{1.67/4}{1.4/29}}=\sqrt{8.65}=\mathbf{2.9}$ times faster.

The throat is a pipe with fixed length: its own tones go up by $2.9$ (lesson 11). So he sounds like a duck. The vocal cords themselves swing as before.

</details>

🎯 **More of this kind:** [B4](./02-solved-numericals.md#b4--wave-on-a-string) · [B6](./02-solved-numericals.md#b6--hot-air) · [M3](./02-solved-numericals.md#m3--hanging-rope) · [M4](./02-solved-numericals.md#m4--stretched-wire) · [M14](./02-solved-numericals.md#m14--voice-with-helium) · [P17](./03-practice.md#p17--hydrogen-and-oxygen) · [A2](./02-solved-numericals.md#a2--rope-with-a-load)

---

<a id="l5"></a>
## 5. Loud and far away

![5. Loud and far away](./assets/learn/l5.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Ten violins are not ten times as loud as one. And a whisper and a jet engine differ by a factor of a million million in energy, but our ear can take both. How does it do that?


**🤔 Think**

1. A wave carries energy. Intensity $I$ = power through one square metre.
2. Energy of a swing goes with $A^2$ (and $f^2$). So $I\propto A^2$.
3. A small source sends its power into a growing ball surface $4\pi r^2$: $I\propto\frac1{r^2}$, so $A\propto\frac1r$.
4. The ear counts in **factors**: each step of $\times10$ in intensity feels like one equal step more. That is the decibel.

**⭐ Result**

$$\boxed{I=\frac P{4\pi r^2}\qquad\beta=10\lg\frac I{I_0}\ \text{dB}}$$

$\times10$ in $I$: $+10$ dB. $\times2$: $+3$ dB. $I_0=10^{-12}\ \mathrm{W/m^2}$, the softest sound we hear.

**🔍 Test it**

$100$ times the intensity: $10\lg100=20$: two steps. Correct.

**⚠️ A common wrong idea**

"Two machines with $80$ dB make $160$ dB." The **intensities** add: twice as much: $83$ dB.

</details>

### ✏️ Now you

![Now you: lesson 5](./assets/learn/l5-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 5](./assets/learn/l5-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** $0$ dB: does this mean no sound?

*Answer:* No. It means $I=I_0$, the limit of hearing. Softer sounds have negative decibels.

**Step 1 (easy).** You go three times as far from a loudspeaker. What happens to intensity and amplitude?

*Answer:* Intensity $\mathbf{\frac19}$, amplitude $\mathbf{\frac13}$.

**Step 2 (medium).** One singer has $60$ dB. Find the level of $2$, $10$ and $100$ equal singers.

*Answer:* $+3$, $+10$, $+20$: $\mathbf{63}$, $\mathbf{70}$, $\mathbf{80}$ **dB**.

**Step 3 (hard).** At $10$ m a machine has $80$ dB. At which distance does it have only $40$ dB (no loss in the air)?

*Answer:* $40$ dB less: intensity $10^4$ times smaller. $I\propto\frac1{r^2}$: $r$ is $100$ times larger: $\mathbf{1000}$ **m**.

</details>

🎯 **More of this kind:** [B13](./02-solved-numericals.md#b13--three-times-as-far) · [B14](./02-solved-numericals.md#b14--decibel) · [M15](./02-solved-numericals.md#m15--levels) · [P9](./03-practice.md#p9--amplitude-and-intensity) · [P41](./03-practice.md#p41--half-the-amplitude)

---

<a id="l6"></a>
## 6. Waves go through each other

![6. Waves go through each other](./assets/learn/l6.webp)

🎬 **Moving picture.** Two pulses meet. For a moment they add. Then each runs on as if nothing had happened.

![Moving picture: meet](./assets/anim/meet.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two balls that meet bounce. Two waves that meet **do not care**. Many people talk in a room, and each voice still arrives unchanged. What happens at the moment they meet?


**🤔 Think**

1. A point of the rope gets two orders at once: "go up $3$" and "go down $1$". It obeys both: up $2$.
2. So at every place and every moment: **add the displacements**, with signs.
3. Afterwards each wave runs on, unchanged.
4. This simple rule is the key to all that follows: loud and soft places, standing waves, beats.

**⭐ Result**

$$\boxed{y=y_1+y_2}$$

It is called superposition.

**🔍 Test it**

Two equal pulses, one up, one down: when they lie on each other, the rope is **straight**. A moment later both are there again. Seen in every experiment. Correct.

**⚠️ A common wrong idea**

"When the rope is straight, the energy has vanished." The rope is flat, but it **moves**: all the energy is in the speed of its points.

</details>

### ✏️ Now you

![Now you: lesson 6](./assets/learn/l6-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 6](./assets/learn/l6-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How does the flat rope "know" that it must form the two pulses again?

*Answer:* From the velocities of its points. A photo does not show them. A flat rope at rest and a flat rope in motion look the same.

**Step 1 (easy).** At one place wave 1 gives $+3$ cm and wave 2 gives $-2$ cm. Find the displacement.

*Answer:* $\mathbf{+1}$ **cm**.

**Step 2 (medium).** Two equal waves, one phase difference: $0^\circ$, $120^\circ$, $180^\circ$. Which amplitudes come out?

*Answer:* Add arrows (Oscillations, lesson 11): $\mathbf{2A}$, $\mathbf A$, $\mathbf0$.

**Step 3 (hard).** Two rectangular pulses, each $4$ cm long, $2$ cm and $1$ cm high, run toward each other with $1$ cm/s each. Their fronts are $6$ cm apart. When do they touch, how long do they overlap, and how high is it at most?

*Answer:* They approach with $2$ cm/s: touch after $\frac62=\mathbf3$ **s**.

They overlap until both lengths have passed: $\frac{4+4}2=\mathbf4$ **s**. In the middle of this time (at $5$ s) they cover each other completely: $\mathbf3$ **cm** high along $4$ cm.

</details>

🎯 **More of this kind:** [P19](./03-practice.md#p19--two-waves-meet) · [M13](./02-solved-numericals.md#m13--number-of-loops) · [P37](./03-practice.md#p37--three-waves)

---

<a id="l7"></a>
## 7. Loud here, soft there

![7. Loud here, soft there](./assets/learn/l7.webp)

🎬 **Moving picture.** Two loudspeakers in step. The listener moves. When the paths differ by a whole wavelength it is loud, by half a wavelength it is soft.

![Moving picture: path](./assets/anim/path.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two loudspeakers play the same tone. Walk through the room: loud, soft, loud, soft. At the soft places **two** speakers make less sound than one!


**🤔 Think**

1. Both waves start in step. But they have **different ways** to you.
2. What counts is the path difference $\Delta s=s_1-s_2$, measured in wavelengths.
3. A whole number of $\lambda$: crest meets crest: loud.
4. Half a $\lambda$ more: crest meets valley: soft.
5. In between: phase difference $\frac{2\pi}\lambda\Delta s$, then add arrows.

**⭐ Result**

$$\boxed{\text{loud: }\Delta s=n\lambda\qquad\text{soft: }\Delta s=\left(n+\tfrac12\right)\lambda}$$

If a reflection turns one of them upside down, loud and soft change places.

**🔍 Test it**

On the middle line both ways are equal: $\Delta s=0$: loud for **every** tone. Correct.

**⚠️ A common wrong idea**

"At the soft places energy is destroyed." It is missing there and is found at the loud places: there it is $4$ times (not twice) that of one speaker.

</details>

### ✏️ Now you

![Now you: lesson 7](./assets/learn/l7-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 7](./assets/learn/l7-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** At a soft place you switch off one of the speakers. What do you hear?

*Answer:* It gets **louder**. Now nobody cancels the other wave.

**Step 1 (easy).** $\lambda=0.5$ m. Loud or soft for $\Delta s=1$ m, and for $1.25$ m?

*Answer:* $1=2\lambda$: **loud**. $1.25=2.5\lambda$: **soft**.

**Step 2 (medium).** Two speakers in step stand $3$ m apart. You stand $4$ m straight in front of one of them. Which is the lowest tone that is soft for you? The lowest (except $0$) that is loud?

*Answer:* Way to the other one: $\sqrt{9+16}=5$ m, $\Delta s=1$ m.

Soft: $\frac\lambda2=1$, $\lambda=2$ m: $\mathbf{170}$ **Hz**. Loud: $\lambda=1$ m: $\mathbf{340}$ **Hz**.

**Step 3 (hard).** Two waves have the intensities $9:1$. Compare the intensities of loud and soft places.

*Answer:* Amplitudes: $3:1$ (first take the root!). Loud: $3+1=4$, soft: $3-1=2$.

Intensities: $16:4=\mathbf{4:1}$.

</details>

🎯 **More of this kind:** [M2](./02-solved-numericals.md#m2--loud-and-soft) · [M12](./02-solved-numericals.md#m12--two-loudspeakers) · [A8](./02-solved-numericals.md#a8--walking-between-two-sources) · [P28](./03-practice.md#p28--two-ways-for-the-sound) · [P40](./03-practice.md#p40--with-end-correction)

---

<a id="l8"></a>
## 8. At the end of the rope

![8. At the end of the rope](./assets/learn/l8.webp)

🎬 **Moving picture.** The same pulse runs to a fixed and to a free end. From the fixed end it comes back upside down, from the free end upright.

![Moving picture: reflect](./assets/anim/reflect.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Send a pulse along a rope that is tied to a wall. It comes back, **upside down**. Now the end can slide on a pole. It comes back **upright**. Why?


**🤔 Think**

1. **Fixed end:** it cannot move. So there the two waves must always add to zero. The returning one must be the opposite of the arriving one.
2. In words: the rope pulls the wall up, the wall pulls the rope **down**.
3. **Free end:** nothing holds it. It swings higher, up to twice as high, and sends the pulse back upright.
4. **Joint** of two ropes: something in between. A part comes back, a part goes on. A heavier rope acts like a wall, a lighter one like a free end.

**⭐ Result**

$$\boxed{\text{fixed or heavier: upside down }(180^\circ)\qquad\text{free or lighter: upright}}$$

At a joint: $A_{back}=\dfrac{v_2-v_1}{v_2+v_1}A$, $A_{on}=\dfrac{2v_2}{v_1+v_2}A$.

**🔍 Test it**

Wall: $v_2=0$: $A_{back}=-A$. Same rope: $v_1=v_2$: nothing comes back. Correct.

**⚠️ A common wrong idea**

"Sound cannot be reflected at the **open** end of a pipe. It simply goes out." A part comes back! Without this no flute would play.

</details>

### ✏️ Now you

![Now you: lesson 8](./assets/learn/l8-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 8](./assets/learn/l8-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** What stays the same when a wave goes over a joint: $f$, $v$ or $\lambda$?

*Answer:* $f$. The joint swings, and it swings equally for both ropes.

**Step 1 (easy).** You clap your hands and hear the echo after $0.5$ s. How far is the wall?

*Answer:* There **and back**: $\frac{340\cdot0.5}2=\mathbf{85}$ **m**.

**Step 2 (medium).** A pulse of height $6$ cm goes from a light rope ($20$ m/s) into a heavy one ($10$ m/s). Find both new pulses.

*Answer:* $A_{back}=\frac{10-20}{30}\cdot6=\mathbf{-2}$ **cm** (upside down). $A_{on}=\frac{20}{30}\cdot6=\mathbf{4}$ **cm**.

Check at the joint: $6-2=4$. Both sides have the same height. Correct.

**Step 3 (hard).** Which part of the energy goes on into the heavy rope?

*Answer:* Back: same rope, energy $\propto A^2$: $\left(\frac26\right)^2=\frac19$. So $\mathbf{\frac89}$ goes on.

(Not $\left(\frac46\right)^2$: in the other rope the same amplitude carries another energy.)

</details>

🎯 **More of this kind:** [A1](./02-solved-numericals.md#a1--where-two-ropes-meet) · [P26](./03-practice.md#p26--pulse-on-a-rope) · [P32](./03-practice.md#p32--thin-and-thick) · [P34](./03-practice.md#p34--direct-and-reflected)

---

<a id="l9"></a>
## 9. A wave that stands still

![9. A wave that stands still](./assets/learn/l9.webp)

🎬 **Moving picture.** Two equal waves run against each other. Their sum stands: the black nodes never move.

![Moving picture: standing](./assets/anim/standing.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Shake a rope that is tied to a wall. At most rhythms: chaos. At some special rhythms suddenly beautiful bellies appear, with points between them that do not move at all.


**🤔 Think**

1. The wave runs to the wall and comes back. Now two equal waves run **against** each other.
2. At some places they are always opposite: always zero: **node**.
3. In the middle between two nodes they are always in step: double amplitude: **antinode**.
4. From node to node: half a wavelength.
5. In formulas: $A\sin(kx-\omega t)+A\sin(kx+\omega t)=2A\sin kx\cdot\cos\omega t$. Place and time are **separated**: nothing runs any more.

**⭐ Result**

$$\boxed{y=2A\sin kx\cos\omega t\qquad\text{node to node: }\frac\lambda2}$$

**🔍 Test it**

$\sin kx=0$ at $x=0,\frac\lambda2,\lambda$ …: these points rest for ever. Correct.

**⚠️ A common wrong idea**

"From node to the next antinode is half a wavelength." It is a **quarter**. Draw it once, and you will never forget it.

</details>

### ✏️ Now you

![Now you: lesson 9](./assets/learn/l9-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 9](./assets/learn/l9-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** How do two points in the same belly move, compared with each other?

*Answer:* In step: both up, both down, only with different amplitudes. Points in neighbouring bellies are opposite. In a **running** wave it is the other way round: equal amplitudes, different phases.

**Step 1 (easy).** In a standing wave of $50$ Hz the nodes are $20$ cm apart. Find $\lambda$ and the speed of the waves.

*Answer:* $\lambda=\mathbf{0.4}$ **m**, $v=50\cdot0.4=\mathbf{20}$ **m/s**.

**Step 2 (medium).** $y=0.04\sin(5\pi x)\cos(40\pi t)$ (m, s). Find the two running waves and the distance of the nodes.

*Answer:* Each has the amplitude $\mathbf{0.02}$ **m**, $k=5\pi$, $\omega=40\pi$, $v=\mathbf8$ **m/s**, one to each side.

$\lambda=0.4$ m: nodes every $\mathbf{0.2}$ **m**.

**Step 3 (hard).** For this wave: how much time passes between two moments at which the rope is completely straight? Where is the energy then?

*Answer:* $\cos(40\pi t)=0$ twice in each period. $T=\frac{2\pi}{40\pi}=0.05$ s: every $\mathbf{0.025}$ **s**.

Then all energy is **kinetic**. A quarter period later all points rest and it is all elastic.

</details>

🎯 **More of this kind:** [B9](./02-solved-numericals.md#b9--open-pipe) · [M5](./02-solved-numericals.md#m5--standing-wave) · [P4](./03-practice.md#p4--node-and-antinode) · [P15](./03-practice.md#p15--counting-nodes) · [A6](./02-solved-numericals.md#a6--statements-about-standing-waves) · [A14](./02-solved-numericals.md#a14--energy-in-a-string)

---

<a id="l10"></a>
## 10. The guitar string

![10. The guitar string](./assets/learn/l10.webp)

🎬 **Moving picture.** The four lowest tones of a string. More loops, higher tone. Each has nodes at both ends.

![Moving picture: modes](./assets/anim/modes.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Pluck a guitar string: always the same tone. Press it on a fret: higher. Tighten it: higher. The thick string: lower. One picture explains all three.


**🤔 Think**

1. Both ends are fixed: **nodes**. Between them only whole loops fit: $1,2,3$ …
2. One loop is $\frac\lambda2$. So $n$ loops: $L=n\frac\lambda2$.
3. All other waves cancel themselves after a few reflections. Only these stay.
4. The speed is given by the string: $v=\sqrt{\frac T\mu}$. Then $f=\frac v\lambda$.

**⭐ Result**

$$\boxed{f_n=\frac{n\thinspace v}{2L}=\frac n{2L}\sqrt{\frac T\mu}\qquad n=1,2,3,\dots}$$

Shorter, tighter, lighter: higher.

**🔍 Test it**

Half the length: twice the frequency: one octave higher. Every guitar shows it: the fret in the middle. Correct.

**⚠️ A common wrong idea**

"First overtone means $n=1$." The lowest tone is $n=1$. The **first overtone** is the next one, $n=2$.

</details>

### ✏️ Now you

![Now you: lesson 10](./assets/learn/l10-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 10](./assets/learn/l10-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A string swings with $n=1$ and $n=2$ at the same time. Is this possible?

*Answer:* Yes, that is what always happens (superposition). The mixture makes the sound colour: that is why a guitar and a violin sound different at the same pitch.

**Step 1 (easy).** A string is $0.5$ m long, the waves run with $200$ m/s. Find the two lowest tones.

*Answer:* $\frac{200}{1}=\mathbf{200}$ **Hz** and $\mathbf{400}$ **Hz**.

**Step 2 (medium).** The tone should become $10\thinspace\%$ higher. By how much must the tension grow?

*Answer:* $f\propto\sqrt T$: $T\cdot1.1^2$: $\mathbf{21\thinspace\%}$ more.

**Step 3 (hard).** A $0.75$ m long string answers to $420$ Hz and to $490$ Hz, and to nothing in between. Find its lowest tone and the wave speed.

*Answer:* Neighbouring tones differ by $f_1$: $490-420=\mathbf{70}$ **Hz**. ($420=6\cdot70$, $490=7\cdot70$: fits.)

$v=2Lf_1=1.5\cdot70=\mathbf{105}$ **m/s**.

</details>

🎯 **More of this kind:** [B7](./02-solved-numericals.md#b7--guitar-string) · [M6](./02-solved-numericals.md#m6--tightening-a-string) · [P30](./03-practice.md#p30--pressing-the-string) · [P31](./03-practice.md#p31--upper-and-lower-half) · [A3](./02-solved-numericals.md#a3--two-wires-one-node)

---

<a id="l11"></a>
## 11. Air in a pipe

![11. Air in a pipe](./assets/learn/l11.webp)

🎬 **Moving picture.** Air swings in an open and in a closed pipe. At a closed end the air stands still, at an open end it swings most.

![Moving picture: pipes](./assets/anim/pipes.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Blow over an empty bottle: a deep tone. Fill in some water: higher. Bottle, flute, organ: a column of air swings like a string, but with **other ends**.


**🤔 Think**

1. **Closed end:** the air cannot move into the wall: node.
2. **Open end:** the air moves freely in and out: antinode.
3. **Open pipe:** antinode – node – antinode is the simplest: $L=\frac\lambda2$. Then every whole number fits.
4. **Closed pipe:** node – antinode: $L=\frac\lambda4$. The next possible: $\frac34\lambda$, $\frac54\lambda$: only **odd** numbers.

**⭐ Result**

$$\boxed{\text{open: }f_n=\frac{n\thinspace v}{2L}\qquad\text{closed: }f=\frac v{4L}\cdot(1,3,5,\dots)}$$

**🔍 Test it**

Close one end of a pipe with your hand: the tone drops by an octave (half the frequency). Correct.

**⚠️ A common wrong idea**

"The curve in the pipe shows how the air goes up and down." The air swings **along** the pipe. The curve only shows how **much** at each place.

</details>

### ✏️ Now you

![Now you: lesson 11](./assets/learn/l11-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 11](./assets/learn/l11-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Where is the pressure change greatest, at the open or at the closed end?

*Answer:* At the **closed** end. The air is pressed against the wall and pulled away. At the open end the pressure is always that of the room.

**Step 1 (easy).** A pipe is $0.25$ m long. Find the two lowest tones, closed at one end, and open at both.

*Answer:* Closed: $\frac{340}{1}=\mathbf{340}$, then $3\cdot340=\mathbf{1020}$ **Hz**. Open: $\frac{340}{0.5}=\mathbf{680}$ and $\mathbf{1360}$ **Hz**.

**Step 2 (medium).** Over a tube with water a fork of $500$ Hz is loud for an air column of $16$ cm and again for $50$ cm. Find the speed of sound and the end correction.

*Answer:* From one to the next: $\frac\lambda2=34$ cm: $\lambda=0.68$ m, $v=\mathbf{340}$ **m/s**.

$\frac\lambda4=17$ cm, but measured $16$: the antinode lies $\mathbf1$ **cm** outside. By using the **difference** you do not need it.

**Step 3 (hard).** The first overtone of a closed pipe is as high as the first overtone of an open one. Compare the lengths.

*Answer:* Closed: $\frac{3v}{4L_c}$. Open: $\frac{2v}{2L_o}=\frac v{L_o}$. Equal: $\frac{L_c}{L_o}=\mathbf{\frac34}$.

</details>

🎯 **More of this kind:** [B8](./02-solved-numericals.md#b8--closed-pipe) · [M8](./02-solved-numericals.md#m8--resonance-tube) · [M9](./02-solved-numericals.md#m9--closed-and-open) · [P11](./03-practice.md#p11--flute) · [P12](./03-practice.md#p12--bottle) · [P21](./03-practice.md#p21--which-pipe) · [P22](./03-practice.md#p22--pipe-in-water) · [P38](./03-practice.md#p38--how-many-tones) · [P39](./03-practice.md#p39--warm-organ) · [A12](./02-solved-numericals.md#a12--string-and-pipe)

---

<a id="l12"></a>
## 12. Two tones that nearly agree

![12. Two tones that nearly agree](./assets/learn/l12.webp)

🎬 **Moving picture.** Two tones with slightly different frequencies. They get in step and out of step again: loud, soft, loud, soft.

![Moving picture: beats](./assets/anim/beats.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

Two guitar strings, nearly the same tone. Together they sound like "wau – wau – wau". A guitar player turns the peg until the "wau" gets slower and stops. What is he listening to?


**🤔 Think**

1. At the start both are in step: loud.
2. One is a little faster. It runs ahead. When it is **half** a swing ahead, both cancel: soft.
3. When it is a **whole** swing ahead, they are in step again: loud.
4. So one "wau" = one whole swing more. How many per second? The difference of the frequencies.

**⭐ Result**

$$\boxed{f_{beat}=|f_1-f_2|}$$

You hear the **mean** tone, and it gets loud and soft.

**🔍 Test it**

$10$ and $9$ swings in one second: difference one swing: one beat. Count it in the moving picture. Correct.

**⚠️ A common wrong idea**

"$4$ beats with a $256$ Hz fork: so it has $260$ Hz." Or $252$! The beats do not tell which side. You need a second test.

</details>

### ✏️ Now you

![Now you: lesson 12](./assets/learn/l12-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 12](./assets/learn/l12-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why does a piano tuner like it when the beats get **slower**?

*Answer:* Then the two frequencies come nearer. No beats at all: equal.

**Step 1 (easy).** Forks with $256$ and $260$ Hz sound together. What do you hear?

*Answer:* A tone of $258$ Hz with $\mathbf4$ beats per second.

**Step 2 (medium).** An unknown fork makes $4$ beats with a $256$ Hz fork. With a little wax on the **unknown** one there are $3$. Find its frequency.

*Answer:* $252$ or $260$. Wax makes it slower. From $252$ it would go away from $256$: more beats. From $260$ it comes nearer: fewer. So $\mathbf{260}$ **Hz**.

**Step 3 (hard).** Two equal strings have $200$ Hz. The tension of one is raised by $2\thinspace\%$. How many beats?

*Answer:* $f\propto\sqrt T$: half of it: $1\thinspace\%$: $202$ Hz. $\mathbf2$ **beats** per second.

</details>

🎯 **More of this kind:** [B10](./02-solved-numericals.md#b10--beats) · [M7](./02-solved-numericals.md#m7--unknown-fork) · [P10](./03-practice.md#p10--piano-tuner) · [P20](./03-practice.md#p20--two-bridges) · [P23](./03-practice.md#p23--row-of-forks) · [P29](./03-practice.md#p29--time-between-beats)

---

<a id="l13"></a>
## 13. The passing siren

![13. The passing siren](./assets/learn/l13.webp)

🎬 **Moving picture.** A moving source. In front the waves are pressed together, behind they are pulled apart.

![Moving picture: doppler](./assets/anim/doppler.svg)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

An ambulance passes: "eee – ooo". High when it comes, low when it goes. The siren itself has not changed, the driver hears always the same tone.


**🤔 Think**

**The source moves**

1. It sends out one crest, runs after it, and sends the next one from **nearer**. So the waves in front are shorter: $\lambda'=\frac{v-v_s}f$.
2. Shorter waves, same speed: more per second arrive.

**You move**

3. The waves in the air are normal. But you run toward them and meet more per second: $v+v_o$ instead of $v$.

4. Both together: top = how fast the waves meet you, bottom = how they are pressed.

**⭐ Result**

$$\boxed{f'=f\thinspace\frac{v\pm v_{observer}}{v\mp v_{source}}}$$

**Toward** each other: make the fraction larger (top $+$, bottom $-$). **Away:** smaller.

**🔍 Test it**

$v_s\to v$: the bottom goes to zero, all waves pile up: the bang of a jet plane. Correct.

**⚠️ A common wrong idea**

"While the car comes nearer, the tone gets higher and higher." At constant speed it is high **all the time** and falls when the car passes. Only the **loudness** grows.

</details>

### ✏️ Now you

![Now you: lesson 13](./assets/learn/l13-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 13](./assets/learn/l13-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** Why are "source moves" and "you move" with the same speed not exactly the same?

*Answer:* Sound has a medium, the air. If the source moves, the waves in the air are changed. If you move, they are not. (Light has no medium: there both are the same.)

**Step 1 (easy).** A siren has $640$ Hz. The car drives with $20$ m/s. What do you hear when it comes and when it goes?

*Answer:* $640\cdot\frac{340}{320}=\mathbf{680}$ **Hz**, $640\cdot\frac{340}{360}=\mathbf{604}$ **Hz**.

**Step 2 (medium).** Now the siren stands and you drive toward it with $20$ m/s.

*Answer:* $640\cdot\frac{360}{340}=\mathbf{678}$ **Hz**: nearly, but not exactly the same as $680$.

**Step 3 (hard).** A car with $20$ m/s drives toward a wall and sounds its $640$ Hz horn. Which tone does the **driver** hear from the wall?

*Answer:* Two steps. The wall "hears" a coming source: $680$ Hz. It sends this back, as a source at rest.

The driver runs toward it: $680\cdot\frac{360}{340}=\mathbf{720}$ **Hz**. In one: $640\cdot\frac{v+u}{v-u}$. A police radar works like this.

</details>

🎯 **More of this kind:** [B11](./02-solved-numericals.md#b11--coming-nearer) · [B12](./02-solved-numericals.md#b12--you-move) · [M10](./02-solved-numericals.md#m10--horn-and-wall) · [M11](./02-solved-numericals.md#m11--chasing-the-siren) · [P13](./03-practice.md#p13--same-car) · [P18](./03-practice.md#p18--twice-the-speed-of-sound) · [P24](./03-practice.md#p24--driving-away) · [P25](./03-practice.md#p25--before-and-after) · [P33](./03-practice.md#p33--bat-and-wall) · [P43](./03-practice.md#p43--shock-cone) · [P44](./03-practice.md#p44--moving-earth) · [P45](./03-practice.md#p45--finding-a-planet) · [A4](./02-solved-numericals.md#a4--wind) · [A5](./02-solved-numericals.md#a5--whistle-on-a-string) · [A7](./02-solved-numericals.md#a7--matching-wavelengths) · [A9](./02-solved-numericals.md#a9--blood-flow) · [A10](./02-solved-numericals.md#a10--faster-than-sound) · [A11](./02-solved-numericals.md#a11--passing-by-at-a-distance) · [A15](./02-solved-numericals.md#a15--running-galaxy)

---

<a id="l14"></a>
## 14. Putting it together

![14. Putting it together](./assets/learn/l14.webp)

<details><summary>📝 Text version (copy / search)</summary>


**👀 See it**

A closed pipe, $25$ cm long, and a string, $50$ cm long and $1$ g per metre, sound together with their lowest tones. You hear $4$ beats per second. If you tighten the string a little, the beats get slower. Find the tension.


**🤔 Think**

Cut the problem into small, known questions:

1. **Pipe:** closed, lowest tone: $\frac{340}{4\cdot0.25}=340$ Hz.
2. **Beats:** the string has $336$ or $344$ Hz.
3. **Which one?** Tighter = higher. The beats get slower, so it comes nearer to $340$ from **below**: $336$ Hz.
4. **String:** $v=2Lf=2\cdot0.5\cdot336=336$ m/s.
5. **Tension:** $T=\mu v^2=0.001\cdot336^2=113$ N.

**⭐ Result**


| You read | Think of |
|---|---|
| ends, loops, resonance | node or antinode at the ends, fit $\frac\lambda4$, $\frac\lambda2$ |
| two sources, two ways | path difference |
| two nearly equal tones | beats, two possible answers |
| something moves | Doppler; a wall: two steps |
| other tension, other gas | $v$ changes, then $f$ or $\lambda$ |

$$\boxed{\text{what is fixed here: }f,\ v\text{ or }\lambda?}$$

**🔍 Test it**

Check with the result: $T=113$ N gives $\sqrt{113\thinspace000}=336$ m/s, $f=336$ Hz, $4$ beats with $340$. Correct.

**⚠️ A common wrong idea**

Starting to calculate before asking what is fixed. In a pipe with fixed length $\lambda$ is fixed. At a joint $f$ is fixed. In still air $v$ is fixed.

</details>

### ✏️ Now you

![Now you: lesson 14](./assets/learn/l14-ladder.webp)

<details><summary>✅ Answers</summary>

![Answers: lesson 14](./assets/learn/l14-answers.webp)

</details>

<details><summary>📝 Text version (questions and answers)</summary>

**Explain it.** A pipe gets warmer. Which of $f$, $v$, $\lambda$ change (length nearly the same)?

*Answer:* $\lambda$ is fixed by the length. $v$ grows with the temperature, so $f$ grows, too: a cold flute sounds too low.

**Step 1 (easy).** In the example: by which factor must the tension grow until the beats stop?

*Answer:* $\left(\frac{340}{336}\right)^2=\mathbf{1.024}$: $2.4\thinspace\%$ more.

**Step 2 (medium).** A fork with $510$ Hz is moved with $2$ m/s away from you, toward a wall. You hear it directly and by the wall. How many beats?

*Answer:* Directly (moves away from you): $510\cdot\frac{340}{342}=507$ Hz.

To the wall (moves toward it), and the wall sends it to you unchanged: $510\cdot\frac{340}{338}=513$ Hz. $\mathbf6$ **beats** per second.

**Step 3 (hard).** Two loudspeakers face each other and play $340$ Hz in step. You walk from one to the other with $2$ m/s. How often per second does it get loud? Find it in **two** ways.

*Answer:* **Standing wave:** $\lambda=1$ m, loud places every $\frac\lambda2=0.5$ m. $\frac2{0.5}=\mathbf4$ per second.

**Doppler and beats:** from the front $340\cdot\frac{342}{340}=342$, from behind $340\cdot\frac{338}{340}=338$ Hz. $342-338=\mathbf4$ beats.

Two lessons, one truth. If two ways give the same, you can trust your answer.

</details>

🎯 **More of this kind:** [M9](./02-solved-numericals.md#m9--closed-and-open) · [P27](./03-practice.md#p27--loudspeaker) · [P35](./03-practice.md#p35--what-is-true) · [P36](./03-practice.md#p36--matching-formulas)

---

**Next:** [Concepts for revision →](./01-concepts.md) · [Solved Numericals →](./02-solved-numericals.md)
