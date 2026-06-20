const express = require('express');

const router = express.Router();

const { getSalesData } = require('./sales');
const { getCustomerSuccessData } = require('./customer_success');

const { getLeadershipData } = require('./leadership');

router.get('/sales-report', getSalesData);
router.get('/customer-success-report', getCustomerSuccessData);
router.get('/leadership-report', getLeadershipData);

module.exports = router;
