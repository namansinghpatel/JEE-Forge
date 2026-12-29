# Notes — Linear Programming

## ✍️ My notes

- **[notes.md](./notes.md)** — my summary, takeaways and doubts. **Start here.**
- **My handwritten pages** — scroll down, they open right here.

<!-- MY-PAGES: one line per photo, newest last. Example:
### 2026-12-24 · Topic name
![Topic name](./my-pages/2026-12-24-topic-name-01.jpg)
-->

_No pages yet._ To add one: put the photo in `my-pages/`, named like `2026-12-24-topic-name-01.jpg`, and ask Claude to add it here.

---

## ⚠️ Mistakes in the notes

**Chapter notes (PDF, 14 pages).** The theory is right, but **many worked examples use false corners** (points that break a condition). Each line below was calculated again:

| Page | Problem | It shows | Correct |
|---|---|---|---|
| 4, example 2 | largest area with $200$ m of fence | as an LPP | $Z=xy$ is not linear: not an LPP |
| 8, no. 8.3 | min $2x+3y$; $x+2y\ge6$, $x\ge1$, $y\ge1$ | $5$ at $(1,1)$ | $1+2\lt6$. Minimum $9.5$ at $\left(1,\frac52\right)$ |
| 11, no. 11.1 | max $50x+40y$; $2x+y\le100$, $x+2y\le80$ | $2600$ at $(20,40)$ | $20+80\gt80$. Maximum $2800$ at $(40,20)$ |
| 11, no. 11.2 | min $10x+12y$; $4x+2y\ge40$, $2x+5y\ge50$ | $100$ at $(10,0)$ | $20\lt50$. Minimum $152.5$ at $(6.25,7.5)$ |
| 11, no. 11.3 | min $6x+8y$; $x+y\ge15$, $3x+5y\ge70$ | $90$ at $(15,0)$ | $45\lt70$. Minimum $115$ at $(2.5,12.5)$; whole trips: $116$ at $(2,13)$ |
| 12, no. 12.1 | the same region as 11.1 | $3200$ at $(0,80)$ | $160\gt80$. Maximum $2800$ at $(40,20)$ |
| 12, no. 12.2 and 14, no. 4 | min $10x+12y$; $2x+y\ge4$, $3x+2y\ge5$ | $30$ at $(0,2.5)$ | $2.5\lt4$. Minimum $20$ at $(2,0)$ |
| 12, no. 12.3 | value at $(12,15)$ | $24\,600$ | $24\,000$ (the final answer is right) |
| 12, no. 12.4 | max $3000x+5000y$; $2x+y\le100$, $x+3y\le180$ | $348\,000$ at $(36,48)$ | $36+48\cdot3=180$, but $72+48\gt100$. Maximum $332\,000$ at $(24,52)$ |
| 13, Q 9 | which point satisfies $x+y\le4$? | $(3,2)$ | $3+2=5$: **none** of the four |

---

## 📎 Material (Google Drive)

Sign in with the Google account these files are shared with.

| Folder | What is inside |
|---|---|
| **[Notes](https://drive.google.com/drive/folders/1lZ4jFt2DRWcZwR-4UlS6Ynxn71h66FB4)** | chapter notes |
| **[Formulas](https://drive.google.com/drive/folders/1RM3H4P1GVFCeWqGGnLzazNoODLCxJGKN)** | one-page formula sheet |
