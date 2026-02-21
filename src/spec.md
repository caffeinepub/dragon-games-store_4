# Dragon Games Store

## Current State

The Dragon Games Store is a digital game marketplace with:
- Clean white background with black text design
- Game catalog with poster images, pricing, sale badges, platform badges
- Admin panel for adding/editing games
- Game detail modal showing poster, video trailer (HTML5 video tag), description
- WhatsApp integration for purchases (redirects to WhatsApp with game details)
- Authorization system (admin can manage games, users can browse)
- Games stored with: title, price, platform (PC/Xbox/PlayStation), posterUrl, trailerUrl, description, onSale flag
- Trailer URLs currently accept direct video file URLs and display in HTML5 video player

## Requested Changes (Diff)

### Add
- Search bar on homepage to filter games by title
- YouTube embed support for trailers (convert YouTube URLs to embed format)
- File upload capability in admin panel for game poster images (from local gallery/filesystem)
- Professional trust-building content section below game catalog with blue background and white text

### Modify
- Admin panel "Add Game" form: change poster URL input to file upload input
- Game detail modal: update video player to support YouTube embeds (automatically detect YouTube URLs and convert to iframe embed)
- Homepage: add search input at top of games section

### Remove
- None

## Implementation Plan

1. **Frontend - Search Bar**
   - Add search input field above game grid on HomePage
   - Implement client-side filtering logic to filter games array by title (case-insensitive)
   - Display filtered results in game grid

2. **Frontend - YouTube Embed Support**
   - Create utility function to detect YouTube URLs and extract video ID
   - Update GameDetailModal to render iframe for YouTube URLs, fallback to video tag for direct URLs
   - Support standard YouTube formats: youtube.com/watch?v=ID, youtu.be/ID

3. **Frontend - Image Upload for Posters**
   - Replace poster URL text input with file input in AdminPanel form
   - Convert uploaded image file to base64 data URL
   - Store base64 string as posterUrl (no backend changes needed)
   - Show image preview when file is selected

4. **Frontend - Trust Content Section**
   - Add new section on HomePage between game catalog and footer
   - Blue background (#0066CC or similar) with white text
   - Professional copy about Dragon Games Store being trusted platform with 3 years experience, 10k+ orders, 5.6k customers
   - Responsive design

## UX Notes

- Search should filter in real-time as user types
- YouTube embeds should be responsive (aspect-ratio container)
- Image upload should show preview before saving
- Trust section should be visually distinct with blue background to stand out from white background theme
- File size should be reasonable for base64 storage (suggest max 2MB images)
