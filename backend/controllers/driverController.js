const Driver = require('../models/Driver');
const s3 = require('../services/s3'); // adjust path
const { v4: uuidv4 } = require('uuid');

exports.apply = async (req, res) => {
  try {
    const userId = req.body.userId || (req.user && req.user.id);
    const docs = {};
    if (req.files) {
      for (const key of Object.keys(req.files)) {
        const file = req.files[key][0];
        const keyName = `drivers/${userId}/${uuidv4()}_${file.originalname}`;
        const url = await s3.uploadBuffer(file.buffer, keyName, file.mimetype);
        docs[key] = url;
      }
    }
    const driver = await Driver.create({
      userId,
      name: req.body.name,
      phone: req.body.phone,
      vehicleType: req.body.vehicleType,
      plate: req.body.plate,
      documents: {
        cpr: docs.cprImage || req.body.cprUrl,
        license: docs.licenseImage || req.body.licenseUrl,
        vehicleReg: docs.vehicleRegImage || req.body.vehicleRegUrl,
        insurance: docs.insuranceImage || req.body.insuranceUrl
      },
      verificationStatus: 'pending'
    });
    res.status(201).send({ driverId: driver._id, status: 'pending' });
  } catch (e) {
    console.error(e);
    res.status(500).send({ error: 'server_error' });
  }
};
