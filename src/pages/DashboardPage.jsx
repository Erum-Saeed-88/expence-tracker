// src/pages/DashboardPage.jsx
import React, { useState, useEffect } from 'react';
import { Container, Button, Row, Col, Spinner } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { collection, query, where, onSnapshot, deleteDoc, doc } from 'firebase/firestore';
import { db } from '../firebase';
import { useAuth } from '../context/AuthContext';

import NavbarComponent from '../components/Navbar';
import SummaryCards from '../components/SummaryCards';
import TransactionForm from '../components/TransactionForm';
import TransactionList from '../components/TransactionList';   // Agla file yeh bhi bana denge

const DashboardPage = () => {
  const { currentUser } = useAuth();
  
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all'); // all, expense, income
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  // Real-time data fetching from Firestore
  useEffect(() => {
    if (!currentUser) return;

    const q = query(
      collection(db, "transactions"),
      where("userId", "==", currentUser.uid)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const transList = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      })).sort((a, b) => new Date(b.date) - new Date(a.date)); // Latest first

      setTransactions(transList);
      setLoading(false);
    });

    return () => unsubscribe();
  }, [currentUser]);

  // Calculate Totals
  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + parseFloat(t.amount || 0), 0);

  const balance = totalIncome - totalExpenses;

  // Filtered Transactions
  const filteredTransactions = transactions.filter(transaction => {
    if (filter === 'all') return true;
    return transaction.type === filter;
  });

  const handleAddNew = () => {
    setEditingTransaction(null);
    setShowForm(true);
  };

  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this transaction?")) return;
    
    try {
      await deleteDoc(doc(db, "transactions", id));
    } catch (error) {
      console.error("Error deleting transaction:", error);
      alert("Failed to delete transaction");
    }
  };

  const handleFormSuccess = () => {
    // Data will auto-update due to onSnapshot
    setShowForm(false);
    setEditingTransaction(null);
  };

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center min-vh-100 bg-dark">
        <Spinner animation="border" variant="light" />
      </div>
    );
  }

  return (
    <>
      <NavbarComponent />

      <Container className="py-4">
        <div className="d-flex justify-content-between align-items-center mb-4">

          <Button 
            size="lg" 
            onClick={handleAddNew}
            className="d-flex align-items-center gap-2 bg-dark text-success"
          >
            <span className="fs-4">+</span> Add Transaction
          </Button>
        </div>

        {/* Summary Cards */}
        <SummaryCards 
          totalIncome={totalIncome} 
          totalExpenses={totalExpenses} 
          balance={balance} 
        />

        {/* Filter Buttons */}
        <div className="d-flex gap-2 mb-4 flex-wrap">
          <Button 
            variant={filter === 'all' ? "dark" : "outline-light"} 
            onClick={() => setFilter('all')}
          >
            All Transactions
          </Button>
          <Button 
            variant={filter === 'expense' ? "danger" : "outline-light"} 
            onClick={() => setFilter('expense')}
          >
            Expenses Only
          </Button>
          <Button 
            variant={filter === 'income' ? "success" : "outline-light"} 
            onClick={() => setFilter('income')}
          >
            Income Only
          </Button>
        </div>

        {/* Transaction List */}
        <TransactionList 
          transactions={filteredTransactions}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* Transaction Form Modal */}
        <TransactionForm 
          show={showForm}
          handleClose={() => {
            setShowForm(false);
            setEditingTransaction(null);
          }}
          editingTransaction={editingTransaction}
          currentUser={currentUser}
          onSuccess={handleFormSuccess}
        />
      </Container>
    </>
  );
};

export default DashboardPage;