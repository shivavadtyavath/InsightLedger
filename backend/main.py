import os
import sqlite3
import re
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from groq import Groq

from dotenv import load_dotenv
load_dotenv()

# Ensure API Key exists
api_key = os.getenv("GROQ_API_KEY")

app = FastAPI(title="InsightLedger Pure Text-to-SQL API")
app.add_middleware(
    CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"]
)

class ChatRequest(BaseModel):
    query: str

def get_db_schema():
    return """
    Table: transactions
    Columns: id (INTEGER), date (DATE), merchant (VARCHAR), category (VARCHAR), amount (FLOAT)
    Sample rows:
    id | date | merchant | category | amount
    1 | 2026-03-12 | AWS | Cloud Infrastructure | 350.00
    """

def query_db(sql: str):
    conn = sqlite3.connect('insightledger.db')
    conn.row_factory = sqlite3.Row
    cur = conn.cursor()
    cur.execute(sql)
    rows = cur.fetchall()
    return [dict(ix) for ix in rows]

client = Groq(api_key=api_key)

@app.post("/api/query")
def process_sql_chat(req: ChatRequest):
    try:
        # 1. Ask LLM to generate pure SQL string
        prompt = f"""You are an elite SQL generating assistant. Generate ONLY a raw SQLite query based on this schema. Do not output markdown code blocks, just the query text.
        SCHEMA: {get_db_schema()}
        USER QUESTION: {req.query}"""
        
        sql_response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "system", "content": prompt}]
        )
        raw_sql = sql_response.choices[0].message.content.strip()
        # Clean up markdown if AI adds it accidentally
        raw_sql = re.sub(r'```sql', '', raw_sql).replace('```', '').strip()

        # 2. Execute against SQLite
        data_rows = query_db(raw_sql)
        
        # 3. Generate a human response
        data_str = str(data_rows)[:1000] # Limiting context length
        human_prompt = f"The user asked: {req.query}. The database returned this exact data rows: {data_str}. Summarize this mathematically and professionally to the user like a corporate financial advisor."
        
        summary_response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[{"role": "system", "content": human_prompt}]
        )
        final_answer = summary_response.choices[0].message.content

        return {
            "answer": final_answer,
            "sql": raw_sql,
            "data": data_rows
        }

    except Exception as e:
        return {
            "answer": f"Backend SDK Pipeline Error: {str(e)}",
            "sql": "ERROR",
            "data": []
        }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8003)
