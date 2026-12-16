const { DataTypes } = require('sequelize');
const sequelize = require('../config/db');

const Application = sequelize.define(
  'Application',
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    _id: {
      type: DataTypes.VIRTUAL,
      get() {
        return this.getDataValue('id');
      },
    },
    jobId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    applicantId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    resumeLink: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    coverLetter: {
      type: DataTypes.TEXT,
    },
    status: {
      type: DataTypes.ENUM('Pending', 'Shortlisted', 'Rejected'),
      defaultValue: 'Pending',
    },
  },
  {
    timestamps: true,
    indexes: [
      {
        unique: true,
        fields: ['jobId', 'applicantId'],
      },
    ],
  }
);

module.exports = Application;
