import React, { useState } from "react";
import { Form, Button, Container, Card, Row, Col, InputGroup } from "react-bootstrap";
import { Formik } from "formik";
import * as Yup from "yup";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import axios from "axios";

const SignupForm = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [serverMessage, setServerMessage] = useState("");
  const [messageType, setMessageType] = useState(""); // success | error

  // ✅ Validation Schema (frontend only)
  const validationSchema = Yup.object().shape({
    first_name: Yup.string().min(2, "First name too short").required("First name is required"),
    last_name: Yup.string().min(2, "Last name too short").required("Last name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
    phone: Yup.string()
      .matches(/^[0-9]{10,15}$/, "Enter a valid phone number")
      .required("Phone number is required"),
    gender: Yup.string().oneOf(["Male", "Female", "Other"], "Invalid gender").required("Gender is required"),
    date_of_birth: Yup.date().required("Date of birth is required"),
    address: Yup.string().min(5, "Address too short").required("Address is required"),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    country: Yup.string().required("Country is required"),
    postal_code: Yup.string()
      .matches(/^[0-9]{4,10}$/, "Enter valid postal code")
      .required("Postal code is required"),
  });

  const handleSubmit = async (values, { resetForm }) => {
    setServerMessage("");
    setMessageType("");

    try {
      const response = await axios.post("http://127.0.0.1:8000/auth/signup", values, {
        headers: { "Content-Type": "application/json" },
      });

      // ✅ Safely extract backend message
      const message =
        response.data?.message ||
        response.data?.detail ||
        "Signed up successfully";

      setServerMessage(message);
      setMessageType("success");
      resetForm();
    } catch (error) {
      let message = "Signup failed. Please try again.";

      if (error.response) {
        const data = error.response.data;
        if (typeof data === "string") {
          message = data;
        } else if (data?.detail) {
          message = typeof data.detail === "string" ? data.detail : JSON.stringify(data.detail);
        } else if (data?.message) {
          message = data.message;
        }
      } else if (error.request) {
        message = "Cannot connect to the server.";
      }

      setServerMessage(message);
      setMessageType("error");
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Card className="shadow p-4 w-100" style={{ maxWidth: "600px" }}>
        <h3 className="text-center mb-4 text-primary fw-bold">Create Account</h3>

        {/* ✅ Message Box */}
        {serverMessage && (
          <div
            className={`alert ${
              messageType === "success" ? "alert-success" : "alert-danger"
            }`}
            role="alert"
          >
            {serverMessage}
          </div>
        )}

        <Formik
          initialValues={{
            first_name: "",
            last_name: "",
            email: "",
            password: "",
            phone: "",
            gender: "",
            date_of_birth: "",
            address: "",
            city: "",
            state: "",
            country: "",
            postal_code: "",
          }}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ handleChange, handleSubmit, values, errors, touched }) => (
            <Form noValidate onSubmit={handleSubmit}>
              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>First Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="first_name"
                      value={values.first_name}
                      onChange={handleChange}
                      isInvalid={touched.first_name && !!errors.first_name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.first_name}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Last Name</Form.Label>
                    <Form.Control
                      type="text"
                      name="last_name"
                      value={values.last_name}
                      onChange={handleChange}
                      isInvalid={touched.last_name && !!errors.last_name}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.last_name}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Email</Form.Label>
                <Form.Control
                  type="email"
                  name="email"
                  value={values.email}
                  onChange={handleChange}
                  isInvalid={touched.email && !!errors.email}
                />
                <Form.Control.Feedback type="invalid">{errors.email}</Form.Control.Feedback>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Password</Form.Label>
                <InputGroup>
                  <Form.Control
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={values.password}
                    onChange={handleChange}
                    isInvalid={touched.password && !!errors.password}
                  />
                  <Button
                    variant="outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                    tabIndex={-1}
                  >
                    {showPassword ? <EyeSlash /> : <Eye />}
                  </Button>
                  <Form.Control.Feedback type="invalid">{errors.password}</Form.Control.Feedback>
                </InputGroup>
              </Form.Group>

              <Form.Group className="mb-3">
                <Form.Label>Phone</Form.Label>
                <Form.Control
                  type="text"
                  name="phone"
                  value={values.phone}
                  onChange={handleChange}
                  isInvalid={touched.phone && !!errors.phone}
                />
                <Form.Control.Feedback type="invalid">{errors.phone}</Form.Control.Feedback>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Gender</Form.Label>
                    <Form.Select
                      name="gender"
                      value={values.gender}
                      onChange={handleChange}
                      isInvalid={touched.gender && !!errors.gender}
                    >
                      <option value="">Select Gender</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </Form.Select>
                    <Form.Control.Feedback type="invalid">{errors.gender}</Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Date of Birth</Form.Label>
                    <Form.Control
                      type="date"
                      name="date_of_birth"
                      value={values.date_of_birth}
                      onChange={handleChange}
                      isInvalid={touched.date_of_birth && !!errors.date_of_birth}
                    />
                    <Form.Control.Feedback type="invalid">
                      {errors.date_of_birth}
                    </Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Form.Group className="mb-3">
                <Form.Label>Address</Form.Label>
                <Form.Control
                  as="textarea"
                  rows={2}
                  name="address"
                  value={values.address}
                  onChange={handleChange}
                  isInvalid={touched.address && !!errors.address}
                />
                <Form.Control.Feedback type="invalid">{errors.address}</Form.Control.Feedback>
              </Form.Group>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>City</Form.Label>
                    <Form.Control
                      type="text"
                      name="city"
                      value={values.city}
                      onChange={handleChange}
                      isInvalid={touched.city && !!errors.city}
                    />
                    <Form.Control.Feedback type="invalid">{errors.city}</Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>State</Form.Label>
                    <Form.Control
                      type="text"
                      name="state"
                      value={values.state}
                      onChange={handleChange}
                      isInvalid={touched.state && !!errors.state}
                    />
                    <Form.Control.Feedback type="invalid">{errors.state}</Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Row>
                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Country</Form.Label>
                    <Form.Control
                      type="text"
                      name="country"
                      value={values.country}
                      onChange={handleChange}
                      isInvalid={touched.country && !!errors.country}
                    />
                    <Form.Control.Feedback type="invalid">{errors.country}</Form.Control.Feedback>
                  </Form.Group>
                </Col>

                <Col md={6}>
                  <Form.Group className="mb-3">
                    <Form.Label>Postal Code</Form.Label>
                    <Form.Control
                      type="text"
                      name="postal_code"
                      value={values.postal_code}
                      onChange={handleChange}
                      isInvalid={touched.postal_code && !!errors.postal_code}
                    />
                    <Form.Control.Feedback type="invalid">{errors.postal_code}</Form.Control.Feedback>
                  </Form.Group>
                </Col>
              </Row>

              <Button type="submit" variant="primary" className="w-100">
                Sign Up
              </Button>

              <div className="text-center mt-3">
                <small>
                  Already have an account?{" "}
                  <a href="/login" className="text-primary fw-semibold">
                    Login
                  </a>
                </small>
              </div>
            </Form>
          )}
        </Formik>
      </Card>
    </Container>
  );
};

export default SignupForm;
