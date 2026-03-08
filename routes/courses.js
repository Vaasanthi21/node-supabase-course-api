const express = require('express');
const router = express.Router();
const supabase = require('../supabaseClient');
const validateEnrollment = require('../middleware/validateEnrollment');

// Get All Courses
router.get('/', async (req, res) => {
    try {
        const { data, error } = await supabase
            .from('courses')
            .select('*');

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Enroll a Student
router.post('/enroll', validateEnrollment, async (req, res) => {
    try {
        const { student_name, course_id } = req.body;

        const { data, error } = await supabase
            .from('enrollments')
            .insert([{ student_name, course_id }])
            .select();

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        res.status(201).json(data[0]);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

// Get Enrollments for a Course
router.get('/:id/enrollments', async (req, res) => {
    try {
        const { id } = req.params;

        const { data, error } = await supabase
            .from('enrollments')
            .select('student_name, course_id')
            .eq('course_id', id);

        if (error) {
            return res.status(500).json({ error: error.message });
        }

        res.json(data);
    } catch (err) {
        res.status(500).json({ error: 'Internal server error' });
    }
});

module.exports = router;
