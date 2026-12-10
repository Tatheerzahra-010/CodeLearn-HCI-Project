
const courses = [
  {
    id:"web",
    name:"Web Development",
    icon:"🌐",
    category:"Web Development",
    description:"Learn HTML, CSS and JavaScript to build modern websites.",
    lessons:["Introduction to HTML","CSS Fundamentals","JavaScript Basics","Build a Website"]
  },
  {
    id:"python",
    name:"Python Programming",
    icon:"🐍",
    category:"Programming",
    description:"Learn Python fundamentals, logic and practical programming.",
    lessons:["Introduction to Python","Variables and Data Types","Conditions and Loops","Python Mini Project"]
  },
  {
    id:"react",
    name:"React Development",
    icon:"⚛️",
    category:"Frontend",
    description:"Create interactive interfaces using React concepts.",
    lessons:["Introduction to React","Components and Props","State and Events","Build a React App"]
  },
  {
    id:"cpp",
    name:"C++ Programming",
    icon:"💻",
    category:"Programming",
    description:"Explore programming fundamentals using C++.",
    lessons:["C++ Introduction","Variables and Operators","Conditions and Loops","Functions and Arrays"]
  },
  {
    id:"javascript",
    name:"JavaScript Advanced",
    icon:"⚡",
    category:"JavaScript",
    description:"Improve your JavaScript skills with advanced concepts.",
    lessons:["Modern JavaScript","Array Methods","DOM Manipulation","Interactive Project"]
  },
  {
    id:"frontend",
    name:"Frontend Design",
    icon:"🎨",
    category:"Frontend",
    description:"Learn interface design and responsive web layouts.",
    lessons:["Design Fundamentals","Color and Typography","Responsive Layouts","Build a UI Project"]
  }
];

const KEYS = {
  users:"codelearn_users",
  active:"codelearn_active_user",
  data:"codelearn_student_data",
  messages:"codelearn_contact_messages"
};

let selectedCourse = courses[0].id;
let currentPage = "home";
let currentUser = localStorage.getItem(KEYS.active) || "";
let pendingCourse = "";

function readStorage(key, fallback) {
  try {
    const value = localStorage.getItem(key);
    return value ? JSON.parse(value) : fallback;
  } catch {
    return fallback;
  }
}

function saveStorage(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function getUsers() {
  return readStorage(KEYS.users, []);
}

function getStudentData(email) {
  const allData = readStorage(KEYS.data, {});
  return allData[email] || {
    enrolled:[],
    completed:{}
  };
}

function saveStudentData(email, data) {
  const allData = readStorage(KEYS.data, {});
  allData[email] = data;
  saveStorage(KEYS.data, allData);
}

function getActiveStudent() {
  if (!currentUser) return null;
  return getUsers().find(user => user.email === currentUser) || null;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, char => ({
    "&":"&amp;",
    "<":"&lt;",
    ">":"&gt;",
    '"':"&quot;",
    "'":"&#039;"
  })[char]);
}

function showNotice(id, message, isError=false) {
  const element = document.getElementById(id);
  if (!element) return;

  element.textContent = message;
  element.className = isError ? "notice error" : "notice";
}

function showPage(id) {
  const page = document.getElementById(id);
  if (!page) return;

  if (id === "dashboard") {
    if (!getActiveStudent()) {
      pendingCourse = "";
      showPage("login");
      return;
    }
    renderDashboard();
  }

  if (id === "details") renderCourseDetails();
  if (id === "explore") renderCourses();
  if (id === "categories") renderCategories();

  document.querySelectorAll(".page").forEach(section => {
    section.classList.remove("active");
  });

  page.classList.add("active");
  currentPage = id;

  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.toggle("active", button.dataset.nav === id);
  });

  const navPages = ["home","explore","categories","dashboard"];
  document.getElementById("bottomNav").style.display =
    navPages.includes(id) ? "flex" : "none";

  window.scrollTo({top:0, behavior:"smooth"});
}

function courseCard(course) {
  const student = getActiveStudent();
  const data = student ? getStudentData(student.email) : {enrolled:[]};
  const isEnrolled = data.enrolled.includes(course.id);

  return `
    <div class="card">
      <div class="course-icon">${course.icon}</div>
      <span class="tag">${course.category}</span>
      <h3 style="margin-top:10px">${course.name}</h3>
      <p>${course.description}</p>
      <div class="course-meta">
        <span>★ Beginner Friendly</span>
        <span>4 Lessons</span>
      </div>
      ${isEnrolled ? '<span class="tag">Already Enrolled</span>' : ''}
      <button class="btn secondary full mt" onclick="openCourse('${course.id}')">
        View Course
      </button>
    </div>
  `;
}

function renderHome() {
  document.getElementById("homeCourses").innerHTML =
    courses.slice(0,3).map(courseCard).join("");
}

function renderCourses() {
  const search = (document.getElementById("courseSearch")?.value || "")
    .trim().toLowerCase();

  const filtered = courses.filter(course =>
    course.name.toLowerCase().includes(search) ||
    course.category.toLowerCase().includes(search)
  );

  document.getElementById("exploreCourses").innerHTML =
    filtered.length
      ? filtered.map(courseCard).join("")
      : `<div class="empty-state"><h3>No courses found</h3><p>Try another search term.</p></div>`;
}

function openCourse(id) {
  const course = courses.find(item => item.id === id);
  if (!course) return;

  selectedCourse = id;
  showPage("details");
}

function renderCourseDetails() {
  const course = courses.find(item => item.id === selectedCourse);
  if (!course) return;

  document.getElementById("detailIcon").textContent = course.icon;
  document.getElementById("detailTitle").textContent = course.name;
  document.getElementById("detailDescription").textContent = course.description;

  const student = getActiveStudent();
  const data = student ? getStudentData(student.email) : {enrolled:[],completed:{}};
  const isEnrolled = data.enrolled.includes(course.id);
  const completed = data.completed[course.id] || [];

  document.getElementById("courseLessons").innerHTML =
    course.lessons.map((lesson,index) => {
      const done = completed.includes(index);
      return `
        <div class="lesson">
          <span>${done ? "✓" : "○"} ${index + 1}. ${lesson}</span>
          ${isEnrolled
            ? `<button class="text-btn" onclick="completeLesson('${course.id}',${index})">${done ? "Completed" : "Mark Done"}</button>`
            : ""}
        </div>
      `;
    }).join("");

  const button = document.getElementById("enrollButton");
  const status = document.getElementById("enrollmentStatus");

  if (isEnrolled) {
    button.textContent = "Continue Learning";
    button.onclick = () => showPage("dashboard");
    status.textContent = "You are enrolled in this course. Your lesson progress is saved.";
    status.style.display = "block";
  } else {
    button.textContent = "Enroll in This Course";
    button.onclick = enrollCourse;
    status.style.display = "none";
  }
}

function enrollCourse() {
  const student = getActiveStudent();

  if (!student) {
    pendingCourse = selectedCourse;
    showPage("login");
    showNotice("loginNotice","Please log in or create an account to enroll.");
    return;
  }

  const data = getStudentData(student.email);

  if (data.enrolled.includes(selectedCourse)) {
    showPage("dashboard");
    return;
  }

  data.enrolled.push(selectedCourse);
  saveStudentData(student.email,data);

  renderDashboard();
  renderHome();
  showPage("dashboard");
}

function completeLesson(courseId, lessonIndex) {
  const student = getActiveStudent();

  if (!student) {
    showPage("login");
    return;
  }

  const data = getStudentData(student.email);

  if (!data.enrolled.includes(courseId)) return;

  if (!data.completed[courseId]) {
    data.completed[courseId] = [];
  }

  if (!data.completed[courseId].includes(lessonIndex)) {
    data.completed[courseId].push(lessonIndex);
    saveStudentData(student.email,data);
  }

  renderCourseDetails();
  renderDashboard();
}

function renderDashboard() {
  const student = getActiveStudent();
  if (!student) return;

  const data = getStudentData(student.email);
  const enrolledCourses = courses.filter(course =>
    data.enrolled.includes(course.id)
  );

  let totalLessons = enrolledCourses.reduce(
    (sum,course) => sum + course.lessons.length,0
  );

  let completedLessons = enrolledCourses.reduce(
    (sum,course) => sum + (data.completed[course.id] || []).length,0
  );

  const completedCourses = enrolledCourses.filter(course =>
    (data.completed[course.id] || []).length === course.lessons.length
  );

  const percentage = totalLessons
    ? Math.round(completedLessons / totalLessons * 100)
    : 0;

  document.getElementById("profileName").textContent = student.name;
  document.getElementById("profileEmail").textContent = student.email;
  document.getElementById("profileAvatar").textContent =
    student.name.charAt(0).toUpperCase();

  document.getElementById("enrolledCount").textContent = enrolledCourses.length;
  document.getElementById("completedCount").textContent = completedCourses.length;
  document.getElementById("lessonCount").textContent = completedLessons;
  document.getElementById("progressPercent").textContent = percentage + "%";

  const enrolledContainer = document.getElementById("enrolledCourses");

  if (!enrolledCourses.length) {
    enrolledContainer.innerHTML = `
      <div class="empty-state">
        <h3>No courses enrolled yet</h3>
        <p>Explore courses and enroll in your first course.</p>
        <button class="btn primary" onclick="showPage('explore')">Explore Courses</button>
      </div>
    `;
  } else {
    enrolledContainer.innerHTML = enrolledCourses.map(course => {
      const done = (data.completed[course.id] || []).length;
      const percent = Math.round(done / course.lessons.length * 100);

      return `
        <div class="card">
          <div class="course-icon">${course.icon}</div>
          <h3>${course.name}</h3>
          <p>${course.description}</p>
          <div class="progress"><div style="width:${percent}%"></div></div>
          <p class="small">${done} of ${course.lessons.length} lessons completed • ${percent}%</p>
          <button class="btn secondary full mt" onclick="openCourse('${course.id}')">
            Continue Learning
          </button>
        </div>
      `;
    }).join("");
  }

  renderAchievements(enrolledCourses,completedCourses,completedLessons);
  renderCertificates(completedCourses);
}

function renderAchievements(enrolled,completed,lessons) {
  const achievements = [
    {
      icon:"🌱",
      title:"First Course Enrolled",
      description:"You started your learning journey.",
      unlocked:enrolled.length >= 1
    },
    {
      icon:"📚",
      title:"Course Explorer",
      description:"You enrolled in three courses.",
      unlocked:enrolled.length >= 3
    },
    {
      icon:"⭐",
      title:"Consistent Learner",
      description:"You completed five lessons.",
      unlocked:lessons >= 5
    },
    {
      icon:"🏆",
      title:"Course Graduate",
      description:"You completed your first course.",
      unlocked:completed.length >= 1
    }
  ];

  document.getElementById("achievements").innerHTML =
    achievements.map(item => `
      <div class="card achievement">
        <div class="achievement-icon">${item.icon}</div>
        <div>
          <h3>${item.title} ${item.unlocked ? "✓" : "🔒"}</h3>
          <p class="small">${item.description}</p>
          <span class="tag">${item.unlocked ? "Unlocked" : "Locked"}</span>
        </div>
      </div>
    `).join("");
}

function renderCertificates(completedCourses) {
  const container = document.getElementById("certificates");

  if (!completedCourses.length) {
    container.innerHTML = `
      <div class="empty-state">
        <h3>Certificates will appear here</h3>
        <p>Complete all lessons in a course to unlock its certificate.</p>
      </div>
    `;
    return;
  }

  container.innerHTML = completedCourses.map(course => `
    <div class="card">
      <h3>🎓 ${course.name}</h3>
      <p class="small">Course completion certificate unlocked.</p>
      <button class="btn secondary full mt" onclick="viewCertificate('${course.id}')">
        View Certificate
      </button>
    </div>
  `).join("");
}

function viewCertificate(courseId) {
  const student = getActiveStudent();
  const course = courses.find(item => item.id === courseId);
  if (!student || !course) return;

  const data = getStudentData(student.email);
  const completed = data.completed[courseId] || [];

  if (completed.length !== course.lessons.length) {
    alert("Complete all course lessons first.");
    return;
  }

  const certificateWindow = window.open("", "_blank");
  if (!certificateWindow) {
    alert("Please allow pop-ups to view your certificate.");
    return;
  }

  certificateWindow.document.write(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>CodeLearn Certificate</title>
      <style>
        body{font-family:Arial,sans-serif;background:#f1f5f9;padding:30px;text-align:center;color:#07172F}
        .certificate{max-width:700px;margin:30px auto;background:white;border:8px double #087FAE;padding:55px 25px}
        h1{color:#087FAE;font-size:38px}
        h2{font-size:27px;margin:20px}
        p{line-height:1.8}
        button{padding:12px 20px;background:#087FAE;color:white;border:0;border-radius:8px;cursor:pointer}
        @media print{button{display:none}body{background:white}}
      </style>
    </head>
    <body>
      <div class="certificate">
        <h1>CodeLearn.</h1>
        <h2>Certificate of Completion</h2>
        <p>This certificate is presented to</p>
        <h2>${escapeHTML(student.name)}</h2>
        <p>for successfully completing the course</p>
        <h2>${escapeHTML(course.name)}</h2>
        <p>CodeLearn Learning Platform • 2026</p>
        <button onclick="window.print()">Print Certificate</button>
      </div>
    </body>
    </html>
  `);
  certificateWindow.document.close();
}

function renderCategories() {
  const categories = [
    {name:"Web Development",icon:"🌐",description:"Learn to create modern websites."},
    {name:"Programming",icon:"💻",description:"Build logical and coding skills."},
    {name:"JavaScript",icon:"⚡",description:"Learn interactive web programming."},
    {name:"Frontend",icon:"🎨",description:"Design and build user interfaces."}
  ];

  document.getElementById("categoryCards").innerHTML =
    categories.map(category => `
      <div class="card">
        <div class="course-icon">${category.icon}</div>
        <h3>${category.name}</h3>
        <p>${category.description}</p>
        <button class="text-btn mt" onclick="filterCategory('${category.name}')">
          Explore Category →
        </button>
      </div>
    `).join("");
}

function filterCategory(category) {
  showPage("explore");
  document.getElementById("courseSearch").value = category;
  renderCourses();
}

function registerStudent(event) {
  event.preventDefault();

  const name = document.getElementById("signupName").value.trim();
  const email = document.getElementById("signupEmail").value.trim().toLowerCase();
  const password = document.getElementById("signupPassword").value;
  const confirm = document.getElementById("confirmPassword").value;

  if (password.length < 6) {
    showNotice("signupNotice","Password must contain at least 6 characters.",true);
    return;
  }

  if (password !== confirm) {
    showNotice("signupNotice","Passwords do not match. Please try again.",true);
    return;
  }

  const users = getUsers();

  if (users.some(user => user.email === email)) {
    showNotice("signupNotice","This email is already registered. Please log in.",true);
    return;
  }

  users.push({name,email});
  saveStorage(KEYS.users,users);

  currentUser = email;
  localStorage.setItem(KEYS.active,email);

  event.target.reset();

  if (pendingCourse) {
    const courseId = pendingCourse;
    pendingCourse = "";
    selectedCourse = courseId;
    enrollCourse();
  } else {
    showPage("dashboard");
  }
}

function loginStudent(event) {
  event.preventDefault();

  const email = document.getElementById("loginEmail").value.trim().toLowerCase();
  const users = getUsers();
  const student = users.find(user => user.email === email);

  if (!student) {
    showNotice("loginNotice","Account not found. Please create an account first.",true);
    return;
  }

  /*
    This prototype checks the registered email only.
    It does not securely verify or store passwords.
    Secure authentication requires a backend.
  */

  currentUser = email;
  localStorage.setItem(KEYS.active,email);

  event.target.reset();

  if (pendingCourse) {
    const courseId = pendingCourse;
    pendingCourse = "";
    selectedCourse = courseId;
    enrollCourse();
  } else {
    showPage("dashboard");
  }
}

function logoutStudent() {
  currentUser = "";
  localStorage.removeItem(KEYS.active);
  pendingCourse = "";
  showPage("home");
}

function sendContact(event) {
  event.preventDefault();

  const messages = readStorage(KEYS.messages,[]);
  messages.push({
    name:document.getElementById("contactName").value.trim(),
    email:document.getElementById("contactEmail").value.trim(),
    subject:document.getElementById("contactSubject").value.trim(),
    message:document.getElementById("contactMessage").value.trim(),
    date:new Date().toLocaleString()
  });

  saveStorage(KEYS.messages,messages);
  event.target.reset();

  showNotice("contactNotice","Thank you! Your message has been saved in this browser.");
}

document.getElementById("signupForm").addEventListener("submit",registerStudent);
document.getElementById("loginForm").addEventListener("submit",loginStudent);
document.getElementById("contactForm").addEventListener("submit",sendContact);
document.getElementById("courseSearch").addEventListener("input",renderCourses);

renderHome();
renderCourses();
renderCategories();

if (getActiveStudent()) {
  renderDashboard();
}

showPage("home");
