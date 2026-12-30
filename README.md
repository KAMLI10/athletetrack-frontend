# AthleteTrack – Frontend

The website of AthleteTrack, a platform that connects gyms, swimming pools and sports clubs with their managers, coaches and athletes. It is the part users see.

The server and database are in the **athletetrack-backend** repository.

## Technology

Next.js 16, React 19, TypeScript, Tailwind CSS, Leaflet and OpenStreetMap.

## Run it

Start the backend first (it uses port 4000). Then, in this folder:

```
npm install
npm run dev
```

Open http://localhost:3000.

## Deploy

On Vercel, set `BACKEND_URL` to the address of the deployed backend (no slash at the end), then deploy. Requests to `/api` are passed on to the backend. If the address changes, deploy again.
