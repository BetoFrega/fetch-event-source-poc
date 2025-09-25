# SSE Proof of Concept

This project demonstrates Server-Sent Events (SSE) using `@microsoft/fetch-event-source`.

## Structure

- `backend/`: Node.js/Express server
- `frontend/`: Simple HTML client
- Root workspace with npm workspaces configuration

## Backend

- POST endpoint `/stream` receives JSON `{content}` and `X-Content` header
- Responds with SSE stream emitting content character by character
- Serves frontend statically at `http://localhost:3000`

## Frontend

- Input field for content
- Button to send POST request
- Displays streamed characters in real-time using `@microsoft/fetch-event-source`

## Running

### Production
1. Install all dependencies: `npm run install:all`
2. Start server: `npm start`
3. Open browser to `http://localhost:3000`

### Development (with file watching)
1. Install all dependencies: `npm run install:all`
2. Start server with nodemon: `npm run dev`
3. Open browser to `http://localhost:3000`
4. Server will automatically restart when you modify files

## Notes

- Backend serves frontend statically
- Frontend uses unpkg CDN for `@microsoft/fetch-event-source` library
- Uses npm workspaces for clean dependency management