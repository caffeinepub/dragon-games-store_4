# Dragon Games Store

## Current State

Dragon Games Store is a digital game storefront with the following features:

**Backend (Motoko):**
- Game storage using `Map<Nat, Game>` in volatile memory
- Games are lost on canister restarts/upgrades (no stable storage)
- CRUD operations for games (add, update, delete, toggle sale status)
- Authorization system with admin-only access to game management
- User profile system

**Frontend (React + TypeScript):**
- Home page displaying game catalog with search functionality
- Admin panel for managing games (add, edit, delete, toggle sale)
- Game detail modal with trailer videos
- Image upload support for game posters
- WhatsApp buy button integration
- Trust/credibility section highlighting store achievements

**Current Issues:**
- Games disappear after being added successfully due to backend canister restarts
- No stable storage implementation
- No visibility into how many games are loaded
- No manual refresh capability for catalog

## Requested Changes (Diff)

### Add
1. **Stable storage in backend** - Implement stable variables to persist games across canister upgrades/restarts
2. **Refresh button in HomePage** - Add manual refresh capability to reload game catalog
3. **Game count display in HomePage** - Show total number of games loaded (e.g., "3 games in catalog")
4. **Game count display in AdminPanel** - Show total games managed in admin panel header
5. **Better error handling** - Enhanced error messages for all game operations

### Modify
1. **Backend game storage** - Convert volatile `Map` to stable storage that survives upgrades
2. **HomePage UI** - Add refresh button and game count indicator near search bar
3. **AdminPanel UI** - Display game count in card header

### Remove
- None

## Implementation Plan

### Backend Changes
1. Convert game storage from volatile to stable:
   - Add `stable var` declarations for games Map and nextGameId counter
   - Use stable storage primitives to ensure persistence across upgrades
   - Maintain existing API signatures (no breaking changes)

2. Add error handling improvements:
   - Validate game data before adding/updating
   - Return descriptive error messages for common failure cases

### Frontend Changes
1. **HomePage enhancements:**
   - Add refresh button next to search bar that manually refetches games
   - Display game count badge showing "X games in catalog" above or near game grid
   - Use `useQueryClient` to invalidate and refetch on manual refresh

2. **AdminPanel enhancements:**
   - Add game count display in CardDescription showing total games managed
   - Maintain existing table and form functionality

3. **Error handling:**
   - Ensure all mutations show clear error toasts on failure
   - Display specific error messages from backend when available

## UX Notes

- The refresh button should use a rotating icon animation when loading
- Game count should be subtle but visible (use muted text color)
- All existing functionality (search, add, edit, delete, toggle sale) must continue working exactly as before
- Users should see immediate feedback after adding/editing games with both success toast and updated catalog
- The stable storage change is transparent to users but critical for data persistence
