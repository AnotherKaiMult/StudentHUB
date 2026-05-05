from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

conn = sqlite3.connect("study.db")
cursor = conn.cursor()
cursor.execute("""
CREATE TABLE IF NOT EXISTS study (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    hours REAL,
    subject TEXT,
    date TEXT
)
""")
conn.commit()
conn.close()
app = Flask(__name__)
CORS(app)

@app.route('/')
def welcome():
    return "HI"

@app.route('/add',methods=['POST'])
def submit():
    data = request.get_json()
    if not data:
        return jsonify({"error":"No Data!"})
    conn = sqlite3.connect("study.db")
    cursor = conn.cursor()
    cursor.execute(
    "INSERT INTO study (hours, subject, date) VALUES (?, ?, ?)",
    (data["hours"], data["subject"], data["date"])
)
    conn.commit()
    conn.close()
    return jsonify({"status": "success"})
@app.route('/get', methods=['GET'])
def getdata():
    conn = sqlite3.connect("study.db")
    cursor = conn.cursor()
    cursor.execute("SELECT hours, subject, date FROM study")
    rows = cursor.fetchall()
    conn.close()
    record = [
        {
            "hours": row[0],
            "subject": row[1],
            "date": row[2]
        }
        for row in rows
    ]
    return jsonify({"record": record})
    
if(__name__ == "__main__"):
    app.run(debug=True)