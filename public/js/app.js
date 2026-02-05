// Global state
const state = {
    currentUser: null,
    habits: [],
    logs: [],
    currentView: 'login',
    theme: localStorage.getItem('theme') || 'light',
    calendarDate: new Date()
};

// Apply theme immediately
if (state.theme === 'dark') {
    document.body.classList.add('dark-mode');
}

function toggleTheme() {
    if (state.theme === 'light') {
        state.theme = 'dark';
        document.body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        state.theme = 'light';
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light');
    }
    // Re-render to update potential icon changes if we had any (optional)
    const toggleBtn = document.getElementById('themeToggle');
    if (toggleBtn) {
        toggleBtn.textContent = state.theme === 'light' ? '🌙' : '☀️';
    }
}

// Utility functions
function showAlert(message, type = 'success') {
    const alertDiv = document.createElement('div');
    alertDiv.className = `alert alert-${type}`;
    alertDiv.textContent = message;

    const app = document.getElementById('app');
    app.insertBefore(alertDiv, app.firstChild);

    setTimeout(() => alertDiv.remove(), 4000);
}

function showLoading() {
    const app = document.getElementById('app');
    app.innerHTML = '<div style="text-align: center; padding: 2rem;"><div class="spinner"></div></div>';
}

function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

// Page renderers
function renderLoginPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-container">
            <div class="auth-form">
                <h1>Login</h1>
                <form id="loginForm">
                    <div class="form-group">
                        <label for="loginEmail">Email</label>
                        <input type="email" id="loginEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="loginPassword">Password</label>
                        <input type="password" id="loginPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Login</button>
                </form>
                <p>Don't have an account? <a href="#" onclick="switchToRegister()">Register here</a></p>
                <p style="font-size: 0.875rem; color: var(--text-light); margin-top: 1.5rem;">
                    Demo credentials:<br>
                    Email: demo@example.com<br>
                    Password: demo123456
                </p>
            </div>
        </div>
    `;

    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;

        try {
            showLoading();
            await auth.login(email, password);
            state.currentUser = await auth.getCurrentUser();
            renderDashboard();
        } catch (error) {
            showAlert(error.message, 'danger');
            renderLoginPage();
        }
    });
}

function renderRegisterPage() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <div class="auth-container">
            <div class="auth-form">
                <h1>Register</h1>
                <form id="registerForm">
                    <div class="form-group">
                        <label for="registerName">Name</label>
                        <input type="text" id="registerName" required>
                    </div>
                    <div class="form-group">
                        <label for="registerEmail">Email</label>
                        <input type="email" id="registerEmail" required>
                    </div>
                    <div class="form-group">
                        <label for="registerPassword">Password</label>
                        <input type="password" id="registerPassword" required>
                    </div>
                    <button type="submit" class="btn btn-primary btn-block">Register</button>
                </form>
                <p>Already have an account? <a href="#" onclick="switchToLogin()">Login here</a></p>
            </div>
        </div>
    `;

    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        const name = document.getElementById('registerName').value;
        const email = document.getElementById('registerEmail').value;
        const password = document.getElementById('registerPassword').value;

        try {
            showLoading();
            await auth.register(name, email, password);
            state.currentUser = await auth.getCurrentUser();
            showAlert('Registration successful!', 'success');
            renderDashboard();
        } catch (error) {
            showAlert(error.message, 'danger');
            renderRegisterPage();
        }
    });
}

function renderDashboard() {
    const app = document.getElementById('app');
    app.innerHTML = `
        <nav class="navbar">
            <div class="container navbar-content">
                <div class="navbar-brand">📊 Daily Habit Tracker</div>
                <div class="navbar-user">
                    <span>${state.currentUser.user?.name || state.currentUser.data?.name}</span>
                    <button id="themeToggle" class="btn btn-secondary btn-small" onclick="toggleTheme()">${state.theme === 'light' ? '🌙' : '☀️'}</button>
                    <button class="btn btn-secondary btn-small" onclick="logout()">Logout</button>
                </div>
            </div>
        </nav>

        <main class="container">
            <div class="tabs">
                <button class="tab active" onclick="switchTab('overview')">Home</button>
                <button class="tab" onclick="switchTab('habits')">Habits</button>
                <button class="tab" onclick="switchTab('calendar')">Calendar</button>
                <button class="tab" onclick="switchTab('logs')">Log Habit</button>
                <button class="tab" onclick="switchTab('progress')">Progress</button>
            </div>

            <div id="overview" class="tab-content active">
                <div id="overviewContent"></div>
            </div>

            <div id="habits" class="tab-content">
                <div id="habitsContent"></div>
            </div>

            <div id="calendar" class="tab-content">
                <div id="calendarContent"></div>
            </div>

            <div id="logs" class="tab-content">
                <div id="logsContent"></div>
            </div>

            <div id="progress" class="tab-content">
                <div id="progressContent"></div>
            </div>
        </main>
    `;

    loadOverview();
}

async function loadOverview() {
    try {
        const [habitsResponse, logsResponse] = await Promise.all([
            api.getHabits(),
            api.getLogs()
        ]);

        const habits = habitsResponse.data;
        const logs = logsResponse.data;

        // Calculate Today's Progress
        const today = new Date().toDateString();
        const todaysLogs = logs.filter(log => new Date(log.date).toDateString() === today);

        // Map habits with status
        const habitsWithStatus = habits.map(habit => {
            const todayLog = todaysLogs.find(log =>
                (log.habitId._id === habit._id) || (log.habitId === habit._id)
            );

            // Calculate Streak
            const habitLogs = logs.filter(log =>
                (log.habitId._id === habit._id) || (log.habitId === habit._id)
            ).sort((a, b) => new Date(b.date) - new Date(a.date));

            let streak = 0;
            let currentCheckDate = new Date();
            currentCheckDate.setHours(0, 0, 0, 0);

            // Allow for today to be counted if done, otherwise look at yesterday
            if (!todayLog) {
                currentCheckDate.setDate(currentCheckDate.getDate() - 1);
            }

            for (const log of habitLogs) {
                const logDate = new Date(log.date);
                logDate.setHours(0, 0, 0, 0);

                if (logDate.getTime() === currentCheckDate.getTime()) {
                    streak++;
                    currentCheckDate.setDate(currentCheckDate.getDate() - 1);
                } else if (logDate.getTime() > currentCheckDate.getTime()) {
                    // Duplicate or future log, ignore
                    continue;
                } else {
                    // Streak broken
                    break;
                }
            }

            return {
                ...habit,
                completed: !!todayLog,
                logId: todayLog ? todayLog._id : null,
                streak
            };
        });

        const totalHabits = habits.length;
        const completedCount = habitsWithStatus.filter(h => h.completed).length;
        const progressPercent = totalHabits === 0 ? 0 : Math.round((completedCount / totalHabits) * 100);
        const radius = 54;
        const circumference = 2 * Math.PI * radius;
        const offset = circumference - (progressPercent / 100) * circumference;

        const overviewContent = `
            <div class="dashboard-header">
                <div>
                    <h1 style="font-size: 1.5rem; margin-bottom: 0.5rem;">Hello, ${state.currentUser.user?.name || state.currentUser.data?.name}</h1>
                    <div class="date-full">${new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}</div>
                </div>
                <div class="date-display">
                     <!-- Date is already shown on left, maybe show something else here or remove -->
                </div>
            </div>

            <div class="dashboard-grid">
                <!-- Left Column: Habits List -->
                <div class="habits-list-section">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 1rem;">
                        <h2 style="font-size: 1.25rem;">Today's Habits</h2>
                        <span style="font-size: 0.875rem; color: var(--text-light);">${completedCount}/${totalHabits} completed</span>
                    </div>

                    ${habitsWithStatus.length === 0 ?
                `<div class="text-center text-muted" style="padding: 2rem;">
                            <p>No habits yet!</p>
                            <button class="btn btn-primary btn-small mt-2" onclick="openAddHabitModal()">Create your first habit</button>
                        </div>` :
                habitsWithStatus.map(habit => `
                            <div class="habit-card-minimal ${habit.completed ? 'completed' : ''}">
                                <div class="habit-check-container">
                                    <div class="habit-checkbox ${habit.completed ? 'checked' : ''}" 
                                         onclick="toggleHabitCompletion('${habit._id}', '${habit.logId || ''}')">
                                        ${habit.completed ? '✓' : ''}
                                    </div>
                                </div>
                                <div class="habit-content">
                                    <div class="habit-title">${habit.name}</div>
                                    <div class="habit-meta-minimal">
                                        <span>${habit.frequency}</span>
                                        ${habit.streak > 0 ? `<span class="streak-badge">🔥 ${habit.streak} streak</span>` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')
            }
                </div>

                <!-- Right Column: Progress Ring & Stats -->
                <div>
                    <div class="progress-ring-container">
                        <div class="progress-ring">
                            <svg width="120" height="120">
                                <circle class="progress-ring-bg" stroke="#e6e6e6" stroke-width="8" fill="transparent" r="${radius}" cx="60" cy="60"/>
                                <circle class="progress-ring-value" stroke="#6366f1" stroke-width="8" fill="transparent" r="${radius}" cx="60" cy="60"
                                        style="stroke-dasharray: ${circumference} ${circumference}; stroke-dashoffset: ${offset};" />
                            </svg>
                            <div class="progress-text">
                                <span class="progress-percent">${progressPercent}%</span>
                                <span class="progress-label">Done</span>
                            </div>
                        </div>
                        <div style="margin-top: 1rem;">Daily Goal</div>
                    </div>
                </div>
            </div>

            <!-- Floating Action Button -->
            <div class="fab-container">
                <button class="fab-button" onclick="openAddHabitModal()">
                    +
                </button>
            </div>
        `;

        document.getElementById('overviewContent').innerHTML = overviewContent;
    } catch (error) {
        console.error(error);
        showAlert(error.message, 'danger');
    }
}

async function toggleHabitCompletion(habitId, logId) {
    try {
        if (logId && logId !== 'null' && logId !== 'undefined') {
            // Uncheck: Delete the log
            await api.deleteLog(logId);
        } else {
            // Check: Create a log
            await api.logHabit(habitId, true, 'Completed from Dashboard');
        }
        // Refresh dashboard to show new state
        loadOverview();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function loadHabits() {
    try {
        const response = await api.getHabits();
        state.habits = response.data;

        let habitsHtml = `
            <button class="btn btn-primary" onclick="openAddHabitModal()">+ Add New Habit</button>
            <div style="margin-top: 1.5rem;">
        `;

        if (state.habits.length === 0) {
            habitsHtml += '<p class="text-muted">No habits yet. Create one to get started!</p>';
        } else {
            state.habits.forEach(habit => {
                habitsHtml += `
                    <div class="habit-item">
                        <div class="habit-info">
                            <div class="habit-name">${habit.name}</div>
                            <div class="habit-description">${habit.description || ''}</div>
                            <div class="habit-meta">
                                <span class="habit-category">${habit.category}</span>
                                <span>${habit.frequency}</span>
                            </div>
                        </div>
                        <div class="habit-actions">
                            <button class="btn btn-secondary btn-small" onclick="editHabit('${habit._id}')">Edit</button>
                            <button class="btn btn-danger btn-small" onclick="deleteHabit('${habit._id}')">Delete</button>
                        </div>
                    </div>
                `;
            });
        }

        habitsHtml += '</div>';
        document.getElementById('habitsContent').innerHTML = habitsHtml;
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function loadLogHabits() {
    try {
        const response = await api.getHabits();
        const habits = response.data;

        let logsHtml = '<div style="max-width: 600px;">';

        if (habits.length === 0) {
            logsHtml += '<p class="text-muted">Create a habit first before logging completions.</p>';
        } else {
            logsHtml += '<h2 style="margin-bottom: 1rem;">Log Your Habits</h2>';
            habits.forEach(habit => {
                logsHtml += `
                    <div class="card" style="margin-bottom: 1rem;">
                        <div class="card-header">
                            <div>
                                <div style="font-weight: 600;">${habit.name}</div>
                                <div style="font-size: 0.875rem; color: var(--text-light);">${habit.description || ''}</div>
                            </div>
                        </div>
                        <div class="card-body">
                            <form onsubmit="logHabitCompletion(event, '${habit._id}')">
                                <div class="form-group">
                                    <label>
                                        <input type="checkbox" class="checkbox-input" name="completed">
                                        Mark as completed today
                                    </label>
                                </div>
                                <div class="form-group">
                                    <label for="notes_${habit._id}">Notes (optional)</label>
                                    <textarea id="notes_${habit._id}" name="notes" placeholder="How did it go?"></textarea>
                                </div>
                                <button type="submit" class="btn btn-primary">Log Habit</button>
                            </form>
                        </div>
                    </div>
                `;
            });
        }

        logsHtml += '</div>';
        document.getElementById('logsContent').innerHTML = logsHtml;
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function loadProgress() {
    try {
        const [habitsRes, logsRes] = await Promise.all([
            api.getHabits(),
            api.getLogs()
        ]);

        state.habits = habitsRes.data;
        state.logs = logsRes.data;

        if (state.habits.length === 0) {
            document.getElementById('progressContent').innerHTML = '<p class="text-muted">Create some habits to see your progress!</p>';
            return;
        }

        // Default to first habit if none selected
        if (!state.selectedHabitId || !state.habits.find(h => h._id === state.selectedHabitId)) {
            state.selectedHabitId = state.habits[0]._id;
        }

        const selectorHtml = `
            <div style="margin-bottom: 2rem;">
                <label for="habitSelector" style="font-weight: 600; margin-right: 1rem;">Select Habit:</label>
                <select id="habitSelector" onchange="changeSelectedHabit(this.value)" style="padding: 0.5rem; border-radius: 0.5rem; border: 1px solid #ccc;">
                    ${state.habits.map(h => `<option value="${h._id}" ${h._id === state.selectedHabitId ? 'selected' : ''}>${h.name}</option>`).join('')}
                </select>
            </div>
            <div id="habitStatsContent"></div>
        `;

        document.getElementById('progressContent').innerHTML = selectorHtml;
        renderHabitStats(state.selectedHabitId);

    } catch (error) {
        console.error(error);
        showAlert(error.message, 'danger');
    }
}

function changeSelectedHabit(habitId) {
    state.selectedHabitId = habitId;
    renderHabitStats(habitId);
}

function renderHabitStats(habitId) {
    const habit = state.habits.find(h => h._id === habitId);
    if (!habit) return;

    // 1. Prepare 30-day Data
    const days = [];
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    let totalCompleted = 0;

    // Create array of last 30 days (1 to 30, where 30 is today)
    // Actually, request asked for "Day 1" to be start. Let's show last 30 days history.
    // "Day 1" will be 29 days ago, "Day 30" is today.

    for (let i = 29; i >= 0; i--) {
        const d = new Date(today);
        d.setDate(d.getDate() - i);

        const isCompleted = state.logs.some(log => {
            const logDate = new Date(log.date);
            logDate.setHours(0, 0, 0, 0);
            return logDate.getTime() === d.getTime() &&
                (log.habitId === habitId || log.habitId._id === habitId) &&
                log.completed;
        });

        days.push({
            dayNum: 30 - i, // 1 to 30
            date: d,
            completed: isCompleted,
            value: isCompleted ? 1 : 0
        });

        if (isCompleted) totalCompleted++;
    }

    // 2. Prepare Weekly Summary Data
    // Week 1 (Day 1-7), Week 2 (8-14), etc.
    const weeks = [];
    for (let w = 0; w < 4; w++) {
        const startIdx = w * 7;
        const endIdx = startIdx + 7;
        const weekDays = days.slice(startIdx, endIdx);
        const count = weekDays.reduce((acc, curr) => acc + curr.value, 0);
        weeks.push({ name: `Week ${w + 1}`, range: `${weekDays[0].dayNum}-${weekDays[6].dayNum}`, count });
    }
    // Week 5 (29-30)
    const week5Days = days.slice(28, 30);
    const week5Count = week5Days.reduce((acc, curr) => acc + curr.value, 0);
    weeks.push({ name: 'Week 5', range: '29-30', count: week5Count });

    // 3. Monthly Success %
    const successRate = Math.round((totalCompleted / 30) * 100);

    // Render Content
    const contentHtml = `
        <div class="stats-grid" style="display: grid; grid-template-columns: 1fr; gap: 2rem;">
            
            <!-- Summary Card -->
            <div class="card">
                <h3>Monthly Performance</h3>
                <div style="display: flex; gap: 2rem; margin-top: 1rem;">
                    <div>
                        <div style="font-size: 0.875rem; color: var(--text-light);">Total Completed</div>
                        <div style="font-size: 1.5rem; font-weight: bold;">${totalCompleted} / 30</div>
                    </div>
                    <div>
                        <div style="font-size: 0.875rem; color: var(--text-light);">Success Rate</div>
                        <div style="font-size: 1.5rem; font-weight: bold;">${successRate}%</div>
                    </div>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                 <!-- Line Chart: Consistency -->
                <div class="card">
                    <h3>Daily Consistency (Pulse)</h3>
                    <canvas id="dailyChart"></canvas>
                </div>

                <!-- Bar Chart: Weekly Trends -->
                <div class="card">
                    <h3>Weekly Progress</h3>
                    <canvas id="weeklyChart"></canvas>
                </div>
            </div>

            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem;">
                <!-- 30-Day Tracker Table -->
                <div class="card">
                    <h3>30-Day Tracker</h3>
                    <div style="overflow-x: auto;">
                        <table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
                            <thead>
                                <tr style="background: var(--bg-secondary); text-align: left;">
                                    <th style="padding: 0.5rem;">Day</th>
                                    <th style="padding: 0.5rem;">Date</th>
                                    <th style="padding: 0.5rem; text-align: center;">Done</th>
                                    <th style="padding: 0.5rem; text-align: center;">Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                ${days.map(d => `
                                    <tr style="border-bottom: 1px solid var(--border-color);">
                                        <td style="padding: 0.5rem;">${d.dayNum}</td>
                                        <td style="padding: 0.5rem;">${d.date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</td>
                                        <td style="padding: 0.5rem; text-align: center;">${d.completed ? '<span style="color: var(--success);">✓</span>' : '<span style="color: var(--danger);">✗</span>'}</td>
                                        <td style="padding: 0.5rem; text-align: center;">${d.value}</td>
                                    </tr>
                                `).join('')}
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Weekly Summary Table -->
                <div class="card" style="height: fit-content;">
                    <h3>Weekly Summary</h3>
                    <table style="width: 100%; border-collapse: collapse; margin-top: 1rem;">
                        <thead>
                            <tr style="background: var(--bg-secondary); text-align: left;">
                                <th style="padding: 0.5rem;">Week</th>
                                <th style="padding: 0.5rem;">Day Range</th>
                                <th style="padding: 0.5rem; text-align: center;">Count</th>
                            </tr>
                        </thead>
                        <tbody>
                            ${weeks.map(w => `
                                <tr style="border-bottom: 1px solid var(--border-color);">
                                    <td style="padding: 0.5rem; font-weight: 500;">${w.name}</td>
                                    <td style="padding: 0.5rem;">Days ${w.range}</td>
                                    <td style="padding: 0.5rem; text-align: center; font-weight: bold;">${w.count}</td>
                                </tr>
                            `).join('')}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    `;

    document.getElementById('habitStatsContent').innerHTML = contentHtml;

    // 4. Render Charts
    renderCharts(days, weeks);
}

function renderCharts(days, weeks) {
    // Daily Line Chart
    const ctxDaily = document.getElementById('dailyChart').getContext('2d');
    new Chart(ctxDaily, {
        type: 'line',
        data: {
            labels: days.map(d => `Day ${d.dayNum}`),
            datasets: [{
                label: 'Task Done (1=Yes, 0=No)',
                data: days.map(d => d.value),
                borderColor: '#6366f1',
                backgroundColor: 'rgba(99, 102, 241, 0.1)',
                borderWidth: 2,
                tension: 0.1,
                fill: true,
                stepped: true
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    min: 0,
                    max: 1.2,
                    ticks: { stepSize: 1 }
                },
                x: {
                    display: false // Hide x-axis labels to avoid clutter
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });

    // Weekly Bar Chart
    const ctxWeekly = document.getElementById('weeklyChart').getContext('2d');
    new Chart(ctxWeekly, {
        type: 'bar',
        data: {
            labels: weeks.map(w => w.name),
            datasets: [{
                label: 'Days Completed',
                data: weeks.map(w => w.count),
                backgroundColor: [
                    'rgba(255, 99, 132, 0.7)',
                    'rgba(54, 162, 235, 0.7)',
                    'rgba(255, 206, 86, 0.7)',
                    'rgba(75, 192, 192, 0.7)',
                    'rgba(153, 102, 255, 0.7)'
                ],
                borderColor: [
                    'rgba(255, 99, 132, 1)',
                    'rgba(54, 162, 235, 1)',
                    'rgba(255, 206, 86, 1)',
                    'rgba(75, 192, 192, 1)',
                    'rgba(153, 102, 255, 1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            scales: {
                y: {
                    beginAtZero: true,
                    max: 7
                }
            },
            plugins: {
                legend: { display: false }
            }
        }
    });
}

async function logHabitCompletion(event, habitId) {
    event.preventDefault();
    try {
        const form = event.target;
        const completed = form.querySelector('input[name="completed"]').checked;
        const notes = form.querySelector('textarea[name="notes"]').value;

        await api.logHabit(habitId, completed, notes);
        showAlert('Habit logged successfully!', 'success');
        form.reset();
        loadProgress();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

async function deleteHabit(habitId) {
    if (!confirm('Are you sure you want to delete this habit?')) return;

    try {
        await api.deleteHabit(habitId);
        showAlert('Habit deleted successfully!', 'success');
        loadHabits();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

function openAddHabitModal() {
    const app = document.getElementById('app');
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Add New Habit</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">×</button>
            </div>
            <form id="addHabitForm">
                <div class="form-group">
                    <label for="habitName">Habit Name *</label>
                    <input type="text" id="habitName" required>
                </div>
                <div class="form-group">
                    <label for="habitDescription">Description</label>
                    <textarea id="habitDescription"></textarea>
                </div>
                <div class="form-group">
                    <label for="habitCategory">Category</label>
                    <select id="habitCategory">
                        <option value="health">Health</option>
                        <option value="fitness">Fitness</option>
                        <option value="learning">Learning</option>
                        <option value="productivity">Productivity</option>
                        <option value="other">Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="habitFrequency">Frequency</label>
                    <select id="habitFrequency">
                        <option value="daily">Daily</option>
                        <option value="weekly">Weekly</option>
                        <option value="monthly">Monthly</option>
                    </select>
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary btn-block">Add Habit</button>
                    <button type="button" class="btn btn-secondary btn-block" onclick="this.closest('.modal').remove()">Cancel</button>
                </div>
            </form>
        </div>
    `;

    app.appendChild(modal);

    document.getElementById('addHabitForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            const name = document.getElementById('habitName').value;
            const description = document.getElementById('habitDescription').value;
            const category = document.getElementById('habitCategory').value;
            const frequency = document.getElementById('habitFrequency').value;

            await api.createHabit(name, description, frequency, category);
            showAlert('Habit added successfully!', 'success');
            modal.remove();
            loadHabits();
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

function editHabit(habitId) {
    const habit = state.habits.find(h => h._id === habitId);
    if (!habit) {
        showAlert('Habit not found', 'danger');
        return;
    }
    openEditHabitModal(habit);
}

function openEditHabitModal(habit) {
    const app = document.getElementById('app');
    const modal = document.createElement('div');
    modal.className = 'modal show';
    modal.innerHTML = `
        <div class="modal-content">
            <div class="modal-header">
                <h2>Edit Habit</h2>
                <button class="close-btn" onclick="this.closest('.modal').remove()">×</button>
            </div>
            <form id="editHabitForm">
                <div class="form-group">
                    <label for="editHabitName">Habit Name *</label>
                    <input type="text" id="editHabitName" value="${habit.name}" required>
                </div>
                <div class="form-group">
                    <label for="editHabitDescription">Description</label>
                    <textarea id="editHabitDescription">${habit.description || ''}</textarea>
                </div>
                <div class="form-group">
                    <label for="editHabitCategory">Category</label>
                    <select id="editHabitCategory">
                        <option value="health" ${habit.category === 'health' ? 'selected' : ''}>Health</option>
                        <option value="fitness" ${habit.category === 'fitness' ? 'selected' : ''}>Fitness</option>
                        <option value="learning" ${habit.category === 'learning' ? 'selected' : ''}>Learning</option>
                        <option value="productivity" ${habit.category === 'productivity' ? 'selected' : ''}>Productivity</option>
                        <option value="other" ${habit.category === 'other' ? 'selected' : ''}>Other</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="editHabitFrequency">Frequency</label>
                    <select id="editHabitFrequency">
                        <option value="daily" ${habit.frequency === 'daily' ? 'selected' : ''}>Daily</option>
                        <option value="weekly" ${habit.frequency === 'weekly' ? 'selected' : ''}>Weekly</option>
                        <option value="monthly" ${habit.frequency === 'monthly' ? 'selected' : ''}>Monthly</option>
                    </select>
                </div>
                <div class="btn-group">
                    <button type="submit" class="btn btn-primary btn-block">Save Changes</button>
                    <button type="button" class="btn btn-secondary btn-block" onclick="this.closest('.modal').remove()">Cancel</button>
                </div>
            </form>
        </div>
    `;

    app.appendChild(modal);

    document.getElementById('editHabitForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        try {
            const name = document.getElementById('editHabitName').value;
            const description = document.getElementById('editHabitDescription').value;
            const category = document.getElementById('editHabitCategory').value;
            const frequency = document.getElementById('editHabitFrequency').value;

            await api.updateHabit(habit._id, { name, description, category, frequency });
            showAlert('Habit updated successfully!', 'success');
            modal.remove();
            loadHabits();
        } catch (error) {
            showAlert(error.message, 'danger');
        }
    });
}

function switchTab(tabName) {
    // Hide all tabs
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });
    document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.remove('active');
    });

    // Show selected tab
    document.getElementById(tabName).classList.add('active');
    event.target.classList.add('active');

    // Load tab content
    if (tabName === 'habits') loadHabits();
    else if (tabName === 'calendar') loadCalendar();
    else if (tabName === 'logs') loadLogHabits();
    else if (tabName === 'progress') loadProgress();
    else if (tabName === 'overview') loadOverview();
}

async function loadCalendar() {
    try {
        // Fetch latest data
        const [habitsResponse, logsResponse] = await Promise.all([
            api.getHabits(),
            api.getLogs()
        ]);

        state.habits = habitsResponse.data;
        state.logs = logsResponse.data;

        renderCalendar();
    } catch (error) {
        showAlert(error.message, 'danger');
    }
}

function renderCalendar() {
    const year = state.calendarDate.getFullYear();
    const month = state.calendarDate.getMonth();

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const startDayOfWeek = firstDay.getDay(); // 0 = Sunday

    const monthNames = ["January", "February", "March", "April", "May", "June",
        "July", "August", "September", "October", "November", "December"
    ];

    let html = `
        <div class="calendar-container">
            <div class="calendar-header">
                <h2 class="calendar-title">${monthNames[month]} ${year}</h2>
                <div class="btn-group">
                    <button class="btn btn-secondary btn-small" onclick="changeMonth(-1)">Previous</button>
                    <button class="btn btn-secondary btn-small" onclick="changeMonth(1)">Next</button>
                </div>
            </div>
            
            <div class="calendar-grid">
                <div class="calendar-day-header">Sun</div>
                <div class="calendar-day-header">Mon</div>
                <div class="calendar-day-header">Tue</div>
                <div class="calendar-day-header">Wed</div>
                <div class="calendar-day-header">Thu</div>
                <div class="calendar-day-header">Fri</div>
                <div class="calendar-day-header">Sat</div>
    `;

    // Empty cells for days before start of month
    for (let i = 0; i < startDayOfWeek; i++) {
        html += '<div class="calendar-day empty"></div>';
    }

    // Days of the month
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    for (let day = 1; day <= daysInMonth; day++) {
        const currentDate = new Date(year, month, day);
        const isToday = currentDate.getTime() === today.getTime();

        // Find logs for this day
        const dayLogs = state.logs.filter(log => {
            const logDate = new Date(log.date);
            return logDate.getDate() === day &&
                logDate.getMonth() === month &&
                logDate.getFullYear() === year &&
                log.completed;
        });

        html += `
            <div class="calendar-day ${isToday ? 'today' : ''}" onclick="showDayDetails('${currentDate.toISOString()}')">
                <div class="calendar-day-number">${day}</div>
                <div class="calendar-dots">
                    ${dayLogs.map(log => '<div class="calendar-dot completed"></div>').join('')}
                </div>
            </div>
        `;
    }

    html += `
            </div>
        </div>
    `;

    document.getElementById('calendarContent').innerHTML = html;
}

function changeMonth(delta) {
    state.calendarDate.setMonth(state.calendarDate.getMonth() + delta);
    renderCalendar();
}

function showDayDetails(dateString) {
    const date = new Date(dateString);
    const dayLogs = state.logs.filter(log => {
        const logDate = new Date(log.date);
        return logDate.getDate() === date.getDate() &&
            logDate.getMonth() === date.getMonth() &&
            logDate.getFullYear() === date.getFullYear();
    });

    const completedHabits = dayLogs.filter(l => l.completed).map(l => {
        // Handle habitId being populated or just an ID
        const hName = l.habitId.name || state.habits.find(h => h._id === l.habitId || h._id === l.habitId?._id)?.name || 'Unknown Habit';
        return hName;
    });

    if (completedHabits.length > 0) {
        showAlert(`Completed on ${date.toLocaleDateString()}: ${completedHabits.join(', ')}`, 'info');
    } else {
        showAlert(`No habits completed on ${date.toLocaleDateString()}`, 'info');
    }
}

function switchToLogin() {
    state.currentView = 'login';
    renderLoginPage();
}

function switchToRegister() {
    state.currentView = 'register';
    renderRegisterPage();
}

async function logout() {
    auth.logout();
    state.currentUser = null;
    renderLoginPage();
    showAlert('Logged out successfully!', 'success');
}

// Initialize app
async function initApp() {
    if (auth.isAuthenticated) {
        try {
            state.currentUser = await auth.getCurrentUser();
            renderDashboard();
        } catch (error) {
            auth.logout();
            renderLoginPage();
        }
    } else {
        renderLoginPage();
    }
}

// Start app when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
