# Spec

A chess clock for 2 players on 1 phone. Source: `intent.md` and the answers to 6 questions.

## Rules

### 1. Start time

If a new game opens, then White has 5:00 and Black has 5:00.

Example: the phone shows White 5:00 and Black 5:00.

### 2. Start

If a player taps Start, then White's time starts to go down.

Example: a player taps Start. 12 seconds later, White has 4:48 and Black still has 5:00.

### 3. Pause

If a player taps Pause, then the clock pauses.

Example: White has 3:20 and White's time goes down. A player taps Pause. 60 seconds later, White still has 3:20.

### 4. Phone call

If somebody calls the phone during the game, then the clock pauses.

Example: Black has 2:10 and Black's time goes down. A call comes and lasts 90 seconds. After the call, Black still has 2:10.

### 5. Wrong tap

If a player taps by mistake, then the player can tap Undo.

Example: White has 4:30 and taps before the move is done. White taps Undo. (What Undo sets back is open question 3.)

### 6. Time at 0:00

If a player's time is 0:00, then the game is over and that player loses on time.

Example: Black has 0:01 and Black's time goes down. 1 second later, Black has 0:00. Black loses on time.

### 7. Tap at 0:00

If a player taps when that player's time is 0:00, then nothing happens.

Example: White has 0:00 and Black has 1:45. White taps. White still has 0:00, and Black still has 1:45.

## Not now

- Sounds.

## Open questions

1. **The tap after a move:** "I tap after my move." After this tap, does my time stop and the other player's time start?
2. **Stop:** there is a Stop button. What does it do? How is it different from Pause?
3. **Undo:** what does Undo set back: only the last tap, or the time too? Can a player undo more than 1 tap?
4. **Phone call:** does the clock pause by itself when a call comes, or does a player tap Pause?
5. **After a pause:** how does the clock continue? Does a player tap Start again?
