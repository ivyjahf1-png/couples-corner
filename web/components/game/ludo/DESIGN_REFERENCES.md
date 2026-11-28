# Ludo Game Design References

This document contains design references for all Ludo game screens and features.

## Board Path & Safe Stars
- Description: The game board with the path players follow and safe squares (stars) where pieces cannot be captured.
- Visual elements: 
  - Track layout (column-based path starting from each corner)
  - Safe stars (colored markers on the path)
  - Starting zones for each player
  - Home column entrance

## Profile Cards & Dice Slot
- Description: Player profile cards and the dice rolling interface.
- Visual elements:
  - Player avatar/profile image
  - Player name display
  - Dice slot/area with animated dice
  - Turn indicator

## Stake Selection Modal
- Description: Modal dialog for selecting the bet/stake amount before starting a game.
- Visual elements:
  - 23-tier coin stake selection grid ranging from 100 to 10,000,000 coins
  - Stake tiers: 100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 2000, 3000, 5000, 10000, 20000, 50000, 100000, 200000, 500000, 1000000, 2000000, 5000000, 10000000
  - Currency display showing user's current coin wallet balance
  - Entry fee verification: stake amount is checked against user wallet balance; insufficient balance prevents selection
  - Confirm/Cancel buttons
  - Prize pool multiplier display: calculated as stake × 4 players × 0.9 (10% room fee deduction)
  - Estimated prize pool shows the potential payout for the selected stake
- Behavior:
  - Each stake tier disables/unavailable if user has insufficient coins
  - Start Match button is disabled until a valid stake is selected with sufficient balance
  - On selection, the estimated prize pool updates dynamically
  - Minimum stake entry fee is verified before navigating to the game board

## Additional Sections
- Game Rules: Official Ludo rules and special variations used
- Color Scheme: Primary colors for each player (green, yellow, red, blue)
- Piece Movement: Animation frames and movement logic
- Sound Effects: Dice roll, piece capture, game start/end sounds
- Mobile Responsive: Touch target sizes and mobile layout adjustments

## Reference Screens
The following 9 reference screens define the Ludo game visual flow. Place corresponding PNG files in `src/assets/references/ludo/`:

| Number | File Name | Description |
|--------|-----------|-------------|
| 01 | `splash-screen.png` | Initial game splash/loading screen with brand logo and game title. Displayed on app launch before transitioning to home screen. |
| 02 | `home-screen.png` | Main home screen showing game options including Play Now, Join Game, Daily Bonus, and Settings. Features quick access to game modes and recent activity. |
| 03 | `game-mode.png` | Game mode selection screen offering Classic Ludo, Aero theme, and other variants. Players can select preferred rule set and board theme before proceeding to player setup. |
| 04 | `player-selection.png` | Player count and token color selection screen. Allows selection of 2-4 players, token color assignment, and stake amount preview. Displays current user's coin balance and available stake tiers. |
| 05 | `play-type.png` | Play type selection screen (Online, Offline, vs AI). Determines matchmaking method vs real opponents or computer AI. Shows opponent search status and timer. |
| 06 | `staking-screen.png` | Stake/betting amount selection modal. Features 23-tier coin stake grid ranging from 100 to 10,000,000 coins. Displays entry fee, verifies against user wallet balance, shows estimated prize pool (stake × 4 players × 0.9 for 10% room fee), and enables start match when sufficient balance is confirmed. |
| 07 | `classic-gameplay.png` | Classic Ludo gameplay board in action. Shows the cross-shaped track with safe stars (gold markers), starting zones for each player (green, yellow, red, blue), home columns, and piece movement animation. Dice rolling interface at bottom with turn indicator. |
| 08 | `aero-gameplay.png` | Aero-themed Ludo gameplay variant. Similar cross-board layout with aerodynamic visual theme, distinct color scheme and glowing effects on pieces and safe stars. Features same core mechanics as classic mode with thematic visual differences. |
| 09 | `results-screen.png` | Game results screen showing winner and stats. Displays player rankings with avatars, final coin earnings (calculated as stakeAmount × 2 for winner, reduced amounts for 2nd-4th place), XP gains, rating changes, and a Continue button to return to home screen. |