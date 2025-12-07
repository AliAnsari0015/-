const express = require('express');
const router = express.Router();
const driverController = require('../controllers/driverController');
const multer = require('multer');
const upload = multer(); // for buffer access - replace with multer-s3 in prod

router.post('/apply', upload.fields([{ name: 'cprImage' }, { name: 'licenseImage' }, { name: 'vehicleRegImage' }, { name: 'insuranceImage' }]), driverController.apply);
router.post('/:id/availability', async (req,res)=>{ /* simple stub */ res.send({success:true}); });
router.post('/:id/location', async (req,res)=>{ /* update location stub */ res.send({success:true}); });

module.exports = router;
