import { Router } from 'express'
import auth from '../middleware/auth.js'
import Review from '../models/Review.js'

const router = Router()

router.get('/', async (req, res) => {
  try {
    const reviews = await Review.find({ active: true }).sort({ createdAt: -1 })
    res.json(reviews)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

router.get('/all', auth, async (req, res) => {
  try {
    const reviews = await Review.find().sort({ createdAt: -1 })
    res.json(reviews)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

router.post('/', async (req, res) => {
  try {
    const { name, company, position, rating, text, avatar } = req.body
    if (!name || !rating || !text) {
      return res.status(400).json({ error: 'Name, rating and text are required' })
    }
    const review = await Review.create({ name, company, position, rating, text, avatar })
    res.status(201).json(review)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

router.patch('/:id', auth, async (req, res) => {
  try {
    const review = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!review) return res.status(404).json({ error: 'Not found' })
    res.json(review)
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

router.delete('/:id', auth, async (req, res) => {
  try {
    const review = await Review.findByIdAndDelete(req.params.id)
    if (!review) return res.status(404).json({ error: 'Not found' })
    res.json({ message: 'Deleted' })
  } catch {
    res.status(500).json({ error: 'Server error' })
  }
})

export default router
