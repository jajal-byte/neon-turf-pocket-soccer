# Neon Turf: Pocket Soccer Clash

Neon Turf: Pocket Soccer Clash is a fast, top-down 5v5 arcade football game. Lead VOLT CITY against NOVA FC across a neon-lit pitch, move into space, pass or shoot, and try to finish ahead when the three-minute match reaches full time.

## Features

- 5v5 matches with player-controlled VOLT CITY and AI opponents
- Three-minute match clock, score tracking, goal celebrations, and full-time results
- Sprinting, passing, shooting, and switching between field players
- Canvas graphics and synthesized sound effects; runs as static browser files

## Controls

- **Move:** WASD or arrow keys
- **Sprint:** Shift
- **Pass:** Space or J
- **Shoot:** K or X
- **Switch controlled player:** L or C
- **Start or restart:** Enter, Space, or click

## Play locally

Run the local server with Node, then open the game in a browser:

```sh
node serve.ts
```

Open <http://localhost:8080>.

## Hand in the entry

Set `MAKEFUN_OUTPUT_DIR` to the output directory when running the hand-in script:

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

## Screenshots

Listed in `shots.json`:

- [1-start.jpg](screenshots/1-start.jpg) — title screen (`shot=title`)
- [2-play.jpg](screenshots/2-play.jpg) — match in play (`shot=play`)
- [3-end.jpg](screenshots/3-end.jpg) — full-time screen (`shot=end`)

## License

See [LICENSE](LICENSE).
