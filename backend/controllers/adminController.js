const Driver = require('../models/Driver');
const Job = require('../models/Job');

exports.approveDriver = async (req, res) => {
  try {
    const { id } = req.params;
    const adminId = req.user.id;
    const driver = await Driver.findByIdAndUpdate(id, {
      verified: true,
      verificationStatus: 'approved',
      approvedBy: adminId
    }, { new: true });
    // notify driver via socket if connected
    if (global && global.sockets && global.sockets.get(String(driver.userId))) {
      global.sockets.get(String(driver.userId)).emit('driver_verified', { driverId: driver._id });
    }
    res.send({ success: true, driver });
  } catch (e) { console.error(e); res.status(500).send({ error: 'server' }); }
};

exports.rejectDriver = async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;
    const adminId = req.user.id;
    await Driver.findByIdAndUpdate(id, {
      verificationStatus: 'rejected',
      kycNotes: reason,
      approvedBy: adminId
    });
    res.send({ success: true });
  } catch (e) { console.error(e); res.status(500).send({ error: 'server' }); }
};

exports.forceAssignJob = async (req, res) => {
  try {
    const { jobId } = req.params;
    const { driverId } = req.body;
    const job = await Job.findOneAndUpdate({ id: jobId }, {
      driverId,
      status: 'assigned',
      adminAssigned: true,
      forcedByAdmin: req.user.id
    }, { new: true });
    const driverSocket = global.sockets && global.sockets.get(String(driverId));
    const userRoom = `user_${job.userId}`;
    if (driverSocket) driverSocket.emit('job_assigned', { jobId: job.id, job });
    global.io && global.io.to(userRoom).emit('job_assigned', { jobId: job.id, driverId });
    res.send({ success: true, job });
  } catch (e) { console.error(e); res.status(500).send({ error: 'server' }); }
};
