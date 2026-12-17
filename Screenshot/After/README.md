# Required final after screenshots

The ZIP supplied for this revision contained one earlier Home-page after capture (`After1.jpeg`). Do not rename or duplicate it to represent new evidence.

After running `scripts/download-stock-images.ps1`, open the site in Chrome and capture these four actual browser screenshots:

1. `Home-Desktop.png` — Home page, desktop viewport 1440 × 900.
2. `Home-Mobile.png` — Home page, mobile viewport 390 × 844.
3. `Rentals-Desktop.png` — Rentals page, desktop viewport 1440 × 900.
4. `Rentals-Mobile.png` — Rentals page, mobile viewport 390 × 844.

Capture the complete visible page at each viewport, with the page URL visible in the browser chrome if possible. These files must be real captures of the final rendered website, not duplicated or edited versions of the earlier screenshot.


On Windows, after opening PowerShell in the project root, one command performs both the local stock-photo download and the four screenshot captures:

```powershell
powershell -ExecutionPolicy Bypass -File .\scripts\prepare-final-evidence.ps1
```

The command requires Python 3, Google Chrome and an active internet connection for the Pexels downloads.
