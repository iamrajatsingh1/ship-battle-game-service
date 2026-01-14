# Ship Battle Game Service

A short demo of gameplay:

![Demo gameplay screenshot](./images/demo_game.png)


A lightweight backend service that manages game state, player sessions, matchmaking, and game logic for a turn-based ship-battle game (Battleship-style). Designed to be consumed by web or mobile clients via a RESTful API.

## Highlights
- Manage games, players, and boards
- Turn enforcement and hit/miss resolution
- Matchmaking (private/public games)
- Persistent or in-memory storage options
- Simple JSON API for easy integration

## Features
- Create/join/leave games
- Place ships and validate boards
- Fire at coordinates and receive results (hit/miss/sunk)
- Game lifecycle: waiting → in-progress → finished
- Basic authentication token support
- Extensible backend for AI bots or persistence adapters

## Quick Start

Prerequisites:
- Node.js >= 16 (or your preferred runtime)
- (Optional) Docker

Install and run:
```bash
# clone repo
git clone <repo-url>
cd ship-battle-game-service

# install deps
npm install

# start service (development)
npm run dev

# or production
npm start
```

Docker:
```bash
docker build -t ship-battle-game-service .
docker run -p 8080:8080 ship-battle-game-service
```

## Configuration
Environment variables:
- PORT (default: 8080)
- NODE_ENV (development|production)
- STORAGE (memory|mongo|postgres)
- DATABASE_URL (when using external storage)
- JWT_SECRET (for token auth)

## API (example endpoints)
All endpoints use JSON. Adjust base URL and auth as needed.

- POST /api/v1/auth/login
    - Body: { "username": "alice" }
    - Response: { "token": "..." }

- POST /api/v1/games
    - Create a new game (public or private).
    - Body: { "name": "Room 1", "mode": "public" }

- POST /api/v1/games/:gameId/join
    - Join an existing game

- POST /api/v1/games/:gameId/board
    - Place ships
    - Body: { "ships": [ { "type":"destroyer", "positions":[{"x":1,"y":2},...] }, ... ] }

- POST /api/v1/games/:gameId/fire
    - Fire at opponent
    - Body: { "x": 3, "y": 5 }
    - Response: { "result": "miss" | "hit" | "sunk", "ship": "battleship" | null }

- GET /api/v1/games/:gameId
    - Get current game state (public view: limited info)

Authentication:
- Send Authorization: Bearer <token> for protected endpoints.

## Data Model (brief)
- Player: id, username, token
- Game: id, name, players[], status, boardState
- Board: grid, ships[], shots[]
- Ship: type, positions[], hits[]

## Testing
Run unit and integration tests:
```bash
npm test
```

## Development Notes
- Separation of concerns: API layer, game engine, storage adapters
- Provide storage adapter interface to swap persistence (memory for tests, DB for prod)
- Keep game engine deterministic and well-tested

## Contributing
- Fork → feature branch → PR
- Write tests for new features and edge cases
- Follow existing coding style and add documentation for APIs

## License
Specify license in LICENSE file (e.g., MIT).