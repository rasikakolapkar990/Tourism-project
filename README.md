# Explore Maharashtra
**Beyond Destinations. Into Stories.**

A responsive static tourism-discovery website focused on the Akole region and nearby destinations in Maharashtra.

## Technology
- HTML5
- CSS3
- Vanilla JavaScript
- Browser `localStorage` for the visitor's itinerary

No backend, database, account system or paid API is required.

## Run locally
1. Extract the ZIP file.
2. Open the `explore-maharashtra` folder in Visual Studio Code.
3. Install/use the Live Server extension if available.
4. Right-click `index.html` and choose **Open with Live Server**.
5. Open `destinations.html` from the navigation to test search and filters.

You can also open `index.html` directly in a browser. Some editor workflows are easier with Live Server.

## Pages
- `index.html` — Home
- `destinations.html` — Search and category filters
- `destination.html?id=bhandardara` — Reusable destination detail page
- `heritage.html` — Heritage collection
- `planner.html` — Itinerary saved in localStorage
- `gallery.html` — Gallery/lightbox shell
- `travel-guide.html` — Responsible visitor guide
- `about.html` — Project and AI disclosure

## Important: content and image verification
Destination entries are starter content and marked `needs-verification`. Before publishing, verify names, history, access, transport, seasonal details, facilities, safety information and all other visitor facts using reliable sources. Do not present unknown details as facts.

The `assets/images/` folder is intentionally empty. Add only images you have permission to use. Keep a record of each image's original URL, creator and licence. Update `js/data/gallery-data.js` and any page content only after verifying the image and its description. Never label a generic photo as a specific destination.

## Data files
- `js/data/destinations-data.js`
- `js/data/gallery-data.js`

The site uses `window.destinationData` as the shared destination dataset. This avoids duplicate `const destinations` declarations across script files.

## Itinerary
The planner stores only destination IDs in browser localStorage under `exploreMaharashtraTrip`. It does not send the itinerary to a server.

## Before submission
- Test every page and link on desktop and mobile.
- Test search, category filters, detail pages, planner add/remove/clear/print, and gallery lightbox.
- Add image credits and source links.
- Replace all placeholder imagery.
- Verify all visitor information.
- Add your own screenshots, project explanation, prompt engineering log and honest AI-use declaration according to the competition rules.
