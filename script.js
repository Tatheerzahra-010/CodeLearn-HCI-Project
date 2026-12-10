
const pageContent=document.getElementById("pageContent");

const courses=[
 {title:"Web Development",icon:"🌐",level:"Beginner",description:"Learn HTML, CSS and JavaScript from scratch."},
 {title:"Python Programming",icon:"🐍",level:"Beginner",description:"Build your programming foundation with Python."},
 {title:"React Development",icon:"⚛️",level:"Intermediate",description:"Create modern and interactive web applications."},
 {title:"C++ Programming",icon:"💻",level:"Beginner",description:"Understand programming logic and problem solving."},
 {title:"JavaScript Advanced",icon:"✨",level:"Intermediate",description:"Learn modern JavaScript and build dynamic websites."},
 {title:"UI/UX for Developers",icon:"🎨",level:"Beginner",description:"Create user-friendly and accessible interfaces."}
];

const features=[
 {icon:"🎯",title:"Structured Learning",description:"Follow organized learning paths from beginner to advanced."},
 {icon:"💻",title:"Practical Projects",description:"Practice your skills with real-world programming projects."},
 {icon:"🏆",title:"Track Progress",description:"Monitor your learning journey and celebrate achievements."}
];

function cards(){
 return courses.map((c,i)=>`
 <article class="course-card">
  <div class="course-icon">${c.icon}</div>
  <span class="level">${c.level}</span>
  <h3>${c.title}</h3>
  <p>${c.description}</p>
  <button class="primary-btn" data-course="${i}">View Course</button>
 </article>`).join("");
}

function home(){
 return `
 <section class="hero">
  <div>
   <div class="eyebrow">LEARN • PRACTICE • GROW</div>
   <h1>Turn Your Ideas Into <span>Digital Skills.</span></h1>
   <p>Learn programming with expert-led courses, practical projects and a learning path designed to help you grow your skills.</p>
   <div class="hero-actions">
    <button class="primary-btn" data-page="explore-courses">Explore Courses</button>
    <button class="secondary-btn" data-page="signup">Start Learning</button>
   </div>
   <div class="stats">
    <div class="stat"><strong>20+</strong><span>Expert Courses</span></div>
    <div class="stat"><strong>5K+</strong><span>Active Learners</span></div>
    <div class="stat"><strong>95%</strong><span>Success Rate</span></div>
   </div>
  </div>
  <div class="code-window">
   <div class="code-top"><i class="dot"></i><i class="dot"></i><i class="dot"></i></div>
   <small>hello_world.js</small>
   <pre><span class="code-blue">const</span> learner = {
 name: <span class="code-green">"Future Developer"</span>,
 skills: [<span class="code-green">"HTML"</span>, <span class="code-green">"CSS"</span>, <span class="code-green">"JS"</span>]
};

<span class="code-blue">function</span> startLearning() {
 console.log(<span class="code-green">"Hello, World!"</span>);
 console.log(<span class="code-green">"Your journey starts now."</span>);
}
startLearning();</pre>
  </div>
 </section>
 <section class="section white">
  <div class="section-heading"><h2>Technologies You'll Learn</h2><p>Build practical skills using popular programming technologies.</p></div>
  <div class="tech-list"><div>HTML5</div><div>CSS3</div><div>JavaScript</div><div>Python</div><div>React</div></div>
 </section>
 <section class="section">
  <div class="section-heading"><h2>Popular Courses</h2><p>Start learning with our popular programming courses.</p></div>
  <div class="card-grid">${courses.slice(0,3).map((c,i)=>`
   <article class="course-card"><div class="course-icon">${c.icon}</div><span class="level">${c.level}</span><h3>${c.title}</h3><p>${c.description}</p><button class="primary-btn" data-course="${i}">View Course</button></article>`).join("")}</div>
 </section>
 <section class="section white">
  <div class="section-heading"><h2>Why Choose CodeLearn?</h2><p>Everything you need to become a confident developer.</p></div>
  <div class="feature-grid">${features.map(f=>`<article class="feature-card"><div class="course-icon">${f.icon}</div><h3>${f.title}</h3><p>${f.description}</p></article>`).join("")}</div>
 </section>`;
}

function login(signup=false){
 return `<section class="page-banner"><h1>${signup?"Create Your Account":"Student Login"}</h1><p>${signup?"Join CodeLearn and start your learning journey.":"Login to access your student dashboard."}</p></section>
 <form class="form-card" id="authForm">
  <h2>${signup?"Student Sign Up":"Student Login"}</h2>
  <p>Enter your account details to continue.</p>
  ${signup?`<div class="field"><label>Full Name</label><input name="fullName" required placeholder="Enter your full name"></div>`:""}
  <div class="field"><label>Email Address</label><input name="email" type="email" required placeholder="student@example.com"></div>
  <div class="field"><label>Password</label><input name="password" type="password" required minlength="6" placeholder="Enter password"></div>
  ${signup?`<div class="field"><label>Confirm Password</label><input name="confirmPassword" type="password" required minlength="6" placeholder="Confirm password"></div>`:`<div class="field"><label><input name="remember" type="checkbox" style="width:auto"> Remember me</label></div>`}
  <button class="primary-btn" type="submit">${signup?"Create Student Account":"Login to Student Dashboard"}</button>
  <div class="form-note">${signup?"Already have an account?":"Don't have an account?"} <a class="text-link" href="#${signup?"login":"signup"}">${signup?"Log In":"Sign Up"}</a></div>
 </form>`;
}

function dashboard(){
 const name=sessionStorage.getItem("studentName")||"Student";
 return `<section class="dashboard">
  <aside class="sidebar">
   <h3>CodeLearn.</h3>
   <button class="active" data-page="dashboard">Dashboard</button>
   <button data-page="explore-courses">Explore Courses</button>
   <button data-page="categories">Categories</button>
   <button data-page="about">Learning Resources</button>
   <button data-page="home">Log Out</button>
  </aside>
  <div class="dash-main">
   <h1>Welcome, ${escapeHTML(name)}!</h1>
   <p class="muted">Welcome to your student learning dashboard. Continue your learning journey.</p>
   <div class="dash-stats">
    <div class="dash-stat"><strong>03</strong>Enrolled Courses</div>
    <div class="dash-stat"><strong>12</strong>Lessons Completed</div>
    <div class="dash-stat"><strong>75%</strong>Learning Progress</div>
   </div>
   <div class="lesson-list">
    <h2>My Learning</h2>
    ${courses.slice(0,3).map((c,i)=>`<div class="lesson-row"><div><strong>${c.icon} ${c.title}</strong><p class="muted">Continue your course</p></div><button class="secondary-btn" data-course="${i}">Continue Learning</button></div>`).join("")}
   </div>
  </div>
 </section>`;
}

function escapeHTML(value){
 return String(value).replace(/[&<>"']/g,ch=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}

function courseDetails(){
 const c=courses[Number(sessionStorage.getItem("selectedCourse")||0)]||courses[0];
 return `<section class="page-banner"><h1>${c.title}</h1><p>${c.description}</p></section>
 <section class="content">
  <article class="info-card">
   <div class="course-icon">${c.icon}</div><span class="level">${c.level}</span>
   <h2>Course Overview</h2><p class="muted">${c.description} Learn important concepts through guided lessons and practical examples.</p>
   <br><h3>What You'll Learn</h3>
   <ul><li>Understand the fundamentals</li><li>Practice with guided examples</li><li>Build a practical project</li><li>Improve problem-solving skills</li></ul>
   <br><button class="primary-btn" data-page="signup">Enroll Now</button>
  </article>
  <br><h2>Course Lessons</h2>
  <div class="lesson-list">${["Introduction and Getting Started","Core Concepts","Practical Examples","Hands-on Project","Review and Assessment"].map((x,i)=>`<div class="lesson-row"><span>${i+1}. ${x}</span><span class="badge">Lesson ${i+1}</span></div>`).join("")}</div>
 </section>`;
}

function explore(){
 return `<section class="page-banner"><h1>Explore Courses</h1><p>Discover courses and build skills for your future.</p></section>
 <section class="content"><div class="card-grid">${cards()}</div></section>`;
}

function categories(){
 const items=[["🌐","Web Development","HTML, CSS and modern web technologies."],["🐍","Programming","Python, C++ and programming fundamentals."],["⚛️","Frontend Development","React and interactive user interfaces."],["🎨","UI/UX Design","User experience and interface design."],["🧠","Problem Solving","Logic building and coding practice."],["🚀","Career Skills","Projects and developer growth."]];
 return `<section class="page-banner"><h1>Course Categories</h1><p>Find a learning path that matches your interests.</p></section>
 <section class="content"><div class="card-grid">${items.map(x=>`<article class="course-card"><div class="course-icon">${x[0]}</div><h3>${x[1]}</h3><p>${x[2]}</p><button class="secondary-btn" data-page="explore-courses">Explore Courses</button></article>`).join("")}</div></section>`;
}

function about(){
 return `<section class="page-banner"><h1>About CodeLearn</h1><p>Making programming education accessible and practical.</p></section>
 <section class="content">
  <article class="info-card"><h2>Our Mission</h2><p class="muted">CodeLearn aims to empower learners with accessible programming education, structured learning paths and practical projects. We believe everyone should have the opportunity to develop digital skills.</p><br><h2>Our Vision</h2><p class="muted">Our vision is to create a supportive learning environment where beginners can grow into confident developers through consistent practice and meaningful learning experiences.</p></article>
  <br><div class="feature-grid">${features.map(f=>`<article class="feature-card"><div class="course-icon">${f.icon}</div><h3>${f.title}</h3><p>${f.description}</p></article>`).join("")}</div>
 </section>`;
}

function contact(){
 return `<section class="page-banner"><h1>Contact Us</h1><p>Have a question? We'd love to hear from you.</p></section>
 <form class="form-card" id="contactForm"><h2>Send Us a Message</h2>
  <div class="field"><label>Your Name</label><input required placeholder="Enter your name"></div>
  <div class="field"><label>Email Address</label><input type="email" required placeholder="Enter your email"></div>
  <div class="field"><label>Subject</label><input required placeholder="Message subject"></div>
  <div class="field"><label>Message</label><textarea required placeholder="Write your message..."></textarea></div>
  <button class="primary-btn">Send Message</button>
  <div id="contactMessage" class="notice" hidden></div>
 </form>`;
}

function faq(){
 const questions=[
 ["What is CodeLearn?","CodeLearn is an online learning platform focused on programming courses and practical digital skills."],
 ["Are courses suitable for beginners?","Yes. Beginner-friendly courses introduce concepts step by step."],
 ["How can I enroll in a course?","Explore courses, select a course and use the enrollment option."],
 ["Can I track my learning progress?","The student dashboard provides an overview of courses and learning progress."],
 ["Do I need programming experience?","No. You can start with beginner-level courses."],
 ["How can I contact support?","Use the Contact Us page to send a message."]
 ];
 return `<section class="page-banner"><h1>Frequently Asked Questions</h1><p>Find answers to common questions about CodeLearn.</p></section>
 <section class="content">${questions.map(q=>`<details class="faq-item"><summary>${q[0]}</summary><p>${q[1]}</p></details>`).join("")}</section>`;
}

function pricing(){
 const plans=[
  {name:"Free",price:"$0",items:["Access to free courses","Basic learning resources","Course exploration"]},
  {name:"Pro",price:"$19",items:["Beginner courses","Guided projects","Learning progress tracking","Extra learning resources"]},
  {name:"Premium",price:"$39",items:["All Pro features","Advanced learning paths","Project resources","Priority learning support"]}
 ];
 return `<section class="page-banner"><h1>Simple Pricing Plans</h1><p>Choose a learning plan that suits your goals.</p></section>
 <section class="content"><div class="pricing-grid">${plans.map((p,i)=>`<article class="price-card ${i===1?"featured":""}"><h3>${p.name}</h3><div class="price">${p.price}<small style="font-size:13px"> / month</small></div><ul>${p.items.map(x=>`<li>✓ ${x}</li>`).join("")}</ul><button class="primary-btn" data-page="signup">Get Started</button></article>`).join("")}</div><p class="form-note">Sample educational project pricing. No payment is processed.</p></section>`;
}

function render(){
 const page=location.hash.slice(1)||"home";
 const pages={
  home,login:()=>login(false),signup:()=>login(true),
  dashboard,"course-details":courseDetails,
  "explore-courses":explore,categories,about,contact,faq,pricing
 };
 pageContent.innerHTML=(pages[page]||home)();
 window.scrollTo(0,0);
}

function go(page){
 if(location.hash==="#"+page){render();}
 else{location.hash=page;}
}

document.addEventListener("click",e=>{
 const pageBtn=e.target.closest("[data-page]");
 if(pageBtn){go(pageBtn.dataset.page);return;}

 const courseBtn=e.target.closest("[data-course]");
 if(courseBtn){
  sessionStorage.setItem("selectedCourse",courseBtn.dataset.course);
  go("course-details");
 }
});

document.addEventListener("submit",e=>{
 if(e.target.id==="authForm"){
  e.preventDefault();
  const form=e.target;
  const isSignup=location.hash==="#signup";
  const data=new FormData(form);
  const password=data.get("password");

  if(isSignup && password!==data.get("confirmPassword")){
   alert("Passwords do not match. Please try again.");
   return;
  }

  const email=data.get("email")||"";
  const name=isSignup?(data.get("fullName")||"Student"):(email.split("@")[0]||"Student");
  sessionStorage.setItem("studentName",name);
  go("dashboard");
 }

 if(e.target.id==="contactForm"){
  e.preventDefault();
  const msg=document.getElementById("contactMessage");
  msg.hidden=false;
  msg.textContent="Thank you for your message!";
  e.target.reset();
 }
});

window.addEventListener("hashchange",render);
render();
