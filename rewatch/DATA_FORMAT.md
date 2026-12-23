# What Rewatch saves

`Rewatch.data()` gives one object. Save it as it is, alone or as a field of your own data file.

## The top of the object

| Field | What it holds |
|---|---|
| `rewatch` | The version of Rewatch that recorded the session. |
| `format` | The format of the data. `2` since 23 December 2026: the state of the page is kept with the events (see "The state of the page"). A file without this field was made before: it still replays, with the words, the pictures and the named steps compared only. |
| `credit` | One sentence: who made Rewatch (Himalaya Girard), its licence, and how to cite it. |
| `started` | The date and time the page opened (UTC). |
| `time_origin` | The same moment in milliseconds since 1 January 1970. Every `t` below is counted from it. |
| `seed` | The seed given to `Math.random()`. With it the replay draws what the participant got. |
| `page` | `path`: the last two parts of the page's address. `query`: what followed the `?`, with participant identifiers replaced by `REDACTED`. |
| `device` | The browser (`agent`), the language, the time zone, the size of the screen and of the window, `dpr` (the pixel ratio: zoom times screen density), `touch`, `fine_pointer` (a mouse or trackpad is there), `pointer_main` (fine, coarse or none) and `hover`, and `webdriver` (true when the browser said it was driven by a program). |
| `settings` | Some of the settings in use: `fullscreen`, `key`, `moveEveryMs`, `readWpm`, `seedRandom`, `media`, `dates`, and `channels` when the page sent itself messages (see below). |
| `fullscreen` | `mode`, `available`, and `exits`: one entry per exit, with `t`, `reason` (`fullscreen` or `window`) and `out_ms`, the time away; `also_left_full_screen` when the participant left the window and then full screen; `quiet` when the guard was not on. |
| `moves_stopped`, `timers_stopped` | Present, and true, when the session passed the limit of events or of timer runs. |
| `traps` | The word asked by each hidden sentence. |
| `attention` | The answer to the attention question, with each move of the line. |
| `events` | The list of events, in order. |
| `timers`, `timer_names` | When each timer and animation frame of the study ran (see below). |
| `dates` | Each reading of the computer's clock by the study (see below). `dates_stopped` is present, and true, when more readings of the date or of the page's clock were made than are kept (300,000 entries each). |
| `clock`, `sound_clock`, `frame_lags`, `idle` | The readings of the page's clock and of the sound card's clock, the time given to each animation frame, and the idle time announced to each function run when the browser was idle (see below). Each is present only when there is something to keep. |
| `randoms` | What `crypto.getRandomValues` (the bytes, as hexadecimal text) and `crypto.randomUUID` gave the study, in order, up to 100,000 bytes. `randoms_stopped` is present, and true, past that. |
| `fields` | A reminder of what each kind of event holds, saved with the data. |

## The events

Each event has `t` (milliseconds since the page opened), `e` (its kind), and the fields of its kind. `tg` is the element concerned, as a CSS path. `u: 1` means the event was made by code, not by a person. A key going down, a press, a release, a click and a field change made by a person also have `el`, `af` and sometimes `an` (see "The state of the page").

| Kind | Fields |
|---|---|
| `open` | Rewatch started. `nav` (navigate, reload, back_forward), `wd`, `ht`. `first_script: false` when a library was loaded before Rewatch. |
| `dom_ready`, `loaded` | The page is read; the page and its files are loaded. |
| `keydown`, `keyup` | `k` the key, `c` the physical key, `kc` its old numeric code, `r: 1` when held, `m` the modifiers (S shift, C ctrl, A alt, M meta), `tg`. |
| `input` | A field changed. `v` the whole text or value after the change (pasted text included), or `on` for a box; `sel` for a menu where several lines can be chosen (the numbers of the chosen lines, from 0); for a text already 20 characters long, `ad` (what this key added at its end) or `cut` (how many characters it took off its end) in place of `v`; `it` how (insertText, deleteContentBackward, insertFromPaste...); `ty` the kind of field when it is not plain text. A password gives `len` only, a file field `files` (how many) only. |
| `change` | A field was committed (a menu, a slider, a box): `v` or `on`, and `ty`, `len` or `files` as for `input`. |
| `pointerdown`, `pointerup` | `x`, `y` in pixels of the window, `b` the button when not the main one, `pt` for touch or pen, `m` the modifiers held (as for a key), `tg`. `nm: 1` when the browser gave the page no `mousedown` (or `mouseup`) after it: a press on a disabled button, or a press the study cancelled. The replay then makes none either. |
| `click`, `dblclick`, `contextmenu` | `x`, `y`, `tg`, `b`, `pt` and `m` as for a press, and for a click `txt`, the text of the button or link, and `dt: 2` for the second click of a double click. |
| `move` | The pointer's place: `x`, `y`. One every 50 ms by default, every position while a button is held, the first one on each new element (with `ov`: the tag, id and classes of that element), and the latest one right before a key. |
| `scroll` | `tg`, `top`, `left`, `max`. |
| `resize` | `wd`, `ht`, `dpr`. |
| `window_blur`, `window_focus` | The browser window lost the keyboard, or has it again. |
| `visibility` | `v`: hidden or visible (another tab, a minimised window). |
| `fs` | The page entered (`on: true`) or left full screen. |
| `fullscreen` | The guard: `state` is asked, entered, refused (with `why`), given up (after two refusals), not available, or released by the study. |
| `leave`, `return` | The participant left (`reason`) and came back (`reason`, `ms` away). `quiet: 1` when the guard was not on. |
| `paste`, `copy`, `cut` | `tg`, `len`: the number of characters, never the text. |
| `focusin` | A field got the keyboard: `tg`. |
| `screen` | What is on screen changed: `h` a fingerprint of the words and of the pictures shown, `words`, `txt` the first 160 characters of the words. Since format 2 also `s`, `y` and `rd` (see "The state of the page"). |
| `state` | The state of the page changed and its words did not (a dot was lit, a box ticked, a value typed): `h`, `s`, `y`, `rd` as in `screen`. |
| `mark` | A step named by the study: `name`, then the study's own fields (plain data only; a field named `t`, `e` or `name` is not kept). |
| `note` | Something else the study kept with `Rewatch.note()`: `name`, then its fields. |
| `trap` | A hidden sentence was made for a question (when the study called `Rewatch.hiddenSentence`, which can be well before the question is shown): `key`, `word`. |
| `read_wait` | `Rewatch.afterReading()` made a page wait `ms`. |
| `attention` | The attention answer: `value`. |
| `net` | The server answered: `k` the method, address and query (identifiers replaced), `i` which request to that address, `st` the status, `ct` the kind of content, `fail: 1` when the request failed. For `XMLHttpRequest` (`x: 1`) also `body`, a short text answer, or `pass: 1` when it was not kept. What the page sent is never kept. |
| `netbody` | For `fetch`: the study has the whole text of the answer. `k`, `i`, and `body` (kept for the replay, up to 200,000 characters each and 2 MB in all) or `pass: 1` when it was not kept. |
| `media` | A sound, a video, or a picture the study loaded itself reached a moment. `type`: for a sound or a video, `loadedmetadata`, `loadeddata`, `canplay`, `canplaythrough`, `play`, `playing`, `pause`, `ended`, `seeked`, `error`; `decoded` for a sound decoded with Web Audio, `resumed` when the sound card woke up; for a picture, `load` or `error`. `k` says which one: `m3` the third sound or video the study made, `i2` the second picture it loaded, `a1` the first Web Audio sound started, `d1` the first decoding, `r1` the first waking of the sound card, `@` and a CSS path for a sound or video written in the page. `fail: 1` when a decoding failed. |
| `dialog` | A small window of the browser was answered: `kind` (alert, confirm, prompt), `r` what the participant answered. |
| `res` | A file of the study (an image, a sound, a script) finished loading: `k` its address. The replay waits for the ones that came after the page was loaded. |
| `error` | An error in the page: `msg`, `src`, `line`. |
| `end` | `Rewatch.finish()` was called. |
| `pagehide`, `beforeunload`, `online`, `offline` | As named. |

## The state of the page

The words on screen do not tell everything a participant did. A click that lights one dot of a rating scale changes a class, not a word. Since format 2 the state is kept in two ways, and the replay compares both.

With each key going down, press, release, click and field change made by a person:

- `el` is the element as the event reached it, before the study answered. A short text in seven parts separated by `|`: what is ticked, selected or disabled (`c`, `d`, `s`, and `i` with a number for each chosen line of a menu); a fingerprint of its value, for a field (`*` for a secret field); a fingerprint of its other attributes; of its style; of its first 200 characters of text; of the elements it sits in (up to four: their tag, id, classes and style); then its own tag, id and classes, in clear.
- `af` is the same element once the study had answered the event (its handlers, and what they started at once), in the same form: `=` when nothing of it changed, `gone` when it is no longer in the page. It is left out when that look could not be taken (the study ended first).
- `an` says how many other events (pointer moves left out) and timer runs were noted between the event and that look, when there were any: the replay looks at the same moment.

With each `screen` and `state` event:

- `s` is a fingerprint of the state of the whole page: for each element its tag, id and classes, what is ticked, selected or disabled, the value of a field, and its attributes (up to 6,000 elements).
- `y` is a fingerprint of the styles written on the elements themselves (a colour or a place that the study's code sets). A style is read without the prefix some browsers add to a property (`-webkit-user-select` is read as `user-select`). Two families of browsers can still write the same style in other words: replayed in another family than the participant's, a difference in styles alone is given as a thing to know, not as a difference.
- `rd` is how many random numbers the study had drawn from `Math.random()`.

A fingerprint is a short number made from the text (8 hexadecimal characters): it tells whether two texts are the same, not what they are. Nothing of a part marked `data-rewatch="private"` is in `el`, `af`, `s` or `y`, and no value of a secret field.

## The timers

A timer asked for 500 ms runs after 503, or much later when the tab is in the background. To replay a session exactly, Rewatch notes the moment each timer and each animation frame of the study really ran.

`timers` is a flat list of numbers, four per run:

1. which function (a place in `timer_names`);
2. which timer of that function (the difference from the last run of the same function);
3. when, in tenths of a millisecond (the difference from the run before);
4. how many events had been recorded before it, `res` events left out (the difference from the run before).

You never need to read it yourself; the replay does.

## The clocks

A study that makes a name or a seed from the date must get the same date in the replay. So each time the study reads the computer's clock (`Date.now()`, `new Date()`), Rewatch notes what it got.

`dates` is a flat list of numbers, three for each reading that gave another date than the reading before:

1. its place in the session: the key, click, answer of the server or timer run during which it was read (counted as events and timer runs before it, `res` events left out; the difference from the entry before);
2. which reading it was at that place (0 for the first);
3. the date, in milliseconds since 1 January 1970 (the difference from the entry before).

The replay gives each date back at its place: when the study reads the clock while the same key, click or timer is being lived again. A wait in a loop on the date reads it many thousands of times for a few values: only the values are kept.

`clock` is about the page's own clock (`performance.now()`). The replay's clock stands at the moment each key, click or timer began; the study may read the clock a little later (a tenth of a millisecond, or much more while the page is still loading). Three numbers for each reading that came later than that moment, or later than the reading before: its place in the session (the difference from the entry before), which reading it was at that place (0 for the first), and how many tenths of a millisecond after that moment. A study that counts in frames, as lab.js does, needs this to replay exactly.

`frame_lags` holds, for each animation frame that ran, in order, how long before it ran its frame had begun, in thousandths of a millisecond: the time the browser gives to the function of `requestAnimationFrame`.

`idle` is for the functions run "when the browser is idle" (`requestIdleCallback`, which lab.js uses to prepare its next screens): -1 or -2 when a run starts (it came after its time limit, or not), then each "time remaining" the function was given, in tenths of a millisecond.

`sound_clock` holds the readings of the clock of the sound card (`AudioContext.currentTime`, which jsPsych uses to time an answer to a sound), in millionths of a second, each as the difference from the one before.

## What is never saved

- The text of password fields, even after a "show password" button.
- In a part of the page marked `data-rewatch="private"`: what is typed or chosen in it, and the words and pictures shown in it (the clicks and pointer moves in it are kept).
- The names of files chosen in a file field, and the value of a field that is clicked (an e-mail address).
- The content of what the page sends to a server (the address of each request, with its query, is kept).
- What follows a # in the page's address.
- In the `paste`, `copy` and `cut` events, the text itself (only its length).
- Participant identifiers given in the address, for the names listed in the setting `redactParams` (an identifier in the path of an address is not replaced).
- The letters typed in a web component that hides its inside.

What is saved, and that you should think about:

- everything typed or pasted in the other fields (a pasted text is part of the field's text);
- the first 160 characters of the words on each screen (an identifier shown on screen is in there);
- the short text answers of your server (a session token would be in there);
- what was answered to a `prompt` of the browser;
- the random numbers the page drew with `crypto.getRandomValues` and `crypto.randomUUID` (a secret key that the page made from them would be in there; the setting `seedRandom: false` turns this off, with the seed);
- the messages of errors in the page;
- the text of each button or link clicked (60 characters);
- the browser's name and version, language, time zone, screen and window size, and the date and time.

If your study shows or asks for personal information, it is in the data file, as it is in your own data.

## Changes on 16 November 2026

- `netbody` is written at the moment the study has the text of the answer (when its `text()`, `json()`, `arrayBuffer()` or `blob()` gives it), right before the study's own next line. A study that never reads the text leaves no `netbody`.
- `settings.channels` is `true` when the messages a page sends itself through a `MessageChannel` were noted. Each one that arrived is in the list `timers`, like a timer run, under a name of `timer_names` that starts with `m`. A recording without `settings.channels` is replayed as before.
- A field marked `data-rewatch="private"` (or inside an element marked so) is treated as a password field: `input` gives `len` only, and its letters are not in `keydown`.
- Nothing is written after the event `end`.

## Changes on 20 December 2026

After independent readings of the code, the guide and real sessions:

- A part of the page marked `data-rewatch="private"` keeps nothing of what is chosen in it either: `input` and `change` give no `on`, no `v`, no `len` for a box, a list or a slider, and their `tg` names the part, not the field. Of the keys pressed in it, or in a password field, only Enter, Tab, Backspace, Delete and Escape are kept. Its words and pictures are left out of `screen`.
- A field whose `autocomplete` or name says it is a password is secret from the start, and so is every password field on the page as soon as it is seen: a "show password" button pressed before the first letter no longer lets the letters in.
- `click` keeps the words of a button, a link or a label, never the value of a field (a file name, an e-mail address).
- `error` keeps the name of the file, without its query.
- After the event `end`, no random number, date or clock reading is kept either.

## Changes on 23 December 2026

After an audit of every way a replay could show something the participant did not do (see `AUDIT_2026-12-23.md`):

- `format: 2` at the top of the file. A file without it still replays; the replay page then says that the state of the page was not compared.
- `el`, `af` and `an` on each key going down, press, release, click and field change made by a person, and `s`, `y`, `rd` on each `screen` event: see "The state of the page". The new event `state` is written when the state changed and the words did not.
- `sel` on the `input` and `change` of a menu where several lines can be chosen: before, only the first chosen line was kept, and the replay lost the others.
- `m` on presses, releases and clicks (shift, ctrl, alt or meta held), and `dt` on the second click of a double click: before, the replay gave every click with no modifier and a count of 1.
- `nm: 1` on a press or a release that the browser did not follow with a mouse event (a disabled button): before, the replay gave the study a `mousedown` that the session never had.
- `ov` on the first pointer position on each new element.
- A file is a little larger: about 40 to 90 characters more for each key and click, and about 60 for each `state` event (at most one every 300 ms while the state changes).
