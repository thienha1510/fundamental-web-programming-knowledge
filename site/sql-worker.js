import { PGlite } from './vendor/pglite/index.js';

const seed = `
  CREATE TABLE students (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name text NOT NULL, email text NOT NULL UNIQUE
  );
  CREATE TABLE courses (
    id integer GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title text NOT NULL, fee numeric(12,2) NOT NULL CHECK (fee >= 0)
  );
  CREATE TABLE enrollments (
    student_id integer REFERENCES students(id),
    course_id integer REFERENCES courses(id),
    enrolled_at timestamptz NOT NULL DEFAULT now(),
    score numeric(5,2) CHECK (score BETWEEN 0 AND 100),
    PRIMARY KEY (student_id, course_id)
  );
  INSERT INTO students (name,email) VALUES
    ('An','an@example.com'),('Bình','binh@example.com'),('Chi','chi@example.com');
  INSERT INTO courses (title,fee) VALUES ('HTML CSS',500000),('JavaScript',700000),('SQL',0);
  INSERT INTO enrollments (student_id,course_id,score) VALUES (1,1,82),(1,2,NULL),(2,1,76);
  CREATE VIEW course_progress AS
    SELECT c.id,c.title,COUNT(e.student_id) AS enrolled,COUNT(e.score) AS graded,
           round(avg(e.score),2) AS average_score
    FROM courses c LEFT JOIN enrollments e ON e.course_id = c.id
    GROUP BY c.id,c.title;
`;

self.onmessage = async ({ data }) => {
  const db = new PGlite();
  try {
    await db.exec(seed);
    const results = await db.exec(data, { rowMode: 'array' });
    const result = results.filter(item => item.fields.length).at(-1);
    if (!result) {
      self.postMessage({ columns: [], rows: [], truncated: false });
      return;
    }
    self.postMessage({
      columns: result.fields.map(field => field.name),
      rows: result.rows.slice(0, 60).map(row => row.map(value => typeof value === 'bigint' ? value.toString() : value)),
      truncated: result.rows.length > 60,
    });
  } catch (error) {
    self.postMessage({ error: error.message });
  } finally {
    await db.close();
  }
};
