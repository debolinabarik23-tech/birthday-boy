HAPPY BIRTHDAY WEBSITE — SETUP GUIDE
=====================================

HOW TO OPEN IT
---------------
Just double-click index.html and it opens in your browser. That's it —
no installation, no server, nothing to set up. To send it to him, zip the
whole "birthday-website" folder and share the zip; he unzips it and opens
index.html the same way.

The passcode is: 1808


WHAT TO REPLACE
-----------------
1. MUSIC
   Put your song in the assets/ folder and name it exactly:
     assets/birthday-song.mp3
   (A silent placeholder mp3 is already there so nothing errors out —
   just overwrite it with the real file, same name.)

2. PHOTOS
   Replace these placeholder files in assets/ with real photos,
   keeping the exact same file names:
     birthday-childhood.jpg      → his childhood photo (greeting card)
     birthday-2022.jpg           → your 2022 birthday photo (memories page)
     photo-01.jpg … photo-10.jpg → the 10-photo gallery

   Any photo you don't replace will just show a soft placeholder instead
   of breaking the layout, so you can add photos gradually.

3. VIDEOS (memories 2023–2026 + the finale)
   The Memories section uses ONE PHOTO for 2022, and a SHORT VIDEO for
   each of 2023, 2024, 2025, and 2026. Put your clips in assets/ with
   these exact names (each should be under 3 minutes):
     birthday-2023.mp4
     birthday-2024.mp4
     birthday-2025.mp4
     birthday-2026.mp4

   There's also one more video for the very last page — the one revealed
   by the "This Is Not It" button at the end. Name it:
     final-surprise.mp4

   Placeholder clips are already in assets/ so nothing errors out — just
   overwrite them with your real videos, same names. MP4 (H.264) is the
   safest format for playing smoothly across phones and browsers; if your
   clip is in another format, convert it to .mp4 first. Videos load lazily
   and only start playing when tapped, so the page stays fast on mobile.

4. TEXT — NAMES, DATES, MESSAGES
   Open script.js in any text editor (Notepad, TextEdit, VS Code, etc.)
   Everything you'd want to personalize is at the very top, inside the
   CONFIG object — passcode, his name, your name, the greeting message,
   the memory captions, the gallery captions, the future message, the
   (now longer) letter, the two PDF file names, the final "I love you"
   line, and the finale page text (eyebrow, heading, message, closing
   line). Each line has a comment telling you what it controls.

   You do NOT need to touch index.html or style.css to edit any text.

5. THE TWO KEEPSAKE PDFs
   On the very last page, under the surprise video, there's a
   "Read It" button that reveals two cards: "My Letter" and "Your
   Greeting Card". Each opens a PDF in a new tab. Put your two PDFs
   in assets/ and name them exactly:
     assets/my-letter.pdf
     assets/greeting-card.pdf
   (Placeholder PDFs are already there so nothing errors out — just
   overwrite them with your real files, same names. If you'd rather use
   different file names, update CONFIG.letterPdf and
   CONFIG.greetingCardPdf in script.js to match.)


A FEW NOTES
--------------
- The site remembers where the music is playing/paused as you move
  between sections — it won't restart. It also automatically pauses
  itself whenever a memory or finale video is playing (so the song and
  the video's own audio never talk over each other), then picks back up
  once the video is paused.
- The little music button (bottom-right corner) appears after you enter
  the correct passcode, and lets you pause or resume the song.
- The "NO" button on the surprise question page playfully dodges taps,
  but always stays fully on-screen.
- Right after the greeting card, there's a small "make a wish" moment:
  he taps YES, a lit candle appears, and he blows it out by holding a
  button (or by actually blowing into his mic, if he allows it) — then
  "Happy Birthday, My Love!" appears with a little burst of hearts.
- On the letter page, there's a "This Is Not It" button that reveals
  the final page: a short message from you, the final-surprise.mp4
  video, a "Read It" button that opens your two keepsake PDFs, and a
  last "I love you" message to close out the site.
- The whole site is a single scrolling app (no page reloads), so
  navigating feels smooth and continuous — including the trip to the
  finale page.
- The whole design — colors, type, texture, and motion — has been given
  a warmer, more vintage, keepsake-letter feel, and every screen is
  fully responsive down to small phones.

Happy birthday to him. 💌
