// src/components/TransactionForm.jsx
import React, { useState, useEffect } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, addDoc, updateDoc, doc, serverTimestamp } from 'firebase/firestore';

const TransactionForm = ({ show, handleClose, editingTransaction, currentUser, onSuccess }) => {
  const [type, setType] = useState('expense');
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState('');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);

  const expenseCategories = ["Food", "Transport", "Rent", "Shopping", "Bills", "Entertainment", "Medical", "Other"];
  const incomeCategories = ["Salary", "Freelance", "Business", "Gift", "Investment", "Bonus", "Refund", "Other"];

  useEffect(() => {
    if (editingTransaction) {
      setType(editingTransaction.type);
      setDescription(editingTransaction.description);
      setAmount(editingTransaction.amount);
      setCategory(editingTransaction.category);
      setDate(editingTransaction.date);
    } else {
      setDescription('');
      setAmount('');
      setCategory('');
    }
  }, [editingTransaction]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser || !amount || !description || !category) return;

    const transactionData = {
      userId: currentUser.uid,
      type,
      description: description.trim(),
      amount: parseFloat(amount),
      category,
      date,
      timestamp: serverTimestamp()
    };

    try {
      if (editingTransaction?.id) {
        await updateDoc(doc(db, "transactions", editingTransaction.id), transactionData);
      } else {
        await addDoc(collection(db, "transactions"), transactionData);
      }
      onSuccess();
      handleClose();
    } catch (error) {
      console.error("Error saving transaction:", error);
      alert("Failed to save. Please try again.");
    }
  };

  return (
    <Modal show={show} onHide={handleClose} centered size="lg">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        <Modal.Header closeButton className=" text-white border-0">
          <Modal.Title className="fs-4">
            {editingTransaction ? "✏️ Edit Transaction" : "➕ Add New Transaction"}
          </Modal.Title>
        </Modal.Header>

        <Modal.Body className="bg-dark text-white">
          <Form onSubmit={handleSubmit}>
            {/* Type Selection */}
            <div className="d-flex gap-3 mb-4">
              <Button
                variant={type === 'expense' ? "danger" : "outline-danger"}
                className="flex-fill py-3"
                onClick={() => setType('expense')}
              >
                Expense ▼
              </Button>
              <Button
                variant={type === 'income' ? "success" : "outline-success"}
                className="flex-fill py-3"
                onClick={() => setType('income')}
              >
                Income ▲
              </Button>
            </div>

            <Form.Group className="mb-3">
              <Form.Label>Description</Form.Label>
              <Form.Control
                type="text"
                placeholder="e.g. Grocery shopping or Salary"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Category / Source</Form.Label>
              <Form.Select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                required
              >
                <option value="">Select Category</option>
                {(type === 'income' ? incomeCategories : expenseCategories).map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </Form.Select>
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Amount (Rs.)</Form.Label>
              <Form.Control
                type="number"
                step="0.01"
                placeholder="0.00"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3">
              <Form.Label>Date</Form.Label>
              <Form.Control
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </Form.Group>

            <Button variant="primary" type="submit" className="w-100 py-3 mt-3 fw-bold">
              {editingTransaction ? "Update Transaction" : "Add Transaction"}
            </Button>
          </Form>
        </Modal.Body>
      </motion.div>
    </Modal>
  );
};

export default TransactionForm;