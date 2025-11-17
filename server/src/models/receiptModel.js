import pool from '../config/database.js'

export const Receipt = {
  // สร้างใบเสร็จใหม่
  create: async (data) => {
    const {
      receipt_number, receipt_date, academic_year, name_type,
      payer_name, month, location, agency, house_location,
      amount, pdf_filename, pdf_path
    } = data
    
    const result = await pool.query(
      `INSERT INTO receipts (
        receipt_number, receipt_date, academic_year, name_type,
        payer_name, month, location, agency, house_location,
        amount, pdf_filename, pdf_path
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12)
      RETURNING *`,
      [receipt_number, receipt_date, academic_year, name_type,
       payer_name, month, location, agency, house_location,
       amount, pdf_filename, pdf_path]
    )
    return result.rows[0]
  },

  // ค้นหาด้วยฟิลเตอร์หลายแบบ
  findWithFilters: async (filters = {}) => {
    let query = 'SELECT * FROM receipts WHERE 1=1'
    const params = []
    let paramCount = 1

    if (filters.day) {
      query += ` AND EXTRACT(DAY FROM receipt_date) = $${paramCount}`
      params.push(filters.day)
      paramCount++
    }
    
    if (filters.month) {
      query += ` AND EXTRACT(MONTH FROM receipt_date) = $${paramCount}`
      params.push(filters.month)
      paramCount++
    }
    
    if (filters.year) {
      query += ` AND EXTRACT(YEAR FROM receipt_date) = $${paramCount}`
      params.push(filters.year)
      paramCount++
    }

    if (filters.academic_year) {
      query += ` AND academic_year = $${paramCount}`
      params.push(filters.academic_year)
      paramCount++
    }

    if (filters.name) {
      query += ` AND payer_name ILIKE $${paramCount}`
      params.push(`%${filters.name}%`)
      paramCount++
    }

    query += ' ORDER BY receipt_date DESC, created_at DESC'

    const result = await pool.query(query, params)
    return result.rows
  },

  // นับจำนวนด้วยฟิลเตอร์
  countWithFilters: async (filters = {}) => {
    let query = 'SELECT COUNT(*) as total FROM receipts WHERE 1=1'
    const params = []
    let paramCount = 1

    if (filters.day) {
      query += ` AND EXTRACT(DAY FROM receipt_date) = $${paramCount}`
      params.push(filters.day)
      paramCount++
    }
    
    if (filters.month) {
      query += ` AND EXTRACT(MONTH FROM receipt_date) = $${paramCount}`
      params.push(filters.month)
      paramCount++
    }
    
    if (filters.year) {
      query += ` AND EXTRACT(YEAR FROM receipt_date) = $${paramCount}`
      params.push(filters.year)
      paramCount++
    }

    if (filters.academic_year) {
      query += ` AND academic_year = $${paramCount}`
      params.push(filters.academic_year)
      paramCount++
    }

    if (filters.name) {
      query += ` AND payer_name ILIKE $${paramCount}`
      params.push(`%${filters.name}%`)
      paramCount++
    }

    const result = await pool.query(query, params)
    return parseInt(result.rows[0].total)
  },

  // ดึงข้อมูลทั้งหมด
  findAll: async () => {
    const result = await pool.query(
      'SELECT * FROM receipts ORDER BY receipt_date DESC, created_at DESC'
    )
    return result.rows
  },

  // ดึงข้อมูลตาม ID
  findById: async (id) => {
    const result = await pool.query(
      'SELECT * FROM receipts WHERE id = $1',
      [id]
    )
    return result.rows[0]
  },

  // สร้างเลขที่ใบเสร็จอัตโนมัติ
  generateReceiptNumber: async () => {
    const result = await pool.query(
      'SELECT receipt_number FROM receipts ORDER BY created_at DESC LIMIT 1'
    )
    
    if (result.rows.length === 0) {
      return 'RCP-0001'
    }
    
    const lastNumber = result.rows[0].receipt_number
    const num = parseInt(lastNumber.split('-')[1]) + 1
    return `RCP-${num.toString().padStart(4, '0')}`
  }
}