# 🚀 Coming Soon Page (Countdown Timer)

A modern and animated **Coming Soon Landing Page** built using **HTML, CSS, and JavaScript**.
It features a live countdown timer and a smooth rocket animation for a visually engaging experience.

---

## 📸 Preview

![Coming Soon Preview 1](assets/images/preview.png)

---

## 🚀 Features

- ⏳ Live countdown timer (Days / Hours / Minutes / Seconds)
- 🎯 Automatic countdown update every second
- 🚀 Smooth rocket animation
- 🎨 Clean and modern UI design
- 📱 Responsive layout
- ⚡ Lightweight and fast

---

## 📁 Project Structure

```text
coming-soon-page/
│── index.html
│── style.css
│── script.js
│── assets/
│   └── images/
│       ├── logo.png
│       ├── rocket.png
│       ├── triangle.png
│       └── background.png
```

---

## 🛠 Technologies Used

- **HTML5**
- **CSS3**
- **JavaScript**
- **Google Fonts (Poppins)**
- **Font Awesome**

---

## ⚙️ How It Works

### 1. Select Timer Elements

```js
const days = document.querySelector(".days");
const hours = document.querySelector(".hours");
const minutes = document.querySelector(".minutes");
const seconds = document.querySelector(".seconds");
```

- Targets all countdown display elements

---

### 2. Countdown Logic

```js
const targetDate = new Date("04/28/2026");
const currentDate = Date.now();
const distance = targetDate - currentDate;
```

- Calculates remaining time between current date and target date

---

### 3. Time Conversion

```js
const d = Math.floor(distance / (1000 * 60 * 60 * 24));
const h = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
const m = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
const s = Math.floor((distance % (1000 * 60)) / 1000);
```

- Converts milliseconds into readable time units

---

### 4. Update UI Every Second

```js
setInterval(() => {
  // countdown logic
}, 1000);
```

- Updates timer every second

---

### 5. Stop Timer When Complete

```js
if (distance < 0) {
  clearInterval(id);
}
```

- Stops countdown when target date is reached

---

## 🎨 UI Highlights

### Countdown Timer

- Large and bold numbers
- Labels for Days, Hours, Minutes, Seconds
- Auto-updating every second

---

### Rocket Animation

- Smooth upward movement
- Infinite loop animation
- Adds visual engagement

---

### Background Design

- Full-screen background image
- Clean typography with contrast

---

### Call-to-Action Button

- “Learn More” button
- Minimal and modern styling

---

## ▶️ How to Run

1. Download or clone the project

2. Ensure images are inside:

```
assets/images/
```

3. Open `index.html` in your browser

4. Countdown will start automatically

---

## 📌 Notes

- Countdown is based on a fixed date (`04/28/2026`)
- Uses system time for calculations
- Works in all modern browsers

---

## 🔮 Future Improvements

- Add dynamic date selection
- Add email subscription form
- Add dark/light mode
- Improve mobile responsiveness
- Add sound or notification on launch

---

## 📄 License

Free to use for learning and personal projects.

---

## 🙌 Author

Github: https://www.github.com/codezzoom

