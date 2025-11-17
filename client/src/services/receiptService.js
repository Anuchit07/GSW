import api from './api'

export const receiptService = {
  // สร้างใบเสร็จ
  create: async (data) => {
    try {
      const response = await api.post('/receipts', data)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // ดึงข้อมูลพร้อมฟิลเตอร์
  getAll: async (filters = {}) => {
    try {
      const params = new URLSearchParams()
      
      if (filters.month_start) params.append('month_start', filters.month_start)
      if (filters.month_end) params.append('month_end', filters.month_end)
      if (filters.academic_year) params.append('academic_year', filters.academic_year)
      if (filters.name) params.append('name', filters.name)
      
      const response = await api.get(`/receipts?${params.toString()}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  },

  // ดึงข้อมูลตาม ID
  getById: async (id) => {
    try {
      const response = await api.get(`/receipts/${id}`)
      return response.data
    } catch (error) {
      throw error.response?.data || error
    }
  }
}