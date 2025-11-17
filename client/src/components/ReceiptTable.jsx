import { Table, Badge } from 'react-bootstrap'

function ReceiptTable({ receipts, loading }) {
  const formatDate = (dateString) => {
    try {
      const date = new Date(dateString)
      return date.toLocaleDateString('th-TH', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      })
    } catch (error) {
      return dateString
    }
  }

  const getMonthName = (monthNumber) => {
    const months = [
      'มกราคม', 'กุมภาพันธ์', 'มีนาคม', 'เมษายน', 'พฤษภาคม', 'มิถุนายน',
      'กรกฎาคม', 'สิงหาคม', 'กันยายน', 'ตุลาคม', 'พฤศจิกายน', 'ธันวาคม'
    ]
    return months[monthNumber - 1] || monthNumber
  }

  if (loading) {
    return (
      <div className="loading-state">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
        <p className="mt-3">กำลังโหลดข้อมูล...</p>
      </div>
    )
  }

  if (!receipts || receipts.length === 0) {
    return (
      <div className="empty-state">
        <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>📋</div>
        <h5>ไม่พบข้อมูลใบเสร็จ</h5>
        <p className="text-muted">ลองปรับเปลี่ยนเงื่อนไขการค้นหา หรือสร้างใบเสร็จใหม่</p>
      </div>
    )
  }

  return (
    <div className="table-container">
      <div className="d-flex justify-content-between align-items-center mb-3">
        <h5>รายการใบเสร็จ</h5>
        <Badge bg="secondary">{receipts.length} รายการ</Badge>
      </div>

      <Table striped bordered hover responsive>
        <thead>
          <tr>
            <th style={{ width: '120px' }}>เลขที่ใบเสร็จ</th>
            <th style={{ width: '120px' }}>วันที่ออก</th>
            <th style={{ width: '80px' }}>ปีการศึกษา</th>
            <th style={{ width: '250px' }}>ชื่อผู้ปฏิบัติงาน</th>
            <th style={{ width: '100px' }}>เดือน</th>
            <th>ตำแหน่ง</th>
            <th>ปฏิบัติงานที่หน่วยงาน</th>
          </tr>
        </thead>
        <tbody>
          {receipts.map((receipt) => (
            <tr key={receipt.id}>
              <td>
                <strong>{receipt.receipt_number}</strong>
              </td>
              <td>{formatDate(receipt.receipt_date)}</td>
              <td className="text-center">
                <Badge bg="info">{receipt.academic_year}</Badge>
              </td>
              <td>
                <span className="text-muted me-1">{receipt.name_type}</span>
                {receipt.payer_name}
              </td>
              <td>{getMonthName(receipt.month)}</td>
              <td className="text-muted">{receipt.location || '-'}</td>
              <td className="text-muted">{receipt.agency || '-'}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  )
}

export default ReceiptTable