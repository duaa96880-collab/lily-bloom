from flask import Flask, render_template, request
from products import PRODUCTS

app = Flask(__name__)

CATEGORIES = [
    {"slug": "occasion", "name": "Occasion Bouquets", "description": "For birthdays, celebrations, and all the little milestones."},
    {"slug": "love", "name": "Love Bouquets", "description": "Thoughtful flowers for the people closest to your heart."},
    {"slug": "gift", "name": "Gifts", "description": "A beautiful way to say you were thinking of them."},
    {"slug": "baby", "name": "Baby Bouquets", "description": "Soft, joyful flowers to welcome a new little life."},
    {"slug": "get-well", "name": "Get Well", "description": "Bright wishes and gentle reminders that someone cares."},
    {"slug": "graduation", "name": "Graduation", "description": "Celebrate the hard work and the exciting next chapter."},
]

@app.context_processor
def inject_globals():
    # Keep the real contact number out of source control. Configure it only when ready.
    import os
    return {"whatsapp_number": os.environ.get("LILY_BLOOM_WHATSAPP", "").strip()}

@app.route("/")
def home():
    featured = [p for p in PRODUCTS if p["featured"]]
    return render_template("index.html", products=PRODUCTS, featured=featured, categories=CATEGORIES, active_page="home")

@app.route("/bouquets")
def bouquets():
    category = request.args.get("category", "").strip().lower()
    query = request.args.get("q", "").strip()
    results = PRODUCTS
    if category and category != "all":
        results = [p for p in results if p["category"] == category]
    if query:
        q = query.casefold()
        results = [p for p in results if q in p["name"].casefold() or q in p["description"].casefold() or q in p["color"].casefold()]
    return render_template("bouquets.html", products=results, categories=CATEGORIES, selected_category=category or "all", query=query, active_page="bouquets")

@app.route("/flower-meanings")
def flower_meanings():
    meanings = [
        {"flower":"Roses","meaning":"Love, appreciation, and heartfelt feelings.","colors":"Red: romance · Pink: gratitude · White: sincerity","symbol":"rose"},
        {"flower":"Tulips","meaning":"Care, fresh beginnings, and cheerful affection.","colors":"Pink: warmth · Yellow: joy · White: forgiveness","symbol":"tulip"},
        {"flower":"Sunflowers","meaning":"Optimism, loyalty, and sunny energy.","colors":"A bright choice for encouragement and congratulations","symbol":"sun"},
        {"flower":"Lilies","meaning":"Grace, renewal, and thoughtful wishes.","colors":"Often chosen for celebrations and meaningful milestones","symbol":"lily"},
        {"flower":"Baby’s Breath","meaning":"Gentleness, sincerity, and everlasting affection.","colors":"A delicate accent in soft, dreamy arrangements","symbol":"sprig"},
        {"flower":"Orchids","meaning":"Elegance, admiration, and individuality.","colors":"A lovely choice for a refined, modern gift","symbol":"orchid"},
    ]
    return render_template("flower_meanings.html", meanings=meanings, active_page="meanings")

@app.route("/about")
def about():
    return render_template("about.html", active_page="about")

@app.errorhandler(404)
def not_found(_error):
    return render_template("404.html", active_page=""), 404

if __name__ == "__main__":
    app.run(debug=True)
