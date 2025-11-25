// TalentHub - Reports Page JavaScript

// Sample department performance data
const departmentData = [
    { department: 'Engineering', open: 5, applications: 142, interviews: 48, offers: 12, timeToHire: 28, successRate: 85 },
    { department: 'Product', open: 2, applications: 56, interviews: 18, offers: 4, timeToHire: 22, successRate: 78 },
    { department: 'Design', open: 3, applications: 38, interviews: 14, offers: 3, timeToHire: 19, successRate: 82 },
    { department: 'Marketing', open: 2, applications: 11, interviews: 4, offers: 1, timeToHire: 31, successRate: 65 }
];

document.addEventListener('DOMContentLoaded', function () {
    initializeCharts();
    renderPerformanceTable();
    initializeFilters();
    animateMetrics();
});

function initializeCharts() {
    drawFunnelChart();
    drawApplicationsChart();
    drawGenderChart();
    drawExperienceChart();
}

function drawFunnelChart() {
    const canvas = document.getElementById('funnelChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = 300;
    ctx.scale(2, 2);

    const stages = [
        { label: 'Applications', value: 247, color: '#4facfe' },
        { label: 'Screening', value: 124, color: '#f093fb' },
        { label: 'Interviews', value: 68, color: '#fa709a' },
        { label: 'Offers', value: 24, color: '#43e97b' },
        { label: 'Hires', value: 16, color: '#10b981' }
    ];

    const maxValue = stages[0].value;
    const chartWidth = canvas.offsetWidth - 80;
    const chartHeight = 150;
    const stageHeight = 25;
    const gap = 5;

    stages.forEach((stage, index) => {
        const y = 20 + index * (stageHeight + gap);
        const width = (stage.value / maxValue) * chartWidth;
        const x = (chartWidth - width) / 2 + 40;

        // Draw bar
        const gradient = ctx.createLinearGradient(x, y, x + width, y);
        gradient.addColorStop(0, stage.color + '80');
        gradient.addColorStop(1, stage.color);

        ctx.fillStyle = gradient;
        ctx.fillRect(x, y, width, stageHeight);

        // Draw label
        ctx.fillStyle = '#1a202c';
        ctx.font = 'bold 12px Outfit';
        ctx.textAlign = 'right';
        ctx.fillText(stage.label, x - 10, y + 17);

        // Draw value
        ctx.fillStyle = '#ffffff';
        ctx.textAlign = 'center';
        ctx.fillText(stage.value, x + width / 2, y + 17);

        // Draw percentage
        const percentage = ((stage.value / maxValue) * 100).toFixed(0);
        ctx.fillStyle = '#718096';
        ctx.font = '11px Outfit';
        ctx.textAlign = 'left';
        ctx.fillText(`${percentage}%`, x + width + 10, y + 17);
    });
}

function drawApplicationsChart() {
    const canvas = document.getElementById('applicationsChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = canvas.offsetWidth * 2;
    canvas.height = 200;
    ctx.scale(2, 2);

    const data = [32, 28, 35, 42, 38, 45, 52, 48, 55, 58, 62, 67];
    const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const padding = 30;
    const chartWidth = canvas.offsetWidth - padding * 2;
    const chartHeight = 100 - padding;
    const max = Math.max(...data) * 1.2;

    // Draw line
    ctx.beginPath();
    ctx.strokeStyle = '#f5576c';
    ctx.lineWidth = 3;
    ctx.lineJoin = 'round';

    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / max) * chartHeight;

        if (index === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
    });
    ctx.stroke();

    // Draw area
    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.lineTo(padding, padding + chartHeight);
    ctx.closePath();

    const gradient = ctx.createLinearGradient(0, padding, 0, padding + chartHeight);
    gradient.addColorStop(0, '#f5576c40');
    gradient.addColorStop(1, '#f5576c00');
    ctx.fillStyle = gradient;
    ctx.fill();

    // Draw points
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - (value / max) * chartHeight;

        ctx.beginPath();
        ctx.arc(x, y, 4, 0, 2 * Math.PI);
        ctx.fillStyle = '#f5576c';
        ctx.fill();
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 2;
        ctx.stroke();
    });

    // Draw labels
    ctx.fillStyle = '#718096';
    ctx.font = '11px Outfit';
    ctx.textAlign = 'center';

    labels.forEach((label, index) => {
        const x = padding + (chartWidth / (labels.length - 1)) * index;
        ctx.fillText(label, x, padding + chartHeight + 20);
    });
}

function drawGenderChart() {
    const canvas = document.getElementById('genderChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 200;

    const data = [
        { label: 'Female', value: 48, color: '#f093fb' },
        { label: 'Male', value: 50, color: '#4facfe' },
        { label: 'Other', value: 2, color: '#43e97b' }
    ];

    drawDonutChart(ctx, canvas, data);
}

function drawExperienceChart() {
    const canvas = document.getElementById('experienceChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = 200;
    canvas.height = 200;

    const data = [
        { label: 'Entry', value: 22, color: '#fa709a' },
        { label: 'Mid', value: 45, color: '#f093fb' },
        { label: 'Senior', value: 33, color: '#4facfe' }
    ];

    drawDonutChart(ctx, canvas, data);
}

function drawDonutChart(ctx, canvas, data) {
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;
    const radius = 80;
    const innerRadius = 50;

    let currentAngle = -Math.PI / 2;
    const total = data.reduce((sum, item) => sum + item.value, 0);

    data.forEach((item) => {
        const sliceAngle = (item.value / total) * 2 * Math.PI;

        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        ctx.fillStyle = item.color;
        ctx.fill();

        currentAngle += sliceAngle;
    });

    // Center circle
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius - 5, 0, 2 * Math.PI);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
}

function renderPerformanceTable() {
    const tbody = document.getElementById('performanceTableBody');
    if (!tbody) return;

    tbody.innerHTML = departmentData.map(dept => `
        <tr>
            <td><strong>${dept.department}</strong></td>
            <td>${dept.open}</td>
            <td>${dept.applications}</td>
            <td>${dept.interviews}</td>
            <td>${dept.offers}</td>
            <td>${dept.timeToHire} days</td>
            <td>
                <div class="success-rate">
                    <div class="success-bar">
                        <div class="success-fill" style="width: ${dept.successRate}%; background: ${dept.successRate >= 80 ? '#43e97b' : dept.successRate >= 70 ? '#fbbf24' : '#ef4444'};"></div>
                    </div>
                    <span class="success-percent">${dept.successRate}%</span>
                </div>
            </td>
        </tr>
    `).join('');
}

function initializeFilters() {
    const periodFilter = document.getElementById('periodFilter');
    if (periodFilter) {
        periodFilter.addEventListener('change', function () {
            showNotification(`Showing data for: ${this.options[this.selectedIndex].text}`, 'info');
            // Redraw charts with new data
            initializeCharts();
        });
    }

    const exportBtn = document.getElementById('exportReportBtn');
    if (exportBtn) {
        exportBtn.addEventListener('click', exportReport);
    }
}

function exportReport() {
    showNotification('Generating comprehensive report...', 'info');

    setTimeout(() => {
        showNotification('Report exported successfully', 'success');
    }, 1500);
}

function animateMetrics() {
    // Animate metric values
    const metricValues = document.querySelectorAll('.metric-value');
    metricValues.forEach((value, index) => {
        value.style.opacity = '0';
        value.style.transform = 'translateY(20px)';

        setTimeout(() => {
            value.style.transition = 'all 0.5s ease';
            value.style.opacity = '1';
            value.style.transform = 'translateY(0)';
        }, 100 * index);
    });

    // Animate source conversion bars
    const conversionFills = document.querySelectorAll('.conversion-fill');
    conversionFills.forEach((fill, index) => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.transition = 'width 1s ease';
            fill.style.width = targetWidth;
        }, 500 + index * 200);
    });

    // Animate success rate bars
    const successFills = document.querySelectorAll('.success-fill');
    successFills.forEach((fill, index) => {
        const targetWidth = fill.style.width;
        fill.style.width = '0%';
        setTimeout(() => {
            fill.style.transition = 'width 1s ease';
            fill.style.width = targetWidth;
        }, 800 + index * 100);
    });
}

function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    document.body.appendChild(notification);

    setTimeout(() => notification.remove(), 3000);
}

// Add dynamic styles for reports page
const style = document.createElement('style');
style.textContent = `
    .header-actions-group {
        display: flex;
        gap: 12px;
        align-items: center;
    }

    .metrics-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 20px;
        margin-bottom: 32px;
    }

    .metric-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
        transition: all 0.3s ease;
    }

    .metric-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
    }

    .metric-header {
        display: flex;
        justify-content: space-between;
        align-items: flex-start;
        margin-bottom: 16px;
    }

    .metric-icon {
        width: 56px;
        height: 56px;
        border-radius: 12px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .metric-trend {
        display: flex;
        align-items: center;
        gap: 4px;
        padding: 4px 10px;
        border-radius: 12px;
        font-size: 13px;
        font-weight: 700;
    }

    .metric-trend.positive {
        background: #d1fae5;
        color: #065f46;
    }

    .metric-trend.negative {
        background: #fee2e2;
        color: #991b1b;
    }

    .metric-value {
        font-size: 36px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .metric-label {
        font-size: 14px;
        color: #718096;
        font-weight: 600;
    }

    .charts-section {
        display: grid;
        grid-template-columns: 1.5fr 1fr;
        gap: 24px;
        margin-bottom: 32px;
    }

    .chart-card {
        background: white;
        border-radius: 16px;
        padding: 24px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .chart-card.large {
        grid-column: span 1;
    }

    .chart-header {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-bottom: 20px;
    }

    .chart-header h3 {
        font-size: 18px;
        font-weight: 800;
        color: #1a202c;
    }

    .chart-filter {
        padding: 6px 12px;
        background: #f5f7fa;
        border: 1px solid #e2e8f0;
        border-radius: 6px;
        font-size: 13px;
        font-weight: 600;
        color: #4a5568;
        cursor: pointer;
    }

    .chart-canvas {
        width: 100%;
    }

    .reports-section {
        background: white;
        border-radius: 16px;
        padding: 32px;
        margin-bottom: 32px;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.08);
    }

    .section-header {
        margin-bottom: 24px;
    }

    .section-header h2 {
        font-size: 24px;
        font-weight: 800;
        color: #1a202c;
        margin-bottom: 4px;
    }

    .section-subtitle {
        font-size: 14px;
        color: #718096;
    }

    .source-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 24px;
    }

    .source-card {
        background: #f5f7fa;
        border-radius: 12px;
        padding: 24px;
        transition: all 0.3s ease;
    }

    .source-card:hover {
        transform: translateY(-4px);
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
    }

    .source-header {
        display: flex;
        align-items: center;
        gap: 12px;
        margin-bottom: 20px;
    }

    .source-icon {
        width: 48px;
        height: 48px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
    }

    .source-icon.linkedin { background: #0077b5; color: white; }
    .source-icon.indeed { background: #2164f3; color: white; }
    .source-icon.referral { background: #43e97b; color: white; }

    .source-header h4 {
        font-size: 18px;
        font-weight: 700;
        color: #1a202c;
    }

    .source-stats {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 16px;
        margin-bottom: 20px;
    }

    .source-stat {
        display: flex;
        flex-direction: column;
        gap: 4px;
    }

    .source-stat .stat-value {
        font-size: 24px;
        font-weight: 800;
        color: #1a202c;
    }

    .source-stat .stat-label {
        font-size: 12px;
        color: #718096;
        font-weight: 600;
    }

    .source-conversion {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .conversion-bar {
        flex: 1;
        height: 8px;
        background: #e2e8f0;
        border-radius: 10px;
        overflow: hidden;
    }

    .conversion-fill {
        height: 100%;
        border-radius: 10px;
    }

    .conversion-rate {
        font-size: 14px;
        font-weight: 700;
        color: #1a202c;
        white-space: nowrap;
    }

    .performance-table {
        overflow-x: auto;
    }

    .data-table {
        width: 100%;
        border-collapse: collapse;
    }

    .data-table th {
        text-align: left;
        padding: 12px 16px;
        background: #f5f7fa;
        color: #718096;
        font-size: 13px;
        font-weight: 700;
        text-transform: uppercase;
        border-bottom: 2px solid #e2e8f0;
    }

    .data-table td {
        padding: 16px;
        border-bottom: 1px solid #e2e8f0;
        color: #4a5568;
        font-size: 14px;
    }

    .data-table tr:hover {
        background: #f5f7fa;
    }

    .success-rate {
        display: flex;
        align-items: center;
        gap: 12px;
    }

    .success-bar {
        flex: 1;
        height: 6px;
        background: #e2e8f0;
        border-radius: 10px;
        overflow: hidden;
    }

    .success-fill {
        height: 100%;
        border-radius: 10px;
    }

    .success-percent {
        font-weight: 700;
        color: #1a202c;
        min-width: 40px;
    }

    .diversity-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
        gap: 24px;
    }

    .diversity-card {
        background: #f5f7fa;
        border-radius: 12px;
        padding: 24px;
        text-align: center;
    }

    .diversity-card h4 {
        font-size: 16px;
        font-weight: 700;
        color: #1a202c;
        margin-bottom: 20px;
    }

    .diversity-chart {
        margin: 0 auto 20px auto;
        display: block;
    }

    .diversity-legend {
        display: flex;
        flex-direction: column;
        gap: 8px;
        align-items: flex-start;
    }

    .legend-item {
        display: flex;
        align-items: center;
        gap: 8px;
        font-size: 14px;
        color: #4a5568;
    }

    .legend-dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;
    }

    @media (max-width: 1024px) {
        .charts-section {
            grid-template-columns: 1fr;
        }

        .chart-card.large {
            grid-column: span 1;
        }
    }

    @media (max-width: 768px) {
        .metrics-grid {
            grid-template-columns: 1fr;
        }

        .source-grid {
            grid-template-columns: 1fr;
        }

        .diversity-grid {
            grid-template-columns: 1fr;
        }
    }
`;
document.head.appendChild(style);
