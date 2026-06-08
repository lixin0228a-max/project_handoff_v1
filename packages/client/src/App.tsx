import { useState, useEffect } from 'react'
import axios from 'axios'

interface ApiResponse {
  message: string
}

function App() {
  const [message, setMessage] = useState<string>('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchMessage()
  }, [])

  const fetchMessage = async () => {
    setLoading(true)
    try {
      const response = await axios.get<ApiResponse>('http://localhost:3000/api/hello')
      setMessage(response.data.message)
    } catch (error) {
      setMessage('无法连接到服务器')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.container}>
      <h1>Web 应用</h1>
      <button onClick={fetchMessage} style={styles.button}>
        {loading ? '加载中...' : '获取消息'}
      </button>
      {message && <p style={styles.message}>{message}</p>}
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '100vh',
    fontFamily: 'Arial, sans-serif',
  },
  button: {
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer',
    marginTop: '20px',
  },
  message: {
    marginTop: '20px',
    fontSize: '18px',
    color: '#333',
  },
} as const

export default App
