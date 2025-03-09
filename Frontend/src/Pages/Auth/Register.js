import { useEffect, useState } from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { Link, useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import axios from "axios";
import { registerAPI } from "../../utils/ApiRequest";


const Register = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (localStorage.getItem("user")) {
      navigate("/");
    }
  }, [navigate]);

  const [values, setValues] = useState({ name: "", email: "", password: "" });

  const handleChange = (e) => {
    setValues({ ...values, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const { data } = await axios.post(registerAPI, values);

    if (data.success) {
      delete data.user.password;
      localStorage.setItem("user", JSON.stringify(data.user));
      toast.success(data.message);
      navigate("/");
    } else {
      toast.error(data.message);
    }
    setLoading(false);
  };

  return (
    <div style={{ background: "linear-gradient(to right, #000, #001f3f)", minHeight: "100vh", color: "#F5DEB3", display: "flex", justifyContent: "center", alignItems: "center" }}>
      <Container>
        <Row>
          <Col md={{ span: 6, offset: 3 }}>
            <h1 className="text-center">
              <AccountBalanceWalletIcon sx={{ fontSize: 40, color: "white" }} />
            </h1>
            <h2 className="text-center register-heading">Register</h2>
            <Form onSubmit={handleSubmit}>
              <Form.Group className="mt-3">
                <Form.Label>Name</Form.Label>
                <Form.Control type="text" name="name" placeholder="Full name" value={values.name} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Email</Form.Label>
                <Form.Control type="email" name="email" placeholder="Enter email" value={values.email} onChange={handleChange} />
              </Form.Group>
              <Form.Group className="mt-3">
                <Form.Label>Password</Form.Label>
                <Form.Control type="password" name="password" placeholder="Password" value={values.password} onChange={handleChange} />
              </Form.Group>

              {/* Forgot Password Link */}
              <div className="mt-3 text-center">
                <Link to="/forgotPassword" className="text-white">Forgot Password?</Link>
              </div>

              <Button type="submit" className="btn btn-primary w-100 mt-3" disabled={loading}>
                {loading ? "Registering..." : "Signup"}
              </Button>

              <p className="mt-3 text-muted text-center">
                Already have an account? <Link to="/login" className="text-white">Login</Link>
              </p>
            </Form>
          </Col>
        </Row>
        <ToastContainer />
      </Container>
    </div>
  );
};

export default Register;
