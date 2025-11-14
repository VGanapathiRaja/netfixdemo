import React from "react";
import './Header.css';

import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Logoimg from '../../Assets/logo.png';
const Header =()=>{
    return(
        <header className="menubar">
              <Navbar expand="lg" className="bg-body-tertiary">
                <Container>
                    <Navbar.Brand href="#home">
                        <img src={Logoimg} alt="" />
                    </Navbar.Brand>
                    <Navbar.Toggle aria-controls="basic-navbar-nav" />
                    <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="me-auto">
                        <Nav.Link href="#home">Home</Nav.Link>
                        <Nav.Link href="#link">About</Nav.Link>
                        <Nav.Link href="#link">Movies</Nav.Link>
                        <NavDropdown title="Latest" id="basic-nav-dropdown">
                        <NavDropdown.Item href="#action/3.1">Movies</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.2">Series</NavDropdown.Item>
                        <NavDropdown.Item href="#action/3.3">Shows</NavDropdown.Item>
                        <NavDropdown.Divider />
                        <NavDropdown.Item href="#action/3.4">Videos</NavDropdown.Item>
                        </NavDropdown>
                    </Nav>
                    </Navbar.Collapse>
                </Container>
                </Navbar>
        </header>
    )
};
export default  Header;