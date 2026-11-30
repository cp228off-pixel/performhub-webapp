import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import './style.css';

const tools = [
  { icon: '🤖', title: 'Генератор постов', text: 'Создай пост для Telegram, VK или другого канала.' },
  { icon: '📢', title: 'Генератор рекламы', text: 'Сделай рекламный текст под свой продукт.' },
  { icon: '💻', title: 'Помощник Pawn', text: 'Разбирай ошибки и создавай код для SA-MP.' }
];

function App() {
  const [active, setActive] = useState('home');

  return (
    <div className="app">
      <header className="top">
        <div>
          <div className="brand">Perform<span>Hub</span></div>
          <div className="hello">Добро пожаловать 👋</div>
        </div>
        <div className="avatar">P</div>
      </header>

      {active === 'home' && (
        <main>
          <section className="balance">
            <div>
              <div className="muted">Ваш баланс</div>
              <div className="credits">25 <small>кредитов</small></div>
            </div>
            <button className="plus" onClick={() => setActive('plans')}>+</button>
          </section>

          <h2>AI-инструменты</h2>

          <div className="grid">
            {tools.map((tool) => (
              <button
                className="tool"
                key={tool.title}
                onClick={() => setActive('tool')}
              >
                <div className="toolIcon">{tool.icon}</div>
                <div className="toolTitle">{tool.title}</div>
                <div className="toolText">{tool.text}</div>
              </button>
            ))}
          </div>

          <section className="pro">
            <div>
              <div className="proTitle">PerformHub PRO</div>
              <div className="proText">
                Больше возможностей и больше генераций.
              </div>
            </div>

            <button onClick={() => setActive('plans')}>
              Подробнее
            </button>
          </section>
        </main>
      )}

      {active === 'tool' && (
        <main>
          <button className="back" onClick={() => setActive('home')}>
            ← Назад
          </button>

          <h1>🤖 AI-инструмент</h1>

          <div className="card">
            <label>Что нужно создать?</label>

            <textarea
              placeholder="Например: рекламный пост для Telegram-канала..."
            />

            <button
              className="primary"
              onClick={() => alert('AI подключим на следующем этапе 🚀')}
            >
              Сгенерировать
            </button>
          </div>
        </main>
      )}

      {active === 'plans' && (
        <main>
          <button className="back" onClick={() => setActive('home')}>
            ← Назад
          </button>

          <h1>Тарифы</h1>

          <div className="plan">
            <div className="planName">FREE</div>
            <div className="price">0 ₽</div>
            <p>Базовые возможности и ограниченные генерации.</p>
          </div>

          <div className="plan featured">
            <div className="planName">PRO</div>
            <div className="price">
              299 ₽ <small>/ месяц</small>
            </div>

            <p>
              Больше генераций и доступ к расширенным инструментам.
            </p>

            <button className="primary">
              Подключить PRO
            </button>
          </div>

          <div className="plan">
            <div className="planName">PRO+</div>
            <div className="price">
              599 ₽ <small>/ месяц</small>
            </div>

            <p>
              Максимальные лимиты и дополнительные функции.
            </p>
          </div>
        </main>
      )}

      <nav className="nav">
        <button
          className={active === 'home' ? 'active' : ''}
          onClick={() => setActive('home')}
        >
          ⌂
          <span>Главная</span>
        </button>

        <button onClick={() => setActive('tool')}>
          ✦
          <span>AI</span>
        </button>

        <button onClick={() => setActive('plans')}>
          ♙
          <span>PRO</span>
        </button>
      </nav>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(<App />);
