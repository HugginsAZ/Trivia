# Bullseye Bill's CEU Trivia

A live, phone-based trivia game for Arizona pest management CEU courses. The instructor runs the **host screen** on the projector; participants join from their phones with a 6-digit code. Bullseye Bill hosts.

**Live site:** https://hugginsaz.github.io/Trivia/

| Page | Who uses it |
|---|---|
| `host.html` | Instructor, on the projector computer |
| `play.html` | Participants, on their phones (the QR code on the host screen opens it with the code filled in) |
| `index.html` | Landing page: enter a code, or go to the host screen |

## Running a game

1. Open `https://hugginsaz.github.io/Trivia/host.html` on the projector computer.
2. Choose topics, number of questions, seconds per question, scoring and teams. Click **Open the game room**.
3. Participants scan the QR code (or go to the site and enter the code), type their name, and pick a team if teams are on.
4. Click **Start game**. Press **Space** (or the yellow button) to reveal answers and move to the next question.
5. Click **End game** at any time to get the final rankings. Click **Download results (CSV)** for an attendance and score record.

**Scoring**
- *First correct answer* (default): the fastest correct answer gets 1,000 points. Ties in points are broken by number of correct answers.
- *Speed scoring*: everyone who's right scores 500 to 1,000 points, depending on how fast they answered.
- *Teams*: team score is the total of its members' points. The average per player is shown too.

**Good to know**
- The host computer *is* the game server: keep the host tab open for the whole game. If it closes or refreshes, reopen `host.html` and click **Resume game**. Players reconnect automatically and keep their scores.
- The game prefers questions that haven't been used in earlier games on that computer, so a multi-day course doesn't repeat. Click **(reset)** in setup to start fresh.
- Phones connect to the host peer-to-peer (WebRTC, through the free PeerJS service). Most phone and venue networks work. A locked-down corporate or guest Wi-Fi can occasionally block it; cellular data is a reliable fallback.

## Question pool

`assets/questions.js` holds about 540 multiple-choice questions in 12 topics, drawn from the CEU reference library (Arizona statutes and R3-8 rules, Core and Cat 1 manuals, the termite and pest training manuals, Truman's Guide, the Premise 75 label, WPS, EPA's poisoning manual, UA Extension kissing bug and termite publications, and medical entomology texts).

Each question looks like this:

```js
{ "c": "Arizona Laws & Rules",          // topic (used for the topic filter)
  "q": "Within how many days ...?",      // question
  "a": "30 calendar days",               // correct answer
  "w": ["7 days", "10 days", "60 days"], // three wrong answers
  "e": "A.R.S. 3-3631 requires ...",     // explanation shown at the reveal
  "s": "A.R.S. Title 3, Ch. 20" }        // source shown at the reveal
```

To add, fix or remove a question, edit the file on GitHub (pencil icon) and commit. Answer order is shuffled every time, so the correct answer can always go in `"a"`.

## Bullseye Bill

- **Still image:** add `bill.png` to the repo root. Until then, a bullseye badge stands in.
- **Animated clips:** add short MP4 clips to `assets/bill/`. Each one is used automatically if present:

| File | When it plays |
|---|---|
| `idle.mp4` | Loops when nothing else is happening |
| `talk.mp4` | Loops in the lobby and while a question is up |
| `thumbsup.mp4` | Answer reveal when someone got it right, and on phones that answered correctly |
| `nobody.mp4` | Reveal when nobody got it, and on phones that missed |
| `celebrate.mp4` | Final rankings |

Keep each clip under about 1-2 MB (a few seconds, 480px or smaller) so phones load them quickly. Clips play muted.
