import { useState } from 'react'
import { Form, Button, Row, Col, Card } from 'react-bootstrap'
import { ACADEMIC_YEARS } from '../utils/constants'

const MONTHS = [
  { value: 1, label: 'มกราคม' },
  { value: 2, label: 'กุมภาพันธ์' },
  { value: 3, label: 'มีนาคม' },
  { value: 4, label: 'เมษายน' },
  { value: 5, label: 'พฤษภาคม' },
  { value: 6, label: 'มิถุนายน' },
  { value: 7, label: 'กรกฎาคม' },
  { value: 8, label: 'สิงหาคม' },
  { value: 9, label: 'กันยายน' },
  { value: 10, label: 'ตุลาคม' },
  { value: 11, label: 'พฤศจิกายน' },
  { value: 12, label: 'ธันวาคม' }
]

function StatisticsFilter({ onFilter, onClear, nameOptions = [] }) {
  const [filters, setFilters] = useState({
    month_start: '',
    month_end: '',
    academic_year: '',
    name: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFilters(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Prepare filters - include only non-empty values
    let submitFilters = {}
    
    if (filters.month_start) submitFilters.month_start = filters.month_start
    if (filters.month_end) submitFilters.month_end = filters.month_end
    if (filters.academic_year) submitFilters.academic_year = filters.academic_year
    if (filters.name) submitFilters.name = filters.name
    
    onFilter(submitFilters)
  }

  const handleClear = () => {
    setFilters({
      month_start: '',
      month_end: '',
      academic_year: '',
      name: ''
    })
    onClear()
  }

  return (
    <Card className="filter-section">
      <Card.Body>
        <h5 className="mb-4">🔍 กรองข้อมูล</h5>

        <Form onSubmit={handleSubmit}>
          <Row className="mb-3">
            <Col md={3}>
              <Form.Group>
                <Form.Label>📅 เดือนเริ่มต้น</Form.Label>
                <Form.Select
                  name="month_start"
                  value={filters.month_start}
                  onChange={handleChange}
                >
                  <option value="">ทั้งหมด</option>
                  {MONTHS.map(month => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>📅 เดือนสิ้นสุด</Form.Label>
                <Form.Select
                  name="month_end"
                  value={filters.month_end}
                  onChange={handleChange}
                >
                  <option value="">ทั้งหมด</option>
                  {MONTHS.map(month => (
                    <option key={month.value} value={month.value}>
                      {month.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>📚 ปีการศึกษา</Form.Label>
                <Form.Select
                  name="academic_year"
                  value={filters.academic_year}
                  onChange={handleChange}
                >
                  <option value="">ทั้งหมด</option>
                  {ACADEMIC_YEARS.map(year => (
                    <option key={year.value} value={year.value}>
                      {year.label}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
            <Col md={3}>
              <Form.Group>
                <Form.Label>👤 ชื่อผู้ปฏิบัติงาน</Form.Label>
                <Form.Select
                  name="name"
                  value={filters.name}
                  onChange={handleChange}
                >
                  <option value="">ทั้งหมด</option>
                  {nameOptions.map((name, index) => (
                    <option key={index} value={name}>
                      {name}
                    </option>
                  ))}
                </Form.Select>
              </Form.Group>
            </Col>
          </Row>

          <div className="d-flex gap-2">
            <Button variant="primary" type="submit">
              🔍 ค้นหา
            </Button>
            <Button variant="secondary" type="button" onClick={handleClear}>
              🔄 ล้างตัวกรอง
            </Button>
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default StatisticsFilter