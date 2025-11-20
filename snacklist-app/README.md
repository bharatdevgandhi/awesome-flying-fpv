# 🍿 Snacklist

A wishlist app for your favorite snacks from Blinkit! Create multiple snacklists, add snacks by URL, and share them with friends.

## Features

- ✨ **Multiple Snacklists**: Create as many snacklists as you want (Movie Night Snacks, Party Treats, etc.)
- 🔗 **URL Import**: Simply paste a Blinkit product URL to add snacks automatically
- 🖼️ **Grid Display**: Beautiful grid layout showing snack images, names, and prices
- 💰 **Total Calculator**: See the total cost for each snacklist at a glance
- 🛒 **Buy Buttons**: Direct links to purchase snacks on Blinkit
- 📤 **Share Lists**: Share your snacklists with friends via a simple link

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Data Storage**: JSON file-based storage
- **Scraping**: Cheerio for extracting product details from Blinkit

## Getting Started

### Prerequisites

- Node.js 18 or higher
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd snacklist-app
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## Usage

### Creating a Snacklist

1. On the home page, enter a name for your snacklist (e.g., "Movie Night Snacks")
2. Click "Create List"

### Adding Snacks

1. Open a snacklist
2. Copy a product URL from Blinkit (e.g., https://blinkit.com/prn/...)
3. Paste it in the "Add Snack from Blinkit" field
4. Click "Add Snack"
5. The app will automatically fetch the name, price, and image!

### Sharing Lists

- Click the "Share" button on any snacklist card
- The link will be copied to your clipboard
- Share it with friends - they can view your list!

### Buying Snacks

- Click the "Buy Now" button on any snack card
- You'll be redirected to the product page on Blinkit

## Project Structure

```
snacklist-app/
├── app/
│   ├── api/
│   │   ├── scrape/          # API route for scraping Blinkit
│   │   └── snacklists/      # API routes for CRUD operations
│   ├── lists/[id]/          # Individual snacklist page
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/
│   ├── AddSnackForm.tsx     # Form to add snacks via URL
│   ├── SnackCard.tsx        # Individual snack display
│   └── SnacklistCard.tsx    # Snacklist preview card
├── lib/
│   ├── scraper.ts           # Blinkit scraper logic
│   └── storage.ts           # JSON file storage operations
└── types/
    └── index.ts             # TypeScript type definitions
```

## API Routes

### `POST /api/scrape`
Scrapes product information from a Blinkit URL
```json
{
  "url": "https://blinkit.com/prn/..."
}
```

### `GET /api/snacklists`
Get all snacklists

### `POST /api/snacklists`
Create a new snacklist
```json
{
  "name": "Movie Night Snacks"
}
```

### `GET /api/snacklists/[id]`
Get a specific snacklist

### `PUT /api/snacklists/[id]`
Update a snacklist (add/remove snacks, rename)
```json
{
  "action": "add_snack",
  "snack": { ... }
}
```

### `DELETE /api/snacklists/[id]`
Delete a snacklist

## Notes

- Product data is scraped from Blinkit's public pages
- Web scraping may break if Blinkit changes their HTML structure
- Data is stored locally in a JSON file (`data/snacklists.json`)
- Images are loaded from Blinkit's CDN

## Future Enhancements

- User authentication
- Database integration (PostgreSQL/MongoDB)
- Favorite snacks
- Price tracking and alerts
- Bulk buy from entire list
- Export lists as PDF/CSV

## License

MIT

## Author

Built with ❤️ for snack lovers everywhere!
