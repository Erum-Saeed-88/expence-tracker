import React, { useState } from 'react';
import { Container, Card, Form, Button, Alert, Spinner } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate, Link } from 'react-router-dom';

const LoginPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      if (isLogin) {
        // Login
        await signInWithEmailAndPassword(auth, email, password);
      } else {
        // Signup
        await createUserWithEmailAndPassword(auth, email, password);
      }
      navigate('/dashboard');
    } catch (err) {
      console.error(err);
      setError(err.message.replace('Firebase: ', ''));
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center border-1">
      <Container>
        <div className="d-flex justify-content-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Card 
              className="shadow-lg outline-dark" 
              style={{ width: '420px', backgroundColor: '#808000', border: 'none' }}
            >
              <Card.Body className="p-5">
                <div className="text-center mb-4">
                  <h2 className="fw-bold text-white">Smart Expense Tracker</h2>
                  <p className="text-muted">Track Smart • Spend Wise</p>
                </div>

                {error && <Alert variant="danger" className="text-center">{error}</Alert>}

                <Form onSubmit={handleSubmit}>
                  <Form.Group className="mb-3">
                    <Form.Label className="text-light fw-bold">Email Address</Form.Label>
                    <Form.Control
                      type="email"
                      placeholder="you@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      className="bg-dark text-white border-secondary"
                    />
                  </Form.Group>

                  <Form.Group className="mb-4">
                    <Form.Label className="text-light fw-bold">Password</Form.Label>
                    <Form.Control
                      type="password"
                      placeholder="••••••••"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      className="bg-dark text-white border-secondary"
                    />
                  </Form.Group>

                  <Button 
                    variant="dark" 
                    type="submit" 
                    className="w-100 py-3 fw-bold fs-5"
                    disabled={loading}
                  >
                    {loading ? (
                      <Spinner animation="border" size="sm" />
                    ) : (
                      isLogin ? 'Login' : 'Create Account'
                    )}
                  </Button>
                </Form>

                <div className="text-center mt-4">
                  <p className="text-muted mb-0">
                    {isLogin ? "Don't have an account?" : "Already have an account?"}{' '}
                    <span 
                      className="text-success fw-medium" 
                      style={{ cursor: 'pointer' }}
                      onClick={() => {
                        setIsLogin(!isLogin);
                        setError('');
                      }}
                    >
                      {isLogin ? 'Sign Up' : 'Login'}
                    </span>
                  </p>
                </div>
              </Card.Body>
            </Card>
          </motion.div>
        </div>

        <div className="text-center mt-4 text-muted small">
          
        </div>
      </Container>
    </div>
  );
};

export default LoginPage;