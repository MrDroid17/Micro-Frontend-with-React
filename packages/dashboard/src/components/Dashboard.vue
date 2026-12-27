<template>
  <main class="dashboard">
    <header class="dashboard-header">
      <div>
        <p class="eyebrow">OVERVIEW</p>
        <h1>Dashboard</h1>
        <p class="subtitle">A quick look at your activity and performance.</p>
      </div>
      <span class="date-label">
        <i class="pi pi-calendar" aria-hidden="true"></i>
        Last 7 months
      </span>
    </header>

    <div class="dashboard-content">
      <section class="summary-grid" aria-label="Key metrics">
        <article class="summary-card">
          <div class="summary-top">
            <span>Users</span>
            <span class="metric-icon users-icon">
              <i class="pi pi-users" aria-hidden="true"></i>
            </span>
          </div>
          <strong class="summary-value">12</strong>
          <span class="summary-detail">Number of visitors</span>
        </article>

        <article class="summary-card">
          <div class="summary-top">
            <span>Sales</span>
            <span class="metric-icon sales-icon">
              <i class="pi pi-shopping-bag" aria-hidden="true"></i>
            </span>
          </div>
          <strong class="summary-value">534</strong>
          <span class="summary-detail">Total purchases</span>
        </article>

        <article class="summary-card">
          <div class="summary-top">
            <span>Revenue</span>
            <span class="metric-icon revenue-icon">
              <i class="pi pi-wallet" aria-hidden="true"></i>
            </span>
          </div>
          <strong class="summary-value">$3,200</strong>
          <span class="summary-detail">Income for today</span>
        </article>
      </section>

      <section class="section-block" aria-labelledby="issues-heading">
        <div class="section-heading">
          <div>
            <h2 id="issues-heading">Issue overview</h2>
            <p>Current query and issue status</p>
          </div>
        </div>

        <div class="issue-grid">
          <article class="issue-card">
            <span class="issue-label">Total queries</span>
            <strong>523</strong>
          </article>
          <article class="issue-card">
            <span class="issue-label">Total issues</span>
            <strong>81</strong>
          </article>
          <article class="issue-card">
            <span class="issue-label">Open issues</span>
            <strong class="open-count">21</strong>
          </article>
          <article class="issue-card">
            <span class="issue-label">Closed issues</span>
            <strong class="closed-count">60</strong>
          </article>
        </div>
      </section>

      <section class="chart-card" aria-labelledby="activity-heading">
        <div class="section-heading">
          <div>
            <h2 id="activity-heading">Monthly activity</h2>
            <p>Queries and issues over time</p>
          </div>
        </div>
        <div class="chart-area">
          <Chart type="line" :data="lineData" :options="chartOptions" />
        </div>
      </section>
    </div>
  </main>
</template>

<script>
import 'primevue/resources/themes/saga-blue/theme.css';
import 'primevue/resources/primevue.css';
import 'primeicons/primeicons.css';

import Chart from 'primevue/chart';

export default {
  components: {
    Chart,
  },
  data() {
    return {
      lineData: {
        labels: [
          'January',
          'February',
          'March',
          'April',
          'May',
          'June',
          'July',
        ],
        datasets: [
          {
            label: 'Queries',
            data: [65, 59, 80, 81, 56, 55, 40],
            fill: true,
            backgroundColor: 'rgba(37, 99, 235, 0.08)',
            borderColor: '#2563eb',
            tension: 0.35,
          },
          {
            label: 'Issues',
            data: [28, 48, 40, 19, 86, 27, 60],
            fill: true,
            backgroundColor: 'rgba(20, 184, 166, 0.08)',
            borderColor: '#14b8a6',
            tension: 0.35,
          },
        ],
      },
      chartOptions: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            position: 'bottom',
            labels: {
              usePointStyle: true,
              pointStyle: 'circle',
              padding: 24,
              color: '#64748b',
            },
          },
        },
        scales: {
          x: {
            grid: {
              display: false,
            },
            ticks: {
              color: '#64748b',
            },
          },
          y: {
            beginAtZero: true,
            grid: {
              color: '#e8edf4',
            },
            ticks: {
              color: '#64748b',
            },
          },
        },
      },
    };
  },
};
</script>

<style lang="scss" scoped>
.dashboard {
  min-height: 100vh;
  box-sizing: border-box;
  padding: 2rem clamp(1rem, 4vw, 3.5rem);
  color: #172033;
  background: #f5f7fb;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}

.dashboard-header,
.dashboard-content {
  width: min(100%, 1200px);
  margin: 0 auto;
}

.dashboard-header {
  display: flex;
  align-items: flex-end;
  justify-content: space-between;
  gap: 1.5rem;
  margin-bottom: 2rem;

  h1 {
    margin: 0.25rem 0 0;
    font-size: clamp(1.75rem, 3vw, 2.25rem);
    font-weight: 700;
    letter-spacing: -0.04em;
  }
}

.eyebrow {
  margin: 0;
  color: #2563eb;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
}

.subtitle,
.section-heading p {
  margin: 0.4rem 0 0;
  color: #718096;
  font-size: 0.9rem;
}

.date-label {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.65rem 0.85rem;
  border: 1px solid #e4e9f1;
  border-radius: 0.65rem;
  color: #536176;
  background: #fff;
  font-size: 0.85rem;
  white-space: nowrap;
}

.summary-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

.summary-card,
.issue-card,
.chart-card {
  border: 1px solid #e8edf4;
  border-radius: 0.9rem;
  background: #fff;
  box-shadow: 0 4px 18px rgba(27, 48, 79, 0.04);
}

.summary-card {
  padding: 1.25rem 1.4rem;
}

.summary-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  color: #64748b;
  font-size: 0.9rem;
  font-weight: 600;
}

.metric-icon {
  display: grid;
  width: 2.5rem;
  height: 2.5rem;
  place-items: center;
  border-radius: 0.75rem;
  font-size: 1rem;
}

.users-icon {
  color: #2563eb;
  background: #eff6ff;
}

.sales-icon {
  color: #7c3aed;
  background: #f5f3ff;
}

.revenue-icon {
  color: #0f9f6e;
  background: #ecfdf5;
}

.summary-value {
  display: block;
  margin-top: 1.1rem;
  font-size: 1.9rem;
  font-weight: 700;
  letter-spacing: -0.04em;
}

.summary-detail {
  display: block;
  margin-top: 0.25rem;
  color: #8793a5;
  font-size: 0.82rem;
}

.section-block {
  margin-top: 2rem;
}

.section-heading {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 1rem;

  h2 {
    margin: 0;
    font-size: 1.1rem;
    font-weight: 650;
  }
}

.issue-grid {
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 1rem;
}

.issue-card {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  padding: 1.15rem 1.25rem;

  strong {
    font-size: 1.55rem;
    font-weight: 700;
  }
}

.issue-label {
  color: #718096;
  font-size: 0.85rem;
}

.open-count {
  color: #d97706;
}

.closed-count {
  color: #0f9f6e;
}

.chart-card {
  margin-top: 2rem;
  padding: 1.4rem 1.5rem 1rem;
}

.chart-area {
  position: relative;
  height: 320px;
}

:deep(.p-chart) {
  height: 100%;
}

@media (max-width: 760px) {
  .summary-grid {
    grid-template-columns: 1fr;
  }

  .issue-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 480px) {
  .dashboard-header {
    align-items: flex-start;
    flex-direction: column;
  }

  .issue-grid {
    grid-template-columns: 1fr;
  }

  .chart-card {
    padding: 1.1rem 1rem 0.75rem;
  }

  .chart-area {
    height: 260px;
  }
}
</style>
