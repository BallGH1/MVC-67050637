const express = require('express');
const router = express.Router();
const contractController = require('../controllers/contractController');
const authController = require('../controllers/authController'); //

// --- ส่วนของ Auth (ใช้ authController) ---
router.get('/', authController.showLoginForm);           // หน้าแรก
router.post('/login', authController.login);             // กดปุ่ม Login
router.get('/logout', authController.logout);            // กดปุ่ม Logout

// --- ส่วนของ Data (ใช้ contractController) ---
router.get('/dashboard', contractController.getAllContracts); // หน้าหลักหลัง Login
router.get('/contract/:id', contractController.getContractDetail);
router.get('/update-progress', contractController.showUpdateForm);
router.post('/update-promise', contractController.processUpdate);
router.get('/politician/:id', contractController.getPolitician);

module.exports = router;