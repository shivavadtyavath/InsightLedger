import React, { useState } from 'react';
import axios from 'axios';
import { Database, Send, Terminal, BarChart2, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import './index.css';

const COLORS = ['#38bdf8', '#818cf8', '#a78bfa', '#f472b6', '#34d399', '#fbbf24'];

function App() {
  const [query, setQuery] = useState('');
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    const userMsg = { role: 'user', content: query };
    setMessages(prev => [...prev, userMsg]);
    setQuery('');
    setLoading(true);

    try {
      const res = await axios.post("http://localhost:8003/api/query", { query: userMsg.content });
      setMessages(prev => [...prev, { 
        role: 'ai', 
        content: res.data.answer,
        sql: res.data.sql,
        chartData: res.data.data
      }]);
    } catch (err) {
      setMessages(prev => [...prev, { role: 'ai', content: "Backend server is down or crashed." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="dashboard-container">
      {/* LEFT SIDEBAR (CHAT) */}
      <div className="sidebar">
        <div className="sidebar-header">
          <div className="title-text">
            <Database size={28} color="#38bdf8" /> InsightLedger AI
          </div>
          <div className="subtitle">Enterprise Data Engineering Co-Pilot</div>
        </div>

        <div className="chat-area">
          <div className="message-ai">
            <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', color:'#38bdf8', fontWeight:600}}>
              <Activity size={16}/> System Online
            </div>
            I am directly connected to the local SQLite Financial database. You can ask me mathematically complex questions in plain english. <br/><br/>
            <span style={{color: '#94a3b8', fontStyle: 'italic'}}>Try asking: "What was the total amount spent on Cloud Infrastructure vs Software?"</span>
          </div>

          {messages.map((msg, i) => (
            <div key={i} className={msg.role === 'user' ? 'message-user' : 'message-ai'}>
              {msg.role === 'ai' && (
                <div style={{display:'flex', alignItems:'center', gap:'8px', marginBottom:'12px', color:'#818cf8', fontWeight:600}}>
                  <Database size={16}/> AI Architect
                </div>
              )}
              {msg.content}
            </div>
          ))}
          
          {loading && (
            <div className="message-ai" style={{display:'flex', alignItems:'center', gap:'10px'}}>
               <div className="spinner"></div> Routing via Groq Engine...
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="input-area">
          <input
            type="text"
            className="chat-input"
            placeholder="Type your pure English query here..."
            value={query}
            onChange={e => setQuery(e.target.value)}
            disabled={loading}
          />
        </form>
      </div>

      {/* RIGHT MAIN VISUALS */}
      <div className="main-visuals">
        {messages.length === 0 ? (
          <div className="status-empty">
            <BarChart2 size={120} />
            <h2 style={{marginTop:'20px', fontSize:'24px', fontWeight:300}}>Awaiting Instructions</h2>
          </div>
        ) : null}

        {messages.map((msg, i) => (
          msg.role === 'ai' && i === messages.length - 1 && (
            <React.Fragment key={i}>
              <div className="card" style={{flex: 0.3}}>
                <div className="card-title">
                  <Terminal size={18} /> Raw SQL Execution
                </div>
                <div className="sql-code">
                  {msg.sql}
                </div>
              </div>

              {msg.chartData && msg.chartData.length > 0 && (
                <div className="card">
                  <div className="card-title" style={{color: '#818cf8'}}>
                    <BarChart2 size={18} /> Telemetry Analytics
                  </div>
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={msg.chartData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                      <XAxis dataKey={Object.keys(msg.chartData[0])[0]} stroke="#64748b" tick={{fill: '#94a3b8'}} />
                      <YAxis stroke="#64748b" tick={{fill: '#94a3b8'}} />
                      <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '12px', color: '#fff' }} />
                      <Bar dataKey={Object.keys(msg.chartData[0]).length > 1 ? Object.keys(msg.chartData[0])[1] : Object.keys(msg.chartData[0])[0]} radius={[6, 6, 0, 0]}>
                        {msg.chartData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              )}
            </React.Fragment>
          )
        ))}
      </div>
    </div>
  );
}

export default App;
