import pool from '../config/db.js'

// @desc    Create new receipt
// @route   POST /api/receipts
// @access  Private (ถ้ามี auth)
export const createReceipt = async (req, res) => {
  const client = await pool.connect()
  
  try {
    const {
      academic_year,
      semester,
      name_type,
      payer_name,
      location,
      agency,
      supervisor,
      supervisor_position,
      payment_entries
    } = req.body

    // Validate input
    if (!academic_year || !semester || !name_type || !payer_name || 
        !location || !agency || !supervisor || !supervisor_position) {
      return res.status(400).json({
        success: false,
        message: 'กรุณากรอกข้อมูลให้ครบถ้วน'
      })
    }

    if (!payment_entries || payment_entries.length === 0) {
      return res.status(400).json({
        success: false,
        message: 'กรุณาเพิ่มรายการชำระเงินอย่างน้อย 1 รายการ'
      })
    }

    await client.query('BEGIN')

    // สร้างหมายเลขใบเสร็จ (เช่น RC-2024-0001)
    const year = new Date().getFullYear()
    const countResult = await client.query(
      'SELECT COUNT(*) FROM receipts WHERE EXTRACT(YEAR FROM created_at) = $1',
      [year]
    )
    const count = parseInt(countResult.rows[0].count) + 1
    const receipt_number = `RC-${year}-${String(count).padStart(4, '0')}`

    // Insert receipt
    const receiptResult = await client.query(
      `INSERT INTO receipts (
        receipt_number, academic_year, semester, name_type, payer_name,
        location, agency, supervisor, supervisor_position
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9)
      RETURNING *`,
      [
        receipt_number, academic_year, semester, name_type, payer_name,
        location, agency, supervisor, supervisor_position
      ]
    )

    const receipt = receiptResult.rows[0]

    // Insert payment entries
    const paymentPromises = payment_entries.map((entry, index) => {
      return client.query(
        `INSERT INTO payment_entries (receipt_id, payment_date, amount, entry_order)
         VALUES ($1, $2, $3, $4)
         RETURNING *`,
        [receipt.id, entry.date, entry.amount, index + 1]
      )
    })

    const paymentResults = await Promise.all(paymentPromises)
    const payments = paymentResults.map(r => r.rows[0])

    await client.query('COMMIT')

    res.status(201).json({
      success: true,
      message: 'สร้างใบเสร็จสำเร็จ',
      receipt_number: receipt.receipt_number,
      data: {
        ...receipt,
        payment_entries: payments
      }
    })

  } catch (error) {
    await client.query('ROLLBACK')
    console.error('Create receipt error:', error)
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการสร้างใบเสร็จ',
      error: error.message
    })
  } finally {
    client.release()
  }
}

// @desc    Get all receipts with filters
// @route   GET /api/receipts
// @access  Private
export const getReceipts = async (req, res) => {
  try {
    const { receipt_number, month, location, agency, name } = req.query

    let query = `
      SELECT 
        r.*,
        json_agg(
          json_build_object(
            'id', pe.id,
            'payment_date', pe.payment_date,
            'amount', pe.amount,
            'entry_order', pe.entry_order
          ) ORDER BY pe.entry_order
        ) as payment_entries
      FROM receipts r
      LEFT JOIN payment_entries pe ON r.id = pe.receipt_id
      WHERE 1=1
    `
    
    const params = []
    let paramCount = 1

    // Filter by receipt number
    if (receipt_number) {
      query += ` AND r.receipt_number ILIKE ${paramCount}`
      params.push(`%${receipt_number}%`)
      paramCount++
    }

    // Filter by month
    if (month) {
      query += ` AND EXISTS (
        SELECT 1 FROM payment_entries 
        WHERE receipt_id = r.id 
        AND EXTRACT(MONTH FROM payment_date) = ${paramCount}
      )`
      params.push(month)
      paramCount++
    }

    // Filter by location (position)
    if (location) {
      query += ` AND r.location = ${paramCount}`
      params.push(location)
      paramCount++
    }

    // Filter by agency
    if (agency) {
      query += ` AND r.agency = ${paramCount}`
      params.push(agency)
      paramCount++
    }

    // Filter by name
    if (name) {
      query += ` AND r.payer_name ILIKE ${paramCount}`
      params.push(`%${name}%`)
      paramCount++
    }

    query += ` GROUP BY r.id ORDER BY r.created_at DESC`

    const result = await pool.query(query, params)

    res.json({
      success: true,
      total: result.rows.length,
      data: result.rows
    })

  } catch (error) {
    console.error('Get receipts error:', error)
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการดึงข้อมูล',
      error: error.message
    })
  }
}

// @desc    Get single receipt by ID
// @route   GET /api/receipts/:id
// @access  Private
export const getReceipt = async (req, res) => {
  try {
    const { id } = req.params

    const result = await pool.query(
      `SELECT 
        r.*,
        json_agg(
          json_build_object(
            'id', pe.id,
            'payment_date', pe.payment_date,
            'amount', pe.amount,
            'entry_order', pe.entry_order
          ) ORDER BY pe.entry_order
        ) as payment_entries
      FROM receipts r
      LEFT JOIN payment_entries pe ON r.id = pe.receipt_id
      WHERE r.id = $1
      GROUP BY r.id`,
      [id]
    )

    if (result.rows.length === 0) {
      return res.status(404).json({
        success: false,
        message: 'ไม่พบใบเสร็จ'
      })
    }

    res.json({
      success: true,
      data: result.rows[0]
    })

  } catch (error) {
    console.error('Get receipt error:', error)
    res.status(500).json({
      success: false,
      message: 'เกิดข้อผิดพลาดในการดึงข้อมูล',
      error: error.message
    })
  }
}