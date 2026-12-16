const sequelize = require('../config/db');
const User = require('./User');
const Job = require('./Job');
const Application = require('./Application');

// Associations (Foreign Keys)
User.hasMany(Job, { foreignKey: 'postedBy', onDelete: 'CASCADE' });
Job.belongsTo(User, { as: 'employer', foreignKey: 'postedBy' });

Job.hasMany(Application, { foreignKey: 'jobId', onDelete: 'CASCADE' });
Application.belongsTo(Job, { as: 'job', foreignKey: 'jobId' });

User.hasMany(Application, { foreignKey: 'applicantId', onDelete: 'CASCADE' });
Application.belongsTo(User, { as: 'applicant', foreignKey: 'applicantId' });

module.exports = { sequelize, User, Job, Application };
