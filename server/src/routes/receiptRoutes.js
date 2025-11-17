import express from 'express'
import {
  createReceipt,
  getReceipts,
  getReceipt
} from '../controllers/receiptController.js'

const router = express.Router()

router.post('/', createReceipt)
router.get('/', getReceipts)
router.get('/:id', getReceipt)

export default router