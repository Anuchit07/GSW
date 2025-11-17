const jwt = require('jsonwebtoken');
const pool = require('../config/db');

// ตรวจสอบ JWT Token
exports.protect = async (req, res, next) => {
  let token;

  // ดึง token จาก header
  if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
    token = req.headers.authorization.split(' ')[1];
  }

  if (!token) {
    return res.status(401).json({
      success: false,
      message: 'ไม่มีสิทธิ์เข้าถึง กรุณาเข้าสู่ระบบ'
    });
  }

  try {
    // ตรวจสอบ token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // ดึงข้อมูล user จาก database
    const result = await pool.query(
      'SELECT id, username, first_name, last_name, email, role, status FROM users WHERE id = $1',
      [decoded.id]
    );

    if (result.rows.length === 0) {
      return res.status(401).json({
        success: false,
        message: 'ไม่พบผู้ใช้นี้ในระบบ'
      });
    }

    const user = result.rows[0];

    // ตรวจสอบสถานะ user
    if (user.status !== 'active') {
      return res.status(401).json({
        success: false,
        message: 'บัญชีของคุณถูกระงับ'
      });
    }

    // เก็บข้อมูล user ใน request
    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'Token ไม่ถูกต้องหรือหมดอายุ'
    });
  }
};

// ตรวจสอบว่าเป็น Admin
exports.isAdmin = (req, res, next) => {
  if (req.user && req.user.role === 'admin') {
    next();
  } else {
    return res.status(403).json({
      success: false,
      message: 'ไม่มีสิทธิ์เข้าถึง ต้องเป็น Admin เท่านั้น'
    });
  }
};