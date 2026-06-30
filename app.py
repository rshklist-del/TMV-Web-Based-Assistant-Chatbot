from flask import Flask, request, jsonify
from flask_cors import CORS
import mysql.connector
from werkzeug.security import generate_password_hash, check_password_hash

app = Flask(__name__)
CORS(app)

# Database Configuration
db_config = {
    'host': 'localhost',
    'user': 'root',      # Default XAMPP user
    'password': 'rustam08',      # Default XAMPP password is empty
    'database': 'tmv_admissions'
}

def get_db_connection():
    return mysql.connector.connect(**db_config)

# --- USER AUTHENTICATION ---

@app.route('/api/register', methods=['POST'])
def register():
    data = request.json
    pw_hash = generate_password_hash(data['password'])
    
    try:
        conn = get_db_connection()
        cursor = conn.cursor(dictionary=True)
        cursor.execute("INSERT INTO users (username, email, password_hash) VALUES (%s, %s, %s)",
                       (data['name'], data['email'], pw_hash))
        conn.commit()
        user_id = cursor.lastrowid
        return jsonify({"id": user_id, "name": data['name'], "email": data['email']}), 201
    except Exception as e:
        return jsonify({"error": "Email already registered"}), 400
    finally:
        conn.close()

@app.route('/api/login', methods=['POST'])
def login():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT * FROM users WHERE email = %s", (data['email'],))
    user = cursor.fetchone()
    conn.close()

    if user and check_password_hash(user['password_hash'], data['password']):
        return jsonify({"id": user['id'], "name": user['username'], "email": user['email']})
    return jsonify({"error": "Invalid credentials"}), 401

# --- CHAT HISTORY ---

@app.route('/api/chat', methods=['POST'])
def save_chat():
    data = request.json
    conn = get_db_connection()
    cursor = conn.cursor()
    cursor.execute("INSERT INTO chat_history (user_id, message, sender) VALUES (%s, %s, %s)",
                   (data.get('user_id'), data['message'], data['sender']))
    conn.commit()
    conn.close()
    return jsonify({"status": "saved"})

@app.route('/api/history/<int:user_id>', methods=['GET'])
def get_history(user_id):
    conn = get_db_connection()
    cursor = conn.cursor(dictionary=True)
    cursor.execute("SELECT message, sender, timestamp FROM chat_history WHERE user_id = %s ORDER BY timestamp ASC", (user_id,))
    history = cursor.fetchall()
    conn.close()
    return jsonify(history)

if __name__ == '__main__':
    app.run(debug=True, port=5000)