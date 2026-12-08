# Neon Turf: Pocket Soccer Clash

Neon Turf: Pocket Soccer Clash is a fast, broadcast-style 3D 7v7 arcade football game. Lead VOLT CITY against NOVA FC across a neon-lit pitch, move into space, pass or shoot, and try to finish ahead when the three-minute match reaches full time.

## Features

- 7v7 matches with player-controlled VOLT CITY and AI opponents
- Three-minute match clock split into two halves, score tracking, goal celebrations, and full-time statistics
- Sprinting, passing, shooting, and switching between field players
- Raw WebGL 3D pitch and players, broadcast HUD, live commentary, match statistics, and synthesized sound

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

- [1-play.jpg](screenshots/1-play.jpg) — live gameplay cover (`shot=play`)
- [2-goal.jpg](screenshots/2-goal.jpg) — goal celebration (`shot=goal`)
- [3-title.jpg](screenshots/3-title.jpg) — title screen (`shot=title`)
- [4-end.jpg](screenshots/4-end.jpg) — full-time statistics (`shot=end`)

## License

See [LICENSE](LICENSE).
