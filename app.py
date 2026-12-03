
from flask import Flask, render_template, request, jsonify
from datetime import datetime

# Create Flask application
app = Flask(__name__)

# Temporary storage for reported items
items = []


# Home page route
@app.route("/")
def home():
    return render_template("index.html")


# API route to receive lost/found reports
@app.route("/api/items", methods=["POST"])
def report_item():

    # Get JSON data from frontend
    data = request.get_json(silent=True)

    if not data:
        return jsonify({
            "success": False,
            "message": "Invalid request data."
        }), 400

    # Read form values
    status = data.get("status", "").strip().upper()
    item_name = data.get("item_name", "").strip()
    location = data.get("location", "").strip()
    item_date = data.get("date", "").strip()
    description = data.get("description", "").strip()
    contact_email = data.get("contact_email", "").strip()

    # Validate required fields
    if not all([
        status,
        item_name,
        location,
        item_date,
        description,
        contact_email
    ]):
        return jsonify({
            "success": False,
            "message": "Please fill in all required fields."
        }), 400

    if status not in ["LOST", "FOUND"]:
        return jsonify({
            "success": False,
            "message": "Report type must be LOST or FOUND."
        }), 400

    # Validate date format
    try:
        datetime.strptime(item_date, "%Y-%m-%d")
    except ValueError:
        return jsonify({
            "success": False,
            "message": "Please provide a valid date."
        }), 400

    # Create item record
    new_item = {
        "id": len(items) + 1,
        "status": status,
        "item_name": item_name,
        "location": location,
        "date": item_date,
        "description": description,
        "contact_email": contact_email
    }

    # Save item in temporary memory
    items.append(new_item)

    return jsonify({
        "success": True,
        "message": "Your report was submitted successfully!",
        "item": new_item
    }), 201


# Run application
if __name__ == "__main__":
    app.run(debug=True)
