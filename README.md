# ⛅ Weather App Dashboard

A clean, responsive weather dashboard that fetches real-time weather data from the OpenWeatherMap API. This project demonstrates
modern JavaScript practices including ES6 modules, async/await, and the Fetch API to create a seamless user experience.

## 🚀 Live Demo

[View Live](https://mahdihassani1408-rgb.github.io/Weather-App)

## ✨ Features

- City Search - Enter any city name to get current weather data
- Temperature Display - Shows temperature in Celsius(℃)
- Weather Icons - Dynamic icons representing current conditions
- Detailed Metrics - Display humidity percentage and wind speed (km/h)
- Smart UI - Weather data section remains hidden until first search
- Error Handling - Robust try/catch blocks for API failures and invalid inputs
- Responsive Design - Works seamlessly on desktop, tablet, and mobile devices

## 🛠 Tech Stack

- HTML5 - Semantic markup structure
- CSS3 - Custom styling with flexbox/grid, transition, and responsive design
- JavaScript (ES6+) 
    - ES6 Modules for code organization
    - Fetch API for network requests
    - Async/Await for asynchronous operations
    - DOM manupulation for dynamic updates

## 📸 Screenshots

| Desktop | Mobile |
|---------|--------|
| ![Desktop](Screenshots/desktop.png) | ![Mobile](Screenshots/mobile.png) |

## 📂 Project Structure

weather-app/
├── index.html
├── CSS/
|   └── style.css
├── JS/
|   ├── main.js
|   └── fetchData.js
└── README.md

## 🏁 Getting Started

Follow these instructions to get a copy of the project up and running on your local machine

### Prerequisites

- A modern web browser (Chrome, Firefox, Edge, etc.)
- A code editor (VS Code recommended)
- An API key from (https://OpenWeatherMap.org)

### Installation

1. Clone the repository:
``` bash
git clone https://github.com/mahdihassani1408-rgb/Weather-App.git
cd Weather App 
```

2. Get your API Key
    - Sign up at (https://OpenWeatherMap.org)
    - Generate a free API key from your dashboard
    - Note: It may take up to 2 hours for the API key to activate

3. Configure the API key
    - Open the JavaScript file where API calls are made (JS/fetchData.js)
    - Replace 'apiKey' with your actual API key:
    ``` javascript
    const apiKey = 'your-api-key-here';
    ```
4. Run the app
    - Open index.html directly in your browser, or use a local development server 

## 📚 What I Learned

Building this project reinforced key modern JavaScript concepts:

- Async/Await - Made asynchronous API calls cleaner and more readable compared to promise chaines
- Error Handling - Implemented try/catch blocks to gracfully handle network errors and invalid user inputs
- DOM Manipulation - Practiced updating the UI dynamically based on feched data
- Modular JavaScript - Structured code into seperate modules for better maintainability (if applicable)
- API Integration - Gained hands-on experience with REST APIs, handling JSON responses, and working with query parameters
- UI/UX Considerations - Improved user experience by hiding data sections until necessary and providing clear feedback

## 🙌 Acknowledgments

- Weather data provided by (https://OpenWeatherMap.org)
- Icons from (OpenWeatherMap's icon set)