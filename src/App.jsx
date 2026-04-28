import { useState, useEffect, useRef } from 'react'
import './App.css'

const CONVERSATION_STEPS = [
  { id: 1, message: "Ê, dạo này bận gì mà ít nhắn tin thế? 😤", type: "me" },
  { id: 2, message: "Nhớ lúc trước hay đi cafe cùng nhau ghê...", type: "me" },
  { id: 3, message: "Mà hôm nay thời tiết đẹp quá trời luôn ☀️", type: "me" },
  { id: 4, message: "Anh đang nghĩ là...", type: "me" },
  { id: 5, message: "Hay là mình đi chơi đi? 🥺", type: "me" },
]

const NO_RESPONSES = [
  "Không đâu, đi mà! 🥺",
  "Nghĩ lại đi mà~ 😢",
  "Huhu, anh buồn lắm á 😭",
  "Một lần thôi mà! 🙏",
  "Em nỡ lòng nào... 💔",
  "Đi đi mà, anh bao! 💰",
  "Làm ơn đi mà~ 🥹",
  "Anh sẽ rất vui nếu em đồng ý 🌸",
  "Đừng từ chối anh nữa mà 😿",
  "Thôi, em chỉ có thể chọn Có thôi đó! 💕",
]

const HEART_EMOJIS = ['💕', '💗', '💖', '❤️', '🌸', '✨', '🦋', '🌹', '💝', '🥰']

function FloatingHearts() {
  const [hearts, setHearts] = useState([])

  useEffect(() => {
    const interval = setInterval(() => {
      const heart = {
        id: Date.now() + Math.random(),
        emoji: HEART_EMOJIS[Math.floor(Math.random() * HEART_EMOJIS.length)],
        left: Math.random() * 100,
        size: 16 + Math.random() * 24,
        duration: 4 + Math.random() * 4,
        delay: Math.random() * 2,
      }
      setHearts(prev => [...prev.slice(-20), heart])
    }, 600)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="floating-hearts">
      {hearts.map(h => (
        <span
          key={h.id}
          className="floating-heart"
          style={{
            left: `${h.left}%`,
            fontSize: `${h.size}px`,
            animationDuration: `${h.duration}s`,
            animationDelay: `${h.delay}s`,
          }}
        >
          {h.emoji}
        </span>
      ))}
    </div>
  )
}

function App() {
  const [currentStep, setCurrentStep] = useState(0)
  const [showQuestion, setShowQuestion] = useState(false)
  const [noCount, setNoCount] = useState(0)
  const [yesPos, setYesPos] = useState({ x: 0, y: 0 })
  const [yesSize, setYesSize] = useState(1)
  const [showFinal, setShowFinal] = useState(false)
  const [messages, setMessages] = useState([])
  const yesBtnRef = useRef(null)
  const containerRef = useRef(null)

  useEffect(() => {
    if (currentStep < CONVERSATION_STEPS.length) {
      const timer = setTimeout(() => {
        setMessages(prev => [...prev, CONVERSATION_STEPS[currentStep]])
        setCurrentStep(prev => prev + 1)
      }, currentStep === 0 ? 800 : 1800)
      return () => clearTimeout(timer)
    } else if (!showQuestion) {
      const timer = setTimeout(() => setShowQuestion(true), 1000)
      return () => clearTimeout(timer)
    }
  }, [currentStep, showQuestion])

  const handleNoClick = () => {
    const newCount = noCount + 1
    setNoCount(newCount)
    if (newCount >= NO_RESPONSES.length) {
      setShowFinal(true)
    }
    setYesSize(prev => prev + 0.25)
  }

  const handleYesHover = () => {
    if (noCount < NO_RESPONSES.length - 1) {
      const container = containerRef.current
      if (!container) return
      const rect = container.getBoundingClientRect()
      const btnWidth = 120 * yesSize
      const btnHeight = 48 * yesSize
      const maxX = rect.width - btnWidth - 20
      const maxY = rect.height - btnHeight - 20
      const newX = Math.random() * maxX
      const newY = Math.random() * maxY
      setYesPos({ x: newX, y: newY })
    }
  }

  if (showFinal) {
    return (
      <div className="app-container final-screen">
        <FloatingHearts />
        <div className="final-content">
          <div className="final-emoji">🎉💕🎉</div>
          <h1 className="final-title">Yêuuuu! Em đồng ý rồi! 🥰</h1>
          <p className="final-subtitle">Vậy là đi chơi nhé! Chuẩn bị đi nàooo~ ✨</p>
          <div className="final-date">
            <span className="date-label">📅 Hẹn hò xác nhận!</span>
          </div>
          <div className="confetti-container">
            {Array.from({ length: 30 }).map((_, i) => (
              <div
                key={i}
                className="confetti"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  backgroundColor: ['#ec407a', '#f48fb1', '#f8bbd0', '#ff80ab', '#ff4081', '#e91e63', '#ad1457'][Math.floor(Math.random() * 7)],
                }}
              />
            ))}
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app-container" ref={containerRef}>
      <FloatingHearts />
      <div className="chat-container">
        <div className="chat-header">
          <div className="chat-avatar">💕</div>
          <span className="chat-name">Anh ❤️</span>
        </div>
        <div className="chat-messages">
          {messages.map((msg, idx) => (
            <div key={msg.id} className="message-wrapper" style={{ animationDelay: `${idx * 0.1}s` }}>
              <div className="message-bubble me">
                {msg.message}
              </div>
            </div>
          ))}
          {showQuestion && (
            <div className="question-section">
              <div className="question-bubble">
                <p className="question-text">Em đi chơi với anh không? 🥺💕</p>
              </div>
              <div className="buttons-area">
                <button
                  ref={yesBtnRef}
                  className="btn btn-yes"
                  style={{
                    transform: `scale(${yesSize})`,
                    position: noCount > 0 ? 'absolute' : 'relative',
                    left: noCount > 0 ? `${yesPos.x}px` : 'auto',
                    top: noCount > 0 ? `${yesPos.y}px` : 'auto',
                    transition: 'all 0.3s ease',
                  }}
                  onMouseEnter={handleYesHover}
                  onTouchStart={(e) => {
                    if (noCount < NO_RESPONSES.length - 1) {
                      e.preventDefault()
                      handleYesHover()
                    }
                  }}
                  onClick={() => setShowFinal(true)}
                >
                  Có! 💕
                </button>
                <button
                  className="btn btn-no"
                  style={{
                    transform: `scale(${Math.max(0.6, 1 - noCount * 0.06)})`,
                    transition: 'all 0.3s ease',
                  }}
                  onClick={handleNoClick}
                >
                  {noCount < NO_RESPONSES.length ? NO_RESPONSES[noCount] : "💀"}
                </button>
              </div>
              {noCount > 0 && noCount < NO_RESPONSES.length && (
                <p className="hint-text">
                  Hint: Nút "Có" trốn rồi kìa~ Thử bắt nó xem! 😏
                </p>
              )}
            </div>
          )}
        </div>
        {currentStep < CONVERSATION_STEPS.length && (
          <div className="typing-indicator">
            <span></span><span></span><span></span>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
