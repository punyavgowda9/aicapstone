# GPT-2 Studio

A production-grade React web application for GPT-2 text generation.

## Quick Start

```bash
# 1. Open this folder in VS Code
code gpt2-studio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm start
# Opens at http://localhost:3000
```

## Project Structure

```
gpt2-studio/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Sidebar.jsx / .css       — Left navigation
│   │   ├── ControlPanel.jsx / .css  — Right settings panel
│   │   ├── GenerateView.jsx / .css  — Main workspace
│   │   ├── HistoryView.jsx / .css   — Past generations
│   │   └── SettingsView.jsx / .css  — About & settings
│   ├── hooks/
│   │   └── useGeneration.js         — Generation state hook
│   ├── utils/
│   │   └── generator.js             — Text generation & trimming
│   ├── App.jsx
│   ├── App.css
│   ├── index.js
│   └── index.css                    — Design system / CSS variables
└── package.json
```

## Connecting to Real GPT-2

The app currently uses simulated generation for the UI. To connect to real GPT-2:

### Option 1: Google Colab + Flask API

1. Open `GPT2_Text_Generation_v2.ipynb` in Colab
2. Add a Flask server cell at the end:

```python
!pip install flask-ngrok flask --quiet
from flask import Flask, request, jsonify
from flask_ngrok import run_with_ngrok

app = Flask(__name__)
run_with_ngrok(app)

@app.route('/generate', methods=['POST'])
def generate():
    data = request.json
    results = generate_text(
        prompt=data['prompt'],
        max_words=data['maxWords'],
        num_sequences=data.get('numSequences', 1),
        temperature=data.get('temperature', 0.85),
    )
    return jsonify(results)

app.run()
```

3. Copy the ngrok URL and update `src/utils/generator.js`:

```js
// Replace the simulateGenerate call in generateText() with:
const response = await fetch('YOUR_NGROK_URL/generate', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(params),
});
return await response.json();
```

### Option 2: Local Python server

```bash
pip install transformers torch flask flask-cors
python server.py   # included in /server directory
```

## Design System

- **Font**: Syne (headings/UI) + JetBrains Mono (code/values)
- **Theme**: Dark — all CSS variables in `src/index.css`
- **Accent**: Purple (#7c6af7)
- **Animations**: CSS keyframes (fadeUp, shimmer, pulse-ring)

## Key Features

- Sentence-complete trimming — output always ends on `.`, `?`, or `!`
- 4 GPT-2 model sizes with speed indicators
- Multiple variants per generation
- Full generation history with search
- Sentence breakdown analysis
- Copy to clipboard
- Responsive three-panel layout
