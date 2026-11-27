# Random Number Game

## Description

A lightweight browser-based number game where players choose a number, test their luck against shuffled prize slots, and replay using browser prompts.

## Tech Stack

- HTML
- CSS
- JavaScript

## Features

- Accepts guesses from 1 to 10 as digits or number words
- Randomly shuffles numbers to assign three prize slots
- Awards Ksh. 10,000, Ksh. 100,000, or Ksh. 1,000,000 for matching guesses
- Lets players replay or leave the game at any time
- Checks and responds to invalid input

## Screenshots

No UI screenshots are included in the project yet. The current game uses browser prompts and alerts. The three prize slots are selected in the game logic.

## Project Structure

- `index.html` for the page structure and JavaScript entry point
- `css/style.css` for the basic page styling
- `js/main.js` for the game logic loaded by the page
- `js/refactored.js` for a refactored version of the game logic
- `fun.png` for the page favicon

## Notes

The HTML and CSS are kept minimal, with the HTML providing the page structure and the CSS handling basic styling. The main focus is JavaScript: the game uses loops, arrays, functions, `Math` methods, string methods, and a lookup object to validate guesses, shuffle numbers, and decide prize results.
