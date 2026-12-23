# Lily Bloom — Flower Boutique Website

A responsive, multi-page flower boutique portfolio project built with Python (Flask), HTML, CSS, and JavaScript.

## Pages
- Home — brand introduction, categories, featured bouquets
- Shop — bouquet cards, search, category filters, favourites
- Flower Meanings — educational flower symbolism cards
- About & Contact — project story and contact options

## Run locally (Windows / VS Code)

1. Install Python 3.11+ from https://www.python.org/downloads/ and enable **Add Python to PATH** during setup.
2. Open this `Lily_Bloom` folder in VS Code.
3. Open Terminal → New Terminal.
4. Create a virtual environment:

   ```powershell
   py -m venv .venv
   .\.venv\Scripts\Activate.ps1
   ```

   If PowerShell blocks activation, run `\.venv\Scripts\python.exe -m pip install -r requirements.txt` and then `\.venv\Scripts\python.exe app.py` instead.
5. Install requirements:

   ```powershell
   python -m pip install -r requirements.txt
   ```
6. Start the site:

   ```powershell
   python app.py
   ```
7. Open the local URL shown in the terminal, usually http://127.0.0.1:5000

## WhatsApp privacy

The site does not need access to your WhatsApp account or messages. The WhatsApp button stays in a safe demo state until you configure a contact number. Do not commit your personal number to GitHub. When ready, configure an environment variable named `LILY_BLOOM_WHATSAPP` with the international number digits only (country code included, no `+`, spaces, or dashes), then restart the app. Use a dedicated business number if possible.

For local PowerShell testing only:
```powershell
$env:LILY_BLOOM_WHATSAPP="9647XXXXXXXXX"
python app.py
```
Replace the example with a number you intentionally want public. A public website's link can expose the configured number to visitors; a separate business number is recommended.

## Before publishing
- Replace demo prices in `products.py` with your real intended prices, or clearly label the site as a portfolio demo.
- Review all product names, categories, descriptions, and photos.
- GitHub Pages cannot run Flask/Python. Publish the code to GitHub, then deploy the Flask app to a host that supports Python (for example, a suitable Render web service). Check current free-tier limits before choosing a host.
- Never put passwords, API keys, or private contact details in the repository.

## Images
The 31 supplied JPG files have been copied into `static/images/` and given stable filenames. They are local assets, so the site does not depend on third-party image URLs.
