// ============================================
// CLEAEN - MAIN JAVASCRIPT
// Full functionality for all pages
// ============================================

// State Management
const AppState = {
  user: null,
  devices: [],
  challenges: [],
  energyData: [],
  settings: {
    darkMode: true,
    autoOptimize: true,
    notifications: true
  }
};

// ============================================
// NAVIGATION & MOBILE MENU
// ============================================

document.addEventListener('DOMContentLoaded', () => {
  initializeApp();
});

function initializeApp() {
  setupNavigation();
  setupScrollEffects();
  setupFAQ();
  setupAuth();
  setupOnboarding();
  setupDashboard();
  setupSettings();
  setupLeaderboard();
  loadUserData();
}

function setupNavigation() {
  const mobileToggle = document.getElementById('mobileMenuToggle');
  const navLinks = document.querySelector('.nav-links');
  const menuToggle = document.getElementById('menuToggle');
  const sidebar = document.getElementById('sidebar');

  if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      mobileToggle.classList.toggle('active');
    });
  }

  if (menuToggle && sidebar) {
    menuToggle.addEventListener('click', () => {
      sidebar.classList.toggle('active');
    });
  }
}

function setupScrollEffects() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });
}

function setupFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');
  
  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    question.addEventListener('click', () => {
      const isActive = item.classList.contains('active');
      
      // Close all FAQ items
      faqItems.forEach(i => i.classList.remove('active'));
      
      // Open clicked item if it wasn't active
      if (!isActive) {
        item.classList.add('active');
      }
    });
  });
}

// ============================================
// AUTHENTICATION
// ============================================

function setupAuth() {
  const loginForm = document.getElementById('loginForm');
  const signupForm = document.getElementById('signupForm');

  if (loginForm) {
    loginForm.addEventListener('submit', handleLogin);
  }

  if (signupForm) {
    signupForm.addEventListener('submit', handleSignup);
  }
}

function handleLogin(e) {
  e.preventDefault();
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;

  // Simulate authentication
  if (email && password) {
    const user = {
      name: 'John Doe',
      email: email,
      plan: 'Pro',
      score: 750
    };
    
    localStorage.setItem('cleaenUser', JSON.stringify(user));
    AppState.user = user;
    
    // Show success and redirect
    showNotification('Login successful!', 'success');
    setTimeout(() => {
      window.location.href = 'dashboard.html';
    }, 1000);
  }
}

function handleSignup(e) {
  e.preventDefault();
  const name = document.getElementById('fullName').value;
  const email = document.getElementById('email').value;
  const password = document.getElementById('password').value;
  const confirmPassword = document.getElementById('confirmPassword').value;

  if (password !== confirmPassword) {
    showNotification('Passwords do not match!', 'error');
    return;
  }

  if (name && email && password) {
    const user = {
      name: name,
      email: email,
      plan: 'Free',
      score: 0
    };
    
    localStorage.setItem('cleaenUser', JSON.stringify(user));
    AppState.user = user;
    
    showNotification('Account created successfully!', 'success');
    setTimeout(() => {
      window.location.href = 'onboarding.html';
    }, 1000);
  }
}

function logout() {
  localStorage.removeItem('cleaenUser');
  localStorage.removeItem('cleaenOnboarded');
  AppState.user = null;
  window.location.href = 'index.html';
}

// ============================================
// ONBOARDING
// ============================================

let currentStep = 1;
const totalSteps = 4;

function setupOnboarding() {
  if (!document.querySelector('.onboarding-page')) return;

  updateProgress();
  
  const skipBtn = document.getElementById('skipOnboarding');
  if (skipBtn) {
    skipBtn.addEventListener('click', completeOnboarding);
  }
}

function nextStep() {
  if (currentStep < totalSteps) {
    document.getElementById(`step${currentStep}`).classList.remove('active');
    currentStep++;
    document.getElementById(`step${currentStep}`).classList.add('active');
    updateProgress();
  }
}

function prevStep() {
  if (currentStep > 1) {
    document.getElementById(`step${currentStep}`).classList.remove('active');
    currentStep--;
    document.getElementById(`step${currentStep}`).classList.add('active');
    updateProgress();
  }
}

function updateProgress() {
  const progressFill = document.getElementById('progressFill');
  if (progressFill) {
    const progress = (currentStep / totalSteps) * 100;
    progressFill.style.width = `${progress}%`;
  }
}

function completeOnboarding() {
  localStorage.setItem('cleaenOnboarded', 'true');
  showNotification('Setup complete!', 'success');
  setTimeout(() => {
    window.location.href = 'dashboard.html';
  }, 1000);
}

// ============================================
// DASHBOARD
// ============================================

function setupDashboard() {
  if (!document.querySelector('.dashboard-page')) return;

  initializeDashboardData();
  setupDevices();
  setupChallenges();
  setupInsights();
  setupChart();
  updateLiveMetrics();
  setupSettingsTabs();
  setupAnalytics();
  setupDeviceFilters();
  setupChallengeDetails();
  setupThemeToggle();

  // Update metrics every 5 seconds
  setInterval(updateLiveMetrics, 5000);
}

function initializeDashboardData() {
  // Initialize devices
  AppState.devices = [
    { id: 1, name: 'Living Room Lights', icon: '💡', status: 'on', usage: '1.2', category: 'lighting', locked: false },
    { id: 2, name: 'Air Conditioner', icon: '❄️', status: 'on', usage: '3.8', category: 'cooling', locked: false },
    { id: 3, name: 'TV & Entertainment', icon: '📺', status: 'off', usage: '0.0', category: 'entertainment', locked: false },
    { id: 4, name: 'Kitchen Appliances', icon: '🍳', status: 'on', usage: '2.1', category: 'kitchen', locked: false },
    { id: 5, name: 'Washing Machine', icon: '🧺', status: 'off', usage: '0.0', category: 'appliances', locked: false },
    { id: 6, name: 'Water Heater', icon: '🚿', status: 'on', usage: '4.2', category: 'heating', locked: false }
  ];

  // Initialize challenges
  AppState.challenges = [
    { id: 1, title: 'Peak Hour Warrior', description: 'Avoid usage during 5-9PM', progress: 65, reward: '+50 pts', icon: '⚡' },
    { id: 2, title: 'Efficiency Master', description: 'Reduce usage by 15%', progress: 80, reward: '+100 pts', icon: '🎯' },
    { id: 3, title: 'Weekly Saver', description: 'Save $10 this week', progress: 45, reward: '+75 pts', icon: '💰' }
  ];

  loadUserData();
}

function loadUserData() {
  const userDataStr = localStorage.getItem('cleaenUser');
  if (userDataStr) {
    AppState.user = JSON.parse(userDataStr);
    updateUserProfile();
  }
}

function updateUserProfile() {
  if (!AppState.user) return;

  const userNameElements = document.querySelectorAll('.user-name, #userName');
  userNameElements.forEach(el => {
    if (el) el.textContent = AppState.user.name;
  });

  const userAvatarElements = document.querySelectorAll('.user-avatar');
  userAvatarElements.forEach(el => {
    if (el && el.tagName !== 'DIV') return;
    const initials = AppState.user.name
      .split(' ')
      .map(n => n[0])
      .join('')
      .toUpperCase();
    el.textContent = initials;
  });
}

function setupDevices() {
  const devicesGrid = document.getElementById('devicesGrid');
  if (!devicesGrid) return;

  devicesGrid.innerHTML = AppState.devices.map(device => `
    <div class="device-card ${device.status === 'on' ? 'active' : ''}" data-device-id="${device.id}">
      <div class="device-header">
        <div class="device-icon">${device.icon}</div>
        <span class="device-status ${device.status}">${device.status === 'on' ? 'ON' : 'OFF'}</span>
      </div>
      <div class="device-name">${device.name}</div>
      <div class="device-usage">${device.usage} kWh</div>
      <div class="device-actions">
        <button onclick="toggleDevice(${device.id})">${device.status === 'on' ? 'Turn Off' : 'Turn On'}</button>
        <button onclick="lockDevice(${device.id})">${device.locked ? 'Unlock' : 'Lock'}</button>
        <button onclick="showDeviceDetails(${device.id})">Details</button>
      </div>
    </div>
  `).join('');
}

function toggleDevice(deviceId) {
  const device = AppState.devices.find(d => d.id === deviceId);
  if (!device) return;

  if (device.locked) {
    showNotification('Device is locked!', 'warning');
    return;
  }

  device.status = device.status === 'on' ? 'off' : 'on';
  device.usage = device.status === 'on' ? (Math.random() * 4 + 0.5).toFixed(1) : '0.0';
  
  setupDevices();
  updateLiveMetrics();
  showNotification(`${device.name} turned ${device.status}`, 'success');
}

function lockDevice(deviceId) {
  const device = AppState.devices.find(d => d.id === deviceId);
  if (!device) return;

  device.locked = !device.locked;
  setupDevices();
  showNotification(`${device.name} ${device.locked ? 'locked' : 'unlocked'}`, 'info');
}

function showDeviceDetails(deviceId) {
  const device = AppState.devices.find(d => d.id === deviceId);
  if (!device) return;

  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>${device.icon} ${device.name}</h2>
    <div style="margin: 2rem 0;">
      <div style="margin-bottom: 1rem;">
        <strong>Status:</strong> ${device.status.toUpperCase()}
      </div>
      <div style="margin-bottom: 1rem;">
        <strong>Current Usage:</strong> ${device.usage} kWh
      </div>
      <div style="margin-bottom: 1rem;">
        <strong>Category:</strong> ${device.category}
      </div>
      <div style="margin-bottom: 1rem;">
        <strong>Daily Average:</strong> ${(parseFloat(device.usage) * 1.5).toFixed(1)} kWh
      </div>
      <div style="margin-bottom: 2rem;">
        <strong>Monthly Cost:</strong> $${(parseFloat(device.usage) * 0.12 * 30).toFixed(2)}
      </div>
      <div style="margin-top: 1rem;">
        <label style="display: block; margin-bottom: 0.5rem;"><strong>Set Usage Limit (kWh):</strong></label>
        <input type="number" id="usageLimit" value="${device.usage}" min="0" step="0.1" 
          style="width: 100%; padding: 0.75rem; background: var(--bg-card); border: 1px solid var(--border-subtle); border-radius: 0.5rem; color: var(--text-primary);">
      </div>
      <button class="btn btn-primary" onclick="setDeviceLimit(${deviceId})" style="margin-top: 1rem; width: 100%;">
        Set Limit
      </button>
    </div>
  `;
  
  modal.classList.add('active');
}

function setDeviceLimit(deviceId) {
  const limitInput = document.getElementById('usageLimit');
  const limit = parseFloat(limitInput.value);
  
  showNotification(`Usage limit set to ${limit} kWh`, 'success');
  closeModal();
}

function setupChallenges() {
  const challengesGrid = document.getElementById('challengesGrid');
  if (!challengesGrid) return;

  challengesGrid.innerHTML = AppState.challenges.map(challenge => `
    <div class="challenge-card">
      <div class="challenge-header">
        <div class="challenge-icon">${challenge.icon}</div>
        <div class="challenge-reward">${challenge.reward}</div>
      </div>
      <h4 class="challenge-title">${challenge.title}</h4>
      <p class="challenge-description">${challenge.description}</p>
      <div class="challenge-progress-bar">
        <div class="challenge-progress-fill" style="width: ${challenge.progress}%"></div>
      </div>
      <p class="challenge-progress-text">${challenge.progress}% complete</p>
    </div>
  `).join('');
}

function setupInsights() {
  const insightsList = document.getElementById('insightsList');
  if (!insightsList) return;

  const insights = [
    { icon: '💡', title: 'Reduce lighting usage', description: 'Your lighting consumes 25% of total energy. Consider switching to LED bulbs or using natural light during daytime.', action: 'Apply' },
    { icon: '❄️', title: 'AC temperature optimization', description: 'Setting your AC 1°C higher could save $15/month. Current: 20°C, Recommended: 22°C', action: 'Adjust' },
    { icon: '⚡', title: 'Peak hour alert', description: 'You\'re using high power during peak hours (5-9PM). Shifting usage could save 15% on your bill.', action: 'Schedule' }
  ];

  insightsList.innerHTML = insights.map(insight => `
    <div class="insight-card">
      <div class="insight-icon">${insight.icon}</div>
      <div class="insight-content">
        <h4 class="insight-title">${insight.title}</h4>
        <p class="insight-description">${insight.description}</p>
      </div>
      <button class="insight-action">${insight.action}</button>
    </div>
  `).join('');
}

function updateLiveMetrics() {
  // Simulate real-time data updates
  const hour = new Date().getHours();
  const isPeakHour = hour >= 17 && hour <= 21;
  const baseUsage = 2.4;
  const variance = Math.random() * 0.6 - 0.3;
  const peakMultiplier = isPeakHour ? 1.4 : 1.0;
  const currentUsage = ((baseUsage + variance) * peakMultiplier).toFixed(1);

  // Update live energy
  const liveEnergyEl = document.getElementById('liveEnergy');
  if (liveEnergyEl) {
    liveEnergyEl.textContent = `${currentUsage} kWh`;
  }

  // Update eco impact
  const ecoImpactEl = document.getElementById('ecoImpact');
  if (ecoImpactEl) {
    const co2Saved = (parseFloat(currentUsage) * 0.45 * 30).toFixed(1);
    ecoImpactEl.textContent = `${co2Saved} kg`;
  }

  // Update total savings
  const savingsEl = document.getElementById('totalSavings');
  if (savingsEl) {
    const savings = (125 + Math.random() * 10).toFixed(2);
    savingsEl.textContent = `$${savings}`;
  }

  // Update efficiency
  const efficiencyEl = document.getElementById('efficiency');
  if (efficiencyEl) {
    const efficiency = (85 + Math.random() * 10).toFixed(0);
    efficiencyEl.textContent = `${efficiency}%`;
  }

  // Update score progress
  updateScoreDisplay();
}

function updateScoreDisplay() {
  const score = AppState.user?.score || 750;
  const scoreNumber = document.getElementById('scoreNumber');
  if (scoreNumber) {
    scoreNumber.textContent = score;
  }

  // Update score ring
  const scoreProgress = document.getElementById('scoreProgress');
  if (scoreProgress) {
    const maxScore = 1000;
    const progress = (score / maxScore) * 565;
    const offset = 565 - progress;
    scoreProgress.style.strokeDashoffset = offset;
  }

  // Update level
  const userLevel = document.getElementById('userLevel');
  if (userLevel) {
    let level = 'Observer';
    if (score >= 2000) level = 'Grid Master';
    else if (score >= 1000) level = 'Power Saver';
    else if (score >= 500) level = 'Automator';
    else if (score >= 200) level = 'Optimizer';
    
    userLevel.textContent = level;
  }

  // Update level progress
  const levelFill = document.getElementById('levelFill');
  if (levelFill) {
    const nextLevelScore = 1000;
    const progress = ((score % 1000) / 1000) * 100;
    levelFill.style.width = `${progress}%`;
  }
}

function setupChart() {
  const canvas = document.getElementById('energyChart');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const width = canvas.parentElement.offsetWidth;
  const height = 300;
  canvas.width = width;
  canvas.height = height;

  const data = generateChartData('day');
  drawChart(ctx, data, width, height);

  // Chart period buttons
  const chartBtns = document.querySelectorAll('.chart-btn');
  chartBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      chartBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const period = btn.dataset.period;
      const newData = generateChartData(period);
      drawChart(ctx, newData, width, height);
    });
  });
}

function generateChartData(period) {
  const points = period === 'day' ? 24 : period === 'week' ? 7 : 30;
  return Array.from({ length: points }, () => Math.random() * 5 + 1);
}

function drawChart(ctx, data, width, height) {
  ctx.clearRect(0, 0, width, height);
  
  const padding = 40;
  const chartWidth = width - 2 * padding;
  const chartHeight = height - 2 * padding;
  const max = Math.max(...data);
  const barWidth = chartWidth / data.length;

  // Draw bars
  data.forEach((value, index) => {
    const barHeight = (value / max) * chartHeight;
    const x = padding + index * barWidth;
    const y = height - padding - barHeight;

    // Gradient
    const gradient = ctx.createLinearGradient(0, y, 0, height - padding);
    gradient.addColorStop(0, '#4ADE80');
    gradient.addColorStop(1, '#1E5631');

    ctx.fillStyle = gradient;
    ctx.fillRect(x + barWidth * 0.1, y, barWidth * 0.8, barHeight);
  });

  // Draw line
  ctx.strokeStyle = '#4ADE80';
  ctx.lineWidth = 2;
  ctx.beginPath();
  
  data.forEach((value, index) => {
    const x = padding + index * barWidth + barWidth / 2;
    const y = height - padding - (value / max) * chartHeight;
    
    if (index === 0) {
      ctx.moveTo(x, y);
    } else {
      ctx.lineTo(x, y);
    }
  });
  
  ctx.stroke();

  // Draw dots
  ctx.fillStyle = '#4ADE80';
  data.forEach((value, index) => {
    const x = padding + index * barWidth + barWidth / 2;
    const y = height - padding - (value / max) * chartHeight;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
  });
}

// ============================================
// STAT CARD INTERACTIONS
// ============================================

function showEcoImpact() {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>🌿 Eco Impact Details</h2>
    <div style="margin: 2rem 0;">
      <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-card); border-radius: 0.75rem;">
        <h3 style="margin-bottom: 1rem;">CO₂ Saved This Month</h3>
        <div style="font-size: 3rem; font-weight: 800; color: var(--accent-green); margin-bottom: 0.5rem;">24.5 kg</div>
        <p style="color: var(--text-tertiary);">Equivalent to planting 2 trees</p>
      </div>
      
      <h4 style="margin-bottom: 1rem;">Your Environmental Impact:</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle);">
          <strong>Energy Saved:</strong> 156 kWh this month
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle);">
          <strong>Water Saved:</strong> 450 liters (indirect)
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle);">
          <strong>Carbon Offset:</strong> 24.5 kg CO₂
        </li>
        <li style="padding: 0.75rem 0;">
          <strong>Trees Equivalent:</strong> 2.1 trees
        </li>
      </ul>
    </div>
  `;
  
  modal.classList.add('active');
}

function showSavings() {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>💰 Total Savings Breakdown</h2>
    <div style="margin: 2rem 0;">
      <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-card); border-radius: 0.75rem;">
        <h3 style="margin-bottom: 1rem;">This Month</h3>
        <div style="font-size: 3rem; font-weight: 800; color: var(--accent-green); margin-bottom: 0.5rem;">$124.50</div>
        <p style="color: var(--success-green);">↑ 12% vs last month ($111.16)</p>
      </div>
      
      <h4 style="margin-bottom: 1rem;">Savings by Category:</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>Lighting</span>
          <strong style="color: var(--accent-green);">$32.40</strong>
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>Cooling/Heating</span>
          <strong style="color: var(--accent-green);">$56.80</strong>
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>Appliances</span>
          <strong style="color: var(--accent-green);">$23.10</strong>
        </li>
        <li style="padding: 0.75rem 0; display: flex; justify-content: space-between;">
          <span>Peak Hour Avoidance</span>
          <strong style="color: var(--accent-green);">$12.20</strong>
        </li>
      </ul>
    </div>
  `;
  
  modal.classList.add('active');
}

function showLiveEnergy() {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  const hour = new Date().getHours();
  const isPeakHour = hour >= 17 && hour <= 21;
  
  modalBody.innerHTML = `
    <h2>⚡ Live Energy Usage</h2>
    <div style="margin: 2rem 0;">
      <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-card); border-radius: 0.75rem;">
        <h3 style="margin-bottom: 1rem;">Current Consumption</h3>
        <div style="font-size: 3rem; font-weight: 800; color: var(--accent-green); margin-bottom: 0.5rem;">2.4 kWh</div>
        <p style="color: ${isPeakHour ? 'var(--warning)' : 'var(--text-tertiary)'};">
          ${isPeakHour ? '⚠️ Peak Hour - Higher rates apply' : '✓ Off-peak - Standard rates'}
        </p>
      </div>
      
      <h4 style="margin-bottom: 1rem;">Real-time Breakdown:</h4>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>💡 Lighting</span>
          <strong>1.2 kWh</strong>
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>❄️ Air Conditioning</span>
          <strong>3.8 kWh</strong>
        </li>
        <li style="padding: 0.75rem 0; border-bottom: 1px solid var(--border-subtle); display: flex; justify-content: space-between;">
          <span>🍳 Kitchen</span>
          <strong>2.1 kWh</strong>
        </li>
        <li style="padding: 0.75rem 0; display: flex; justify-content: space-between;">
          <span>🚿 Water Heater</span>
          <strong>4.2 kWh</strong>
        </li>
      </ul>
    </div>
  `;
  
  modal.classList.add('active');
}

function showEfficiency() {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>📊 Cleaning Efficiency</h2>
    <div style="margin: 2rem 0;">
      <div style="margin-bottom: 2rem; padding: 1.5rem; background: var(--bg-card); border-radius: 0.75rem;">
        <h3 style="margin-bottom: 1rem;">Overall Efficiency</h3>
        <div style="font-size: 3rem; font-weight: 800; color: var(--accent-green); margin-bottom: 0.5rem;">87%</div>
        <p style="color: var(--success-green);">↑ 5% improvement this week</p>
      </div>
      
      <h4 style="margin-bottom: 1rem;">Efficiency Factors:</h4>
      <div style="display: flex; flex-direction: column; gap: 1rem;">
        <div style="padding: 1rem; background: var(--bg-card); border-radius: 0.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Energy Reduction</span>
            <strong>92%</strong>
          </div>
          <div style="height: 8px; background: var(--bg-elevated); border-radius: 4px; overflow: hidden;">
            <div style="width: 92%; height: 100%; background: linear-gradient(90deg, var(--accent-green), var(--primary-green));"></div>
          </div>
        </div>
        
        <div style="padding: 1rem; background: var(--bg-card); border-radius: 0.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Automation Usage</span>
            <strong>85%</strong>
          </div>
          <div style="height: 8px; background: var(--bg-elevated); border-radius: 4px; overflow: hidden;">
            <div style="width: 85%; height: 100%; background: linear-gradient(90deg, var(--accent-green), var(--primary-green));"></div>
          </div>
        </div>
        
        <div style="padding: 1rem; background: var(--bg-card); border-radius: 0.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Consistency</span>
            <strong>88%</strong>
          </div>
          <div style="height: 8px; background: var(--bg-elevated); border-radius: 4px; overflow: hidden;">
            <div style="width: 88%; height: 100%; background: linear-gradient(90deg, var(--accent-green), var(--primary-green));"></div>
          </div>
        </div>
        
        <div style="padding: 1rem; background: var(--bg-card); border-radius: 0.5rem;">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Peak Hour Avoidance</span>
            <strong>83%</strong>
          </div>
          <div style="height: 8px; background: var(--bg-elevated); border-radius: 4px; overflow: hidden;">
            <div style="width: 83%; height: 100%; background: linear-gradient(90deg, var(--accent-green), var(--primary-green));"></div>
          </div>
        </div>
      </div>
    </div>
  `;
  
  modal.classList.add('active');
}

function closeModal() {
  const modal = document.getElementById('detailModal');
  if (modal) {
    modal.classList.remove('active');
  }
}

// Close modal on background click
document.addEventListener('click', (e) => {
  const modal = document.getElementById('detailModal');
  if (e.target === modal) {
    closeModal();
  }
});

// ============================================
// SETTINGS
// ============================================

function setupSettingsTabs() {
  const settingsTabs = document.querySelectorAll('.settings-tab');
  const settingsPanels = document.querySelectorAll('.settings-panel');

  settingsTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      const targetPanel = tab.dataset.tab;
      
      // Remove active class from all tabs and panels
      settingsTabs.forEach(t => t.classList.remove('active'));
      settingsPanels.forEach(p => p.classList.remove('active'));
      
      // Add active class to clicked tab and corresponding panel
      tab.classList.add('active');
      document.getElementById(targetPanel).classList.add('active');
    });
  });

  // Setup toggle switches
  setupToggles();
}

function setupToggles() {
  const darkModeToggle = document.getElementById('darkModeToggle');
  const autoOptimize = document.getElementById('autoOptimize');
  const limitAlerts = document.getElementById('limitAlerts');

  if (darkModeToggle) {
    darkModeToggle.addEventListener('change', (e) => {
      AppState.settings.darkMode = e.target.checked;
      showNotification(`Dark mode ${e.target.checked ? 'enabled' : 'disabled'}`, 'info');
    });
  }

  if (autoOptimize) {
    autoOptimize.addEventListener('change', (e) => {
      AppState.settings.autoOptimize = e.target.checked;
      showNotification(`Auto-optimization ${e.target.checked ? 'enabled' : 'disabled'}`, 'info');
    });
  }

  if (limitAlerts) {
    limitAlerts.addEventListener('change', (e) => {
      AppState.settings.notifications = e.target.checked;
      showNotification(`Limit alerts ${e.target.checked ? 'enabled' : 'disabled'}`, 'info');
    });
  }
}

function saveProfile() {
  const name = document.getElementById('settingName').value;
  const email = document.getElementById('settingEmail').value;
  const household = document.getElementById('settingHousehold').value;

  if (AppState.user) {
    AppState.user.name = name;
    AppState.user.email = email;
    AppState.user.householdSize = household;
    localStorage.setItem('cleaenUser', JSON.stringify(AppState.user));
    updateUserProfile();
    showNotification('Profile updated successfully!', 'success');
  }
}

// ============================================
// LEADERBOARD
// ============================================

function setupLeaderboard() {
  const leaderboardList = document.getElementById('leaderboardList');
  if (!leaderboardList) return;

  const users = [
    { rank: 4, name: 'Emma W.', initials: 'EW', score: 985, level: 'Automator' },
    { rank: 5, name: 'David R.', initials: 'DR', score: 892, level: 'Automator' },
    { rank: 6, name: 'Sophie T.', initials: 'ST', score: 856, level: 'Automator' },
    { rank: 7, name: 'Alex P.', initials: 'AP', score: 812, level: 'Automator' },
    { rank: 8, name: 'Chris M.', initials: 'CM', score: 784, level: 'Automator' },
    { rank: 9, name: 'Rachel B.', initials: 'RB', score: 756, level: 'Automator' },
    { rank: 10, name: 'You', initials: 'JD', score: 750, level: 'Automator' }
  ];

  leaderboardList.innerHTML = users.map(user => `
    <div class="leaderboard-item ${user.rank === 10 ? 'highlight' : ''}">
      <div class="leaderboard-rank">${user.rank}</div>
      <div class="leaderboard-avatar">${user.initials}</div>
      <div class="leaderboard-info">
        <div class="leaderboard-name">${user.name}</div>
        <div class="leaderboard-level">${user.level}</div>
      </div>
      <div class="leaderboard-score">${user.score}</div>
    </div>
  `).join('');
}

// ============================================
// NOTIFICATIONS
// ============================================

function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 2rem;
    right: 2rem;
    padding: 1rem 1.5rem;
    background: var(--bg-elevated);
    border: 1px solid var(--border-default);
    border-left: 4px solid var(--accent-green);
    border-radius: 0.75rem;
    color: var(--text-primary);
    box-shadow: var(--shadow-lg);
    z-index: 9999;
    animation: slideInRight 0.3s ease-out;
    max-width: 400px;
  `;

  if (type === 'error') {
    notification.style.borderLeftColor = 'var(--error)';
  } else if (type === 'warning') {
    notification.style.borderLeftColor = 'var(--warning)';
  } else if (type === 'success') {
    notification.style.borderLeftColor = 'var(--success-green)';
  }

  notification.textContent = message;
  document.body.appendChild(notification);

  setTimeout(() => {
    notification.style.animation = 'slideOutRight 0.3s ease-out';
    setTimeout(() => {
      document.body.removeChild(notification);
    }, 300);
  }, 3000);
}

// Add notification animation styles
const style = document.createElement('style');
style.textContent = `
  @keyframes slideInRight {
    from {
      transform: translateX(100%);
      opacity: 0;
    }
    to {
      transform: translateX(0);
      opacity: 1;
    }
  }
  
  @keyframes slideOutRight {
    from {
      transform: translateX(0);
      opacity: 1;
    }
    to {
      transform: translateX(100%);
      opacity: 0;
    }
  }
`;
document.head.appendChild(style);

// ============================================
// ANALYTICS PAGE
// ============================================

function setupAnalytics() {
  const dateRange = document.getElementById('dateRange');
  if (dateRange) {
    dateRange.addEventListener('change', (e) => {
      updateAnalyticsData(e.target.value);
    });
  }

  // Setup insight action buttons
  const insightActions = document.querySelectorAll('.insight-action');
  insightActions.forEach(btn => {
    btn.addEventListener('click', function() {
      const action = this.textContent.trim();
      handleInsightAction(action, this);
    });
  });
}

function updateAnalyticsData(period) {
  const stats = {
    week: { consumption: '106 kWh', daily: '15.1 kWh', peak: '5.2 kWh', savings: '$32.40' },
    month: { consumption: '456 kWh', daily: '15.2 kWh', peak: '6.8 kWh', savings: '$124.50' },
    year: { consumption: '5,472 kWh', daily: '15.0 kWh', peak: '8.1 kWh', savings: '$1,489.00' }
  };

  const data = stats[period];
  
  // Update stat cards if they exist
  const statCards = document.querySelectorAll('.stat-card .stat-value');
  if (statCards.length >= 4) {
    statCards[0].textContent = data.consumption;
    statCards[1].textContent = data.daily;
    statCards[2].textContent = data.peak;
    statCards[3].textContent = data.savings;
  }

  showNotification(`Analytics updated to show ${period} data`, 'info');
}

function handleInsightAction(action, button) {
  const card = button.closest('.insight-card');
  const title = card.querySelector('.insight-title').textContent;

  if (action === 'Apply') {
    button.textContent = 'Applied ✓';
    button.style.background = 'var(--success-green)';
    button.style.color = 'white';
    showNotification(`Optimization applied: ${title}`, 'success');
  } else if (action === 'Learn More') {
    const modal = document.getElementById('detailModal');
    const modalBody = document.getElementById('modalBody');
    
    modalBody.innerHTML = `
      <h2>💡 ${title}</h2>
      <div style="margin: 2rem 0;">
        <p style="margin-bottom: 1rem; line-height: 1.7; color: var(--text-secondary);">
          Switching to LED bulbs is one of the most cost-effective energy-saving measures you can take.
        </p>
        
        <h3 style="margin: 1.5rem 0 1rem;">Benefits:</h3>
        <ul style="list-style: none; padding: 0;">
          <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
            ✓ <strong>75% less energy</strong> than traditional bulbs
          </li>
          <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
            ✓ <strong>25x longer lifespan</strong> (up to 25,000 hours)
          </li>
          <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
            ✓ <strong>Save $20/month</strong> on electricity bills
          </li>
          <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
            ✓ <strong>Less heat generation</strong> - safer and more comfortable
          </li>
        </ul>

        <h3 style="margin: 1.5rem 0 1rem;">Estimated ROI:</h3>
        <div style="padding: 1.5rem; background: rgba(78, 222, 128, 0.1); border-radius: 0.75rem; border: 1px solid var(--accent-green);">
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Investment:</span>
            <strong>$60 (6 LED bulbs)</strong>
          </div>
          <div style="display: flex; justify-content: space-between; margin-bottom: 0.5rem;">
            <span>Monthly Savings:</span>
            <strong style="color: var(--success-green);">$20</strong>
          </div>
          <div style="display: flex; justify-content: space-between; padding-top: 0.75rem; border-top: 1px solid var(--border-subtle);">
            <span>Payback Period:</span>
            <strong style="color: var(--accent-green); font-size: 1.25rem;">3 months</strong>
          </div>
        </div>

        <button class="btn btn-primary" onclick="closeModal()" style="width: 100%; margin-top: 1.5rem;">
          Got it, thanks!
        </button>
      </div>
    `;
    
    modal.classList.add('active');
  } else if (action === 'Set Up') {
    button.textContent = 'Setting Up...';
    setTimeout(() => {
      button.textContent = 'Configured ✓';
      button.style.background = 'var(--success-green)';
      button.style.color = 'white';
      showNotification('Water heater timer configured!', 'success');
    }, 1500);
  }
}

// ============================================
// DEVICE FILTERS
// ============================================

function setupDeviceFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  
  filterBtns.forEach(btn => {
    btn.addEventListener('click', function() {
      // Remove active class from all buttons
      filterBtns.forEach(b => b.classList.remove('active'));
      
      // Add active class to clicked button
      this.classList.add('active');
      
      const filter = this.dataset.filter;
      filterDevices(filter);
    });
  });

  // Setup automation toggles
  const automationToggles = document.querySelectorAll('.automation-card .toggle-switch input');
  automationToggles.forEach(toggle => {
    toggle.addEventListener('change', function() {
      const card = this.closest('.automation-card');
      const title = card.querySelector('h4').textContent;
      const statusBadge = card.querySelector('.status-badge');
      
      if (this.checked) {
        statusBadge.textContent = 'Active';
        statusBadge.classList.add('active');
        showNotification(`${title} enabled`, 'success');
      } else {
        statusBadge.textContent = 'Inactive';
        statusBadge.classList.remove('active');
        showNotification(`${title} disabled`, 'info');
      }
    });
  });
}

function filterDevices(filter) {
  const deviceCards = document.querySelectorAll('.device-card');
  let visibleCount = 0;

  deviceCards.forEach(card => {
    const isActive = card.classList.contains('active');
    const status = card.querySelector('.device-status');
    const statusText = status ? status.textContent.toLowerCase() : '';
    
    let shouldShow = false;

    if (filter === 'all') {
      shouldShow = true;
    } else if (filter === 'on') {
      shouldShow = statusText === 'on';
    } else if (filter === 'off') {
      shouldShow = statusText === 'off';
    } else if (filter === 'locked') {
      // Check if device is locked in state
      const deviceId = card.dataset.deviceId;
      const device = AppState.devices.find(d => d.id == deviceId);
      shouldShow = device && device.locked;
    }

    if (shouldShow) {
      card.style.display = '';
      visibleCount++;
    } else {
      card.style.display = 'none';
    }
  });

  const filterName = filter.charAt(0).toUpperCase() + filter.slice(1);
  showNotification(`Showing ${visibleCount} ${filterName} devices`, 'info');
}

// ============================================
// CHALLENGE DETAILS
// ============================================

function setupChallengeDetails() {
  // View Details buttons
  const detailBtns = document.querySelectorAll('.challenge-card .btn-secondary');
  detailBtns.forEach(btn => {
    if (btn.textContent.includes('View Details')) {
      btn.addEventListener('click', function() {
        const card = this.closest('.challenge-card');
        const title = card.querySelector('.challenge-title').textContent;
        const description = card.querySelector('.challenge-description').textContent;
        const progress = card.querySelector('.challenge-progress-fill').style.width;
        const progressText = card.querySelector('.challenge-progress-text').textContent;
        const reward = card.querySelector('.challenge-reward').textContent;
        
        showChallengeDetails(title, description, progress, progressText, reward);
      });
    }
  });

  // Start Challenge buttons
  const startBtns = document.querySelectorAll('.challenge-card .btn-primary');
  startBtns.forEach(btn => {
    if (btn.textContent.includes('Start Challenge')) {
      btn.addEventListener('click', function() {
        const card = this.closest('.challenge-card');
        const title = card.querySelector('.challenge-title').textContent;
        
        // Move from available to active
        card.classList.remove('available-challenge');
        card.classList.add('active-challenge');
        
        // Update button
        this.textContent = 'In Progress';
        this.classList.remove('btn-primary');
        this.classList.add('btn-secondary');
        
        // Add progress bar if not exists
        if (!card.querySelector('.challenge-progress-bar')) {
          const footer = card.querySelector('.challenge-footer');
          const progressHTML = `
            <div class="challenge-progress-bar" style="margin-top: 1rem;">
              <div class="challenge-progress-fill" style="width: 0%"></div>
            </div>
            <p class="challenge-progress-text">0% complete • Just started</p>
          `;
          footer.insertAdjacentHTML('beforebegin', progressHTML);
        }
        
        showNotification(`Challenge started: ${title}`, 'success');
      });
    }
  });
}

function showChallengeDetails(title, description, progress, progressText, reward) {
  const modal = document.getElementById('detailModal');
  const modalBody = document.getElementById('modalBody');
  
  modalBody.innerHTML = `
    <h2>🎯 ${title}</h2>
    <div style="margin: 2rem 0;">
      <div style="padding: 1.5rem; background: var(--bg-card); border-radius: 0.75rem; margin-bottom: 1.5rem;">
        <p style="color: var(--text-secondary); line-height: 1.7; margin-bottom: 1rem;">
          ${description}
        </p>
        <div style="display: flex; align-items: center; gap: 1rem; margin-top: 1rem;">
          <div style="padding: 0.5rem 1rem; background: rgba(78, 222, 128, 0.1); border-radius: 0.5rem; color: var(--accent-green); font-weight: 700;">
            ${reward}
          </div>
          <div style="color: var(--text-tertiary); font-size: 0.875rem;">
            Reward
          </div>
        </div>
      </div>

      <h3 style="margin-bottom: 1rem;">Progress</h3>
      <div style="margin-bottom: 2rem;">
        <div style="height: 12px; background: var(--bg-card); border-radius: 6px; overflow: hidden; margin-bottom: 0.5rem;">
          <div style="height: 100%; width: ${progress}; background: linear-gradient(90deg, var(--accent-green), var(--primary-green)); border-radius: 6px;"></div>
        </div>
        <p style="color: var(--text-secondary); font-size: 0.875rem;">${progressText}</p>
      </div>

      <h3 style="margin-bottom: 1rem;">Tips for Success</h3>
      <ul style="list-style: none; padding: 0;">
        <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
          💡 Check your progress daily in the dashboard
        </li>
        <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
          📊 Use automation to maintain consistency
        </li>
        <li style="padding: 0.75rem; background: var(--bg-card); margin-bottom: 0.5rem; border-radius: 0.5rem;">
          🎯 Set reminder notifications for peak hours
        </li>
        <li style="padding: 0.75rem; background: var(--bg-card); border-radius: 0.5rem;">
          🏆 Share your progress on the leaderboard
        </li>
      </ul>

      <div style="display: flex; gap: 1rem; margin-top: 2rem;">
        <button class="btn btn-secondary" onclick="closeModal()" style="flex: 1;">
          Close
        </button>
        <button class="btn btn-primary" onclick="closeModal(); showNotification('Keep going! You\\'re doing great!', 'success')" style="flex: 1;">
          Continue Challenge
        </button>
      </div>
    </div>
  `;
  
  modal.classList.add('active');
}

// ============================================
// THEME TOGGLE (Light/Dark Mode)
// ============================================

function setupThemeToggle() {
  // Create theme toggle button in header if it doesn't exist
  const header = document.querySelector('.dashboard-header .header-right');
  if (header && !document.getElementById('themeToggle')) {
    const themeBtn = document.createElement('button');
    themeBtn.id = 'themeToggle';
    themeBtn.className = 'icon-btn';
    themeBtn.innerHTML = '<span class="icon">🌙</span>';
    themeBtn.onclick = toggleTheme;
    header.insertBefore(themeBtn, header.firstChild);
  }

  // Also add to landing page nav if present
  const navLinks = document.querySelector('.nav-links');
  if (navLinks && !document.getElementById('landingThemeToggle')) {
    const themeLandingBtn = document.createElement('button');
    themeLandingBtn.id = 'landingThemeToggle';
    themeLandingBtn.className = 'nav-link';
    themeLandingBtn.style.cssText = 'background: none; border: none; cursor: pointer; font-size: 1.25rem;';
    themeLandingBtn.textContent = '🌙';
    themeLandingBtn.onclick = toggleTheme;
    navLinks.insertBefore(themeLandingBtn, navLinks.querySelector('.btn'));
  }

  // Load saved theme
  const savedTheme = localStorage.getItem('cleaenTheme') || 'dark';
  if (savedTheme === 'light') {
    document.body.classList.add('light-mode');
    updateThemeIcon('light');
  }
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  const isLight = document.body.classList.contains('light-mode');
  
  localStorage.setItem('cleaenTheme', isLight ? 'light' : 'dark');
  updateThemeIcon(isLight ? 'light' : 'dark');
  
  showNotification(`${isLight ? 'Light' : 'Dark'} mode enabled`, 'info');
}

function updateThemeIcon(theme) {
  const icons = document.querySelectorAll('#themeToggle .icon, #landingThemeToggle');
  icons.forEach(icon => {
    icon.textContent = theme === 'light' ? '🌙' : '☀️';
  });
}

// ============================================
// UTILITY FUNCTIONS
// ============================================

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#' && href.length > 1) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    }
  });
});

// Initialize
console.log('✨ Cleaen App Initialized');