// TalentHub - Dashboard JavaScript

// Sample data
const todaySchedule = [
    { id: 1, candidate: 'Sarah Johnson', position: 'Senior Developer', time: '10:00 AM', type: 'technical', interviewer: 'John Smith' },
    { id: 2, candidate: 'Michael Chen', position: 'Product Manager', time: '2:00 PM', type: 'behavioral', interviewer: 'Jane Doe' },
    { id: 3, candidate: 'Emily Rodriguez', position: 'UX Designer', time: '4:00 PM', type: 'final', interviewer: 'Mike Wilson' }
];

const recentCandidatesData = [
    { id: 1, name: 'Sarah Johnson', position: 'Senior Developer', status: 'interview', rating: 4.8, appliedDate: '2 hours ago' },
    { id: 2, name: 'Michael Chen', position: 'Product Manager', status: 'screening', rating: 4.5, appliedDate: '5 hours ago' },
    { id: 3, name: 'Emily Rodriguez', position: 'UX Designer', status: 'offer', rating: 4.9, appliedDate: '1 day ago' },
    { id: 4, name: 'David Kim', position: 'Data Analyst', status: 'new', rating: 4.3, appliedDate: '1 day ago' }
];

const activeJobsData = [
    { id: 1, title: 'Senior Full Stack Developer', applications: 42, department: 'Engineering', posted: '5 days ago' },
    { id: 2, title: 'Product Manager', applications: 38, department: 'Product', posted: '1 week ago' },
    { id: 3, title: 'UX/UI Designer', applications: 56, department: 'Design', posted: '3 days ago' },
    { id: 4, title: 'Data Analyst', applications: 29, department: 'Engineering', posted: '2 weeks ago' }
];

document.addEventListener('DOMContentLoaded', function () {
    renderSchedule();
    renderRecentCandidates();
    renderActiveJobs();
    drawPipelineChart();
    animateDashboard();
});

function renderSchedule() {
    const container = document.getElementById('scheduleList');
    if (!container) return;

    if (todaySchedule.length === 0) {
        container.innerHTML = `
            <div class="empty-schedule">
                <svg width="48" height="48" viewBox="0 0 48 48" fill="none">
                    <rect x="8" y="12" width="32" height="28" rx="4" stroke="#e2e8f0" stroke-width="3"/>
                    <path d="M16 8V14M32 8V14M8 20H40" stroke="#e2e8f0" stroke-width="3" stroke-linecap="round"/>
                </svg>
                <p>No interviews scheduled for today</p>
            </div>
        `;
        return;
    }

    container.innerHTML = todaySchedule.map(item => `
        <div class="schedule-item">
            <div class="schedule-time">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M8 4V8L11 10" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                ${item.time}
            </div>
            <div class="schedule-details">
                <div class="schedule-candidate">${item.candidate}</div>
                <div class="schedule-meta">
                    <span>${item.position}</span>
                    <span class="schedule-dot">•</span>
                    <span>${formatInterviewType(item.type)}</span>
                    <span class="schedule-dot">•</span>
                    <span>${item.interviewer}</span>
                </div>
            </div>
            <button class="schedule-action" onclick="joinInterview(${item.id})">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <circle cx="8" cy="8" r="7" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M6 5L11 8L6 11V5Z" fill="currentColor"/>
                </svg>
                Join
            </button>
        </div>
    `).join('');
}

function renderRecentCandidates() {
    const container = document.getElementById('recentCandidates');
    if (!container) return;

    container.innerHTML = recentCandidatesData.map(candidate => `
        <div class="candidate-item" onclick="viewCandidate(${candidate.id})">
            <div class="candidate-avatar-dash">${candidate.name.split(' ').map(n => n[0]).join('')}</div>
            <div class="candidate-info-dash">
                <div class="candidate-name-dash">${candidate.name}</div>
                <div class="candidate-position-dash">${candidate.position}</div>
            </div>
            <div class="candidate-meta-dash">
                <span class="status-badge-dash ${candidate.status}">${formatStatus(candidate.status)}</span>
                <div class="candidate-rating-dash">
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="#fbbf24">
                        <path d="M7 1L9 5L13 6L10 9L11 13L7 11L3 13L4 9L1 6L5 5L7 1Z"/>
                    </svg>
                    ${candidate.rating}
                </div>
            </div>
        </div>
    `).join('');
}

function renderActiveJobs() {
    const container = document.getElementById('activeJobs');
    if (!container) return;

    container.innerHTML = activeJobsData.map(job => `
        <div class="job-item" onclick="viewJob(${job.id})">
            <div class="job-info-dash">
                <div class="job-title-dash">${job.title}</div>
                <div class="job-meta-dash">
                    <span>${job.department}</span>
                    <span class="job-dot">•</span>
                    <span>Posted ${job.posted}</span>
                </div>
            </div>
            <div class="job-applications-dash">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path d="M11 14V12.6667C11 11.1939 9.65685 10 8 10H4C2.34315 10 1 11.1939 1 12.6667V14" stroke="currentColor" stroke-width="1.5"/>
                    <circle cx="6" cy="4" r="3" stroke="currentColor" stroke-width="1.5"/>
                    <path d="M15 14V12.6667C15 11.5743 14.2165 10.6611 13.1667 10.3333M11 1.33333C12.0497 1.66111 12.8333 2.57428 12.8333 3.66667C12.8333 4.75905 12.0497 5.67222 11 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <span class="applications-count">${job.applications}</span>
            </div>
        </div>
    `).join('');
}

function drawPipelineChart() {
    const canvas = document.getElementById('pipelineChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = 200;
    ctx.scale(2, 2);

    const data = [
        { label: 'Applications', value: 247, color: '#4facfe' },
        { label: 'Screening', value: 124, color: '#f093fb' },
        { label: 'Interviews', value: 68, color: '#fa709a' },
        { label: 'Offers', value: 24, color: '#43e97b' }
    ];

    const maxValue = data[0].value;
    const barWidth = (canvas.offsetWidth - 60) / data.length;
    const chartHeight = 100;
    const padding = 20;

    data.forEach((item, index) => {
        const x = padding + index * barWidth + barWidth * 0.15;
        const barHeight = (item.value / maxValue) * chartHeight;
        const y = padding + chartHeight - barHeight;
        const width = barWidth * 0.7;

        // Draw bar with gradient
        const gradient = ctx.createLinearGradient(x, y, x, y + barHeight);
        gradient.addColorStop(0, item.color);
        gradient.addColorStop(1, item.color + '80');

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, barHeight);

        // Draw value on top
        ctx.fillStyle = '#1a202c';
        ctx.font = 'bold 14px Outfit';
        ctx.textAlign = 'center';
        ctx.fillText(item.value, x + width / 2, y - 8);

        // Draw label at bottom
        ctx.fillStyle = '#718096';
        ctx.font = '12px Outfit';
        ctx.fillText(item.label, x + width / 2, padding + chartHeight + 20);
    });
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

function animateDashboard() {
    // Animate metric cards
    const metricCards = document.querySelectorAll('.metric-card-dash');
    metricCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Animate dashboard cards
    const dashCards = document.querySelectorAll('.dashboard-card');
    dashCards.forEach((card, index) => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';

        setTimeout(() => {
            card.style.transition = 'all 0.5s ease';
            card.style.opacity = '1';
            card.style.transform = 'translateY(0)';
        }, 200 + 80 * index);
    });
}

function joinInterview(id) {
    showNotification('Joining interview...', 'info');
}

function viewCandidate(id) {
    window.location.href = `candidates.html?id=${id}`;
}

function viewJob(id) {
    window.location.href = `jobs.html?id=${id}`;
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// Add dynamic styles for dashboard
const style = document.createElement('style');
style.textContent = `
    .welcome-section {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 32px;
    }

    .welcome-title {
        font-size: 32px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .welcome-subtitle {
        font-size: 16px;
        color: #718096;
    }

    .quick-actions {
        display: flex;
        gap: 12px;
    }

    .dashboard-metrics {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-bottom: 32px;
    }

    .metric-card-dash {
        display: flex;
        gap: 16px;
        padding: 24px;
        background: white;
        border-radius: 16px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
    }

    .metric-card-dash:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .metric-icon-wrapper {
        width: 64px;
        height: 64px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .metric-content-dash {
        flex: 1;
    }

    .metric-label-dash {
        font-size: 13px;
        color: #718096;
        font-weight: 600;
        margin-bottom: 8px;
    }

    .metric-value-dash {
        font-size: 32px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .metric-change {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 13px;
        font-weight: 600;
    }

    .metric-change.positive {
        color: #10b981;
    }

    .metric-change.negative {
        color: #ef4444;
    }

    .metric-change.neutral {
        color: #718096;
    }

    .dashboard-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 24px;
    }

    .dashboard-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .pipeline-card {
        grid-column: span 1;
    }

    .schedule-card,
    .candidates-card,
    .jobs-card {
        grid-column: span 1;
    }

    .insights-card,
    .stats-card {
        grid-column: span 1;
    }

    .card-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }

    .card-header h3 {
        font-size: 18px;
        font-weight: 800;
        color: #1a202c;
    }

    .card-filter {
        padding: 6px 12px;
        background: #f5f7fa;
        border: 1px solid #e2e8f0;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        color: #4a5568;
        cursor: pointer;
    }

    .view-all-link {
        font-size: 14px;
        font-weight: 600;
        color: #f5576c;
        text-decoration: none;
        transition: color 0.3s ease;
    }

    .view-all-link:hover {
        color: #f093fb;
    }

    .pipeline-chart {
        width: 100%;
        margin-bottom: 20px;
    }

    .pipeline-stats {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 16px;
    }

    .pipeline-stat {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .stat-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
        flex-shrink: 0;
    }

    .stat-label {
        font-size: 13px;
        color: #718096;
        flex: 1;
    }

    .stat-value {
        font-size: 16px;
        font-weight: 800;
        color: #1a202c;
    }

    .schedule-list,
    .candidates-list,
    .jobs-list {
        display: flex;
        flex-direction: column;
        gap: 12px;
    }

    .schedule-item {
        display: flex;
        align-items: center;
        gap: 16px;
        padding: 16px;
        background: #f5f7fa;
        border-radius: 12px;
        transition: all 0.3s ease;
    }

    .schedule-item:hover {
        background: #e2e8f0;
    }

    .schedule-time {
        display: flex;
        align-items: center;
        gap: 6px;
        font-size: 14px;
        font-weight: 700;
        color: #f5576c;
        white-space: nowrap;
    }

    .schedule-details {
        flex: 1;
    }

    .schedule-candidate {
        font-size: 15px;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .schedule-meta {
        font-size: 13px;
        color: #718096;
    }

    .schedule-dot {
        margin: 0 4px;
    }

    .schedule-action {
        padding: 8px 16px;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        border: none;
        border-radius: 8px;
        color: white;
        font-weight: 600;
        font-size: 13px;
        cursor: pointer;
        display: flex;
        align-items: center;
        gap: 6px;
        transition: all 0.3s ease;
    }

    .schedule-action:hover {
        transform: translateY(-2px);
        box-shadow: 0 4px 12px rgba(245, 87, 108, 0.3);
    }

    .candidate-item,
    .job-item {
        display: flex;
        align-items: center;
        gap: 12px;
        padding: 12px;
        border-radius: 12px;
        cursor: pointer;
        transition: all 0.3s ease;
    }

    .candidate-item:hover,
    .job-item:hover {
        background: #f5f7fa;
    }

    .candidate-avatar-dash {
        width: 48px;
        height: 48px;
        border-radius: 50%;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        display: flex;
        align-items: center;
        justify-content: center;
        font-weight: 800;
        color: white;
        font-size: 16px;
        flex-shrink: 0;
    }

    .candidate-info-dash {
        flex: 1;
    }

    .candidate-name-dash {
        font-size: 15px;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 2px;
    }

    .candidate-position-dash {
        font-size: 13px;
        color: #718096;
    }

    .candidate-meta-dash {
        display: flex;
        align-items: center;
        gap: 8px;
    }

    .status-badge-dash {
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 11px;
        font-weight: 700;
        text-transform: uppercase;
    }

    .status-badge-dash.new { background: #dbeafe; color: #1e40af; }
    .status-badge-dash.screening { background: #fce7f3; color: #be185d; }
    .status-badge-dash.interview { background: #fef3c7; color: #92400e; }
    .status-badge-dash.offer { background: #d1fae5; color: #065f46; }

    .candidate-rating-dash {
        display: flex;
        align-items: center;
        gap: 4px;
        font-size: 14px;
        font-weight: 700;
        color: #1a202c;
    }

    .job-info-dash {
        flex: 1;
    }

    .job-title-dash {
        font-size: 15px;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .job-meta-dash {
        font-size: 13px;
        color: #718096;
    }

    .job-dot {
        margin: 0 4px;
    }

    .job-applications-dash {
        display: flex;
        align-items: center;
        gap: 6px;
        padding: 8px 12px;
        background: #f5f7fa;
        border-radius: 8px;
        color: #4a5568;
    }

    .applications-count {
        font-size: 14px;
        font-weight: 700;
    }

    .ai-badge {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        background: linear-gradient(135deg, #f093fb 0%, #f5576c 100%);
        border-radius: 12px;
        color: white;
        font-size: 11px;
        font-weight: 700;
    }

    .insights-list {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }

    .insight-item {
        display: flex;
        gap: 12px;
    }

    .insight-icon {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        flex-shrink: 0;
    }

    .insight-icon.success {
        background: #d1fae5;
        color: #065f46;
    }

    .insight-icon.warning {
        background: #fef3c7;
        color: #92400e;
    }

    .insight-icon.info {
        background: #dbeafe;
        color: #1e40af;
    }

    .insight-content {
        flex: 1;
    }

    .insight-title {
        font-size: 14px;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .insight-text {
        font-size: 13px;
        color: #718096;
        line-height: 1.5;
    }

    .quick-stats-grid {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 20px;
    }

    .quick-stat {
        padding: 16px;
        background: #f5f7fa;
        border-radius: 12px;
    }

    .quick-stat-value {
        font-size: 24px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .quick-stat-label {
        font-size: 13px;
        color: #718096;
        margin-bottom: 8px;
    }

    .quick-stat-trend {
        font-size: 12px;
        font-weight: 600;
    }

    .quick-stat-trend.positive {
        color: #10b981;
    }

    .quick-stat-trend.negative {
        color: #ef4444;
    }

    .quick-stat-trend.neutral {
        color: #718096;
    }

    .empty-schedule {
        text-align: center;
        padding: 40px 20px;
        color: #718096;
    }

    .empty-schedule svg {
        margin-bottom: 12px;
    }

    @media (max-width: 1024px) {
        .dashboard-grid {
            grid-template-columns: 1fr;
        }

        .pipeline-card,
        .schedule-card,
        .candidates-card,
        .jobs-card,
        .insights-card,
        .stats-card {
            grid-column: span 1;
        }
    }

    @media (max-width: 768px) {
        .welcome-section {
            flex-direction: column;
            align-items: flex-start;
            gap: 16px;
        }

        .dashboard-metrics {
            grid-template-columns: 1fr;
        }

        .pipeline-stats {
            grid-template-columns: 1fr;
        }

        .quick-stats-grid {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);
