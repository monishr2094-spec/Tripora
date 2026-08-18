import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Sparkles } from 'lucide-react';
import { sendMessage, isAIConfigured } from '../services/aiService';
import { suggestedQuestions } from '../data/mockData';
import LoadingDots from '../components/LoadingDots';
import './Chat.css';

export default function Chat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: 'assistant',
      text: "Hi! I'm Tripora, your AI travel guide. Ask me about destinations, restaurants, itineraries, or travel tips. Try asking about Chennai!",
    },
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSend = async (text) => {
    const msg = text || input;
    if (!msg.trim() || loading) return;

    const userMsg = { id: Date.now(), role: 'user', text: msg.trim() };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const response = await sendMessage(msg.trim());
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: response.text },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        { id: Date.now() + 1, role: 'assistant', text: 'Sorry, something went wrong. Please try again.' },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="chat-page">
      <section className="page-hero page-hero-sm">
        <div className="container">
          <h1><Sparkles size={28} /> AI Travel Chat</h1>
          <p>Ask Tripora anything about your next adventure</p>
          {!isAIConfigured() && (
            <span className="demo-badge">Demo mode — connect AI API via .env</span>
          )}
        </div>
      </section>

      <section className="section chat-section">
        <div className="container">
          <div className="chat-layout">
            <div className="chat-window">
              <div className="chat-messages">
                {messages.map((msg) => (
                  <div key={msg.id} className={`chat-bubble ${msg.role}`}>
                    <div className="bubble-avatar">
                      {msg.role === 'assistant' ? <Bot size={18} /> : <User size={18} />}
                    </div>
                    <div className="bubble-content">
                      <span className="bubble-label">
                        {msg.role === 'assistant' ? 'Tripora' : 'You'}
                      </span>
                      <div className="bubble-text">{msg.text.split('\n').map((line, i) => (
                        <span key={i}>{line}{i < msg.text.split('\n').length - 1 && <br />}</span>
                      ))}</div>
                    </div>
                  </div>
                ))}
                {loading && (
                  <div className="chat-bubble assistant">
                    <div className="bubble-avatar"><Bot size={18} /></div>
                    <div className="bubble-content">
                      <span className="bubble-label">Tripora</span>
                      <LoadingDots />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              <div className="chat-input-area">
                <input
                  type="text"
                  placeholder="Ask about destinations, food, itineraries..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                  disabled={loading}
                />
                <button
                  className="btn btn-primary chat-send"
                  onClick={() => handleSend()}
                  disabled={loading || !input.trim()}
                >
                  <Send size={18} />
                </button>
              </div>
            </div>

            <aside className="chat-sidebar">
              <h3>Suggested Questions</h3>
              <div className="suggested-list">
                {suggestedQuestions.map((q) => (
                  <button
                    key={q}
                    className="suggested-btn"
                    onClick={() => handleSend(q)}
                    disabled={loading}
                  >
                    {q}
                  </button>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>
    </div>
  );
}
