import React, { useState } from 'react'
import './Home.css';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import FloatingLabel from 'react-bootstrap/FloatingLabel';
import Form from 'react-bootstrap/Form';
import Button from 'react-bootstrap/Button';
import axios from 'axios';
export default function Herosec() {
    const [useracc,setUseracc] =useState({userEmail:""});
    const [err,setErr] = useState("");
    const handleChange= (e)=>{
        setUseracc({...useracc, [e.target.name]:e.target.value});
        setErr("");
    }
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(!useracc.userEmail){
            setErr("Please Fill data")
        }
        console.log(useracc);
        setUseracc({userEmail:""})
        try{
            await axios.post("http://localhost:5000/useraccount",useracc)
            alert("data sended to backend");
        }
        catch(err){
            console.error(err);
            alert("data notn sended to backend");
        }
    }
  return (
    <section className='hero'>
        <div className="heroinnerlayer"></div>
        <Container>
            <Row>
                <Col md={3}></Col>
                <Col md={6}>
                    <div className="heroseccontent">
                        <div className='herosecont'>
                            <h1>Unlimited movies, shows, and more
                        Starts at ₹149. Cancel at any time.</h1>
                        <p>Ready to watch? Enter your email to create or restart your membership.</p>
                        <div className='text-center'>
                            <form onSubmit={handleSubmit}>
                                 <FloatingLabel
                                    controlId="floatingInput"
                                    label="Email address"
                                    className="mb-3"
                                >
                                    <Form.Control 
                                    type="email" 
                                    placeholder="name@example.com"
                                    name="userEmail"
                                    value={useracc.userEmail}
                                    onChange={handleChange} />
                                    {err && <p style={{color:"red",margin:"5px 0"}}> {err} </p>}
                                </FloatingLabel>
                                <Button type="submit" className='btn btn-danger'>Get Started</Button>
                            </form>
                        </div>
                        </div>
                    </div>
                </Col>
                <Col md={3}></Col>
            </Row>
        </Container>
    </section>
  )
}
