# 🥗 BudiHub: stopping food waste before it's bought

[← Back to the examples](README.md)

**🏆 1st runner-up, Best Innovation, SG Eco Loop 2.0 (2026)**

*Built by a student team, with help from AI, using the approach that became Zero-Drag.*

## 🔍 Research

We talked to people who cook at home, and one of us was a user too. The same things kept coming up: they forgot what they had, bought it again, and found the old one expired.

- **Why does food get wasted?** It expires before it's used.
- **Why?** People buy more without knowing what they already have.
- **Why?** Keeping a list by hand is too much work, so nobody does it.

## 🎯 Define

If a receipt photo can fill in your pantry for you, people can keep track with little effort and use food before it spoils.

We didn't measure a baseline or set a pass mark in numbers first. Next time, we would.

## 🔨 Build

A working web app in about three and a half weeks. It reads receipts and barcodes, tracks expiry dates, warns you before food spoils, and suggests what to buy next.

## 📏 Check

The riskiest part was reading receipts with a small AI model on an ordinary computer.

- One model passed a 3-line test, then turned a 15-line receipt into 54 items.
- Two others read every line of the same length of receipt, so we used one of those, with a simpler rule-based reader as a backup.

## 🚦 Decide

**Persevere.** The main parts worked together as a prototype (about TRL 4).

It isn't proven yet that BudiHub reduces food waste in real homes.

## 🌱 Expand

Next, test it in real homes for a few weeks, and measure whether less food is thrown away.

## 💡 What we learned

Test with a real, full-size example. A short test can hide the problem.
