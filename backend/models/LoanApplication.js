const mongoose = require('mongoose');

const loanSchema = new mongoose.Schema({
  applicationId: String,
  clientName: String,
  loanType: String,
  amount: Number,
  duration: Number,
  status: { type: String, default: 'submitted' },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('LoanApplication', loanSchema);
