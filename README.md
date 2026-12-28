# Duel Tracker

A two-player Yu-Gi-Oh! life point tracker. Supports adding, subtracting, and halving LP, plus a dice roller, coin flip, and duel log.

- No ads, ever
- Works fully offline once installed

---

## Installing on iPhone

1. Open **Safari** and navigate to the app URL
2. Tap the **Share** button at the bottom of the screen (the box with an arrow pointing up)
3. Scroll down in the share sheet and tap **"Add to Home Screen"**
4. Tap **Add** in the top right corner
5. The app will appear on your home screen and open full screen like a native app

> **Important:** This must be done in Safari. Chrome and other browsers on iPhone do not support adding PWAs to the home screen.

---

## Installing on Android

1. Open **Chrome** and navigate to the app URL
2. Tap the **three-dot menu** in the top right corner
3. Tap **"Add to Home screen"**
4. Tap **Add** on the confirmation prompt
5. The app will appear on your home screen like a native app

> Chrome may also automatically show a banner at the bottom of the screen prompting you to install — you can tap that instead.

---

## How to Use

There are two layouts. Switch between them at any time from the menu — the duel carries on, and the app remembers your choice.

- **Scorekeeper** (default) — one duelist holds the device and enters everything for both. All controls face that duelist, with Duelist 2 on top and Duelist 1 below (side by side in landscape). A small upside-down readout along the top edge lets the opponent read both scores.
- **Face-to-Face** — the screen is split in two, with Duelist 2's half rotated to face them. Each duelist controls their own side.

In both layouts:

- Tap either duelist's life point total to open their LP edit sheet
- Tap **🎲** to roll a dice or the **coin** to flip a coin — one shared pair in the centre bar in Scorekeeper, or a pair per duelist in Face-to-Face

- Tap **📜** to view the duel log
- Tap **↶** to undo the most recent life point change — it shows what will be reversed and asks you to confirm
- Tap **☰** to open the menu

In Scorekeeper these sit in the centre bar. In Face-to-Face, undo and the menu are on the centre line and each duelist has their own log button.

The menu has:

- **LAYOUT** — switches between **SCOREKEEPER** and **FACE-TO-FACE**; the current one is highlighted
- **INSTALL** — instructions for adding the app to your home screen
- **RESET DUEL** — restarts both players at 8000 LP and clears the duel log

---

## Editing Life Points

Tapping a duelist's LP total opens an edit sheet with three modes:

- **− SUB** — subtract from the duelist's LP
- **+ ADD** — add to the duelist's LP
- **÷ HALF** — halve the duelist's LP (numpad dims; tap CONFIRM to apply)

Use the numpad to enter an amount, then tap **CONFIRM**.

When a duelist reaches 0 LP, their card reads **SENT TO THE SHADOW REALM**.

**↶** can be used repeatedly to step back through earlier changes. Undone changes are removed from the log; dice rolls and coin flips stay. A reset cannot be undone.

---

## Dice & Coin

Scorekeeper has one shared dice and coin; in Face-to-Face each duelist has their own. The result appears as a card in the centre of the screen. It is shown both ways up so both duelists can read it. Tap anywhere to dismiss.

Results are recorded in the duel log — under **DICE** or **COIN** for the shared buttons, or under the duelist who tapped in Face-to-Face.

---

## Duel Log

The duel log is a running log of every life point change, dice roll, and coin flip made during the current duel. Each entry shows the player, what happened, and the result:

```
DUELIST 1 → -2000 → 6000
DUELIST 2 → ÷2    → 4000
DUELIST 1 → +500  → 6500
DUELIST 2 → ROLL  → THREE
DUELIST 1 → FLIP  → HEADS
```

- Subtractions and halves are shown in **red**
- Additions are shown in **green**
- Dice rolls and coin flips are shown in **amber**
- The log is ordered newest first
- Tapping **RESET DUEL** clears the log along with both players' LP
