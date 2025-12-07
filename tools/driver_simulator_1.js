// driver_simulator_1.js
const io = require('socket.io-client');
const socket = io('http://localhost:3000');
const driverId = 'sim_driver_1';
socket.on('connect', ()=>{ console.log('connected', driverId); socket.emit('register_driver', { driverId }); });
socket.on('job_offer', (offer)=>{ console.log(driverId, 'received offer', offer); // auto-accept after small delay
    setTimeout(()=> socket.emit('accept_offer', { jobId: offer.jobId || offer.job_id || 'job_test', driverId }), 1500);
});
