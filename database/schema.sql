-- Create courses table
CREATE TABLE courses (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    instructor TEXT NOT NULL
);

-- Create enrollments table
CREATE TABLE enrollments (
    id SERIAL PRIMARY KEY,
    student_name TEXT NOT NULL,
    course_id INTEGER REFERENCES courses(id) ON DELETE CASCADE
);

-- Insert sample courses
INSERT INTO courses (title, instructor) VALUES
    ('Node.js Basics', 'Arun'),
    ('React Fundamentals', 'Priya'),
    ('Database Design', 'Rajesh'),
    ('JavaScript Advanced', 'Sneha');
