// TalentHub - Candidates Page JavaScript

// Sample candidate data
let candidates = [
    { id: 1, name: 'Sarah Johnson', position: 'Senior Developer', email: 'sarah.j@email.com', phone: '+1 (555) 123-4567', experience: 8, status: 'interview', rating: 4.8, skills: ['React', 'Node.js', 'TypeScript'], location: 'New York, NY', appliedDate: '2024-11-20', avatar: 'SJ' },
    { id: 2, name: 'Michael Chen', position: 'Product Manager', email: 'michael.c@email.com', phone: '+1 (555) 234-5678', experience: 6, status: 'screening', rating: 4.5, skills: ['Agile', 'Product Strategy', 'Analytics'], location: 'San Francisco, CA', appliedDate: '2024-11-19', avatar: 'MC' },
    { id: 3, name: 'Emily Rodriguez', position: 'UX Designer', email: 'emily.r@email.com', phone: '+1 (555) 345-6789', experience: 5, status: 'offer', rating: 4.9, skills: ['Figma', 'User Research', 'Prototyping'], location: 'Austin, TX', appliedDate: '2024-11-18', avatar: 'ER' },
    { id: 4, name: 'David Kim', position: 'Data Analyst', email: 'david.k@email.com', phone: '+1 (555) 456-7890', experience: 4, status: 'new', rating: 4.3, skills: ['Python', 'SQL', 'Tableau'], location: 'Seattle, WA', appliedDate: '2024-11-17', avatar: 'DK' },
    { id: 5, name: 'Jessica Taylor', position: 'Senior Developer', email: 'jessica.t@email.com', phone: '+1 (555) 567-8901', experience: 10, status: 'interview', rating: 4.7, skills: ['Java', 'Spring', 'Microservices'], location: 'Boston, MA', appliedDate: '2024-11-16', avatar: 'JT' },
    { id: 6, name: 'Alex Martinez', position: 'UX Designer', email: 'alex.m@email.com', phone: '+1 (555) 678-9012', experience: 3, status: 'screening', rating: 4.4, skills: ['Sketch', 'UI Design', 'CSS'], location: 'Los Angeles, CA', appliedDate: '2024-11-15', avatar: 'AM' },
    { id: 7, name: 'Rachel Green', position: 'Product Manager', email: 'rachel.g@email.com', phone: '+1 (555) 789-0123', experience: 7, status: 'hired', rating: 4.9, skills: ['Roadmapping', 'Stakeholder Management', 'Jira'], location: 'Chicago, IL', appliedDate: '2024-11-14', avatar: 'RG' },
    { id: 8, name: 'James Wilson', position: 'Data Analyst', email: 'james.w@email.com', phone: '+1 (555) 890-1234', experience: 5, status: 'rejected', rating: 3.8, skills: ['R', 'Statistics', 'Excel'], location: 'Denver, CO', appliedDate: '2024-11-13', avatar: 'JW' },
    { id: 9, name: 'Lisa Anderson', position: 'Senior Developer', email: 'lisa.a@email.com', phone: '+1 (555) 901-2345', experience: 9, status: 'offer', rating: 4.8, skills: ['Python', 'Django', 'AWS'], location: 'Portland, OR', appliedDate: '2024-11-12', avatar: 'LA' },
    { id: 10, name: 'Tom Harris', position: 'UX Designer', email: 'tom.h@email.com', phone: '+1 (555) 012-3456', experience: 6, status: 'interview', rating: 4.6, skills: ['Adobe XD', 'Wireframing', 'User Testing'], location: 'Miami, FL', appliedDate: '2024-11-11', avatar: 'TH' }
];

let filteredCandidates = [...candidates];
let currentPage = 1;
const itemsPerPage = 9;
let currentView = 'grid';

document.addEventListener('DOMContentLoaded', function () {
    initializeFilters();
    initializeSearch();
    initializeButtons();
    initializeViewToggle();
    renderCandidates();
    updateStats();
});

function initializeFilters() {
    const filters = ['statusFilter', 'positionFilter', 'experienceFilter', 'sortFilter'];

    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });

    document.getElementById('clearFiltersBtn')?.addEventListener('click', clearFilters);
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
    document.getElementById('addCandidateBtn')?.addEventListener('click', showAddCandidateDialog);
    document.getElementById('prevPage')?.addEventListener('click', () => changePage(-1));
    document.getElementById('nextPage')?.addEventListener('click', () => changePage(1));
}

function initializeViewToggle() {
    const viewBtns = document.querySelectorAll('.view-btn');
    viewBtns.forEach(btn => {
        btn.addEventListener('click', function () {
            viewBtns.forEach(b => b.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            renderCandidates();
        });
    });
}

function applyFilters() {
    const searchTerm = document.getElementById('globalSearch')?.value.toLowerCase() || '';
    const status = document.getElementById('statusFilter')?.value || 'all';
    const position = document.getElementById('positionFilter')?.value || 'all';
    const experience = document.getElementById('experienceFilter')?.value || 'all';
    const sort = document.getElementById('sortFilter')?.value || 'recent';

    filteredCandidates = candidates.filter(candidate => {
        const matchesSearch = !searchTerm ||
            candidate.name.toLowerCase().includes(searchTerm) ||
            candidate.email.toLowerCase().includes(searchTerm) ||
            candidate.skills.some(skill => skill.toLowerCase().includes(searchTerm));

        const matchesStatus = status === 'all' || candidate.status === status;
        const matchesPosition = position === 'all' || candidate.position.toLowerCase().replace(/\s+/g, '-') === position;

        let matchesExperience = true;
        if (experience !== 'all') {
            if (experience === '0-2') matchesExperience = candidate.experience <= 2;
            else if (experience === '3-5') matchesExperience = candidate.experience >= 3 && candidate.experience <= 5;
            else if (experience === '6-10') matchesExperience = candidate.experience >= 6 && candidate.experience <= 10;
            else if (experience === '10+') matchesExperience = candidate.experience > 10;
        }

        return matchesSearch && matchesStatus && matchesPosition && matchesExperience;
    });

    // Apply sorting
    if (sort === 'name') {
        filteredCandidates.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sort === 'rating') {
        filteredCandidates.sort((a, b) => b.rating - a.rating);
    } else if (sort === 'experience') {
        filteredCandidates.sort((a, b) => b.experience - a.experience);
    } else {
        filteredCandidates.sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    }

    currentPage = 1;
    renderCandidates();
    updateStats();
    showNotification(`Found ${filteredCandidates.length} candidates`, 'info');
}

function clearFilters() {
    document.getElementById('globalSearch').value = '';
    document.getElementById('statusFilter').value = 'all';
    document.getElementById('positionFilter').value = 'all';
    document.getElementById('experienceFilter').value = 'all';
    document.getElementById('sortFilter').value = 'recent';

    filteredCandidates = [...candidates];
    currentPage = 1;
    renderCandidates();
    updateStats();
    showNotification('Filters cleared', 'info');
}

function renderCandidates() {
    const container = document.getElementById('candidatesContainer');
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const pageCandidates = filteredCandidates.slice(startIndex, endIndex);

    if (currentView === 'grid') {
        container.className = 'candidates-grid';
    } else {
        container.className = 'candidates-list';
    }

    if (pageCandidates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <circle cx="40" cy="40" r="38" stroke="var(--border-color)" stroke-width="3"/>
                    <circle cx="40" cy="30" r="12" stroke="var(--text-muted)" stroke-width="3"/>
                    <path d="M20 65C20 52 28 45 40 45C52 45 60 52 60 65" stroke="var(--text-muted)" stroke-width="3"/>
                </svg>
                <h3>No candidates found</h3>
                <p>Try adjusting your filters or add a new candidate</p>
                <button class="btn-primary" onclick="showAddCandidateDialog()">Add Candidate</button>
            </div>
        `;
        return;
    }

    container.innerHTML = pageCandidates.map(candidate =>
        currentView === 'grid' ? renderCandidateCard(candidate) : renderCandidateRow(candidate)
    ).join('');

    updatePagination();
}

function renderCandidateCard(candidate) {
    const statusColors = {
        new: '#4facfe',
        screening: '#f093fb',
        interview: '#fa709a',
        offer: '#43e97b',
        hired: '#10b981',
        rejected: '#ef4444'
    };

    return `
        <div class="candidate-card" data-id="${candidate.id}">
            <div class="candidate-header">
                <div class="candidate-avatar" style="background: linear-gradient(135deg, ${statusColors[candidate.status]}40, ${statusColors[candidate.status]}80);">
                    ${candidate.avatar}
                </div>
                <div class="candidate-actions-menu">
                    <button class="btn-icon-small" onclick="showCandidateMenu(event, ${candidate.id})">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="3" r="1.5" fill="currentColor"/>
                            <circle cx="8" cy="8" r="1.5" fill="currentColor"/>
                            <circle cx="8" cy="13" r="1.5" fill="currentColor"/>
                        </svg>
                    </button>
                </div>
            </div>
            
            <div class="candidate-info" onclick="viewCandidateDetails(${candidate.id})">
                <h3 class="candidate-name">${candidate.name}</h3>
                <p class="candidate-position">${candidate.position}</p>
                
                <div class="candidate-meta">
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1L9 5L13 6L10 9L11 13L7 11L3 13L4 9L1 6L5 5L7 1Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${candidate.rating}
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 13C10.3137 13 13 10.3137 13 7C13 3.68629 10.3137 1 7 1C3.68629 1 1 3.68629 1 7C1 10.3137 3.68629 13 7 13Z" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M7 3.5V7L9.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${candidate.experience} yrs
                    </span>
                    <span class="meta-item">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1C4.5 1 2.5 2.5 2.5 4.5C2.5 7 7 13 7 13C7 13 11.5 7 11.5 4.5C11.5 2.5 9.5 1 7 1Z" stroke="currentColor" stroke-width="1.5"/>
                            <circle cx="7" cy="4.5" r="1.5" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${candidate.location.split(',')[0]}
                    </span>
                </div>

                <div class="candidate-skills">
                    ${candidate.skills.slice(0, 3).map(skill => `<span class="skill-tag">${skill}</span>`).join('')}
                </div>

                <div class="candidate-footer">
                    <span class="status-badge ${candidate.status}">${formatStatus(candidate.status)}</span>
                    <span class="applied-date">Applied ${formatDate(candidate.appliedDate)}</span>
                </div>
            </div>

            <div class="candidate-card-actions">
                <button class="btn-action" onclick="event.stopPropagation(); scheduleMeeting(${candidate.id})" title="Schedule Interview">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M5 1V4M11 1V4M2 6H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
                <button class="btn-action" onclick="event.stopPropagation(); sendEmail(${candidate.id})" title="Send Email">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <rect x="1" y="3" width="14" height="10" rx="2" stroke="currentColor" stroke-width="1.5"/>
                        <path d="M1 4L8 9L15 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
                <button class="btn-action" onclick="event.stopPropagation(); editCandidate(${candidate.id})" title="Edit">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                        <path d="M11 2L14 5L5 14H2V11L11 2Z" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
}

function renderCandidateRow(candidate) {
    return `
        <div class="candidate-row" data-id="${candidate.id}" onclick="viewCandidateDetails(${candidate.id})">
            <div class="row-avatar">
                <div class="candidate-avatar-small">${candidate.avatar}</div>
            </div>
            <div class="row-info">
                <div class="row-name">${candidate.name}</div>
                <div class="row-email">${candidate.email}</div>
            </div>
            <div class="row-position">${candidate.position}</div>
            <div class="row-experience">${candidate.experience} years</div>
            <div class="row-rating">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="#fbbf24">
                    <path d="M7 1L9 5L13 6L10 9L11 13L7 11L3 13L4 9L1 6L5 5L7 1Z"/>
                </svg>
                ${candidate.rating}
            </div>
            <div class="row-status">
                <span class="status-badge ${candidate.status}">${formatStatus(candidate.status)}</span>
            </div>
            <div class="row-actions">
                <button class="btn-icon-small" onclick="event.stopPropagation(); editCandidate(${candidate.id})" title="Edit">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M10 1L13 4L4 13H1V10L10 1Z" stroke="currentColor" stroke-width="1.5"/>
                    </svg>
                </button>
                <button class="btn-icon-small" onclick="event.stopPropagation(); deleteCandidate(${candidate.id})" title="Delete">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                        <path d="M2 4H12M5 4V2H9V4M5 7V11M9 7V11" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                </button>
            </div>
        </div>
    `;
}

function formatStatus(status) {
    const statusMap = {
        new: 'New',
        screening: 'Screening',
        interview: 'Interview',
        offer: 'Offer',
        hired: 'Hired',
        rejected: 'Rejected'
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
    const totalPages = Math.ceil(filteredCandidates.length / itemsPerPage);
    document.getElementById('pageInfo').textContent = `Page ${currentPage} of ${totalPages}`;
    document.getElementById('prevPage').disabled = currentPage === 1;
    document.getElementById('nextPage').disabled = currentPage === totalPages || totalPages === 0;
}

function changePage(direction) {
    currentPage += direction;
    renderCandidates();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateStats() {
    const stats = {
        total: filteredCandidates.length,
        screening: filteredCandidates.filter(c => c.status === 'screening').length,
        interview: filteredCandidates.filter(c => c.status === 'interview').length,
        offer: filteredCandidates.filter(c => c.status === 'offer').length
    };

    document.querySelector('.stat-mini:nth-child(1) .stat-mini-value').textContent = stats.total;
    document.querySelector('.stat-mini:nth-child(2) .stat-mini-value').textContent = stats.screening;
    document.querySelector('.stat-mini:nth-child(3) .stat-mini-value').textContent = stats.interview;
    document.querySelector('.stat-mini:nth-child(4) .stat-mini-value').textContent = stats.offer;
}

// CRUD Operations
function showAddCandidateDialog() {
    const dialog = createDialog('Add New Candidate', `
        <form id="candidateForm" class="candidate-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" required placeholder="John Doe" class="form-input">
                </div>
                <div class="form-group">
                    <label>Position *</label>
                    <select name="position" required class="form-select">
                        <option value="">Select position</option>
                        <option value="Senior Developer">Senior Developer</option>
                        <option value="Product Manager">Product Manager</option>
                        <option value="UX Designer">UX Designer</option>
                        <option value="Data Analyst">Data Analyst</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" required placeholder="john@email.com" class="form-input">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" placeholder="+1 (555) 123-4567" class="form-input">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Years of Experience *</label>
                    <input type="number" name="experience" required min="0" max="50" placeholder="5" class="form-input">
                </div>
                <div class="form-group">
                    <label>Location</label>
                    <input type="text" name="location" placeholder="New York, NY" class="form-input">
                </div>
            </div>
            <div class="form-group">
                <label>Skills (comma separated)</label>
                <input type="text" name="skills" placeholder="React, Node.js, TypeScript" class="form-input">
            </div>
            <div class="form-group">
                <label>Status</label>
                <select name="status" class="form-select">
                    <option value="new">New</option>
                    <option value="screening">Screening</option>
                    <option value="interview">Interview</option>
                    <option value="offer">Offer</option>
                </select>
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-secondary dialog-cancel">Cancel</button>
                <button type="submit" class="btn-primary">Add Candidate</button>
            </div>
        </form>
    `);

    document.getElementById('candidateForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);
        const newCandidate = {
            id: candidates.length + 1,
            name: formData.get('name'),
            position: formData.get('position'),
            email: formData.get('email'),
            phone: formData.get('phone') || 'N/A',
            experience: parseInt(formData.get('experience')),
            status: formData.get('status'),
            rating: 0,
            skills: formData.get('skills').split(',').map(s => s.trim()).filter(s => s),
            location: formData.get('location') || 'Remote',
            appliedDate: new Date().toISOString().split('T')[0],
            avatar: formData.get('name').split(' ').map(n => n[0]).join('').toUpperCase()
        };

        candidates.unshift(newCandidate);
        filteredCandidates = [...candidates];
        renderCandidates();
        updateStats();
        dialog.remove();
        showNotification('Candidate added successfully', 'success');
    });
}

function editCandidate(id) {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const dialog = createDialog('Edit Candidate', `
        <form id="editCandidateForm" class="candidate-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Full Name *</label>
                    <input type="text" name="name" required value="${candidate.name}" class="form-input">
                </div>
                <div class="form-group">
                    <label>Position *</label>
                    <select name="position" required class="form-select">
                        <option value="Senior Developer" ${candidate.position === 'Senior Developer' ? 'selected' : ''}>Senior Developer</option>
                        <option value="Product Manager" ${candidate.position === 'Product Manager' ? 'selected' : ''}>Product Manager</option>
                        <option value="UX Designer" ${candidate.position === 'UX Designer' ? 'selected' : ''}>UX Designer</option>
                        <option value="Data Analyst" ${candidate.position === 'Data Analyst' ? 'selected' : ''}>Data Analyst</option>
                    </select>
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Email *</label>
                    <input type="email" name="email" required value="${candidate.email}" class="form-input">
                </div>
                <div class="form-group">
                    <label>Phone</label>
                    <input type="tel" name="phone" value="${candidate.phone}" class="form-input">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Years of Experience *</label>
                    <input type="number" name="experience" required value="${candidate.experience}" class="form-input">
                </div>
                <div class="form-group">
                    <label>Status</label>
                    <select name="status" class="form-select">
                        <option value="new" ${candidate.status === 'new' ? 'selected' : ''}>New</option>
                        <option value="screening" ${candidate.status === 'screening' ? 'selected' : ''}>Screening</option>
                        <option value="interview" ${candidate.status === 'interview' ? 'selected' : ''}>Interview</option>
                        <option value="offer" ${candidate.status === 'offer' ? 'selected' : ''}>Offer</option>
                        <option value="hired" ${candidate.status === 'hired' ? 'selected' : ''}>Hired</option>
                        <option value="rejected" ${candidate.status === 'rejected' ? 'selected' : ''}>Rejected</option>
                    </select>
                </div>
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-secondary dialog-cancel">Cancel</button>
                <button type="submit" class="btn-primary">Save Changes</button>
            </div>
        </form>
    `);

    document.getElementById('editCandidateForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        candidate.name = formData.get('name');
        candidate.position = formData.get('position');
        candidate.email = formData.get('email');
        candidate.phone = formData.get('phone');
        candidate.experience = parseInt(formData.get('experience'));
        candidate.status = formData.get('status');

        filteredCandidates = [...candidates];
        renderCandidates();
        updateStats();
        dialog.remove();
        showNotification('Candidate updated successfully', 'success');
    });
}

function deleteCandidate(id) {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const dialog = createDialog('Delete Candidate', `
        <div class="dialog-content">
            <p style="margin-bottom: 24px;">Are you sure you want to delete <strong>${candidate.name}</strong>? This action cannot be undone.</p>
            <div class="dialog-actions">
                <button class="btn-secondary dialog-cancel">Cancel</button>
                <button class="btn-danger confirm-delete">Delete</button>
            </div>
        </div>
    `);

    dialog.querySelector('.confirm-delete').addEventListener('click', function () {
        candidates = candidates.filter(c => c.id !== id);
        filteredCandidates = filteredCandidates.filter(c => c.id !== id);
        renderCandidates();
        updateStats();
        dialog.remove();
        showNotification('Candidate deleted successfully', 'success');
    });
}

function viewCandidateDetails(id) {
    const candidate = candidates.find(c => c.id === id);
    if (!candidate) return;

    const dialog = createDialog(candidate.name, `
        <div class="candidate-details">
            <div class="details-header">
                <div class="details-avatar">${candidate.avatar}</div>
                <div class="details-info">
                    <h3>${candidate.name}</h3>
                    <p>${candidate.position}</p>
                    <span class="status-badge ${candidate.status}">${formatStatus(candidate.status)}</span>
                </div>
            </div>
            
            <div class="details-grid">
                <div class="detail-item">
                    <span class="detail-label">Email</span>
                    <span class="detail-value">${candidate.email}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Phone</span>
                    <span class="detail-value">${candidate.phone}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Experience</span>
                    <span class="detail-value">${candidate.experience} years</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Location</span>
                    <span class="detail-value">${candidate.location}</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Rating</span>
                    <span class="detail-value">${candidate.rating} ⭐</span>
                </div>
                <div class="detail-item">
                    <span class="detail-label">Applied</span>
                    <span class="detail-value">${new Date(candidate.appliedDate).toLocaleDateString()}</span>
                </div>
            </div>

            <div class="details-skills">
                <h4>Skills</h4>
                <div class="skills-list">
                    ${candidate.skills.map(skill => `<span class="skill-tag-large">${skill}</span>`).join('')}
                </div>
            </div>

            <div class="dialog-actions">
                <button class="btn-secondary dialog-cancel">Close</button>
                <button class="btn-primary" onclick="scheduleMeeting(${id})">Schedule Interview</button>
            </div>
        </div>
    `);
}

function scheduleMeeting(id) {
    showNotification('Interview scheduling feature coming soon', 'info');
}

function sendEmail(id) {
    showNotification('Email sent successfully', 'success');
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

// Add dynamic styles for candidates page
const style = document.createElement('style');
style.textContent = `
    .candidates-grid {
        display: grid;
        grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
        gap: 24px;
        margin-bottom: 32px;
    }

    .candidates-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
        margin-bottom: 32px;
    }

    .candidate-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
        cursor: pointer;
        position: relative;
    }

    .candidate-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .candidate-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .candidate-avatar {
        width: 64px;
        height: 64px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        font-size: 24px;
        color: white;
    }

    .candidate-name {
        font-size: 18px;
        font-weight: 700;
        margin-bottom: 4px;
        color: #1a202c;
    }

    .candidate-position {
        font-size: 14px;
        color: #718096;
        margin-bottom: 12px;
    }

    .candidate-meta {
        display: flex;
        gap: 16px;
        margin-bottom: 12px;
    }

    .meta-item {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        color: #4a5568;
    }

    .candidate-skills {
        display: flex;
        flex-wrap: wrap;
        gap: 6px;
        margin-bottom: 16px;
    }

    .skill-tag {
        padding: 4px 10px;
        background: #f0f2f5;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 600;
        color: #4a5568;
    }

    .candidate-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        padding-top: 16px;
        border-top: 1px solid #e2e8f0;
    }

    .status-badge {
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
    }

    .status-badge.new { background: #dbeafe; color: #1e40af; }
    .status-badge.screening { background: #fce7f3; color: #be185d; }
    .status-badge.interview { background: #fef3c7; color: #92400e; }
    .status-badge.offer { background: #d1fae5; color: #065f46; }
    .status-badge.hired { background: #d1fae5; color: #065f46; }
    .status-badge.rejected { background: #fee2e2; color: #991b1b; }

    .applied-date {
        font-size: 12px;
        color: #718096;
    }

    .candidate-card-actions {
        display: flex;
        gap: 8px;
        margin-top: 16px;
    }

    .btn-action {
        flex: 1;
        padding: 10px;
        background: #f5f7fa;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        color: #4a5568;
        cursor: pointer;
        transition: all 0.3s ease;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .btn-action:hover {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
        border-color: transparent;
    }

    .candidate-row {
        display: grid;
        grid-template-columns: 60px 2fr 1.5fr 1fr 0.8fr 1fr 100px;
        gap: 16px;
        align-items: center;
        padding: 16px 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 1px 3px rgba(0, 0, 0, 0.06);
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .candidate-row:hover {
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transform: translateX(4px);
    }

    .candidate-avatar-small {
        width: 44px;
        height: 44px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 700;
        color: white;
        font-size: 14px;
    }

    .row-name {
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 2px;
    }

    .row-email {
        font-size: 13px;
        color: #718096;
    }

    .row-position, .row-experience {
        color: #4a5568;
        font-size: 14px;
    }

    .row-rating {
        display: flex;
        align-items: center;
        gap: 4px;
        font-weight: 600;
        color: #1a202c;
    }

    .row-actions {
        display: flex;
        gap: 8px;
        justify-content: flex-end;
    }

    .empty-state {
        grid-column: 1 / -1;
        text-align: center;
        padding: 80px 20px;
    }

    .empty-state h3 {
        font-size: 24px;
        margin: 20px 0 8px 0;
        color: #1a202c;
    }

    .empty-state p {
        color: #718096;
        margin-bottom: 24px;
    }

    .candidate-form .form-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
        margin-bottom: 16px;
    }

    .candidate-details {
        padding: 24px;
    }

    .details-header {
        display: flex;
        gap: 20px;
        margin-bottom: 24px;
        padding-bottom: 24px;
        border-bottom: 1px solid #e2e8f0;
    }

    .details-avatar {
        width: 80px;
        height: 80px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 32px;
        font-weight: 800;
        color: white;
    }

    .details-info h3 {
        font-size: 24px;
        margin-bottom: 4px;
    }

    .details-info p {
        color: #718096;
        margin-bottom: 8px;
    }

    .details-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
        margin-bottom: 24px;
    }

    .detail-item {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .detail-label {
        font-size: 12px;
        color: #718096;
        font-weight: 600;
        text-transform: uppercase;
    }

    .detail-value {
        font-size: 15px;
        font-weight: 600;
        color: #1a202c;
    }

    .details-skills h4 {
        font-size: 16px;
        margin-bottom: 12px;
    }

    .skills-list {
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
    }

    .skill-tag-large {
        padding: 8px 16px;
        background: linear-gradient(135deg, #f093fb20, #f5576c20);
        border-radius: 20px;
        font-size: 14px;
        font-weight: 600;
        color: #f5576c;
    }

    @media (max-width: 1024px) {
        .candidates-grid {
            grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
        }

        .candidate-row {
            grid-template-columns: 1fr;
            gap: 12px;
        }
    }
`;
document.head.appendChild(style);
