# InsightLedger 📊🤖
### Enterprise Text-to-SQL Analytics Co-Pilot

InsightLedger is a state-of-the-art AI-powered financial analytics platform that allows corporate users to interact with complex SQL databases using natural language. Built for data-driven decision-making, it uses a native LLM pipeline (Llama-3.3 via Groq) to autonomously generate optimized SQL queries, execute them against an enterprise ledger, and translate the data into professional financial insights and interactive visualizations.

---

## 🚀 Key Features

* **Natural Language to SQL:** Instantly converts plain English questions (e.g., "What was our total cloud spend last quarter?") into precise SQLite queries.
* **Autonomous Data Synthesis:** The AI doesn't just return rows; it analyzes the mathematical trends and provides a summary report in the style of a corporate financial advisor.
* **Interactive Financial Telemetry:** Integrages with `Recharts` to dynamically render bar charts, line graphs, and tables based on the AI's data retrieval.
* **Native SDK Performance:** Uses a custom, low-latency Python backend with the Groq SDK, bypassing heavy framework overhead for sub-second query execution.
* **Premium FinTech UI:** Featuring a high-contrast, dark-mode dashboard with "Glassmorphism" aesthetics designed for executive-level presenting.

---

## 🏗️ System Architecture

```text
insightledger/
├── backend/                       # Python Analytics Engine
│   ├── main.py                    # Text-to-SQL logic, SQLite handler, and Groq API orchestration.
│   ├── insightledger.db           # Local SQLite database (Mock Ledger with 300+ transactions).
│   ├── requirements.txt           # Python dependencies (fastapi, groq, sqlalchemy).
│   └── venv/                      # Isolated virtual environment.
└── frontend/                      # React Data Dashboard
    ├── src/
    │   ├── App.jsx                # Reactive chat UI and Recharts mapping logic.
    │   ├── index.css              # Custom ultra-premium dashboard styling.
    │   └── main.jsx               # React entry point.
```

---

## 🔮 Future Scalability

1. **Multi-Database Support (PostgreSQL/BigQuery):** Extending the SQL generator to support complex schema mapping for multi-region cloud databases and enterprise warehouses.
2. **Predictive Budgeting (Forecasting):** Integrating time-series analysis (e.g., Facebook Prophet) to allow the AI to answer predictive questions like "What will our AWS spend be next December?"
3. **Advanced RAG for Schema Mapping:** Using Vector Embeddings to better map user intent to massive schemas with hundreds of tables and thousands of columns.
4. **Export Engines:** Adding automated exports to PDF Financial Reports or live Google Sheets synchronization via API.

---

## ⚙️ Setup Instructions

### Backend Setup
1. `cd backend`
2. `pip install -r requirements.txt`
3. Create a `.env` file and add your `GROQ_API_KEY`.
4. Run `python main.py` (Runs on Port 8003).

### Frontend Setup
1. `cd frontend`
2. `npm install`
3. `npm run dev -- --port 5175` (Runs on Port 5175).
