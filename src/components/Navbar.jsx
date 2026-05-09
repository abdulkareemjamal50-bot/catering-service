import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Form from "react-bootstrap/Form";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import NavDropdown from "react-bootstrap/NavDropdown";
import { NavLink } from "react-router";
import Offcanvas from "react-bootstrap/Offcanvas";
import logo from "../assets/khayr.png"

function OffcanvasExample() {
  return (
    <>
      <Navbar className="bg-body-tertiary ">
        <Container fluid>
          <img className="img" src={logo} alt="" />
          <Navbar.Brand></Navbar.Brand><h2 className="h2">KHAYR BAKEHOUSE</h2>
          <Navbar.Toggle />
          <Navbar.Offcanvas placement="end">
            <Offcanvas.Header closeButton>
              <Offcanvas.Title>Offcanvas</Offcanvas.Title>
            </Offcanvas.Header>
            <Offcanvas.Body>
              <Nav className="justify-content-end flex-grow-1 pe-3">
                <NavLink to="/" className="nav-link px-3">Home</NavLink>
                <NavLink to="/about" className="nav-link px-3">About Us</NavLink>
              </Nav>
              <Nav>
              <NavDropdown title="Categories">
                <NavDropdown.Item as={NavLink} to="/cakecategory">Cakes</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action4">Snacks</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as={NavLink} to="/cocktails" >Cocktails</NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item  as={NavLink} to="/navevent">Events</NavDropdown.Item>
              </NavDropdown>
            </Nav>
            <Nav>
              <Nav.Link href="#action3">Contact Us</Nav.Link>
            </Nav>
            
            <Form className="d-flex">
              <Form.Control
                type="search"
                placeholder="Search"
                className="me-2"
                aria-label="Search"
              />
              <Button variant="outline-primary">Search</Button>
            </Form>
          </Offcanvas.Body>
        </Navbar.Offcanvas>
      </Container>
    </Navbar >
    </>
  )
}

export default OffcanvasExample;
