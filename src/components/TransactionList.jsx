// src/components/TransactionList.jsx
import React from 'react';
import { Card, Table, Button } from 'react-bootstrap';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEdit, FaTrash } from 'react-icons/fa';

const TransactionList = ({ transactions, onEdit, onDelete }) => {
  return (
    <Card className=" text-white border-0 shadow-lg">
      <Card.Header className="bg-dark border-0 py-3">
        <h5 className="mb-0 fw-semibold">
          📋 Recent Transactions
          <span className="text-muted fs-6 ms-2">
            ({transactions.length} entries)
          </span>
        </h5>
      </Card.Header>

      <Card.Body className="p-0">
        {transactions.length === 0 ? (
          <div className="text-center py-5">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="mb-3"
            >
              <span className="display-1">📭</span>
            </motion.div>
            <h5>No transactions found</h5>
            <p className="text-muted">Start adding your expenses and income!</p>
          </div>
        ) : (
          <div className="table-responsive">
            <Table hover variant="dark" className="mb-0 align-middle">
              <thead className=" sticky-top">
                <tr>
                  <th className="py-3 ps-4">Date</th>
                  <th className="py-3">Description</th>
                  <th className="py-3">Category</th>
                  <th className="py-3 text-end">Amount</th>
                  <th className="py-3 text-center">Actions</th>
                </tr>
              </thead>
              <tbody>
                <AnimatePresence>
                  {transactions.map((transaction, index) => {
                    const isIncome = transaction.type === 'income';
                    
                    return (
                      <motion.tr
                        key={transaction.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                        transition={{ duration: 0.3, delay: index * 0.03 }}
                        className="border-bottom border-secondary"
                      >
                        <td className="py-3 ps-4 fw-medium">
                          {new Date(transaction.date).toLocaleDateString('en-GB', {
                            day: '2-digit',
                            month: 'short',
                            year: 'numeric'
                          })}
                        </td>

                        <td className="py-3">
                          <div className="fw-medium">{transaction.description}</div>
                        </td>

                        <td className="py-3">
                          <span 
                            className={`badge px-3 py-2 rounded-pill fs-6 ${
                              isIncome 
                                ? 'bg-success text-white' 
                                : 'bg-danger text-white'
                            }`}
                          >
                            {transaction.category}
                          </span>
                        </td>

                        <td className={`py-3 text-end fw-bold fs-5 ${
                          isIncome ? 'text-success' : 'text-danger'
                        }`}>
                          {isIncome ? '+' : '-'} Rs. {parseFloat(transaction.amount).toLocaleString('en-US')}
                        </td>

                        <td className="py-3 text-center">
                          <div className="d-flex justify-content-center gap-2">
                            <Button
                              variant="outline-primary"
                              size="sm"
                              onClick={() => onEdit(transaction)}
                              className="d-flex align-items-center gap-1"
                            >
                              <FaEdit /> Edit
                            </Button>
                            
                            <Button
                              variant="outline-danger"
                              size="sm"
                              onClick={() => onDelete(transaction.id)}
                              className="d-flex align-items-center gap-1"
                            >
                              <FaTrash /> Delete
                            </Button>
                          </div>
                        </td>
                      </motion.tr>
                    );
                  })}
                </AnimatePresence>
              </tbody>
            </Table>
          </div>
        )}
      </Card.Body>
    </Card>
  );
};

export default TransactionList;