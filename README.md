# Journey Coach AI v1.2

A mobile-first, local-first fitness web app for workout programs, workout logging, nutrition, hydration, and body-composition progress.

## Run

Extract the folder and open `index.html` in a modern browser. For camera barcode scanning, serve the folder through HTTPS or localhost. Manual barcode entry still works without camera support.

## Included

- Dashboard with daily metrics and coaching prompts
- Multiple workout programs and Excel/CSV import
- Searchable 706-exercise library with extensive variations and program builder
- Set-by-set workout logging
- Five default meals plus additional meals
- Favorite meals and one-tap logging
- Barcode lookup through Open Food Facts
- Water tracker
- Weight, BMI, body-fat, lean-mass, and waist tracking
- Light, dark, and system appearance
- Imperial and metric display options
- Expanded Settings for profile, goals, workouts, nutrition, notifications, AI coaching, backup, restore, CSV export, and privacy
- Local browser storage

## Notes

This app provides general fitness guidance and is not a medical device. BMI and consumer body-fat measurements are screening estimates, not diagnoses. Product information from public barcode databases should be checked against the package label.


## v1.0.1 fix
- Calorie goals now save when the field changes, loses focus, or Enter is pressed.
- The main Save changes button verifies that the value was written to browser storage.
- Invalid calorie targets show a clear message instead of silently reverting.

## v1.1 exercise expansion
- Expanded the built-in library to 706 exercises and variations.
- Added new muscle groups, equipment types, unilateral options, grip and stance variations, conditioning, plyometrics, mobility, Olympic lifting, and strongman-style movements.

## Exercise notes
Each exercise supports a collapsed note panel in the program builder and live workout screen. Notes are saved with the program/session and included in workout history. Imported spreadsheets may use a Note, Cue, or Instruction column.


## iPhone barcode scanning
Live barcode scanning now uses ZXing in Safari and Home Screen mode, with a Take barcode photo fallback and manual barcode lookup. Camera access requires the hosted app to use HTTPS. On iPhone, allow Camera access for Safari when prompted.
