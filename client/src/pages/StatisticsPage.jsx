import { useState, useEffect } from 'react'
import { Container, Card, Row, Col, Alert } from 'react-bootstrap'
import StatisticsFilter from '../components/StatisticsFilter'
import ReceiptTable from '../components/ReceiptTable'
import { receiptService } from '../services/receiptService'

function StatisticsPage() {
  const [receipts, setReceipts] = useState([])
  const [statistics, setStatistics] = useState({
    total: 0
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [currentFilters, setCurrentFilters] = useState({})

  // โหลดข้อมูลเริ่มต้น
  useEffect(() => {
    fetchReceipts()
  }, [])

  const fetchReceipts = async (filters = {}) => {
    setLoading(true)
    setError('')
    
    try {
      const result = await receiptService.getAll(filters)
      setReceipts(result.data)
      
      setStatistics({
        total: result.total
      })
      
      setCurrentFilters(filters)
    } catch (err) {
      setError(err.message || 'เกิดข้อผิดพลาดในการดึงข้อมูล')
      setReceipts([])
      setStatistics({ total: 0 })
    } finally {
      setLoading(false)
    }
  }

  const handleFilter = (filters) => {
    fetchReceipts(filters)
  }

  const handleClear = () => {
    fetchReceipts({})
  }

  return (
    <div className="page-container">
      <Container fluid>
        <div className="text-center mb-4">
          <h2>📊 สถิติและรายการใบเสร็จ</h2>
          <p className="text-muted">ดูและค้นหารายการใบเสร็จทั้งหมด</p>
        </div>

        {error && (
          <Alert variant="danger" dismissible onClose={() => setError('')}>
            {error}
          </Alert>
        )}

        {/* Statistics Cards */}
        <Row className="mb-4">
          <Col md={12}>
            <Card className="text-center">
              <Card.Body>
                <Card.Title className="text-muted">จำนวนใบเสร็จทั้งหมด</Card.Title>
                <h2 className="text-primary mb-0">{statistics.total} รายการ</h2>
              </Card.Body>
            </Card>
          </Col>
        </Row>

        {/* Filter Section */}
        <StatisticsFilter onFilter={handleFilter} onClear={handleClear} />

        {/* Current Filter Display */}
        {Object.keys(currentFilters).length > 0 && (
          <Alert variant="info" className="mb-3">
            <strong>🔍 กำลังกรอง:</strong>
            {currentFilters.month_start && ` เดือนเริ่มต้น ${currentFilters.month_start}`}
            {currentFilters.month_end && ` เดือนสิ้นสุด ${currentFilters.month_end}`}
            {currentFilters.academic_year && ` ปีการศึกษา ${currentFilters.academic_year}`}
            {currentFilters.name && ` ชื่อ "${currentFilters.name}"`}
          </Alert>
        )}

        {/* Table */}
        <Card>
          <Card.Body>
            <ReceiptTable receipts={receipts} loading={loading} />
          </Card.Body>
        </Card>
      </Container>
    </div>
  )
}

export default StatisticsPage