# Cake Brand Website

A static website for a cake brand featuring a cake catalog, booking system, and admin panel. Built with pure HTML, CSS, and JavaScript using Bootstrap 5 for styling.

## Features

- **Homepage**: Display cake catalog with images, descriptions, and prices
- **Booking System**: Two types of bookings:
  - Cake reservations with delivery/pickup options
  - Shop visits for viewing or consultation
- **Admin Panel**: Password-protected panel for managing cakes and bookings
- **Data Persistence**: All data stored in browser localStorage

## Technology Stack

- **Frontend**: Pure HTML/CSS/JavaScript
- **Styling**: Bootstrap 5 (via CDN)
- **Data Storage**: Browser localStorage
- **Authentication**: Simple JavaScript password check
- **Deployment**: Vercel (static site hosting)

## Project Structure

```
cake-website/
├── index.html          # Homepage with cake catalog
├── booking.html        # Booking form page
├── admin.html          # Admin panel
├── css/
│   └── style.css       # Custom styles
├── js/
│   ├── storage.js      # localStorage utility functions
│   ├── main.js         # Homepage logic
│   ├── booking.js      # Booking form handling
│   └── admin.js        # Admin panel logic
├── images/             # Cake images directory
├── vercel.json         # Vercel configuration
└── README.md           # This file
```

## Setup Instructions

1. **Clone or download** this repository

2. **No build step required** - this is a pure static website

3. **Open in browser**:
   - Simply open `index.html` in your web browser
   - Or use a local development server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     ```

4. **Default Admin Password**: `admin123`

## Usage

### For Customers

1. **Browse Cakes**: Visit the homepage to see available cakes
2. **Book a Cake**: Click "Book Now" on any cake or navigate to the Book page
3. **Book a Visit**: Use the Shop Visit tab to schedule a visit to the shop

### For Administrators

1. **Access Admin Panel**: Navigate to the Admin page
2. **Enter Password**: Use the default password `admin123` (stored in localStorage)
3. **Manage Cakes**:
   - Add new cakes with name, description, price, and image URL
   - Edit existing cakes
   - Delete cakes
4. **Manage Bookings**:
   - View all bookings (cake reservations and shop visits)
   - Filter by booking type
   - Mark bookings as completed
   - Delete bookings
   - View detailed booking information

## Data Storage

All data is stored in the browser's localStorage:

- **Cakes**: Stored under the key `cakes`
- **Bookings**: Stored under the key `bookings`
- **Admin Password**: Stored under the key `adminPassword`

**Note**: Data is stored locally in each browser. Clearing browser data will remove all stored information.

## Default Data

On first load, the website initializes with:
- Default admin password: `admin123`
- 3 sample cakes (if no cakes exist):
  - Classic Vanilla Cake ($45.00)
  - Chocolate Delight ($55.00)
  - Strawberry Shortcake ($50.00)

## Deployment to Vercel

1. **Install Vercel CLI** (if not already installed):
   ```bash
   npm i -g vercel
   ```

2. **Deploy**:
   ```bash
   cd cake-website
   vercel
   ```

3. **Follow the prompts** to link your project and deploy

Alternatively, you can:
- Connect your GitHub repository to Vercel
- Push your code and Vercel will automatically deploy

## Browser Compatibility

This website works in all modern browsers that support:
- HTML5
- CSS3
- ES6 JavaScript
- localStorage API

## Customization

### Changing Colors

Edit the CSS variables in `css/style.css`:
```css
:root {
    --primary-color: #d4a574;
    --secondary-color: #8b5a3c;
    --accent-color: #f4e4c1;
    /* ... */
}
```

### Changing Default Admin Password

The password is set in `js/storage.js` in the `initDefaultData()` function. You can also change it after first login by modifying localStorage directly in the browser console.

## Notes

- This is a client-side only application - no backend server required
- Data persists only in the browser where it was created
- For production use, consider implementing a proper backend with database storage
- The admin password is stored in plain text in localStorage (not secure for production)

## License

This project is open source and available for use.

