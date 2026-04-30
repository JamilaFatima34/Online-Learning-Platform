import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  // State for courses
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  
  // State for enrollment
  const [formData, setFormData] = useState({
    name: '',
    email: ''
  });
  
  // State for selected courses (multiple selection)
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [message, setMessage] = useState('');

  // Fetch courses from backend
  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/courses');
      setCourses(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching courses:', error);
      setLoading(false);
    }
  };

  // Handle form input changes
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  // Toggle course selection (select/deselect multiple courses)
  const toggleCourseSelection = (courseId) => {
    if (selectedCourses.includes(courseId)) {
      // If already selected, remove it
      setSelectedCourses(selectedCourses.filter(id => id !== courseId));
    } else {
      // If new, add it to the list
      setSelectedCourses([...selectedCourses, courseId]);
    }
  };

  // Handle enrollment submission
  const handleEnroll = async (e) => {
    e.preventDefault();
    
    // Validate at least one course selected
    if (selectedCourses.length === 0) {
      alert("Please select at least one course!");
      return;
    }
    
    // Prepare final data with multiple course IDs
    const finalData = { 
      ...formData, 
      courseIds: selectedCourses 
    };
    
    try {
      const response = await axios.post('http://localhost:5000/api/enroll', finalData);
      setMessage("✅ Congratulations! You have successfully enrolled in multiple courses.");
      
      // Reset form after successful enrollment
      setFormData({ name: '', email: '' });
      setSelectedCourses([]);
      
      // Clear message after 5 seconds
      setTimeout(() => setMessage(''), 5000);
    } catch (error) {
      setMessage("❌ Enrollment failed. Please try again.");
      console.error('Enrollment error:', error);
    }
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Online Learning Platform</h1>
      </header>
      
      <main className="main-content">
        {/* Courses Section */}
        <section className="courses-section">
          <h2>Available Courses</h2>
          
          {loading ? (
            <p>Loading courses...</p>
          ) : (
            <div className="courses-grid">
              {courses.map((course) => (
                <div key={course._id} className="course-card">
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <p className="price">Price: ${course.price || 'Free'}</p>
                  <p className="duration">Duration: {course.duration || 'Self-paced'}</p>
                  
                  <button 
                    className={`select-btn ${selectedCourses.includes(course._id) ? 'selected' : ''}`}
                    onClick={() => toggleCourseSelection(course._id)}
                  >
                    {selectedCourses.includes(course._id) ? '✓ Selected' : 'Select Course'}
                  </button>
                </div>
              ))}
            </div>
          )}
        </section>
        
        {/* Enrollment Form Section */}
        <section className="enrollment-section">
          <h2>Student Enrollment Form</h2>
          
          {message && <div className="message">{message}</div>}
          
          <form onSubmit={handleEnroll}>
            <div className="form-group">
              <label>Full Name:</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                placeholder="Enter your full name"
              />
            </div>
            
            <div className="form-group">
              <label>Email Address:</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                required
                placeholder="Enter your email"
              />
            </div>
            
            <div className="selected-courses-info">
              <strong>Selected Courses:</strong> {selectedCourses.length} 
              {selectedCourses.length === 0 ? ' (No course selected)' : ' course(s) selected'}
            </div>
            
            <button type="submit" className="enroll-btn">
              Enroll Now
            </button>
          </form>
        </section>
      </main>
    </div>
  );
}

export default App;