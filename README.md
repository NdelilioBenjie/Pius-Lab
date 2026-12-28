# Pius-Lab

Pius-Lab has two parts:

- **A teaching platform** for Physics and Mathematics, from Form One to Form Six. It follows the chapter order of the Tanzania Institute of Education (TIE) textbooks.
- **The Academic Office**, a private space for the Academic Master, Mr Pius Kailembo, St. Ursula Mtumba Girls Secondary School, Dodoma. It covers the timetable, teachers, classes, analytics and the teacher-on-duty roster.

It is a static site plus one Netlify Function, with data in Netlify Blobs. There is no build step and no database to set up.

## What is inside

**Teaching**
- **O level**:
  - Physics, Forms 1–4 (31 chapters);
  - Basic Mathematics, Forms 1–4 (27 chapters).
- **A level**:
  - Physics, Forms 5–6 (14 chapters);
  - Advanced Mathematics, Forms 5–6 (17 chapters).
- Every chapter has a lesson, a self-marking quiz, a written assignment and a working area.
- O-level Physics chapters also have key equations with units, a worked example and an exam tip.
- **Practicals**: 30 on-screen simulators. Three are new for A level: projectile motion, simple harmonic motion, and charging a capacitor.
- **Working area**: a smart whiteboard.
  - Write with a pen, stylus, finger or mouse. Pressure is used, and the palm is ignored once a stylus is in use.
  - Highlighter, eraser, shapes and text.
  - Lined, dotted or graph paper.
  - Pages, full screen for teaching, and save as a picture.
  - A function plotter: type `y = x^2 − 4`, `sin(x)`, `(x+1)/(x−2)` and so on.
- **Assignments**:
  - Every chapter has one.
  - Mr Kailembo can also set his own, with marks and a due date.
  - Students hand in typed answers, whiteboard working and a photo of their exercise book.
  - He marks with a score and feedback, or returns work for correction.
- **Live classes**:
  - Use BigBlueButton once a server is connected (Settings, or the environment variables below). Until then they open in Jitsi Meet, so they work from day one.
  - Students join from 15 minutes before the start.
- **Tuition**:
  - Students request one-to-one or group help, online or in person.
  - Accepting an online request can create a private live class.
- **Accounts**:
  - Students request an account. Mr Kailembo accepts it and sets the password.
  - Reports can be printed or downloaded as CSV.

**Academic Office**
- **Today**: his lessons today (now and next), the teachers on duty this week, the timetable status, things waiting in teaching, a to-do list and important dates.
- **Subject mapper**:
  - A grid of subjects × classes. Each square holds the teacher and the time a week: 160 min (4 × 40), 200 min (5 × 40), 240 min or any other amount, plus double lessons.
  - Change the teacher of any subject in any class.
- **Before you generate**: checks for classes over capacity, overloaded or unavailable teachers, allocations without a teacher, and duplicates.
- **Generator**:
  - Places every lesson with no class or teacher clashes.
  - Doubles never cross the break or lunch.
  - Each subject is spread across the week, and long runs for teachers are avoided.
- **Timetable views**:
  - Class, teacher, whole school, and the free teachers in each period (for cover).
  - Click two squares to swap lessons; the swap is checked for clashes.
  - Print (A4 landscape) and CSV.
- **Teachers**: a personal timetable, load, and the periods each teacher is not available. Add, edit or remove teachers.
- **Classes**: Forms 1–6, subjects per class, and how full each class's week is.
- **Analytics**:
  - Teacher load against limits, and the fairness of the spread.
  - Periods per class and per subject, and the periods with no teacher.
  - Lessons per day for each teacher.
- **Teacher on duty**: a fair weekly rotation for the term, editable by hand, with a duty report for each week. Printable.
- **School day**:
  - Start time, lesson length, number of lessons, and the breaks.
  - The default is 7:20–2:40 with 40-minute lessons, break 10:00–10:30, lunch 1:10–2:00 and a final lesson 2:00–2:40, giving 9 lessons a day and 45 periods a week.
  - Subjects, load limits, and backup and restore.

The office starts with the allocations from Mr Kailembo's teacher list. Physics for Forms III B and IV B is left without a teacher (the vacancy), and so is HTM for Form II. Form V and VI PCM are set up with no teachers yet. The top of the original list was cut off, so Madame Marium's HTM classes should be confirmed.

## Sign in

| Who | Sign in with | Password |
|---|---|---|
| Pius Kailembo (teacher and Academic Master) | 0759 615 684 (any format: 0759615684, +255 759 615 684) | `piu987` |

Change this password after the first sign-in: Teaching, then Settings. Students sign in with the email or phone number on their request.

## Deploy on Netlify

1. Push this folder to a GitHub repository.
2. In Netlify, choose **Add new site → Import an existing project**, then pick the repository.
3. The settings come from `netlify.toml` (publish `public`, functions `netlify/functions`). Deploy.
4. Optional environment variables (Site configuration → Environment variables):
   - `PIUS_LAB_SECRET`: a long random string for signing sessions. If you leave it out, one is created and stored automatically.
   - `BBB_URL` and `BBB_SECRET`: your BigBlueButton server, for example `https://bbb.example.com/bigbluebutton/`, and the shared secret from `bbb-conf --secret`.

Drag-and-drop deploys do not run functions, so deploy from Git or with the Netlify CLI.

**Jitsi Meet note:** on the free meet.jit.si service, the first person into a room may be asked to sign in (Google, GitHub or Facebook) to start the meeting. Mr Kailembo should open each class first. A BigBlueButton server removes this step.

## Run it locally

```
npm install
npm run dev        # http://localhost:8888  (PORT=8899 npm run dev for another port)
```

The local server keeps data in `dev/data.json`.

## Files

- `netlify/functions/api.mjs`: sign-in, accounts, progress, assignments, tuition, live classes, and the Academic Office document.
- `public/js/app.js`: the teaching platform.
- `public/js/office.js`: the Academic Office.
- `public/js/tt.js`: the timetable engine (school day, checks, generator, analytics, duty rotation) and the starting data.
- `public/js/board.js`: the working area and function plotter.
- `public/js/kit.js`, `sims-phys*.js`: the practical simulators.
- `public/js/data-*.js`: lesson content (`data-physics*.js`, `data-maths-*.js`, `data-phy-extra.js`).
