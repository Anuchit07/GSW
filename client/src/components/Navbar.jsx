import { Link, useLocation } from 'react-router-dom'
import { Navbar as BSNavbar, Nav, Container } from 'react-bootstrap'

function Navbar() {
  const location = useLocation()

  return (
    <BSNavbar bg="primary" variant="dark" expand="lg" className="mb-4">
      <Container>
        <BSNavbar.Brand as={Link} to="/form">
          ระบบใบเสร็จ กศ.พ.
        </BSNavbar.Brand>
        <BSNavbar.Toggle aria-controls="basic-navbar-nav" />
        <BSNavbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/form"
              active={location.pathname === '/form'}
            >
              กรอกแบบฟอร์ม
            </Nav.Link>
            <Nav.Link 
              as={Link} 
              to="/statistics"
              active={location.pathname === '/statistics'}
            >
              สถิติและรายการ
            </Nav.Link>
          </Nav>
        </BSNavbar.Collapse>
      </Container>
    </BSNavbar>
  )
}

export default Navbar