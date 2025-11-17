// models/receiptModel.js
import pool from '../config/database.js';
import { format } from 'date-fns';

export const Receipt = {
  /* --------------------------------------------------------------
     CREATE RECEIPT (รองรับ payment_entries หลายรายการ)
     -------------------------------------------------------------- */
  create: async (data) => {
    const {
      academic_year,
      semester,
      name_type,
      payer_name,
      location,
      agency,
      supervisor,
      supervisor_position,
      payment_entries = [],
      pdf_filename = null,
      pdf_path = null
    } = data;

    // ตรวจสอบว่ามีอย่างน้อย 1 รายการ
    if (!payment_entries.length) {
      throw new Error('ต้องมีรายการชำระเงินอย่างน้อย 1 รายการ');
    }

    const firstEntry = payment_entries[0];
    const receipt_date = new Date(firstEntry.date);
    const month = receipt_date.getMonth() + 1; // 1-12

    const receipt_number = await Receipt.generateReceiptNumber();

    // เก็บ payment_entries ทั้งหมดใน JSONB
    const result = await pool.query(
      `INSERT INTO receipts (
        receipt_number, receipt_date, academic_year, semester,
        name_type, payer_name, location, agency,
        supervisor, supervisor_position,
        month, payment_entries, pdf_filename, pdf_path
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14)
      RETURNING *`,
      [
        receipt_number,
        receipt_date,
        academic_year,
        semester,
        name_type,
        payer_name,
        location,
        agency,
        supervisor,
        supervisor_position,
        month,
        JSON.stringify(payment_entries),
        pdf_filename,
        pdf_path
      ]
    );

    return result.rows[0];
  },

  /* --------------------------------------------------------------
     FIND WITH FILTERS – ใช้กับ StatisticsFilter
     -------------------------------------------------------------- */
  findWithFilters: async (filters = {}) => {
    let query = `
      SELECT 
        *,
        name_type || ' ' || payer_name AS full_name
      FROM receipts 
      WHERE 1=1
    `;
    const params = [];
    let paramCount = 1;

    // กรองเดือน (ช่วง)
    if (filters.month_start || filters.month_end) {
      query += ` AND month BETWEEN $${paramCount} AND $${paramCount + 1}`;
      params.push(filters.month_start || 1);
      params.push(filters.month_end || 12);
      paramCount += 2;
    }

    // ปีการศึกษา
    if (filters.academic_year) {
      query += ` AND academic_year = $${paramCount}`;
      params.push(filters.academic_year);
      paramCount++;
    }

    // ค้นหาชื่อ (payer_name หรือ full_name)
    if (filters.name) {
      query += ` AND (payer_name ILIKE $${paramCount} OR (name_type || ' ' || payer_name) ILIKE $${paramCount})`;
      params.push(`%${filters.name}%`);
      paramCount++;
    }

    query += ` ORDER BY receipt_date DESC, created_at DESC`;

    const result = await pool.query(query, params);
    return result.rows;
  },

  /* --------------------------------------------------------------
     COUNT WITH FILTERS
     -------------------------------------------------------------- */
  countWithFilters: async (filters = {}) => {
    let query = 'SELECT COUNT(*) as total FROM receipts WHERE 1=1';
    const params = [];
    let paramCount = 1;

    if (filters.month_start || filters.month_end) {
      query += ` AND month BETWEEN $${paramCount} AND $${paramCount + 1}`;
      params.push(filters.month_start || 1);
      params.push(filters.month_end || 12);
      paramCount += 2;
    }

    if (filters.academic_year) {
      query += ` AND academic_year = $${paramCount}`;
      params.push(filters.academic_year);
      paramCount++;
    }

    if (filters.name) {
      query += ` AND (payer_name ILIKE $${paramCount} OR (name_type || ' ' || payer_name) ILIKE $${paramCount})`;
      params.push(`%${filters.name}%`);
      paramCount++;
    }

    const result = await pool.query(query, params);
    return parseInt(result.rows[0].total, 10);
  },

  /* --------------------------------------------------------------
     FIND ALL
     -------------------------------------------------------------- */
  findAll: async () => {
    const result = await pool.query(`
      SELECT *, name_type || ' ' || payer_name AS full_name
      FROM receipts 
      ORDER BY receipt_date DESC, created_at DESC
    `);
    return result.rows;
  },

  /* --------------------------------------------------------------
     FIND BY ID
     -------------------------------------------------------------- */
  findById: async (id) => {
    const result = await pool.query(`
      SELECT *, name_type || ' ' || payer_name AS full_name
      FROM receipts 
      WHERE id = $1
    `, [id]);
    return result.rows[0] || null;
  },

  /* --------------------------------------------------------------
     GENERATE RECEIPT NUMBER (REC-2025-001)
     -------------------------------------------------------------- */
  generateReceiptNumber: async () => {
    const currentYear = new Date().getFullYear(); // ค.ศ.

    const result = await pool.query(`
      SELECT receipt_number 
      FROM receipts 
      WHERE receipt_number LIKE $1 
      ORDER BY receipt_number DESC 
      LIMIT 1
    `, [`REC-${currentYear}-%`]);

    let seq = 1;
    if (result.rows.length > 0) {
      const last = result.rows[0].receipt_number;
      const match = last.match(/-(\d+)$/);
      if (match) seq = parseInt(match[1], 10) + 1;
    }

    return `REC-${currentYear}-${String(seq).padStart(3, '0')}`;
  }
};