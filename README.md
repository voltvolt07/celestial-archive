# The Celestial Archive

An interactive way to explore the night sky, learn about constellations, and discover the stories behind them.

## About

I've always found the night sky interesting, especially how people from different parts of the world looked at the same stars and came up with completely different stories and interpretations.

That was the idea behind **The Celestial Archive**.

It's a web-based project where you can explore a simulated night sky, interact with constellations, and learn more about them. I wanted to bring together two things that are usually explored separately: the science behind celestial objects and the mythology and folklore associated with them.

The goal is to make exploring astronomy a little more interactive than just reading about it.

## What can you do?

- **Explore the night sky:** View stars, planets, constellation patterns, the Milky Way and the horizon through an interactive sky chart.
- **Select constellations:** Choose a constellation from the archive and focus the sky map on it.
- **Learn the science:** Find information about notable stars, constellation families, areas and interesting astronomical facts.
- **Discover the stories:** Explore the mythology, legends and cultural interpretations associated with different constellations.
- **Explore individual profiles:** Each constellation has its own page with information organised into astronomy, mythology, and legends and lore.

## Constellations currently included

The archive currently covers 10 constellations:

1. Orion
2. Cassiopeia
3. Scorpius
4. Ursa Major
5. Ursa Minor
6. Lyra
7. Cygnus
8. Andromeda
9. Taurus
10. Leo

## Tech Stack

| Technology | How it's used |
|---|---|
| HTML | Structuring the pages |
| CSS | Styling and layout |
| JavaScript | Handling interactions and displaying information |
| JSON | Storing astronomical data and constellation information |
| Celestial Chart | Rendering the interactive sky map |
| Git & GitHub | Version control |

## Project Structure

```text
celestial-archive/
│
├── index.html
├── constellation.html
│
├── css/
│   ├── style.css
│   └── constellation.css
│
├── js/
│   ├── sky.js
│   └── constellation.js
│
├── data/
│   ├── constellation-info.json
│   ├── stars.*.json
│   ├── constellations*.json
│   ├── planets.json
│   └── ...
│
├── package.json
├── package-lock.json
└── .gitignore
```

## Running the Project Locally

You'll need Node.js and npm installed.

**1. Clone the repository**

```bash
git clone https://github.com/voltvolt07/celestial-archive.git
```

**2. Open the project directory**

```bash
cd celestial-archive
```

**3. Install the dependencies**

```bash
npm install
```

**4. Start a local server**

```bash
npx http-server . -p 8080
```

**5. Open the project**

Visit `http://localhost:8080` in your browser.

Keep the terminal running while using the website. Press `Ctrl + C` to stop the server.

## What's next?

This project is still a work in progress. There are quite a few things I'd like to improve and add:

- Highlighting the actual stars and connecting lines of a selected constellation.
- Adding controls to explore the sky based on different locations and dates.
- Making it easier to search for and explore individual celestial objects.
- Adding a favourites feature to save interesting constellations and objects.
- Introducing user accounts and database integration.
- Expanding the archive with more constellations, stories and properly referenced information.

## Acknowledgements

- [Celestial Chart](https://www.npmjs.com/package/celestial-chart) for the interactive sky chart.
- [d3-celestial](https://github.com/ofrohn/d3-celestial) for the astronomical datasets used in this project.

---

**Built as a learning project, with curiosity about the universe and a lot of things still left to explore.**

