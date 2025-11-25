// TalentHub - Interviews Page JavaScript

// Sample interview data
let interviews = [
    { id: 1, candidate: 'Sarah Johnson', position: 'Senior Developer', type: 'technical', date: '2024-11-25', time: '10:00 AM', duration: 60, interviewer: 'John Smith', status: 'scheduled', location: 'Zoom', notes: '' },
    { id: 2, candidate: 'Michael Chen', position: 'Product Manager', type: 'behavioral', date: '2024-11-25', time: '2:00 PM', duration: 45, interviewer: 'Jane Doe', status: 'scheduled', location: 'Office - Room 301', notes: '' },
    { id: 3, candidate: 'Emily Rodriguez', position: 'UX Designer', type: 'final', date: '2024-11-25', time: '4:00 PM', duration: 90, interviewer: 'Mike Wilson', status: 'scheduled', location: 'Zoom', notes: '' },
    { id: 4, candidate: 'David Kim', position: 'Data Analyst', type: 'phone', date: '2024-11-26', time: '9:00 AM', duration: 30, interviewer: 'Sarah Lee', status: 'scheduled', location: 'Phone', notes: '' },
    { id: 5, candidate: 'Jessica Taylor', position: 'Senior Developer', type: 'technical', date: '2024-11-26', time: '11:00 AM', duration: 60, interviewer: 'John Smith', status: 'scheduled', location: 'Zoom', notes: '' },
    { id: 6, candidate: 'Alex Martinez', position: 'UX Designer', type: 'phone', date: '2024-11-27', time: '10:00 AM', duration: 30, interviewer: 'Jane Doe', status: 'scheduled', location: 'Phone', notes: '' },
    { id: 7, candidate: 'Rachel Green', position: 'Product Manager', type: 'behavioral', date: '2024-11-28', time: '3:00 PM', duration: 45, interviewer: 'Mike Wilson', status: 'scheduled', location: 'Office - Room 205', notes: '' },
    { id: 8, candidate: 'James Wilson', position: 'Data Analyst', type: 'technical', date: '2024-11-29', time: '1:00 PM', duration: 60, interviewer: 'Sarah Lee', status: 'scheduled', location: 'Zoom', notes: '' },
    { id: 9, candidate: 'Lisa Anderson', position: 'Senior Developer', type: 'final', date: '2024-11-22', time: '2:00 PM', duration: 90, interviewer: 'John Smith', status: 'completed', location: 'Zoom', notes: 'Excellent technical skills' },
    { id: 10, candidate: 'Tom Harris', position: 'UX Designer', type: 'behavioral', date: '2024-11-21', time: '11:00 AM', duration: 45, interviewer: 'Jane Doe', status: 'completed', location: 'Office - Room 301', notes: 'Great culture fit' },
    { id: 11, candidate: 'Anna White', position: 'Product Manager', type: 'phone', date: '2024-11-20', time: '10:00 AM', duration: 30, interviewer: 'Mike Wilson', status: 'cancelled', location: 'Phone', notes: 'Candidate withdrew' },
    { id: 12, candidate: 'Chris Brown', position: 'Data Analyst', type: 'technical', date: '2024-11-19', time: '3:00 PM', duration: 60, interviewer: 'Sarah Lee', status: 'cancelled', location: 'Zoom', notes: 'Rescheduled' }
];

let filteredInterviews = [...interviews];
let currentView = 'list';

document.addEventListener('DOMContentLoaded', function () {
    initializeFilters();
    initializeViewToggle();
    initializeButtons();
    renderInterviews();
    updateStats();
});

function initializeFilters() {
    const filters = ['statusFilter', 'typeFilter', 'timeFilter'];

    filters.forEach(filterId => {
        const filter = document.getElementById(filterId);
        if (filter) {
            filter.addEventListener('change', applyFilters);
        }
    });
}

function initializeViewToggle() {
    const viewTabs = document.querySelectorAll('.view-tab');
    viewTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            viewTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');
            currentView = this.dataset.view;
            renderInterviews();
        });
    });
}

function initializeButtons() {
    document.getElementById('scheduleInterviewBtn')?.addEventListener('click', showScheduleDialog);
}

function applyFilters() {
    const status = document.getElementById('statusFilter')?.value || 'all';
    const type = document.getElementById('typeFilter')?.value || 'all';
    const timeRange = document.getElementById('timeFilter')?.value || 'all';

    filteredInterviews = interviews.filter(interview => {
        const matchesStatus = status === 'all' || interview.status === status;
        const matchesType = type === 'all' || interview.type === type;

        let matchesTime = true;
        if (timeRange !== 'all') {
            const interviewDate = new Date(interview.date);
            const today = new Date();
            today.setHours(0, 0, 0, 0);

            if (timeRange === 'today') {
                matchesTime = interviewDate.toDateString() === today.toDateString();
            } else if (timeRange === 'week') {
                const weekFromNow = new Date(today);
                weekFromNow.setDate(today.getDate() + 7);
                matchesTime = interviewDate >= today && interviewDate <= weekFromNow;
            } else if (timeRange === 'month') {
                const monthFromNow = new Date(today);
                monthFromNow.setMonth(today.getMonth() + 1);
                matchesTime = interviewDate >= today && interviewDate <= monthFromNow;
            }
        }

        return matchesStatus && matchesType && matchesTime;
    });

    renderInterviews();
    showNotification(`Found ${filteredInterviews.length} interviews`, 'info');
}

function renderInterviews() {
    const container = document.getElementById('interviewsContainer');

    if (currentView === 'list') {
        renderListView(container);
    } else {
        renderCalendarView(container);
    }
}

function renderListView(container) {
    // Group by date
    const grouped = {};
    filteredInterviews.forEach(interview => {
        if (!grouped[interview.date]) {
            grouped[interview.date] = [];
        }
        grouped[interview.date].push(interview);
    });

    // Sort dates
    const sortedDates = Object.keys(grouped).sort((a, b) => new Date(a) - new Date(b));

    if (sortedDates.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <svg width="80" height="80" viewBox="0 0 80 80" fill="none">
                    <rect x="15" y="20" width="50" height="50" rx="4" stroke="var(--border-color)" stroke-width="3"/>
                    <path d="M15 30H65M30 15V25M50 15V25" stroke="var(--text-muted)" stroke-width="3" stroke-linecap="round"/>
                    <circle cx="30" cy="42" r="3" fill="var(--text-muted)"/>
                    <circle cx="40" cy="42" r="3" fill="var(--text-muted)"/>
                    <circle cx="50" cy="42" r="3" fill="var(--text-muted)"/>
                </svg>
                <h3>No interviews scheduled</h3>
                <p>Schedule your first interview to get started</p>
                <button class="btn-primary" onclick="showScheduleDialog()">Schedule Interview</button>
            </div>
        `;
        return;
    }

    container.innerHTML = `
        <div class="interviews-list">
            ${sortedDates.map(date => `
                <div class="interview-date-group">
                    <div class="date-header">
                        <h3>${formatDateHeader(date)}</h3>
                        <span class="interview-count">${grouped[date].length} interview${grouped[date].length !== 1 ? 's' : ''}</span>
                    </div>
                    <div class="interviews-for-date">
                        ${grouped[date].map(interview => renderInterviewCard(interview)).join('')}
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

function renderCalendarView(container) {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();

    const firstDay = new Date(currentYear, currentMonth, 1);
    const lastDay = new Date(currentYear, currentMonth + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startingDayOfWeek = firstDay.getDay();

    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

    let calendarHTML = `
        <div class="calendar-view">
            <div class="calendar-header">
                <h2>${monthNames[currentMonth]} ${currentYear}</h2>
                <div class="calendar-nav">
                    <button class="btn-icon-small" onclick="changeMonth(-1)">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M10 12L6 8L10 4" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                    <button class="btn-icon-small" onclick="changeMonth(1)">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M6 4L10 8L6 12" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>
                        </svg>
                    </button>
                </div>
            </div>
            <div class="calendar-grid">
                ${dayNames.map(day => `<div class="calendar-day-name">${day}</div>`).join('')}
    `;

    // Empty cells before first day
    for (let i = 0; i < startingDayOfWeek; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }

    // Days of month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const dayInterviews = filteredInterviews.filter(i => i.date === dateStr);
        const isToday = day === today.getDate() && currentMonth === today.getMonth();

        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${dayInterviews.length > 0 ? 'has-interviews' : ''}" data-date="${dateStr}">
                <div class="day-number">${day}</div>
                ${dayInterviews.length > 0 ? `
                    <div class="day-interviews">
                        ${dayInterviews.slice(0, 3).map(interview => `
                            <div class="day-interview-dot ${interview.type}" title="${interview.candidate} - ${interview.time}" onclick="viewInterview(${interview.id})"></div>
                        `).join('')}
                        ${dayInterviews.length > 3 ? `<div class="more-interviews">+${dayInterviews.length - 3}</div>` : ''}
                    </div>
                ` : ''}
            </div>
        `;
    }

    calendarHTML += `
            </div>
        </div>
    `;

    container.innerHTML = calendarHTML;
}

function renderInterviewCard(interview) {
    const typeColors = {
        phone: '#4facfe',
        technical: '#f093fb',
        behavioral: '#fa709a',
        final: '#43e97b'
    };

    const statusIcons = {
        scheduled: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/><path d="M8 4V8L11 10" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        completed: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/><path d="M5 8L7 10L11 6" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
        cancelled: '<svg width="16" height="16" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="6" stroke="currentColor" stroke-width="2"/><path d="M5 5L11 11M11 5L5 11" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'
    };

    return `
        <div class="interview-card ${interview.status}" data-id="${interview.id}">
            <div class="interview-time-badge" style="background: ${typeColors[interview.type]}20; color: ${typeColors[interview.type]};">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M7 3.5V7L9.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                ${interview.time}
            </div>

            <div class="interview-main" onclick="viewInterview(${interview.id})">
                <div class="interview-header">
                    <h4 class="interview-candidate">${interview.candidate}</h4>
                    <span class="interview-type-badge" style="background: ${typeColors[interview.type]}20; color: ${typeColors[interview.type]};">
                        ${formatInterviewType(interview.type)}
                    </span>
                </div>

                <div class="interview-details">
                    <span class="interview-detail">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <rect x="2" y="3" width="10" height="9" rx="1" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${interview.position}
                    </span>
                    <span class="interview-detail">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <circle cx="7" cy="5" r="2" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M2 12C2 9.5 4 8 7 8C10 8 12 9.5 12 12" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${interview.interviewer}
                    </span>
                    <span class="interview-detail">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <path d="M7 1C4.5 1 2.5 2.5 2.5 4.5C2.5 7 7 13 7 13C7 13 11.5 7 11.5 4.5C11.5 2.5 9.5 1 7 1Z" stroke="currentColor" stroke-width="1.5"/>
                        </svg>
                        ${interview.location}
                    </span>
                    <span class="interview-detail">
                        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                            <circle cx="7" cy="7" r="6" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M7 3.5V7L9.5 8.5" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                        ${interview.duration} min
                    </span>
                </div>
            </div>

            <div class="interview-actions">
                ${interview.status === 'scheduled' ? `
                    <button class="btn-action-icon" onclick="event.stopPropagation(); rescheduleInterview(${interview.id})" title="Reschedule">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <rect x="2" y="3" width="12" height="11" rx="2" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M5 1V4M11 1V4M2 6H14" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </button>
                    <button class="btn-action-icon" onclick="event.stopPropagation(); completeInterview(${interview.id})" title="Mark Complete">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
                            <path d="M5 8L7 10L11 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </button>
                    <button class="btn-action-icon danger" onclick="event.stopPropagation(); cancelInterview(${interview.id})" title="Cancel">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                            <path d="M4 4L12 12M12 4L4 12" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                        </svg>
                    </button>
                ` : `
                    <span class="status-indicator ${interview.status}">
                        ${statusIcons[interview.status]}
                        ${interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}
                    </span>
                `}
            </div>
        </div>
    `;
}

function formatDateHeader(dateStr) {
    const date = new Date(dateStr);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);

    if (date.toDateString() === today.toDateString()) {
        return 'Today';
    } else if (date.toDateString() === tomorrow.toDateString()) {
        return 'Tomorrow';
    } else {
        return date.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
    }
}

function formatInterviewType(type) {
    const typeMap = {
        phone: 'Phone Screen',
        technical: 'Technical',
        behavioral: 'Behavioral',
        final: 'Final Round'
    };
    return typeMap[type] || type;
}

function updateStats() {
    const today = new Date().toISOString().split('T')[0];
    const stats = {
        upcoming: interviews.filter(i => i.status === 'scheduled' && i.date >= today).length,
        today: interviews.filter(i => i.status === 'scheduled' && i.date === today).length,
        completed: interviews.filter(i => i.status === 'completed').length,
        cancelled: interviews.filter(i => i.status === 'cancelled').length
    };

    document.querySelector('.stat-card-mini.upcoming .stat-mini-value').textContent = stats.upcoming;
    document.querySelector('.stat-card-mini.today .stat-mini-value').textContent = stats.today;
    document.querySelector('.stat-card-mini.completed .stat-mini-value').textContent = stats.completed;
    document.querySelector('.stat-card-mini.cancelled .stat-mini-value').textContent = stats.cancelled;
}

// CRUD Operations
function showScheduleDialog() {
    const dialog = createDialog('Schedule Interview', `
        <form id="scheduleForm" class="interview-form">
            <div class="form-row">
                <div class="form-group">
                    <label>Candidate Name *</label>
                    <input type="text" name="candidate" required placeholder="John Doe" class="form-input">
                </div>
                <div class="form-group">
                    <label>Position *</label>
                    <input type="text" name="position" required placeholder="Senior Developer" class="form-input">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Interview Type *</label>
                    <select name="type" required class="form-select">
                        <option value="phone">Phone Screen</option>
                        <option value="technical">Technical</option>
                        <option value="behavioral">Behavioral</option>
                        <option value="final">Final Round</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Interviewer *</label>
                    <input type="text" name="interviewer" required placeholder="Jane Smith" class="form-input">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Date *</label>
                    <input type="date" name="date" required class="form-input">
                </div>
                <div class="form-group">
                    <label>Time *</label>
                    <input type="time" name="time" required class="form-input">
                </div>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Duration (minutes) *</label>
                    <select name="duration" required class="form-select">
                        <option value="30">30 minutes</option>
                        <option value="45">45 minutes</option>
                        <option value="60" selected>60 minutes</option>
                        <option value="90">90 minutes</option>
                    </select>
                </div>
                <div class="form-group">
                    <label>Location *</label>
                    <input type="text" name="location" required placeholder="Zoom / Office" class="form-input">
                </div>
            </div>
            <div class="form-group">
                <label>Notes</label>
                <textarea name="notes" rows="3" placeholder="Additional notes..." class="form-textarea"></textarea>
            </div>
            <div class="dialog-actions">
                <button type="button" class="btn-secondary dialog-cancel">Cancel</button>
                <button type="submit" class="btn-primary">Schedule Interview</button>
            </div>
        </form>
    `);

    document.getElementById('scheduleForm').addEventListener('submit', function (e) {
        e.preventDefault();
        const formData = new FormData(this);

        // Convert time to 12-hour format
        const time24 = formData.get('time');
        const [hours, minutes] = time24.split(':');
        const hour = parseInt(hours);
        const ampm = hour >= 12 ? 'PM' : 'AM';
        const hour12 = hour % 12 || 12;
        const time12 = `${hour12}:${minutes} ${ampm}`;

        const newInterview = {
            id: interviews.length + 1,
            candidate: formData.get('candidate'),
            position: formData.get('position'),
            type: formData.get('type'),
            date: formData.get('date'),
            time: time12,
            duration: parseInt(formData.get('duration')),
            interviewer: formData.get('interviewer'),
            status: 'scheduled',
            location: formData.get('location'),
            notes: formData.get('notes') || ''
        };

        interviews.push(newInterview);
        filteredInterviews = [...interviews];
        renderInterviews();
        updateStats();
        dialog.remove();
        showNotification('Interview scheduled successfully', 'success');
    });
}

function viewInterview(id) {
    const interview = interviews.find(i => i.id === id);
    if (!interview) return;

    const dialog = createDialog(`Interview with ${interview.candidate}`, `
        <div class="interview-details-view">
            <div class="detail-row">
                <span class="detail-label">Position</span>
                <span class="detail-value">${interview.position}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Type</span>
                <span class="detail-value">${formatInterviewType(interview.type)}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Date & Time</span>
                <span class="detail-value">${formatDateHeader(interview.date)} at ${interview.time}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Duration</span>
                <span class="detail-value">${interview.duration} minutes</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Interviewer</span>
                <span class="detail-value">${interview.interviewer}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Location</span>
                <span class="detail-value">${interview.location}</span>
            </div>
            <div class="detail-row">
                <span class="detail-label">Status</span>
                <span class="detail-value status-${interview.status}">${interview.status.charAt(0).toUpperCase() + interview.status.slice(1)}</span>
            </div>
            ${interview.notes ? `
                <div class="detail-row full">
                    <span class="detail-label">Notes</span>
                    <span class="detail-value">${interview.notes}</span>
                </div>
            ` : ''}
            <div class="dialog-actions">
                <button class="btn-secondary dialog-cancel">Close</button>
                ${interview.status === 'scheduled' ? `<button class="btn-primary" onclick="rescheduleInterview(${id})">Reschedule</button>` : ''}
            </div>
        </div>
    `);
}

function rescheduleInterview(id) {
    showNotification('Reschedule feature coming soon', 'info');
}

function completeInterview(id) {
    const interview = interviews.find(i => i.id === id);
    if (interview) {
        interview.status = 'completed';
        filteredInterviews = [...interviews];
        renderInterviews();
        updateStats();
        showNotification('Interview marked as completed', 'success');
    }
}

function cancelInterview(id) {
    const interview = interviews.find(i => i.id === id);
    if (!interview) return;

    const dialog = createDialog('Cancel Interview', `
        <div class="dialog-content">
            <p style="margin-bottom: 24px;">Are you sure you want to cancel the interview with <strong>${interview.candidate}</strong>?</p>
            <div class="dialog-actions">
                <button class="btn-secondary dialog-cancel">No, Keep It</button>
                <button class="btn-danger confirm-cancel">Yes, Cancel</button>
            </div>
        </div>
    `);

    dialog.querySelector('.confirm-cancel').addEventListener('click', function () {
        interview.status = 'cancelled';
        filteredInterviews = [...interviews];
        renderInterviews();
        updateStats();
        dialog.remove();
        showNotification('Interview cancelled', 'success');
    });
}

function changeMonth(direction) {
    showNotification('Calendar navigation coming soon', 'info');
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

// Add dynamic styles for interviews page
const style = document.createElement('style');
style.textContent = `
    .interview-stats {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
        gap: 16px;
        margin-bottom: 32px;
    }

    .stat-card-mini {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 20px;
        background: white;
        border-radius: 12px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .stat-mini-icon {
        width: 48px;
        height: 48px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .stat-card-mini.upcoming .stat-mini-icon { background: #4facfe20; color: #4facfe; }
    .stat-card-mini.today .stat-mini-icon { background: #f093fb20; color: #f093fb; }
    .stat-card-mini.completed .stat-mini-icon { background: #43e97b20; color: #43e97b; }
    .stat-card-mini.cancelled .stat-mini-icon { background: #ef444420; color: #ef4444; }

    .view-toggle-section {
        display: flex;
        justify-content: space-between;
        align-items: center;
        background: white;
        padding: 20px 24px;
        border-radius: 12px;
        margin-bottom: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .view-tabs {
        display: flex;
        gap: 8px;
    }

    .view-tab {
        display: flex;
        align-items: center;
        gap: 8px;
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

    .view-tab:hover {
        background: #f5f7fa;
    }

    .view-tab.active {
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        color: white;
    }

    .interviews-list {
        display: flex;
        flex-direction: column;
        gap: 32px;
    }

    .interview-date-group {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .date-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
        padding-bottom: 16px;
        border-bottom: 2px solid #f5f7fa;
    }

    .date-header h3 {
        font-size: 20px;
        font-weight: 800;
        color: #1a202c;
    }

    .interview-count {
        font-size: 14px;
        font-weight: 600;
        color: #718096;
    }

    .interviews-for-date {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .interview-card {
        display: flex;
        gap: 20px;
        padding: 20px;
        background: #f5f7fa;
        border-radius: 12px;
        border-left: 4px solid transparent;
        transition: all 0.3s ease;
    }

    .interview-card:hover {
        background: white;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        transform: translateX(4px);
    }

    .interview-card.scheduled { border-left-color: #4facfe; }
    .interview-card.completed { border-left-color: #43e97b; }
    .interview-card.cancelled { border-left-color: #ef4444; }

    .interview-time-badge {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 8px;
        font-weight: 700;
        font-size: 14px;
        height: fit-content;
        white-space: nowrap;
    }

    .interview-main {
        flex: 1;
        cursor: pointer;
    }

    .interview-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 12px;
    }

    .interview-candidate {
        font-size: 18px;
        font-weight: 700;
        color: #1a202c;
    }

    .interview-type-badge {
        padding: 4px 12px;
        border-radius: 12px;
        font-size: 12px;
        font-weight: 700;
        text-transform: uppercase;
    }

    .interview-details {
        display: flex;
        flex-wrap: wrap;
        gap: 16px;
    }

    .interview-detail {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        color: #4a5568;
    }

    .interview-actions {
        display: flex;
        gap: 8px;
        align-items: center;
    }

    .btn-action-icon {
        width: 40px;
        height: 40px;
        border-radius: 8px;
        background: white;
        border: 1px solid #e2e8f0;
        color: #4a5568;
        display: flex;
        align-items: center;
        justify-content: center;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .btn-action-icon:hover {
        background: #f5f7fa;
        color: #1a202c;
    }

    .btn-action-icon.danger:hover {
        background: #fee2e2;
        color: #ef4444;
        border-color: #ef4444;
    }

    .status-indicator {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 16px;
        border-radius: 8px;
        font-size: 13px;
        font-weight: 700;
    }

    .status-indicator.completed {
        background: #d1fae5;
        color: #065f46;
    }

    .status-indicator.cancelled {
        background: #fee2e2;
        color: #991b1b;
    }

    .calendar-view {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .calendar-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 24px;
    }

    .calendar-header h2 {
        font-size: 24px;
        font-weight: 800;
    }

    .calendar-nav {
        display: flex;
        gap: 8px;
    }

    .calendar-grid {
        display: grid;
        grid-template-columns: repeat(7, 1fr);
        gap: 8px;
    }

    .calendar-day-name {
        text-align: center;
        font-weight: 700;
        font-size: 14px;
        color: #718096;
        padding: 12px;
    }

    .calendar-day {
        aspect-ratio: 1;
        padding: 8px;
        border: 1px solid #e2e8f0;
        border-radius: 8px;
        cursor: pointer;
        transition: all 0.3s ease;
        position: relative;
    }

    .calendar-day:hover {
        background: #f5f7fa;
    }

    .calendar-day.today {
        background: linear-gradient(135deg, #f093fb20, #f5576c20);
        border-color: #f5576c;
    }

    .calendar-day.empty {
        border: none;
        cursor: default;
    }

    .day-number {
        font-weight: 700;
        font-size: 14px;
        color: #1a202c;
    }

    .day-interviews {
        display: flex;
        gap: 4px;
        margin-top: 8px;
        flex-wrap: wrap;
    }

    .day-interview-dot {
        width: 8px;
        height: 8px;
        border-radius: 50%;
        cursor: pointer;
    }

    .day-interview-dot.phone { background: #4facfe; }
    .day-interview-dot.technical { background: #f093fb; }
    .day-interview-dot.behavioral { background: #fa709a; }
    .day-interview-dot.final { background: #43e97b; }

    .more-interviews {
        font-size: 10px;
        font-weight: 700;
        color: #718096;
    }

    .interview-form .form-row {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
        margin-bottom: 16px;
    }

    .interview-details-view {
        padding: 24px;
    }

    .detail-row {
        display: grid;
        grid-template-columns: 140px 1fr;
        gap: 16px;
        padding: 16px 0;
        border-bottom: 1px solid #e2e8f0;
    }

    .detail-row.full {
        grid-template-columns: 1fr;
    }

    .detail-label {
        font-size: 13px;
        font-weight: 700;
        color: #718096;
        text-transform: uppercase;
    }

    .detail-value {
        font-size: 15px;
        font-weight: 600;
        color: #1a202c;
    }

    .detail-value.status-scheduled { color: #4facfe; }
    .detail-value.status-completed { color: #43e97b; }
    .detail-value.status-cancelled { color: #ef4444; }

    @media (max-width: 768px) {
        .interview-card {
            flex-direction: column;
        }

        .calendar-grid {
            gap: 4px;
        }

        .calendar-day {
            padding: 4px;
        }

        .day-number {
            font-size: 12px;
        }
    }
`;
document.head.appendChild(style);
