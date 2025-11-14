import React from 'react'
import './Footer.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import Form from 'react-bootstrap/Form';
export default function Footer() {
  return (
    <footer className='footer bg-dark text-white-50 py-5'>
         <Container>
            <Row>
                <Col md={4}>
                    <div className="footerbox">
                        <ul>
                            <li><a href="#">FAQ</a></li>
                            <li><a href="#">Help Centre</a></li>
                            <li><a href="#">Account</a></li>
                            <li><a href="#">Media Centre</a></li>
                            <li><a href="#">Investor Relations</a></li>
                        </ul>
                    </div>
                </Col>
                 <Col md={4}>
                    <div className="footerbox">
                        <ul>
                            <li><a href="#">Jobs</a></li>
                            <li><a href="#">Ways to Watch</a></li>
                            <li><a href="#">Terms of Use</a></li>
                            <li><a href="#">Privacy</a></li>
                            <li><a href="#">Cookie Preferences</a></li>
                        </ul>
                    </div>
                </Col>
                 <Col md={4}>
                    <div className="footerbox">
                        <ul>
                            <li><a href="#">Corporate Information</a></li>
                            <li><a href="#">Contact Us</a></li>
                            <li><a href="#">Speed Test</a></li>
                            <li><a href="#">Legal Notices</a></li>
                            <li><a href="#">Only on Netflix</a></li>
                        </ul>
                    </div>
                </Col>
                <Col md={3}>
                        <div className="selectlan p-1 m-1">
                            <Form.Select aria-label="Default select example">
                                <option>Choose</option>
                                <option value="1">One</option>
                                <option value="2">Two</option>
                                <option value="3">Three</option>
                            </Form.Select>

                            <h3 className='py-2 m-1 '>Netflix India</h3>
                        </div>
                </Col>
                <Col md={3}></Col>
                <Col md={3}></Col>
                <Col md={3}></Col>
            </Row>
            <Row>
                <Col md={12}>
                    <div className="footerbottom">
                        <p>This page is protected by Google reCAPTCHA to ensure you're not a bot. Learn more.</p>
                    </div>
                </Col>
            </Row>
        </Container>
    </footer>
  )
}
