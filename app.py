from flask import Flask, render_template, request, jsonify

app = Flask(__name__)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/ask", methods=["POST"])
def ask():
    data = request.get_json()
    question = data.get("question", "").lower()

    if "sales" in question:
        answer = "Sales can be improved by understanding customer needs, offering suitable products, and using targeted promotions."

    elif "marketing" in question:
        answer = "Digital marketing can help a business reach customers through social media, email campaigns, content and online advertising."

    elif "customer" in question:
        answer = "Good customer service includes quick responses, solving problems and understanding customer requirements."

    elif "profit" in question:
        answer = "Businesses can improve profit by increasing sales, controlling unnecessary costs and improving customer retention."

    else:
        answer = "I can help with basic commerce topics such as sales, marketing, customers and profit."

    return jsonify({"answer": answer})


if __name__ == "__main__":
    app.run(debug=True)