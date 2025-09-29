from flask import Flask, request, jsonify, render_template
import json
from user import User

app = Flask(__name__)

# RecipeSearch class for handling recipe search
class RecipeSearch:
    def __init__(self, file_name):
        self.file_name = file_name

    # JSON file reader
    def read_data(self):
        with open(self.file_name, mode="r", encoding="utf-8") as file:
            data = json.load(file)  # Load all data
        return data["data"]  # Return the recipe list

    # Search recipes by ingredients
    def search_by_ingredients(self, ingredients):
        recipes = self.read_data()
        found_recipes = []

        # Search within the ingredients of each recipe
        for recipe in recipes:
            if all(any(ingredient.lower() in i.lower() for i in recipe["ingredients"]) for ingredient in ingredients):
                found_recipes.append(recipe)

        return found_recipes


# Route for rendering the main page
@app.route("/")
def home():
    return render_template("index.html")  # Ensure your HTML file is named `index.html`


# Route for searching recipes based on ingredients
@app.route("/search", methods=["POST"])
def search_recipes():
    try:
        # Parse ingredients from the request
        ingredients = request.json.get("ingredients", [])
        if not ingredients:
            return jsonify({"error": "No ingredients provided"}), 400

        # Perform the recipe search
        searcher = RecipeSearch("data.json")
        results = searcher.search_by_ingredients(ingredients)
        return jsonify(results)
    except Exception as e:
        return jsonify({"error": str(e)}), 500


# User login and registration (optional for integration)
@app.route("/login", methods=["POST"])
def login_user():
    user_instance = User()
    data = request.json
    if user_instance.login(data["username"], data["password"]):
        return jsonify({"message": "Login successful"}), 200
    return jsonify({"error": "Invalid credentials"}), 401


@app.route("/register", methods=["POST"])
def register_user():
    user_instance = User()
    data = request.json
    if user_instance.register(data["username"], data["password"]):
        return jsonify({"message": "Registration successful"}), 200
    return jsonify({"error": "Registration failed"}), 400

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/login')
def login():
    return render_template('login.html')

if __name__ == '__main__':
    app.run(debug=True)

if __name__ == "__main__":
    app.run(debug=True)
