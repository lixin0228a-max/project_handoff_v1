import express, { Request, Response } from 'express'
import cors from 'cors'

const app = express()
const PORT = 3000

app.use(cors())
app.use(express.json())

app.get('/api/hello', (req: Request, res: Response) => {
  res.json({ message: '你好！来自 Express 服务器的问候。' })
})

app.listen(PORT, () => {
  console.log(`✓ 服务器运行在 http://localhost:${PORT}`)
})
