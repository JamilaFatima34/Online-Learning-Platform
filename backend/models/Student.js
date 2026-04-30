const mongoose = require('mongoose');

/**
 * Student Schema
 * This model stores student information and handles a 'Many-to-Many' 
 * relationship by storing an array of Course Object IDs.
 */
const studentSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true 
  },
  email: { 
    type: String, 
    required: true 
  },
  /**
   * The 'courses' field is an Array.
   * It stores multiple references (ObjectIds) to the 'Course' model,
   * allowing a student to enroll in more than one project or course.
   */
  courses: [{ 
    type: mongoose.Schema.Types.ObjectId, 
    ref: 'Course' 
  }] 
});

module.exports = mongoose.model('Student', studentSchema);