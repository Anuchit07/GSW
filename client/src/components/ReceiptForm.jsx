import React, { useState } from 'react'
import { Form, Button, Row, Col, Alert } from 'react-bootstrap'
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css"
import { registerLocale } from "react-datepicker"
import th from "date-fns/locale/th"
import { receiptService } from '../services/receiptService'

registerLocale("th", th)

function CustomDateInput({ value, onClick, placeholder }) {
  const displayValue = value
    ? value.replace(/(\d{2})\/(\d{2})\/(\d{4})/, (match, day, month, year) => {
        const buddhistYear = parseInt(year, 10) + 543
        return `${day}/${month}/${buddhistYear}`
      })
    : ""

  return (
    <input
      className="form-control"
      onClick={onClick}
      value={displayValue}
      placeholder={placeholder}
      readOnly
      style={{ height: "38px", fontSize: "16px" }}
    />
  )
}

// Constants
const NAME_TYPES = [
  { value: 'นาย', label: 'นาย' },
  { value: 'นาง', label: 'นาง' },
  { value: 'นางสาว', label: 'นางสาว' },
  { value: 'ว่าที่ร้อยตรี', label: 'ว่าที่ร้อยตรี' }
]

const ACADEMIC_YEARS = [
  { value: 2567, label: '2567' },
  { value: 2568, label: '2568' },
  { value: 2569, label: '2569' },
  { value: 2570, label: '2570' },
  { value: 2571, label: '2571' },
  { value: 2572, label: '2572' },
  { value: 2573, label: '2573' }
]

const SEMESTERS = [
  { value: 1, label: '1' },
  { value: 2, label: '2' },
  { value: 3, label: '3' }
]

const POSITIONS = [
  { value: 'นักวิชาการคอมพิวเตอร์', label: 'นักวิชาการคอมพิวเตอร์' },
  { value: 'เจ้าหน้าที่คอมพิวเตอร์', label: 'เจ้าหน้าที่คอมพิวเตอร์' },
  { value: 'ปฏิบัติงานโสตทัศนศึกษา', label: 'ปฏิบัติงานโสตทัศนศึกษา' },
  { value: 'ช่างเครื่องคอมพิวเตอร์', label: 'ช่างเครื่องคอมพิวเตอร์' },
  { value: 'เจ้าหน้าที่ธุรการ', label: 'เจ้าหน้าที่ธุรการ' },
  { value: 'นักวิชาการศึกษา', label: 'นักวิชาการศึกษา' },
  { value: 'ผู้ปฏิบัติงานบริหาร', label: 'ผู้ปฏิบัติงานบริหาร' },
  { value: 'นักวิชาการโสตทัศนศึกษา ระดับปฏิบัติการ', label: 'นักวิชาการโสตทัศนศึกษา ระดับปฏิบัติการ' },
  { value: 'นักวิชาการโสตทัศนศึกษา', label: 'นักวิชาการโสตทัศนศึกษา' }
]

const AGENCIES = [
  { value: 'ศูนย์คอมพิวเตอร์', label: 'ศูนย์คอมพิวเตอร์' },
  { value: 'ศูนย์เทคโนโลยีทางการศึกษา', label: 'ศูนย์เทคโนโลยีทางการศึกษา' },
  { value: 'ศูนย์ภาษา', label: 'ศูนย์ภาษา' },
  { value: 'ศูนย์ประชาสัมพันธ์', label: 'ศูนย์ประชาสัมพันธ์' },
  { value: 'งานการเงิน', label: 'งานการเงิน' },
  { value: 'งานทะเบียนและประมวลผล', label: 'งานทะเบียนและประมวลผล' }
]

const SUPERVISORS = [
  { value: 'ผศ.ดร.คมยุทธ ไชยวงษ์', label: 'ผศ.ดร.คมยุทธ ไชยวงษ์' },
  { value: 'นายทรงศักดิ์ พลลาภาญ', label: 'นายทรงศักดิ์ พลลาภาญ' },
  { value: 'น.ส.ภัสส์ศิศา ศรีลาภานนท์', label: 'น.ส.ภัสส์ศิศา ศรีลาภานนท์' },
  { value: 'ดร.ณรงค์ บุญสิริสัมพันธ์', label: 'ดร.ณรงค์ บุญสิริสัมพันธ์' },
  { value: 'ดร.สุไพลิน พิชัย', label: 'ดร.สุไพลิน พิชัย' },
  { value: 'นางศุภกานต์ บำรุงราษฎร์รัศมี', label: 'นางศุภกานต์ บำรุงราษฎร์รัศมี' },
  { value: 'ผู้ช่วยศาสตราจารย์อีวา พรหมเทศ', label: 'ผู้ช่วยศาสตราจารย์อีวา พรหมเทศ' },
  { value: 'นางจุฬาภรณ์ ไตรยราช', label: 'นางจุฬาภรณ์ ไตรยราช' }
]

const SUPERVISOR_POSITIONS = [
  { value: 'ผู้อำนวยการสำนักวิทยบริการและเทคโนโลยีสารสนเทศ', label: 'ผู้อำนวยการสำนักวิทยบริการและเทคโนโลยีสารสนเทศ' },
  { value: 'รักษาการผู้อำนวยการสำนักวิทยบริการและเทคโนโลยีสารสนเทศ', label: 'รักษาการผู้อำนวยการสำนักวิทยบริการและเทคโนโลยีสารสนเทศ' },
  { value: 'ผู้อำนวยการสำนักงานอธิการบดี', label: 'ผู้อำนวยการสำนักงานอธิการบดี' },
  { value: 'ผู้อำนวยการ กองกลาง สำนักงานอธิการบดี', label: 'ผู้อำนวยการ กองกลาง สำนักงานอธิการบดี' },
  { value: 'ผู้อำนวยการสำนักส่งเสริมวิชาการและงานทะเบียน', label: 'ผู้อำนวยการสำนักส่งเสริมวิชาการและงานทะเบียน' },
  { value: 'หัวหน้างานทะเบียนและประมวลผล', label: 'หัวหน้างานทะเบียนและประมวลผล' }
]

function ReceiptForm() {
  const [formData, setFormData] = useState({
    academic_year: '',
    semester: '',
    name_type: '',
    payer_name: '',
    location: '',
    agency: '',
    supervisor: '',
    supervisor_position: '',
    payment_entries: [{ date: "", amount: 300 }]
  })

  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handlePaymentChange = (index, field, value) => {
    const newEntries = [...formData.payment_entries]
    newEntries[index][field] = value
    setFormData(prev => ({
      ...prev,
      payment_entries: newEntries
    }))
  }

  const addPaymentEntry = () => {
    setFormData(prev => ({
      ...prev,
      payment_entries: [
        ...prev.payment_entries,
        { date: "", amount: 300 }
      ]
    }))
  }

  const removePaymentEntry = (index) => {
    if (formData.payment_entries.length > 1) {
      const newEntries = formData.payment_entries.filter((_, i) => i !== index)
      setFormData(prev => ({
        ...prev,
        payment_entries: newEntries
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      // ตรวจสอบว่าทุก payment_entry มีวันที่
      const hasEmptyDate = formData.payment_entries.some(entry => !entry.date)
      if (hasEmptyDate) {
        setMessage({
          type: 'warning',
          text: 'กรุณาเลือกวันที่ให้ครบทุกรายการ'
        })
        setLoading(false)
        return
      }

      // เรียก API ผ่าน receiptService
      const result = await receiptService.create(formData)
      
      setMessage({
        type: 'success',
        text: `สร้างใบเสร็จสำเร็จ! หมายเลขใบเสร็จ: ${result.receipt_number || ''}`
      })

      // Reset form
      setFormData({
        academic_year: '',
        semester: '',
        name_type: '',
        payer_name: '',
        location: '',
        agency: '',
        supervisor: '',
        supervisor_position: '',
        payment_entries: [{ date: "", amount: 300 }]
      })

      setTimeout(() => {
        setMessage({ type: '', text: '' })
      }, 5000)

    } catch (error) {
      console.error('Submit error:', error)
      setMessage({
        type: 'danger',
        text: error.message || 'เกิดข้อผิดพลาดในการสร้างใบเสร็จ'
      })
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mt-4">
      <div className="card shadow">
        <div className="card-body">
          <h3 className="text-center mb-4">ใบเสร็จ กศ.พ.</h3>

          {message.text && (
            <Alert variant={message.type} dismissible onClose={() => setMessage({ type: '', text: '' })}>
              {message.text}
            </Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>ภาคเรียนที่</Form.Label>
                  <Form.Select
                    name="semester"
                    value={formData.semester}
                    onChange={handleChange}
                    required
                  >
                    <option value="">เลือกภาคเรียน</option>
                    {SEMESTERS.map(sem => (
                      <option key={sem.value} value={sem.value}>
                        {sem.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>ปีการศึกษา</Form.Label>
                  <Form.Select
                    name="academic_year"
                    value={formData.academic_year}
                    onChange={handleChange}
                    required
                  >
                    <option value="">เลือกปีการศึกษา</option>
                    {ACADEMIC_YEARS.map(year => (
                      <option key={year.value} value={year.value}>
                        {year.label}
                      </option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <div className="mb-3">
              <Form.Label>ชื่อผู้ปฏิบัติงาน</Form.Label>
              <Row>
                <Col md={3}>
                  <Form.Select
                    name="name_type"
                    value={formData.name_type}
                    onChange={handleChange}
                    required
                  >
                    <option value="">เลือกคำนำหน้าชื่อ</option>
                    {NAME_TYPES.map(type => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </Form.Select>
                </Col>
                <Col md={9}>
                  <Form.Control
                    type="text"
                    name="payer_name"
                    value={formData.payer_name}
                    onChange={handleChange}
                    placeholder="กรอกชื่อผู้ปฏิบัติงาน"
                    required
                  />
                </Col>
              </Row>
            </div>

            <Row className="mb-3">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>ตำแหน่ง</Form.Label>
                  <Form.Select name="location" value={formData.location} onChange={handleChange} required>
                    <option value="">เลือกตำแหน่ง</option>
                    {POSITIONS.map(pos => (
                      <option key={pos.value} value={pos.value}>{pos.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>ปฏิบัติงานที่หน่วยงาน</Form.Label>
                  <Form.Select name="agency" value={formData.agency} onChange={handleChange} required>
                    <option value="">เลือกหน่วยงาน</option>
                    {AGENCIES.map(agency => (
                      <option key={agency.value} value={agency.value}>{agency.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <Row className="mb-4">
              <Col md={6}>
                <Form.Group>
                  <Form.Label>หัวหน้างาน</Form.Label>
                  <Form.Select name="supervisor" value={formData.supervisor} onChange={handleChange} required>
                    <option value="">เลือกหัวหน้างาน</option>
                    {SUPERVISORS.map(sup => (
                      <option key={sup.value} value={sup.value}>{sup.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
              <Col md={6}>
                <Form.Group>
                  <Form.Label>ตำแหน่งหัวหน้างาน</Form.Label>
                  <Form.Select name="supervisor_position" value={formData.supervisor_position} onChange={handleChange} required>
                    <option value="">เลือกตำแหน่งหัวหน้างาน</option>
                    {SUPERVISOR_POSITIONS.map(pos => (
                      <option key={pos.value} value={pos.value}>{pos.label}</option>
                    ))}
                  </Form.Select>
                </Form.Group>
              </Col>
            </Row>

            <div className="mb-3">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <Form.Label className="mb-0">รายการชำระเงิน</Form.Label>
                <Button 
                  variant="success" 
                  size="sm"
                  onClick={addPaymentEntry}
                  type="button"
                >
                  Add
                </Button>
              </div>

              {formData.payment_entries.map((entry, index) => (
                <Row key={index} className="mb-2 align-items-center">
                  <Col md={5}>
                    <Form.Label className="small mb-1">วัน เดือน ปี</Form.Label>
                    <DatePicker
                      selected={entry.date ? new Date(entry.date + "T00:00:00") : null}
                      onChange={(date) => {
                        const year = date.getFullYear()
                        const month = String(date.getMonth() + 1).padStart(2, '0')
                        const day = String(date.getDate()).padStart(2, '0')
                        const isoDate = `${year}-${month}-${day}`
                        handlePaymentChange(index, "date", isoDate)
                      }}
                      dateFormat="dd/MM/yyyy"
                      locale="th"
                      customInput={<CustomDateInput placeholder="วว/ดด/ปปปป" />}
                      showPopperArrow={false}
                      popperClassName="custom-datepicker-popper"
                      popperPlacement="bottom-start"
                      wrapperClassName="w-100"
                      placeholderText="วว/ดด/ปปปป"
                    />
                  </Col>
                  <Col md={5}>
                    <Form.Label className="small mb-1">จำนวนเงิน</Form.Label>
                    <Form.Control
                      type="number"
                      value={entry.amount}
                      readOnly
                      disabled
                      style={{ backgroundColor: '#e9ecef' }}
                    />
                  </Col>
                  <Col md={2} className="d-flex" style={{ marginTop: "28px" }}>
                    {formData.payment_entries.length > 1 && (
                      <Button
                        variant="danger"
                        size="sm"
                        onClick={() => removePaymentEntry(index)}
                        type="button"
                        className="w-100"
                        style={{ height: "38px" }}
                      >
                        Del
                      </Button>
                    )}
                  </Col>
                </Row>
              ))}
            </div>

            <div className="d-grid gap-2 mt-4">
              <Button 
                variant="primary" 
                type="submit" 
                size="lg"
                disabled={loading}
              >
                {loading ? 'กำลังบันทึก...' : 'submit'}
              </Button>
            </div>
          </Form>
        </div>
      </div>
    </div>
  )
}

export default ReceiptForm