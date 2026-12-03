
from flask import Flask

# Create Flask application
app = Flask(__name__)


# Home page route
@app.route("/")
def home():
    return """
    <h1>Welcome to AWS CampusFind!</h1>
    <p>Cloud-Based Lost and Found System</p>
    <p>Our Flask backend is running successfully.</p>
    """


# Run the application
if __name__ == "__main__":
    app.run(debug=True)
