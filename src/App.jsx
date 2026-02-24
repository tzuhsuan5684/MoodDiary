import { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './App.css';

const MOODS = [
  { emoji: '😊', label: '開心' },
  { emoji: '😌', label: '平靜' },
  { emoji: '😔', label: '低落' },
  { emoji: '😡', label: '生氣' },
  { emoji: '😴', label: '疲憊' },
];

function App() {
  const [date, setDate] = useState(new Date());
  const [entries, setEntries] = useState({});

  // 嘗試從本地儲存讀取資料
  useEffect(() => {
    const savedEntries = localStorage.getItem('moodDiaryEntries');
    if (savedEntries) {
      setEntries(JSON.parse(savedEntries));
    }
  }, []);

  // 當 entries 改變時儲存到本地
  useEffect(() => {
    if (Object.keys(entries).length > 0) {
      localStorage.setItem('moodDiaryEntries', JSON.stringify(entries));
    }
  }, [entries]);

  // 格式化日期作為 key (YYYY-MM-DD)
  const dateKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;

  const currentEntry = entries[dateKey] || { mood: '', note: '' };

  const handleMoodSelect = (mood) => {
    setEntries(prev => ({
      ...prev,
      [dateKey]: { ...prev[dateKey], mood }
    }));
  };

  const handleNoteChange = (e) => {
    setEntries(prev => ({
      ...prev,
      [dateKey]: { ...prev[dateKey], note: e.target.value }
    }));
  };

  return (
    <div className="app-container">
      <div className="diary-card">
        <h1>Mood Diary</h1>

        <div className="diary-content">
          {/* 左側日曆 */}
          <div className="calendar-section">
            <div className="calendar-container">
              <Calendar
                onChange={setDate}
                value={date}
                locale="zh-TW"
                tileClassName={({ date, view }) => {
                  if (view === 'month') {
                    const calDateKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
                    if (entries[calDateKey] && (entries[calDateKey].mood || entries[calDateKey].note)) {
                      return 'react-calendar__tile--has-entry';
                    }
                  }
                  return null;
                }}
                tileContent={({ date, view }) => {
                  if (view === 'month') {
                    const calDateKey = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`;
                    const entry = entries[calDateKey];
                    if (entry && entry.mood) {
                      return <div className="calendar-emoji">{entry.mood}</div>;
                    }
                    if (entry && entry.note) {
                      return <div className="calendar-dot"></div>;
                    }
                  }
                  return null;
                }}
              />
            </div>
          </div>

          {/* 右側詳細內容 */}
          <div className="details-section">
            {/* 顯示目前選中的日期 */}
            <p className="date-display">
              {date.toLocaleDateString('zh-TW', { year: 'numeric', month: 'long', day: 'numeric' })}
            </p>

            {/* 選擇心情 */}
            <div className="mood-section">
              <p className="section-title">✨ 今天的心情如何？</p>
              <div className="mood-buttons">
                {MOODS.map(({ emoji, label }) => (
                  <button
                    key={label}
                    className={`mood-btn ${currentEntry.mood === emoji ? 'active' : ''}`}
                    onClick={() => handleMoodSelect(emoji)}
                    title={label}
                  >
                    {emoji}
                  </button>
                ))}
              </div>
            </div>

            {/* 撰寫小記 */}
            <div className="note-section">
              <p className="section-title">✏️ 寫點小記吧：</p>
              <textarea
                className="note-input"
                placeholder="今天發生了什麼有趣的事情嗎？"
                value={currentEntry.note || ''}
                onChange={handleNoteChange}
              />
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default App;