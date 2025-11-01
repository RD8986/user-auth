import React, { useState } from "react";
import {
  Container,
  Form,
  Button,
  Card,
  Alert,
  InputGroup,
} from "react-bootstrap";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import axios from "axios";
import { Eye, EyeSlash } from "react-bootstrap-icons";
import { useNavigate } from "react-router-dom";

// Validation Schema
const schema = yup.object().shape({
  email: yup
    .string()
    .email("Please enter a valid email address")
    .required("Email is required"),
  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters"),
});

const LoginForm = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({ resolver: yupResolver(schema) });

  const [showPassword, setShowPassword] = useState(false);
  const [message, setMessage] = useState({ type: "", text: "" });

  const togglePassword = () => setShowPassword(!showPassword);

  const onSubmit = async (data) => {
    try {
      // Send login request to backend
      const res = await axios.post("http://127.0.0.1:8000/auth/login", data);

      // If success
      if (res.status === 200) {
        setMessage({ type: "success", text: "Login successful!" });

        // Redirect to dashboard after 1.5s
        setTimeout(() => {
          navigate("/dashboard");
        }, 1500);

        reset();
      }
    } catch (err) {
      // Handle backend response
      if (err.response) {
        if (err.response.status === 401) {
          setMessage({ type: "danger", text: "Invalid email or password." });
        } else if (err.response.status === 404) {
          setMessage({ type: "danger", text: "User not found." });
        } else {
          setMessage({
            type: "danger",
            text: "Something went wrong. Please try again.",
          });
        }
      } else {
        setMessage({
          type: "danger",
          text: "Server not reachable. Please check your connection.",
        });
      }
    }
  };

  return (
    <Container className="d-flex justify-content-center align-items-center min-vh-100">
      <Card className="p-4 shadow w-100" style={{ maxWidth: "400px" }}>
        <h3 className="text-center mb-4 text-primary">Login to Your Account</h3>

        {/* Alert Messages */}
        {message.text && (
          <Alert
            variant={message.type}
            className="text-center py-2"
            style={{ fontSize: "0.95rem" }}
          >
            {message.text}
          </Alert>
        )}

        <Form noValidate onSubmit={handleSubmit(onSubmit)}>
          {/* Email */}
          <Form.Group className="mb-3">
            <Form.Label>Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              isInvalid={!!errors.email}
            />
            <Form.Control.Feedback type="invalid">
              {errors.email?.message}
            </Form.Control.Feedback>
          </Form.Group>

          {/* Password */}
          <Form.Group className="mb-3">
            <Form.Label>Password</Form.Label>
            <InputGroup>
              <Form.Control
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password")}
                isInvalid={!!errors.password}
              />
              <Button
                variant="outline-secondary"
                onClick={togglePassword}
                type="button"
              >
                {showPassword ? <EyeSlash /> : <Eye />}
              </Button>
              <Form.Control.Feedback type="invalid">
                {errors.password?.message}
              </Form.Control.Feedback>
            </InputGroup>
          </Form.Group>

          <Button type="submit" variant="primary" className="w-100 mt-2">
            Login
          </Button>

          <div className="text-center mt-3">
            <small>
              Don’t have an account?{" "}
              <a href="/signup" className="text-primary fw-semibold">
                Sign up
              </a>
            </small>
          </div>
        </Form>
      </Card>
    </Container>
  );
};

export default LoginForm;
