# Chacha's Happy Buddy — local upgrade pack

These files were edited **only in Grok**. Nothing was pushed to GitHub.

Copy these over the same names in your existing `ccgame` folder (keep your `assets/` music, stickers, animals):

- `index.html`
- `game.js`
- `styles.css`

Then open the game the same way as before (`start-ipad.bat` or GitHub Pages).

## What this pack adds

1. **Clothes / Colors / Numbers topics**  
   Clothes was already in the question bank but hidden inside Home. Colors and Numbers are new (ages 3+ essentials).

2. **Pig buddy**  
   Uses the `assets/animals/pig.svg` you already have. Pig also has two treat rounds (apple, ball).

3. **Kitchen Find room**  
   Third Find scene using food items already in the project.

4. **English / 中文 / EN+中文**  
   Title button `EN / 中文` or Settings → Language. Chinese uses a system 中文 voice when the iPad/PC has one.

5. **Word only speak style**  
   Settings → Speak style → “Word only”. Good for drilling just *apple / 苹果*.

6. **Daily streak**  
   Shown on the title screen. Counts consecutive calendar days with a finished Play/Find run.

## Ideas not built yet (good next steps)

- **Parent gate** on Settings / Reset (hold 3s or 1+2+3 tap) so Chacha cannot wipe stickers.
- **More animals with unique treats** (you already have hex-dino art unused).
- **Memory match** mini-game with the same item art.
- **Trace the letter** for A–Z after they know the word.
- **Two-player “hot seat”** on iPad: pass the tablet, keep two sticker books.
- **Better offline cache** — `sw.js` still only pre-caches a few files; add new category assets if you later draw color cards.
- **Traditional vs Simplified** toggle (this pack uses 简体 labels).
- **Record Chacha’s voice** praising “好棒！” instead of the robot voice.
- **Gentle timer-free daily quest**: “3 colors + 3 numbers today”.

## How to test quickly

1. Title → Language until it says `中文`.
2. Play → Pig → Colors → Easy.
3. Finish a 5-question run (Settings → Play length 5) and check the streak line.
4. Find → Kitchen.
