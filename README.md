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

The questions live in plain text files in `questions/`, one question per line:

```
# Topic name
Question? | Correct answer | Wrong 1 ; Wrong 2 ; Wrong 3 | Explanation shown at the reveal | SOURCECODE
```

- `questions/sources.txt` lists every reference the pool draws on: a short code, the name shown at the reveal, and the file in `C:\Workspace\references`. Every question ends with one of those codes.
- `tools/build.py` checks the files and regenerates `assets/questions.js`, which is what the game loads. Don't edit `questions.js` by hand.
- Answer order is shuffled each time, so the correct answer always goes second on the line.

### Name That Pest (photo questions)

`questions/photo-species.txt` lists the pests (common names only), a look-alike group for each, and the ID tip shown at the reveal. `questions/photos.txt` lists the photos. Every photo is a research-grade iNaturalist observation licensed **CC0 or CC BY**, both of which allow commercial use with credit. The build refuses any other license. The photographer credit shows on screen with every photo.

Wrong answers for photo questions are picked at game time from the same look-alike group, so players have to tell a bark scorpion from a stripe-tailed scorpion, not a scorpion from a mouse.

### Keeping answers fair

The build reports how often the correct answer is the longest choice. Aim for 35% or less (random chance is 25%). When writing new questions, keep the right answer short and give at least one wrong answer real detail.

### When references change

**Adding a reference:** put the PDF in `C:\Workspace\references`, then ask Claude to "add trivia questions from <file name>." Claude reads it, adds a line to `sources.txt`, writes questions tagged with the new code, checks them against the document, rebuilds and pushes.

**Removing a reference:** delete its line from `sources.txt`, then run the build (or ask Claude to "remove <reference> from the trivia pool"). The build lists every question that still uses the retired code, so none are missed.

**Fixing or dropping one question:** edit or delete its line in the matching `questions/*.txt` file, then rebuild. For a quick typo fix, editing `assets/questions.js` directly on GitHub also works, but the next rebuild overwrites it unless the text file gets the same fix.

## Bullseye Bill

Bill's clips are cut from the original Bullseye Bill video:

| File | Where it plays |
|---|---|
| `bill.png` | Still image of Bill, used in the corner and whenever no clip is playing |
| `assets/bill/intro.mp4` | The full video, played once, in the host lobby and on the phone join screen |
| `assets/bill/thumbsup.mp4` | Answer reveal when someone got it right, and on phones that answered correctly |
| `assets/bill/celebrate.mp4` | Final rankings, on the projector and on every phone |

To swap in new footage, replace a file with an MP4 of the same name. Keep clips short and under about 1 MB so phones load them quickly. Clips play muted, because browsers block autoplay with sound.
