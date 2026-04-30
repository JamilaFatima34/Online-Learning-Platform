require('dotenv').config();

const dns = require('dns');
dns.setServers(['1.1.1.1', '8.8.8.8']);

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Course = require('./models/Course');
const Student = require('./models/Student');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 5000,
    family: 4
})
.then(() => console.log("✅ MongoDB Atlas Connected Successfully!"))
.catch(err => console.log("❌ Database Connection Error:", err.message));

// Add a new course
app.post('/api/courses', async (req, res) => {
    try {
        const newCourse = new Course(req.body);
        await newCourse.save();
        res.status(201).json(newCourse);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Get all courses
app.get('/api/courses', async (req, res) => {
    try {
        const courses = await Course.find();
        res.json(courses);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

// Enroll student in multiple courses (FIXED)
app.post('/api/enroll', async (req, res) => {
    try {
        // Support both single courseId and multiple courseIds
        const { name, email, courseId, courseIds } = req.body;
        
        // If courseIds array exists, use it. Otherwise, use single courseId as array
        let enrolledCourses = [];
        if (courseIds && Array.isArray(courseIds)) {
            enrolledCourses = courseIds;
        } else if (courseId) {
            enrolledCourses = [courseId];
        } else {
            return res.status(400).json({ error: "At least one course is required" });
        }
        
        const newStudent = new Student({
            name,
            email,
            enrolledCourses: enrolledCourses  // Array of course IDs
        });
        
        await newStudent.save();
        res.status(201).json({ 
            message: "Successfully enrolled!", 
            student: newStudent 
        });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
});