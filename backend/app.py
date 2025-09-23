import os
import io
import json
from typing import Any, Dict, List
import uuid

from flask import Flask, jsonify, request, session, redirect, url_for
from flask_cors import CORS
from werkzeug.security import generate_password_hash, check_password_hash

from colorthief import ColorThief
from PIL import Image
import csv
import requests


# Simple in-memory user database for demo purposes
users_db = {}


def create_app() -> Flask:
    app = Flask(__name__)

    app.secret_key = os.getenv("FLASK_SECRET", "dev-secret-change-me")

    frontend_origin = os.getenv("FRONTEND_ORIGIN", "http://localhost:5173")
    CORS(
        app,
        resources={r"/api/*": {"origins": [frontend_origin, "*"]}},
        supports_credentials=True,
    )

    @app.route("/api/health", methods=["GET"])
    def health() -> Any:
        return jsonify({"status": "ok"})
        
    @app.route("/api/auth/register", methods=["POST"])
    def register() -> Any:
        data = request.get_json()
        
        if not data or not data.get("email") or not data.get("password"):
            return jsonify({"error": "Missing email or password"}), 400
            
        email = data["email"]
        
        if email in users_db:
            return jsonify({"error": "User already exists"}), 409
            
        user_id = str(uuid.uuid4())
        users_db[email] = {
            "id": user_id,
            "email": email,
            "password": generate_password_hash(data["password"]),
            "name": data.get("name", ""),
            "profile": {
                "bio": "",
                "skills": [],
                "activities": []
            }
        }
        
        session["user_id"] = user_id
        session["email"] = email
        
        return jsonify({
            "message": "User registered successfully",
            "user": {
                "id": user_id,
                "email": email,
                "name": users_db[email].get("name", "")
            }
        }), 201
        
    @app.route("/api/auth/login", methods=["POST"])
    def login() -> Any:
        data = request.get_json()
        
        if not data or not data.get("email") or not data.get("password"):
            return jsonify({"error": "Missing email or password"}), 400
            
        email = data["email"]
        
        if email not in users_db:
            return jsonify({"error": "Invalid credentials"}), 401
            
        user = users_db[email]
        
        if not check_password_hash(user["password"], data["password"]):
            return jsonify({"error": "Invalid credentials"}), 401
            
        session["user_id"] = user["id"]
        session["email"] = email
        
        return jsonify({
            "message": "Login successful",
            "user": {
                "id": user["id"],
                "email": email,
                "name": user.get("name", "")
            }
        })
        
    @app.route("/api/auth/logout", methods=["POST"])
    def logout() -> Any:
        session.pop("user_id", None)
        session.pop("email", None)
        return jsonify({"message": "Logged out successfully"})
        
    @app.route("/api/auth/user", methods=["GET"])
    def get_user() -> Any:
        if "user_id" not in session:
            return jsonify({"error": "Not authenticated"}), 401
            
        email = session["email"]
        user = users_db.get(email)
        
        if not user:
            session.pop("user_id", None)
            session.pop("email", None)
            return jsonify({"error": "User not found"}), 404
            
        return jsonify({
            "user": {
                "id": user["id"],
                "email": email,
                "name": user.get("name", ""),
                "profile": user.get("profile", {})
            }
        })
        
    @app.route("/api/profile", methods=["GET", "PUT"])
    def profile() -> Any:
        if "user_id" not in session:
            return jsonify({"error": "Not authenticated"}), 401
            
        email = session["email"]
        user = users_db.get(email)
        
        if not user:
            return jsonify({"error": "User not found"}), 404
            
        if request.method == "PUT":
            data = request.get_json()
            if data and "profile" in data:
                user["profile"] = data["profile"]
                if "name" in data:
                    user["name"] = data["name"]
                    
            return jsonify({
                "message": "Profile updated successfully",
                "profile": user["profile"]
            })
            
        return jsonify({
            "profile": user.get("profile", {})
        })
        
    @app.route("/api/chatbot", methods=["POST"])
    def chatbot() -> Any:
        if "user_id" not in session:
            return jsonify({"error": "Not authenticated"}), 401
            
        data = request.get_json()
        
        if not data or not data.get("message"):
            return jsonify({"error": "No message provided"}), 400
            
        user_message = data["message"]
        
        # Read from the chatbot.csv file to get responses
        responses = []
        try:
            with open(os.path.join(app.root_path, "..", "data", "chatbot.csv"), "r") as f:
                reader = csv.reader(f)
                next(reader)  # Skip header
                for row in reader:
                    if len(row) >= 2:
                        responses.append({"question": row[0], "answer": row[1]})
        except Exception as e:
            print(f"Error reading chatbot data: {e}")
            
        # Simple response logic - find the most similar question
        best_match = None
        for response in responses:
            if user_message.lower() in response["question"].lower():
                best_match = response
                break
                
        if not best_match:
            return jsonify({
                "response": "I'm sorry, I don't have an answer for that question."
            })
            
        return jsonify({
            "response": best_match["answer"]
        })

    @app.route("/api/theme", methods=["GET"])
    def theme() -> Any:
        """Extract a color palette from the provided logo image.
        Looks for assets/logo.jpg or logo.jpg in project root.
        Returns primary, secondary, accent, and derived shades in hex.
        """
        logo_paths = [
            os.path.join(app.root_path, "..", "assets", "logo.jpg"),
            os.path.join(app.root_path, "..", "logo.jpg"),
        ]

        image_path = next((p for p in logo_paths if os.path.exists(p)), None)
        if not image_path:
            # Fallback minimal palette
            return jsonify({
                "source": None,
                "palette": {
                    "primary": "#2E8BC0",
                    "secondary": "#0A2342",
                    "accent": "#B1EDE8",
                    "neutral": "#0A2342",
                    "muted": "#7AA9C4",
                    "background": "#0A2342",
                    "surface": "#0F2B52",
                    "onPrimary": "#051018",
                    "onBackground": "#F8F9FA"
                }
            })

        try:
            color_thief = ColorThief(image_path)
            # Extract up to 6 dominant colors
            palette_rgb: List[tuple] = color_thief.get_palette(color_count=6)
            if not palette_rgb:
                raise ValueError("Empty palette from image")

            # Helper functions
            def to_hex(rgb: tuple) -> str:
                return "#" + "".join(f"{c:02X}" for c in rgb)

            def mix(rgb: tuple, other: tuple, weight: float) -> tuple:
                return tuple(int(rgb[i] * (1 - weight) + other[i] * weight) for i in range(3))

            def ensure_contrast(bg: tuple, fg: tuple) -> str:
                # If low contrast, fallback to white/black based on luminance
                def luminance(c: tuple) -> float:
                    r, g, b = [x / 255.0 for x in c]
                    return 0.2126 * r + 0.7152 * g + 0.0722 * b
                bg_l = luminance(bg)
                fg_l = luminance(fg)
                if abs(bg_l - fg_l) < 0.35:
                    return "#000000" if bg_l > 0.6 else "#FFFFFF"
                return to_hex(fg)

            # Assign roles
            base_primary = palette_rgb[0]
            base_secondary = palette_rgb[1] if len(palette_rgb) > 1 else mix(base_primary, (0, 0, 0), 0.4)
            base_accent = palette_rgb[2] if len(palette_rgb) > 2 else mix(base_primary, (255, 255, 255), 0.5)

            # Derived colors
            background = mix(base_secondary, (10, 14, 25), 0.6)
            surface = mix(base_secondary, (20, 24, 36), 0.5)
            neutral = mix(base_secondary, (30, 34, 46), 0.5)
            muted = mix(base_secondary, (120, 130, 150), 0.5)

            on_primary = ensure_contrast(base_primary, (255, 255, 255))
            on_background = ensure_contrast(background, (229, 231, 235))

            palette = {
                "primary": to_hex(base_primary),
                "secondary": to_hex(base_secondary),
                "accent": to_hex(base_accent),
                "neutral": to_hex(neutral),
                "muted": to_hex(muted),
                "background": to_hex(background),
                "surface": to_hex(surface),
                "onPrimary": on_primary,
                "onBackground": on_background,
            }

            return jsonify({"source": image_path, "palette": palette})
        except Exception as e:
            return jsonify({"error": str(e)}), 500

    @app.route("/api/data/chatbot-csv", methods=["GET"])
    def chatbot_csv() -> Any:
        """Serve CSV data as JSON array of objects.
        Looks for data/chatbot.csv at project root; falls back to empty array.
        """
        csv_paths = [
            os.path.join(app.root_path, "..", "data", "chatbot.csv"),
            os.path.join(app.root_path, "chatbot.csv"),
        ]
        csv_path = next((p for p in csv_paths if os.path.exists(p)), None)
        if not csv_path:
            return jsonify({"rows": [], "source": None})

        rows: List[Dict[str, Any]] = []
        with open(csv_path, "r", encoding="utf-8-sig", newline="") as f:
            reader = csv.DictReader(f)
            for row in reader:
                rows.append(row)
        return jsonify({"rows": rows, "source": csv_path})

    @app.route("/api/chat", methods=["POST"])
    def proxy_chat() -> Any:
        """Proxy chat requests to Colab-hosted chatbot.
        Requires COLAB_CHATBOT_URL environment variable pointing to a reachable endpoint
        that accepts JSON { message: str, csvData?: any } and returns a JSON response.
        """
        colab_url = os.getenv("COLAB_CHATBOT_URL")
        if not colab_url:
            return jsonify({"error": "COLAB_CHATBOT_URL not configured"}), 501

        try:
            payload = request.get_json(force=True, silent=True) or {}
            resp = requests.post(colab_url, json=payload, timeout=30)
            content_type = resp.headers.get("Content-Type", "application/json")
            if "application/json" in content_type:
                data = resp.json()
            else:
                data = {"text": resp.text}
            return jsonify({"ok": resp.ok, "status": resp.status_code, "data": data})
        except requests.RequestException as e:
            return jsonify({"error": "Upstream error", "detail": str(e)}), 502

    # ---------- Simple file-based auth (demo only) ----------
    USERS_DB = os.path.join(app.root_path, "users.json")

    def read_users() -> Dict[str, Any]:
        if not os.path.exists(USERS_DB):
            return {}
        with open(USERS_DB, "r", encoding="utf-8") as f:
            return json.load(f)

    def write_users(data: Dict[str, Any]) -> None:
        with open(USERS_DB, "w", encoding="utf-8") as f:
            json.dump(data, f)

    @app.route("/api/auth/signup_file", methods=["POST"])
    def signup_file() -> Any:
        payload = request.get_json(force=True, silent=True) or {}
        email = (payload.get("email") or "").strip().lower()
        password = payload.get("password") or ""
        if not email or not password:
            return jsonify({"error": "Email and password required"}), 400
        users = read_users()
        if email in users:
            return jsonify({"error": "User already exists"}), 409
        users[email] = {"email": email, "password": generate_password_hash(password)}
        write_users(users)
        session["user"] = {"email": email}
        return jsonify({"ok": True, "user": {"email": email}})

    @app.route("/api/auth/login_file", methods=["POST"])
    def login_file() -> Any:
        payload = request.get_json(force=True, silent=True) or {}
        email = (payload.get("email") or "").strip().lower()
        password = payload.get("password") or ""
        users = read_users()
        record = users.get(email)
        if not record or not check_password_hash(record.get("password", ""), password):
            return jsonify({"error": "Invalid credentials"}), 401
        session["user"] = {"email": email}
        return jsonify({"ok": True, "user": {"email": email}})

    @app.route("/api/auth/logout_file", methods=["POST"]) 
    def logout_file() -> Any:
        session.pop("user", None)
        return jsonify({"ok": True})

    @app.route("/api/auth/me_file", methods=["GET"]) 
    def me_file() -> Any:
        user = session.get("user")
        if not user:
            return jsonify({"authenticated": False})
        return jsonify({"authenticated": True, "user": user})

    return app


app = create_app()

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=int(os.getenv("PORT", 5000)))


