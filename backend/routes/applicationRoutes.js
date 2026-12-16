const express = require('express');
const { Application, Job, User } = require('../models');
const { protect, authorizeRoles } = require('../middleware/authMiddleware');

const router = express.Router();

// POST /api/applications/:jobId
router.post('/:jobId', protect, authorizeRoles('seeker'), async (req, res) => {
  try {
    const job = await Job.findByPk(req.params.jobId);
    if (!job) return res.status(404).json({ message: 'Job not found' });

    const application = await Application.create({
      jobId: job.id,
      applicantId: req.user.id,
      resumeLink: req.body.resumeLink,
      coverLetter: req.body.coverLetter,
    });

    res.status(201).json(application);
  } catch (err) {
    if (err.name === 'SequelizeUniqueConstraintError') {
      return res.status(400).json({ message: 'You have already applied for this job' });
    }
    res.status(500).json({ message: err.message });
  }
});

// GET /api/applications/my-applications
router.get('/my-applications', protect, authorizeRoles('seeker'), async (req, res) => {
  try {
    const apps = await Application.findAll({
      where: { applicantId: req.user.id },
      include: [{ model: Job, as: 'job', attributes: ['title', 'company', 'location'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET /api/applications/job/:jobId
router.get('/job/:jobId', protect, authorizeRoles('employer'), async (req, res) => {
  try {
    const apps = await Application.findAll({
      where: { jobId: req.params.jobId },
      include: [{ model: User, as: 'applicant', attributes: ['name', 'email'] }],
      order: [['createdAt', 'DESC']],
    });
    res.json(apps);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// PATCH /api/applications/:id/status
router.patch('/:id/status', protect, authorizeRoles('employer'), async (req, res) => {
  try {
    const app = await Application.findByPk(req.params.id);
    if (!app) return res.status(404).json({ message: 'Application not found' });

    app.status = req.body.status;
    await app.save();
    res.json(app);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
