// src/components/SummaryCards.jsx
import React from 'react';
import { Row, Col, Card } from 'react-bootstrap';
import { motion } from 'framer-motion';

const SummaryCards = ({ totalIncome, totalExpenses, balance }) => {
  return (
    <Row className="g-4 mb-5">
      <Col md={4}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        >
          <Card className="bg-dark text-success border-0 shadow-lg h-100">
            <Card.Body className="p-4">
              <h5 className="mb-3">Total Income</h5>
              <h2 className="fw-bold display-6">Rs. {totalIncome.toLocaleString()}</h2>
            </Card.Body>
          </Card>
        </motion.div>
      </Col>

      <Col md={4}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.1 }}
          whileHover={{ scale: 1.05 }}
        >
          <Card className="bg-dark text-danger border-0 shadow-lg h-100">
            <Card.Body className="p-4">
              <h5 className="mb-3">Total Expenses</h5>
              <h2 className="fw-bold display-6">Rs. {totalExpenses.toLocaleString()}</h2>
            </Card.Body>
          </Card>
        </motion.div>
      </Col>

      <Col md={4}>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, delay: 0.2 }}
          whileHover={{ scale: 1.05 }}
        >
          <Card className={`border-0 shadow-lg h-100 ${balance >= 0 ? 'bg-dark text-primary' : 'bg-warning text-dark'}`}>
            <Card.Body className="p-4">
              <h5 className="mb-3">Available Balance</h5>
              <h2 className="fw-bold display-6">Rs. {balance.toLocaleString()}</h2>
            </Card.Body>
          </Card>
        </motion.div>
      </Col>
    </Row>
  );
};

export default SummaryCards;