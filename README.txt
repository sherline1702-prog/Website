SUJITH'S 20TH BIRTHDAY STORY
====================================

OPEN THE WEBSITE
Open index.html in a modern browser. This project uses HTML, CSS, and vanilla
JavaScript and needs no build step. The home-page video surprise uses four
hinted freehand shapes and does not need Firebase or a public HTTPS deployment.

SEPARATE PAGES
  index.html        Opening surprise and birthday welcome
  people.html       Family photos
  girlfriend.html   Caroline and Sujith's photos together
  friends.html      Birthday wishes from 6 friends
  game.html         Photo puzzle that unlocks a QR code for the birthday videos
  my-photos.html    Private, locally saved personal photo album
  letter.html       Password-locked birthday letter and "Read this when" notes
  celebration.html  Birthday cake, gift box, and grand finale

Family, Caroline, and friends now have separate pages. The shared navigation and
floating quick-action menu link to every page. The
visual theme uses the sky-blue palette, DM Sans body text, DM Serif Display
headings, softly lifted photo and chapter cards, and subtle sparkles. Sujith's
cover photo fills the background across the site; a light overlay keeps text
easy to read.

PHOTO PUZZLE
Put the sixteen shuffled pieces from assets/photos/puzzle.png back together to
reveal the video surprise. Pieces can be dragged or selected and placed with
taps.
The QR code opens the birthday story video at assets/photos/Story/story.mp4.
Scan it with a phone after publishing the site at a
public HTTPS address. When opened directly from index.html on a computer, the
local file address is not phone-accessible.

HOME VIDEO SURPRISE
Click "Open Your Surprise", solve each clue, and draw the hinted shape by hand
on the blank canvas. The sketch can be a little rough; each recognized shape
reveals one word. Join the four words and enter them to play
assets/photos/Story/story.mp4. This is a fun front-end puzzle, not private
security: the answers and video URL can be inspected in the public files.

The Story video is about 376 MB; standard GitHub uploads reject files larger
than 100 MB. To publish it there, compress it below that limit or host the video
separately and update the video URLs.

On the Finale page, tapping "Tap to Open" plays the same video in a fullscreen
player.

PAGE NAVIGATION
The pages have a suggested path, with a next-page button at the bottom of each
page: Home → Family → Caroline → Friends → Photo Puzzle → My Photos → Letter →
Finale. The Finale button returns to Home. Visitors can still use the navigation
menu to open pages in any order.

MY PHOTOS
Choose an image, paste one from the clipboard, or drop an image onto the page.
Preview and optionally name it, then save it to the album. The page stores the
image in IndexedDB in that browser on that device; it does not upload photos to
the website. The album is not shared between browsers or devices and may be
removed if browser data is cleared. Photo storage requires browser support for
IndexedDB; if opening the files directly does not allow storage, serve the
folder locally or publish it over HTTPS.

PERSONAL PHOTOS
The active galleries currently use 38 supplied photos: eight Sujith portraits,
14 family photos, 13 Caroline and Sujith photos, and three Friend 3 photos. The
full-page background uses a supplied Sujith portrait directly.

Photo arrays near the top of script.js list the exact image filenames.
Family, Caroline, and friend photos are configured there and shown on their
respective pages. Captions are editable in script.js.

LETTER ACCESS CODE
The birthday letter is hidden until the right code is entered. The code is
currently "Sujith". Four staged hints on the locked-letter screen lead to it.
Change LETTER_CODE in script.js to use a different code. This is a fun front-end
surprise, not secure private storage: website source files can be inspected.

FRIENDS' WISHES
Edit the wishes array near the top of script.js. Replace each placeholder name
and message with the correct friend's actual name and complete birthday wish.
Priyooooo (Friend 1) has a voice note at assets/photos/voice/Priyooooo.ogg.
Sinthiya (Friend 3) has a supplied wish and three photos in assets/photos/Friends.
Yuvasri (Friend 4) has a supplied wish. Add her photos if they are supplied.
Laxmiiii (Friend 5) has a supplied wish.
The website includes exactly 6 independently accessible entries and a "Read
Every Wish" button.

FINAL REVIEW
The last page asks Sujith how the website made him feel. His response is saved
in that browser and can be shared from the review form.
No message or reply forms appear on the home, friends' wishes, or letter pages.

PERSONAL COPY
Edit the welcome/story/family/couple text directly in the relevant HTML files.
The personal letter remains unchanged in letter.html. Other pages use Sujith's
name; asset filenames remain unchanged.

BACKGROUND MUSIC
The background song is assets/Theansudare.mp3. The site tries to start it on
page load and begins on the first visitor interaction if the browser blocks
autoplay. Playback time and preference are remembered across page navigation
in the current browser tab. The music control can pause or resume the song.
Blowing out the candles plays the voice clip in
assets/happy-birthday-sujith.wav and pauses the song while it plays. If the
clip cannot play, the browser says "Happy birthday, Sujith!" instead. The song
resumes afterward if it was playing before; opening the gift stops the greeting
immediately.

INTERACTIONS
- Opening welcome modal, toast notifications, sparkles and confetti
- Responsive navigation, reading progress, back-to-top, persistent music,
  pause/resume visual effects, and quick birthday reminders
- The former story page redirects to the birthday home page
- Photo galleries and lightboxes
- Family/couple note popups and 6 independently readable friend wishes
- Letter hidden behind code, plus eight supportive "Read this when..." notes
- Birthday wish, blow-out/relight candles, animated gift and finale confetti
- Cinematic candle-blow reveal, spoken birthday greeting, and music ducking
- Floating quick navigation, pause/resume visual effects, and a rotating birthday reminder
- All dialogs close with Escape, their close button, or a backdrop click
- Reduced-motion preference support; no photo, music, tracking, or wish uploads

PUBLISH FREE WITH GITHUB PAGES
1. Create a GitHub repository and add all project files and the assets folder.
2. In that repository, open Settings → Pages.
3. Under "Build and deployment", select "Deploy from a branch".
4. Choose the main branch and the root folder, then Save.
5. Wait for GitHub Pages to publish; open the URL shown in the Pages settings.
6. Recheck that the Story video is hosted at the URL used in index.html.

Keep personal files local unless you intentionally include them in your public
repository. Do not add private wishes or photos to a public repository unless
you are comfortable with them being publicly accessible.
