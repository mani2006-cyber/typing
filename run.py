from flask import Flask, render_template , redirect ,url_for
import json
import random

app = Flask(__name__)

def dataa():
    with open('text.json', 'r') as file:
        return json.load(file)
    

@app.route("/")
def index():

    data = dataa()

    value = random.choice(data)
    key = random.choice(list(value.keys()))

    lis = value[key].split(" ")

    return render_template('index.html' , data=lis)
@app.route("/refresh")
def refresh():
    return redirect(url_for('index'))

if __name__ == "__main__":
    
    app.run(debug=True)
