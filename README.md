# 🧩 Sudoku Arena

Sudoku Arena is a web-based Sudoku game. Play a new puzzle every time, race against the timer, and submit your score to the leaderboard.

![Sudoku Arena game board in dark mode](assert/img6.jpeg)

## ✨ Features

**Gameplay**
- A new puzzle for every game, always with exactly one solution
- Three difficulty levels: Easy, Medium and Hard
- Wrong numbers are highlighted, and mistakes are counted
- Live timer
- Solve button that fills in the full answer

**Scores and leaderboard**
- Score based on your time and mistakes
- Leaderboard showing the top 20 scores, with player, difficulty and time
- Scores are saved in Cloud Firestore, or in the browser if Firestore is not available

**Accounts and design**
- Sign up and log in with a display name
- Dark and light mode, remembered for your next visit
- How It Works and Feedback pages

## 📸 Screenshots

| Light mode | Login |
|---|---|
| ![Game board in light mode](assert/img5.jpeg) | ![Login page](assert/img2.jpeg) |

| Sign up | How It Works |
|---|---|
| ![Sign up page](assert/img1.jpeg) | ![How It Works page](assert/img4.jpeg) |

## 🎮 How to play

1. Choose Easy, Medium or Hard, then click **New Game**.
2. Click an empty cell and type a number from 1 to 9.
3. Every row, column and 3×3 box must contain each number only once.
4. Try to finish with fewer than 3 mistakes.
5. Log in and click **Submit Score** to join the leaderboard.

## 🧠 How it works

**Making a puzzle:** a backtracking algorithm fills the whole 9×9 grid. Numbers are then removed one by one. If removing a number would allow more than one solution, it is put back.

| Difficulty | Cells removed (up to) |
|---|---|
| Easy | 30 |
| Medium | 45 |
| Hard | 55 |

**Scoring:**

```
score = 1000 - (seconds × 2) - (mistakes × 50)
```

The score never goes below 0.

## 🛠️ Tech stack

- **Frontend:** HTML, CSS, JavaScript
- **Database:** Firebase Cloud Firestore (scores)
- **Browser storage:** localStorage (accounts, theme and backup scores)

## 🚀 Run it locally

1. Clone the repo:
   ```bash
   git clone https://github.com/Anusuya-Ramu/Sudoku-Arena.git
   cd Sudoku-Arena
   ```
2. Open `index.html` in your browser. There is nothing to install.

To use your own database, create a Firebase project, turn on Firestore, and put your project's settings in `firebase-config.js`.

## 📁 Project structure

```
Sudoku-Arena/
├── index.html           # Game page
├── login.html           # Login page
├── signup.html          # Sign up page
├── leaderboard.html     # Leaderboard page
├── about.html           # How It Works page
├── feedback.html        # Feedback page
├── sudoku.js            # Puzzle generator and grid
├── app.js               # Timer, difficulty and scores
├── auth.js              # Sign up and login
├── leaderboard.js       # Loads the top scores
├── theme.js             # Dark and light mode
├── firebase-config.js   # Firebase settings
├── styles.css           # Styles
└── assert/              # Screenshots
```

## ⚠️ Known limitations

- Accounts are stored only in the browser, so they do not work on another device. Please do not use a real password.
- Google login is not set up yet.
- The feedback form shows a thank-you message but does not save the feedback yet.

## 🔮 Future improvements

- Firebase Authentication, including Google login
- Hint button
- Saving feedback to Firestore
