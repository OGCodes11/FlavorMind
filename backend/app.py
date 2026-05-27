from __future__ import annotations

import json
import os
from pathlib import Path
from typing import List

from flask import Flask, jsonify, request
from flask_cors import CORS
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.neighbors import NearestNeighbors


BASE_DIR = Path(__file__).resolve().parent.parent
DATA_DIR = BASE_DIR / "data"


app = Flask(__name__)
CORS(app)


def load_json(path: Path):
    with path.open("r", encoding="utf-8") as f:
        return json.load(f)


ingredient_subs = load_json(DATA_DIR / "ingredients.json")
recipes = load_json(DATA_DIR / "recipes.json")

# First ML component: text similarity model over recipe flavor metadata.
recipe_corpus = [
    " ".join(recipe.get("tags", []) + recipe.get("ingredients", []) + [recipe.get("description", "")])
    for recipe in recipes
]
vectorizer = TfidfVectorizer(stop_words="english")
recipe_matrix = vectorizer.fit_transform(recipe_corpus)
nearest_model = NearestNeighbors(metric="cosine", n_neighbors=min(5, len(recipes)))
nearest_model.fit(recipe_matrix)


@app.get("/health")
def health_check():
    return jsonify({"status": "ok", "service": "FlavorMind API"})


@app.post("/substitute")
def substitute_ingredient():
    payload = request.get_json(silent=True) or {}
    ingredient = str(payload.get("ingredient", "")).strip().lower()

    if not ingredient:
        return jsonify({"error": "ingredient is required"}), 400

    substitutes = ingredient_subs.get(ingredient, [])
    return jsonify({
        "ingredient": ingredient,
        "substitutes": substitutes,
        "found": len(substitutes) > 0,
    })


@app.post("/craving")
def craving_recommendation():
    payload = request.get_json(silent=True) or {}
    craving = str(payload.get("craving", "")).strip()

    if not craving:
        return jsonify({"error": "craving is required"}), 400

    query_vec = vectorizer.transform([craving])
    distances, indices = nearest_model.kneighbors(query_vec)

    results: List[dict] = []
    for distance, idx in zip(distances[0], indices[0]):
        recipe = recipes[idx]
        score = round((1 - float(distance)) * 100, 1)
        results.append(
            {
                "name": recipe["name"],
                "tags": recipe["tags"],
                "description": recipe["description"],
                "match_score": max(score, 0.0),
            }
        )

    return jsonify({"craving": craving, "results": results})


if __name__ == "__main__":
    host = os.getenv("FLASK_HOST", "0.0.0.0")
    port = int(os.getenv("FLASK_PORT", "5000"))
    debug = os.getenv("FLASK_DEBUG", "true").lower() in {"1", "true", "yes"}
    app.run(host=host, port=port, debug=debug)
