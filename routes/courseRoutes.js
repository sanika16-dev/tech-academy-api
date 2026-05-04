const express = require('express');
const router = express.Router();
const { getCourses, getMyCourses, enrollCourse } = require('../controllers/courseController');
const { protect } = require('../middleware/authMiddleware');

router.get('/', getCourses);
router.get('/my-courses', protect, getMyCourses);
router.post('/enroll', protect, enrollCourse);

module.exports = router;
