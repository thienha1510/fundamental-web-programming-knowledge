CREATE TABLE students (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name text NOT NULL,
  email text NOT NULL UNIQUE
);

CREATE TABLE courses (
  id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  title text NOT NULL,
  fee numeric(12, 2) NOT NULL CHECK (fee >= 0)
);

CREATE TABLE enrollments (
  student_id integer REFERENCES students(id),
  course_id integer REFERENCES courses(id),
  enrolled_at timestamptz NOT NULL DEFAULT now(),
  score numeric(5, 2) CHECK (score BETWEEN 0 AND 100),
  PRIMARY KEY (student_id, course_id)
);
