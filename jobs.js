// TalentHub - Jobs Page JavaScript

// Sample job data
let jobs = [
    { id: 1, title: 'Senior Full Stack Developer', department: 'engineering', type: 'full-time', location: 'New York, NY', salary: '$120k - $160k', status: 'active', applications: 42, posted: '2024-11-15', description: 'We are looking for an experienced Full Stack Developer...', requirements: ['5+ years experience', 'React & Node.js', 'AWS knowledge'] },
    { id: 2, title: 'Product Manager', department: 'product', type: 'full-time', location: 'San Francisco, CA', salary: '$130k - $170k', status: 'active', applications: 38, posted: '2024-11-14', description: 'Join our product team to drive innovation...', requirements: ['3+ years PM experience', 'Agile methodology', 'Data-driven'] },
    { id: 3, title: 'UX/UI Designer', department: 'design', type: 'full-time', location: 'Remote', salary: '$90k - $120k', status: 'active', applications: 56, posted: '2024-11-13', description: 'Create beautiful and intuitive user experiences...', requirements: ['Figma expert', 'Portfolio required', 'User research'] },
    { id: 4, title: 'Data Analyst', department: 'engineering', type: 'full-time', location: 'Austin, TX', salary: '$80k - $110k', status: 'active', applications: 29, posted: '2024-11-12', description: 'Analyze data to drive business decisions...', requirements: ['SQL & Python', 'Tableau/PowerBI', 'Statistics'] },
    { id: 5, title: 'DevOps Engineer', department: 'engineering', type: 'full-time', location: 'Seattle, WA', salary: '$110k - $150k', status: 'active', applications: 31, posted: '2024-11-11', description: 'Build and maintain our infrastructure...', requirements: ['Kubernetes', 'CI/CD pipelines', 'AWS/GCP'] },
    { id: 6, title: 'Marketing Manager', department: 'marketing', type: 'full-time', location: 'Boston, MA', salary: '$95k - $130k', status: 'draft', applications: 0, posted: '2024-11-10', description: 'Lead our marketing initiatives...', requirements: ['5+ years marketing', 'Digital marketing', 'Team leadership'] },
    { id: 7, title: 'Frontend Developer', department: 'engineering', type: 'contract', location: 'Remote', salary: '$70 - $90/hr', status: 'active', applications: 48, posted: '2024-11-09', description: 'Build responsive web applications...', requirements: ['React/Vue', 'TypeScript', '3+ years experience'] },
    { id: 8, title: 'Sales Representative', department: 'marketing', type: 'full-time', location: 'Chicago, IL', salary: '$60k - $80k + commission', status: 'active', applications: 22, posted: '2024-11-08', description: 'Drive sales and build relationships...', requirements: ['Sales experience', 'CRM knowledge', 'Self-motivated'] },
    { id: 9, title: 'QA Engineer', department: 'engineering', type: 'full-time', location: 'Denver, CO', salary: '$85k - $115k', status: 'closed', applications: 67, posted: '2024-10-28', description: 'Ensure quality across our products...', requirements: ['Test automation', 'Selenium/Cypress', 'Agile'] },
    { id: 10, title: 'Content Writer', department: 'marketing', type: 'part-time', location: 'Remote', salary: '$40k - $55k', status: 'draft', applications: 0, posted: '2024-11-07', description: 'Create engaging content...', requirements: ['Writing portfolio', 'SEO knowledge', 'Tech background'] },
    { id: 11, title: 'Mobile Developer', department: 'engineering', type: 'full-time', location: 'Los Angeles, CA', salary: '$100k - $140k', status: 'active', applications: 35, posted: '2024-11-06', description: 'Build native mobile applications...', requirements: ['React Native/Flutter', 'iOS & Android', '4+ years'] },
    { id: 12, title: 'HR Coordinator', department: 'product', type: 'full-time', location: 'Miami, FL', salary: '$55k - $75k', status: 'closed', applications: 41, posted: '2024-10-25', description: 'Support our HR operations...', requirements: ['HR experience', 'HRIS systems', 'Communication skills'] }
];

let filteredJobs = [...jobs];
let currentPage = 1;
const itemsPerPage = 6;
let currentStatus = 'all';

document.addEventListener('DOMContentLoaded', function () {
    initializeFilters();
    initializeSearch();
    initializeButtons();
    renderJobs();
    updateStats();
});

function initializeFilters() {
    // Tab filters
    const filterTabs = document.querySelectorAll('.filter-tab');
    filterTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            filterTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentStatus = this.dataset.status;
            applyFilters();
        });
    });

    // Dropdown filters
    const filters = ['departmentFilter', 'typeFilter', 'sortFilter'];
    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function initializeSearch() {
    const searchInput = document.getElementById('globalSearch');
    let searchTimeout;

    if (searchInput) {
        searchInput.addEventListener('input', function () {
            clearTimeout(searchTimeout);
            searchTimeout = setTimeout(() => {
                applyFilters();
            }, 300);
        });
    }
}

function initializeButtons() {
    document.getElementById('createJobBtn')?.addEventListener('click', showCreateJobDialog);
    document.getElementById('prevPage')?.addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage')?.addEventListener('click', () => changePage(1));
}

function applyFilters() {
    const searchTerm = document.getElementById('globalSearch')?.value.toLowerCase() || '';
    const department = document.getElementById('departmentFilter')?.value || 'all';
    const type = document.getElementById('typeFilter')?.value || 'all';
    const sort = document.getElementById('sortFilter')?.value || 'recent';

    filteredJobs = jobs.filter(job => {
        const matchesSearch = !searchTerm ||
            job.title.toLowerCase().includes(searchTerm) ||
            job.description.toLowerCase().includes(searchTerm) ||
            job.location.toLowerCase().includes(searchTerm);

        const matchesStatus = currentStatus === 'all' || job.status === currentStatus;
        const matchesDepartment = department === 'all' || job.department === department;
        const matchesType = type === 'all' || job.type === type;

        return matchesSearch && matchesStatus && matchesDepartment && matchesType;
    });

    // Apply sorting
    if (sort === 'title') {
        filteredJobs.sort((a, b) => a.title.localeCompare(b.title));
    } else if (sort === 'applications') {
        filteredJobs.sort((a, b) => b.applications - a.applications);
    } else {
        filteredJobs.sort((a, b) => new Date(b.posted) - new Date(a.posted));
    }

    currentPage = 1;
    renderJobs();
    showNotification(`Found ${filteredJobs.length} jobs`, 'info');
}

function renderJobs() {
    const container = document.getElementById('jobsContainer');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageJobs = filteredJobs.slice(startIndex, endIndex);

    if (pageJobs.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <rect x="15" y="20" width="50" height="45" rx="4" stroke="var(--border-color)" stroke-width="3"/>
                    <path d="M30 20V15C30 12 32 10 35 10H45C48 10 50 12 50 15V20" stroke="var(--text-muted)" stroke-width="3"/>
                    <path d="M25 35H55M25 45H55" stroke="var(--text-muted)" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <h3>No jobs found</h3>
                <p>Try adjusting your filters or create a new job posting</p>
                <button class="btn-primary" onclick="showCreateJobDialog()">Create Job</button>
            </div>
        `;
        return;
    }

    container.innerHTML = pageJobs.map(job => renderJobCard(job)).join('');
    updatePagination();
}

function renderJobCard(job) {
    const statusColors = {
        active: '#43e97b',
        draft: '#fbbf24',
        closed: '#ef4444'
    };

    return `
        <div class="job-card" data-id="${job.id}">
            <div class="job-card-header">
                <div class="job-main-info">
                    <h3 class="job-title" onclick="viewJobDetails(${job.id})">${job.title}</h3>
                    <div class="job-meta-row">
                        <span class="job-meta-item">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <rect x="2" y="3" width="10" height="9" rx="1" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M5 1V4M9 1V4M2 6H12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            ${formatDepartment(job.department)}
                        </span>
                        <span class="job-meta-item">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <path d="M7 1C4.5 1 2.5 2.5 2.5 4.5C2.5 7 7 13 7 13C7 13 11.5 7 11.5 4.5C11.5 2.5 9.5 1 7 1Z" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="7" cy="4.5" r="1.5" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                            ${job.location}
                        </span>
                        <span class="job-meta-item">
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                                <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M7 3.5V7L9.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                            </svg>
                            ${formatJobType(job.type)}
                        </span>
                    </div>
                </div>
                <div class="job-status-badge" style="background: ${statusColors[job.status]}20; color: ${statusColors[job.status]};">
                    ${formatStatus(job.status)}
                </div>
            </div>

            <p class="job-description">${job.description}</p>

            <div class="job-requirements">
                ${job.requirements.slice(0, 3).map(req => `<span class="requirement-tag">${req}</span>`).join('')}
            </div>

            <div class="job-card-footer">
                <div class="job-footer-left">
                    <div class="job-salary">${job.salary}</div>
                    <div class="job-applications">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11 14V12.6667C11 11.1939 9.65685 10 8 10H4C2.34315 10 1 11.1939 1 12.6667V14" stroke="currentColor" stroke-width="1.5"/>
                            <circle cx="6" cy="4" r="3" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M15 14V12.6667C15 11.5743 14.2165 10.6611 13.1667 10.3333M11 1.33333C12.0497 1.66111 12.8333 2.57428 12.8333 3.66667C12.8333 4.75905 12.0497 5.67222 11 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${job.applications} applicants
                    </div>
                    <div class="job-posted">Posted ${formatDate(job.posted)}</div>
                </div>

                <div class="job-actions">
                    <button class="btn-action-secondary" onclick="editJob(${job.id})" title="Edit">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11 2L14 5L5 14H2V11L11 2Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        Edit
                    </button>
                    <button class="btn-action-secondary" onclick="viewApplicants(${job.id})" title="View Applicants">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M11 14V12.6667C11 11.1939 9.65685 10 8 10H4C2.34315 10 1 11.1939 1 12.6667V14" stroke="currentColor" stroke-width="1.5"/>
                            <circle cx="6" cy="4" r="3" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        Applicants
                    </button>
                    ${job.status === 'active' ? `
                        <button class="btn-action-primary" onclick="shareJob(${job.id})" title="Share">
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                                <circle cx="4" cy="8" r="2" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="12" cy="4" r="2" stroke="currentColor" stroke-width="1.5"/>
                                <circle cx="12" cy="12" r="2" stroke="currentColor" stroke-width="1.5"/>
                                <path d="M6 7L10 5M6 9L10 11" stroke="currentColor" stroke-width="1.5"/>
                            </svg>
                            Share
                        </button>
                    ` : ''}
                </div>
            </div>
        </div>
    `;
}

function formatDepartment(dept) {
    const deptMap = {
        engineering: 'Engineering',
        product: 'Product',
        design: 'Design',
        marketing: 'Marketing'
    };
    return deptMap[dept] || dept;
}

function formatJobType(type) {
    const typeMap = {
        'full-time': 'Full-time',
        'part-time': 'Part-time',
        'contract': 'Contract',
        'remote': 'Remote'
    };
    return typeMap[type] || type;
}

function formatStatus(status) {
    const statusMap = {
        active: 'Active',
        draft: 'Draft',
        closed: 'Closed'
    };
    return statusMap[status] || status;
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    const diffTime = Math.abs(today - date);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    if (diffDays === 0) return 'Today';
    if (diffDays === 1) return 'Yesterday';
    if (diffDays < 7) return `${diffDays} days ago`;
    if (diffDays < 30) return `${Math.floor(diffDays / 7)} weeks ago`;
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}

function updatePagination() {
    const totalPages = Math.ceil(filteredJobs.length / itemsPerPage);
    document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages || totalPages === 0;
}

function changePage(direction) {
    currentPage += direction;
    renderJobs();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStats() {
    const stats = {
        active: jobs.filter(j => j.status === 'active').length,
        totalApplications: jobs.reduce((sum, j) => sum + j.applications, 0),
        filled: jobs.filter(j => j.status === 'closed').length
    };

    document.querySelector('.job-stat-card:nth-child(1) .stat-value').textContent = stats.active;
    document.querySelector('.job-stat-card:nth-child(2) .stat-value').textContent = stats.totalApplications;
    document.querySelector('.job-stat-card:nth-child(3) .stat-value').textContent = stats.filled;

    // Update tab counts
    document.querySelector('[data-status="all"]').textContent = `All Jobs (${jobs.length})`;
    document.querySelector('[data-status="active"]').textContent = `Active (${stats.active})`;
    document.querySelector('[data-status="draft"]').textContent = `Draft (${jobs.filter(j => j.status === 'draft').length})`;
    document.querySelector('[data-status="closed"]').textContent = `Closed (${stats.filled})`;
}

// CRUD Operations
function showCreateJobDialog() {
    const dialog = createDialog('Create New Job', `
        <form id="jobForm" class="job-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title *</label>
                    <input type="text" name="title" required placeholder="e.g., Senior Developer" class="form-input">
                </div>
                <div class="form-group">
                    <label>Department *</label>
                    <select name="department" required class="form-select">
                        <option value="">Select department</option>
                        <option value="engineering">Engineering</option>
                        <option value="product">Product</option>
                        <option value="design">Design</option>
                        <option value="marketing">Marketing</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Job Type *</label>
                    <select name="type" required class="form-select">
                        <option value="full-time">Full-time</option>
                        <option value="part-time">Part-time</option>
                        <option value="contract">Contract</option>
                        <option value="remote">Remote</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Location *</label>
                    <input type="text" name="location" required placeholder="e.g., New York, NY" class="form-input">
                </div>
            </div>
            <div class="form-group">
                <label>Salary Range *</label>
                <input type="text" name="salary" required placeholder="e.g., $100k - $140k" class="form-input">
            </div>
            <div class="form-group">
                <label>Job Description *</label>
                <textarea name="description" required rows="4" placeholder="Describe the role..." class="form-textarea"></textarea>
            </div>
            <div class="form-group">
                <label>Requirements (comma separated)</label>
                <input type="text" name="requirements" placeholder="e.g., 5+ years experience, React, Node.js" class="form-input">
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status" class="form-select">
                    <option value="draft">Draft</option>
                    <option value="active">Active</option>
                </select>
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-secondary dialog-cancel">Cancel</button>
                <button type="submit" class="btn-primary">Create Job</button>
            </div>
        </form>
    `);

    document.getElementById('jobForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        const newJob = {
            id: jobs.length + 1,
            title: formData.get('title'),
            department: formData.get('department'),
            type: formData.get('type'),
            location: formData.get('location'),
            salary: formData.get('salary'),
            status: formData.get('status'),
            applications: 0,
            posted: new Date().toISOString().split('T')[0],
            description: formData.get('description'),
            requirements: formData.get('requirements').split(',').map(r => r.trim()).filter(r => r)
        };

        jobs.unshift(newJob);
        filteredJobs = [...jobs];
        renderJobs();
        updateStats();
        dialog.remove();
        showNotification('Job created successfully', 'success');
    });
}

function editJob(id) {
    const job = jobs.find(j => j.id === id);
    if (!job) return;

    const dialog = createDialog('Edit Job', `
        <form id="editJobForm" class="job-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Job Title *</label>
                    <input type="text" name="title" required value="${job.title}" class="form-input">
                </div>
                <div class="form-group">
                    <label>Department *</label>
                    <select name="department" required class="form-select">
                        <option value="engineering" ${job.department === 'engineering' ? 'selected' : ''}>Engineering</option>
                        <option value="product" ${job.department === 'product' ? 'selected' : ''}>Product</option>
                        <option value="design" ${job.department === 'design' ? 'selected' : ''}>Design</option>
                        <option value="marketing" ${job.department === 'marketing' ? 'selected' : ''}>Marketing</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Job Type *</label>
                    <select name="type" required class="form-select">
                        <option value="full-time" ${job.type === 'full-time' ? 'selected' : ''}>Full-time</option>
                        <option value="part-time" ${job.type === 'part-time' ? 'selected' : ''}>Part-time</option>
                        <option value="contract" ${job.type === 'contract' ? 'selected' : ''}>Contract</option>
                        <option value="remote" ${job.type === 'remote' ? 'selected' : ''}>Remote</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Location *</label>
                    <input type="text" name="location" required value="${job.location}" class="form-input">
                </div>
            </div>
            <div class="form-group">
                <label>Salary Range *</label>
                <input type="text" name="salary" required value="${job.salary}" class="form-input">
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status" class="form-select">
                    <option value="draft" ${job.status === 'draft' ? 'selected' : ''}>Draft</option>
                    <option value="active" ${job.status === 'active' ? 'selected' : ''}>Active</option>
                    <option value="closed" ${job.status === 'closed' ? 'selected' : ''}>Closed</option>
                </select>
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-secondary dialog-cancel">Cancel</button>
                <button type="submit" class="btn-primary">Save Changes</button>
            </div>
        </form>
    `);

    document.getElementById('editJobForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        job.title = formData.get('title');
        job.department = formData.get('department');
        job.type = formData.get('type');
        job.location = formData.get('location');
        job.salary = formData.get('salary');
        job.status = formData.get('status');

        filteredJobs = [...jobs];
        renderJobs();
        updateStats();
        dialog.remove();
        showNotification('Job updated successfully', 'success');
    });
}

function viewJobDetails(id) {
    const job = jobs.find(j => j.id === id);
    if (!job) return;

    const dialog = createDialog(job.title, `
        <div class="job-details">
            <div class="job-details-header">
                <div class="job-details-meta">
                    <span class="job-status-badge" style="background: ${job.status === 'active' ? '#43e97b' : '#fbbf24'}20; color: ${job.status === 'active' ? '#43e97b' : '#fbbf24'};">
                        ${formatStatus(job.status)}
                    </span>
                    <span>${formatDepartment(job.department)}</span>
                    <span>${job.location}</span>
                    <span>${formatJobType(job.type)}</span>
                </div>
                <div class="job-details-salary">${job.salary}</div>
            </div>

            <div class="job-details-section">
                <h4>Description</h4>
                <p>${job.description}</p>
            </div>

            <div class="job-details-section">
                <h4>Requirements</h4>
                <ul class="requirements-list">
                    ${job.requirements.map(req => `<li>${req}</li>`).join('')}
                </ul>
            </div>

            <div class="job-details-stats">
                <div class="detail-stat">
                    <span class="detail-stat-value">${job.applications}</span>
                    <span class="detail-stat-label">Applications</span>
                </div>
                <div class="detail-stat">
                    <span class="detail-stat-value">${formatDate(job.posted)}</span>
                    <span class="detail-stat-label">Posted</span>
                </div>
            </div>

            <div class="dialog-actions">
                <button class="btn-secondary dialog-cancel">Close</button>
                <button class="btn-primary" onclick="viewApplicants(${id})">View Applicants</button>
            </div>
        </div>
    `);
}

function viewApplicants(id) {
    const job = jobs.find(j => j.id === id);
    showNotification(`Viewing ${job.applications} applicants for ${job.title}`, 'info');
}

function shareJob(id) {
    const job = jobs.find(j => j.id === id);
    showNotification(`Share link copied for ${job.title}`, 'success');
}

function createDialog(title, content) {
    const overlay = document.createElement('div');
    overlay.className = 'dialog-overlay';
    overlay.innerHTML = `
        <div class="dialog-box">
            <div class="dialog-header">
                <h2>${title}</h2>
                <button class="dialog-close">×</button>
            </div>
            ${content}
        </div>
    `;

    document.body.appendChild(overlay);

    overlay.querySelector('.dialog-close').addEventListener('click', () => overlay.remove());
    overlay.querySelector('.dialog-cancel')?.addEventListener('click', () => overlay.remove());
    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) overlay.remove();
    });

    setTimeout(() => overlay.classList.add('active'), 10);

    return overlay;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// Add dynamic styles for jobs page
const style = document.createElement('style');
style.textContent = `
    .job-stats-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-bottom: 32px;
    }

    .job-stat-card {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 24px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
    }

    .job-stat-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .stat-icon {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .stat-value {
        font-size: 32px;
        font-weight: 800;
        color: #1a202c;
        line-height: 1;
        margin-bottom: 4px;
    }

    .stat-label {
        font-size: 14px;
        color: #718096;
        font-weight: 600;
    }

    .jobs-controls {
        background: white;
        border-radius: 16px;
        padding: 24px;
        margin-bottom: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .filter-tabs {
        display: flex;
        gap: 8px;
        margin-bottom: 20px;
        padding-bottom: 20px;
        border-bottom: 1px solid #e2e8f0;
    }

    .filter-tab {
        padding: 10px 20px;
        background: transparent;
        border: none;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        color: #4a5568;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .filter-tab:hover {
        background: #f5f7fa;
    }

    .filter-tab.active {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
    }

    .jobs-list {
        display: flex;
        flex-direction: column;
        gap: 20px;
        margin-bottom: 32px;
    }

    .job-card {
        background: white;
        border-radius: 16px;
        padding: 28px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
        border: 2px solid transparent;
    }

    .job-card:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
        border-color: #f093fb40;
    }

    .job-card-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .job-title {
        font-size: 22px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 8px;
        cursor: pointer;
        transition: color 0.3s ease;
    }

    .job-title:hover {
        color: #f5576c;
    }

    .job-meta-row {
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
    }

    .job-meta-item {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        color: #4a5568;
    }

    .job-status-badge {
        padding: 6px 16px;
        border-radius: 20px;
        font-size: 13px;
        font-weight: 700;
        text-transform: uppercase;
    }

    .job-description {
        font-size: 15px;
        color: #4a5568;
        line-height: 1.6;
        margin-bottom: 16px;
    }

    .job-requirements {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
        margin-bottom: 20px;
    }

    .requirement-tag {
        padding: 6px 14px;
        background: #f5f7fa;
        border-radius: 16px;
        font-size: 13px;
        font-weight: 600;
        color: #4a5568;
    }

    .job-card-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 20px;
        border-top: 1px solid #e2e8f0;
    }

    .job-footer-left {
        display: flex;
        gap: 24px;
        align-items: center;
    }

    .job-salary {
        font-size: 18px;
        font-weight: 800;
        color: #1a202c;
    }

    .job-applications {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        color: #4a5568;
        font-weight: 600;
    }

    .job-posted {
        font-size: 13px;
        color: #718096;
    }

    .job-actions {
        display: flex;
        gap: 10px;
    }

    .btn-action-secondary {
        padding: 10px 16px;
        background: #f5f7fa;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        color: #4a5568;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .btn-action-secondary:hover {
        background: #e2e8f0;
        color: #1a202c;
    }

    .btn-action-primary {
        padding: 10px 16px;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        border: none;
        border-radius: 8px;
        font-weight: 600;
        font-size: 14px;
        color: white;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .btn-action-primary:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(245, 87, 108, 0.3);
    }

    .job-form .form-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
        margin-bottom: 16px;
    }

    .form-textarea {
        width: 100%;
        padding: 12px 16px;
        background: #f5f7fa;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        font-family: inherit;
        font-size: 14px;
        color: #1a202c;
        resize: vertical;
        transition: all 0.3s ease;
    }

    .form-textarea:focus {
        outline: none;
        border-color: #f5576c;
        box-shadow: 0 0 0 3px rgba(245, 87, 108, 0.1);
    }

    .job-details {
        padding: 24px;
    }

    .job-details-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
        padding-bottom: 24px;
        border-bottom: 1px solid #e2e8f0;
    }

    .job-details-meta {
        display: flex;
        gap: 12px;
        flex-wrap: wrap;
        align-items: center;
    }

    .job-details-salary {
        font-size: 24px;
        font-weight: 800;
        color: #1a202c;
    }

    .job-details-section {
        margin-bottom: 24px;
    }

    .job-details-section h4 {
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 12px;
        color: #1a202c;
    }

    .requirements-list {
        list-style: none;
        padding: 0;
    }

    .requirements-list li {
        padding: 8px 0;
        padding-left: 24px;
        position: relative;
        color: #4a5568;
    }

    .requirements-list li::before {
        content: '✓';
        position: absolute;
        left: 0;
        color: #43e97b;
        font-weight: 700;
    }

    .job-details-stats {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        margin-bottom: 24px;
        padding: 20px;
        background: #f5f7fa;
        border-radius: 12px;
    }

    .detail-stat {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .detail-stat-value {
        font-size: 24px;
        font-weight: 800;
        color: #1a202c;
    }

    .detail-stat-label {
        font-size: 13px;
        color: #718096;
        font-weight: 600;
    }

    @media (max-width: 768px) {
        .job-card-footer {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
        }

        .job-actions {
            width: 100%;
            flex-wrap: wrap;
        }

        .btn-action-secondary,
        .btn-action-primary {
            flex: 1;
        }
    }
`;
document.head.appendChild(style);
