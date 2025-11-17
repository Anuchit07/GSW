import express from 'express'
import receiptRoutes from './receiptRoutes.js'

const router = express.Router()

router.use('/receipts', receiptRoutes)

export default router