const express = require('express');
const { verifyJwt, isFreeLancer, isClient } = require('../middlewares/auth.middleware');
const { createInvoice, getMyInvoices, receivedInvoices, getInvoiceById } = require('../controllers/invoice.controller');
const router = express.Router();



router.post('/:proposalId', verifyJwt, isFreeLancer, createInvoice);
router.get('/my-invoices', verifyJwt, isFreeLancer, getMyInvoices);
router.get('/received-invoices', verifyJwt, isClient, receivedInvoices);
router.get('/:id', verifyJwt, getInvoiceById);


module.exports = router;