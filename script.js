// Sample jobs data
let jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "Tech Solutions",
        location: "New York, NY",
        salary: "$70,000 - $90,000",
        description: "Develop and maintain web applications using HTML, CSS, JS."
    },
    {
        id: 2,
        title: "Backend Developer",
        company: "Innovate Labs",
        location: "San Francisco, CA",
        salary: "$80,000 - $110,000",
        description: "Build APIs and manage databases for web applications."
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "Creative Minds",
        location: "Remote",
        salary: "$60,000 - $85,000",
        description: "Design intuitive user interfaces and improve user experience."
    }
];

const jobListEl = document.getElementById('jobList');
const featuredJobsEl = document.getElementById('featuredJobs');
const searchInput = document.getElementById('searchInput');

function renderJobs(listEl, jobArray){
    listEl.innerHTML = '';
    jobArray.forEach(job => {
        const div = document.createElement('div');
        div.className = 'job-item';
        div.innerHTML = `
            <h3>${job.title}</h3>
            <p><strong>Company:</strong> ${job.company}</p>
            <p><strong>Location:</strong> ${job.location}</p>
            <button class="btn" onclick="viewJob(${job.id})">View Details</button>
        `;
        listEl.appendChild(div);
    });
}

// Initial render
renderJobs(jobListEl, jobs);
renderJobs(featuredJobsEl, jobs.slice(0,2)); // Featured first 2

// Search function
function searchJobs(){
    const query = searchInput.value.toLowerCase();
    const filtered = jobs.filter(j => j.title.toLowerCase().includes(query) || j.company.toLowerCase().includes(query));
    renderJobs(jobListEl, filtered);
}

// View job details
function viewJob(id){
    const job = jobs.find(j => j.id === id);
    document.getElementById('jobTitle').innerText = job.title;
    document.getElementById('jobCompany').innerText = job.company;
    document.getElementById('jobLocation').innerText = job.location;
    document.getElementById('jobSalary').innerText = job.salary;
    document.getElementById('jobDescription').innerText = job.description;

    document.getElementById('jobs').style.display = 'none';
    document.getElementById('home').style.display = 'none';
    document.getElementById('jobDetail').style.display = 'block';
}

function backToJobs(){
    document.getElementById('jobDetail').style.display = 'none';
    document.getElementById('home').style.display = 'block';
    document.getElementById('jobs').style.display = 'block';
}

// Apply job
function applyJob(){
    document.getElementById('jobDetail').style.display = 'none';
    document.getElementById('jobApplication').style.display = 'block';
}

// Submit application
document.getElementById('applicationForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Application submitted successfully!');
    document.getElementById('jobApplication').style.display = 'none';
    document.getElementById('home').style.display = 'block';
});

// Login/Register form (mock)
document.getElementById('authForm').addEventListener('submit', function(e){
    e.preventDefault();
    alert('Logged in successfully!');
    document.getElementById('login').style.display = 'none';
    document.getElementById('dashboard').style.display = 'block';
});

// Logout
function logout(){
    alert('Logged out!');
    document.getElementById('dashboard').style.display = 'none';
    document.getElementById('login').style.display = 'block';
}
