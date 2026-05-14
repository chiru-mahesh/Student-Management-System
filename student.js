// Load students from localStorage or initialize empty array
const students = JSON.parse(localStorage.getItem('students')) || [];

const form = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');

const nameError = document.getElementById('nameError');
const ageError = document.getElementById('ageError');
const courseError = document.getElementById('courseError');

const patterns = {
  name: /^[A-Za-z\s]{2,}$/,
  age: /^\d+$/,
  course: /^[A-Za-z0-9\s]{2,}$/
};

function validateInput(value, regex) {
  return regex.test(value);
}

function clearErrors() {
  nameError.textContent = '';
  ageError.textContent = '';
  courseError.textContent = '';
}

function saveStudents() {
  localStorage.setItem('students', JSON.stringify(students));
}

function renderStudents() {
  studentList.innerHTML = '';
  students.map((student, index) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `
      <td>${student.name}</td>
      <td>${student.age}</td>
      <td>${student.course}</td>
      <td><button data-index="${index}">Delete</button></td>
    `;
    studentList.appendChild(tr);
  });
}

// Delete student via event delegation
studentList.onclick = function(e) {
  if (e.target.tagName === 'BUTTON') {
    const index = parseInt(e.target.getAttribute('data-index'));
    students.splice(index, 1);
    saveStudents();
    renderStudents();
  }
};

// Handle form submission
form.onsubmit = function(e) {
  e.preventDefault();
  clearErrors();

  const name = document.getElementById('name').value.trim();
  const age = document.getElementById('age').value.trim();
  const course = document.getElementById('course').value.trim();

  let isValid = true;

  if (!validateInput(name, patterns.name)) {
    nameError.textContent = 'Invalid name.';
    isValid = false;
  }
  if (!validateInput(age, patterns.age) || parseInt(age) <= 0) {
    ageError.textContent = 'Invalid age.';
    isValid = false;
  }
  if (!validateInput(course, patterns.course)) {
    courseError.textContent = 'Invalid course.';
    isValid = false;
  }

  if (!isValid) return;

  students.push({ name, age: parseInt(age), course });
  saveStudents();
  form.reset();
  renderStudents();
};

// Initial render on page load
renderStudents();