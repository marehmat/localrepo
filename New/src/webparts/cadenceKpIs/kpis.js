/* eslint-disable no-undef */
/* ============================================================================
   1. Sample KPI array with new overwriteHTML property
   ========================================================================== */

const kpis = [
  { 
    id: 1, 
    name: 'Revenue YTD', 
    value: '$8.4M', 
    sort: 1, 
    span: 2,
    styling: { bg: '#2563eb', fg: '#ffffff' },
    overwriteHTML: '<div class="custom-revenue"><h3>💰 Revenue Dashboard</h3><p class="big-number">$8.4M</p><small>↗️ +12% YTD</small></div>'
  },
  { 
    id: 2, 
    name: 'Active Users', 
    value: '45,810', 
    sort: 2, 
    span: 1,
    styling: { bg: '#0f766e', fg: '#ffffff' }
    // No overwriteHTML - will use default layout
  },
  { 
    id: 3, 
    name: 'Net Promoter', 
    value: '62', 
    sort: 4, 
    span: 1,
    styling: { bg: '#fbbf24', fg: '#1f2937' },
    overwriteHTML: '<div class="nps-custom"><div class="nps-score">62</div><div class="nps-label">NPS Score</div><div class="nps-status">😊 Good</div></div>'
  },
  { 
    id: 4, 
    name: 'Churn Rate', 
    value: '2.8%', 
    sort: 3, 
    span: 1,
    styling: { bg: '#dc2626', fg: '#ffffff' }
    // No overwriteHTML - will use default layout
  },
  { 
    id: 5, 
    name: 'Tickets Open', 
    value: '128', 
    sort: 5, 
    span: 1,
    styling: { bg: '#6b7280', fg: '#ffffff' },
    overwriteHTML: '' // Empty string - will fall back to default
  }
];

/* ============================================================================
   2. Enhanced render function with overwriteHTML support
   ========================================================================== */

export function renderKPIs(data) {
  const container = document.getElementById('appDiv');
  if (!container) return;
  console.log(data);
  console.log(kpis);

  /* 2-A. Sort by sort order then build HTML */
  const html = data
    .sort((a, b) => a.sort - b.sort)
    .map(obj => {
      /* Dynamic style via CSS custom properties */
      const style = `
        --bg:${obj.styling?.bg ?? '#f3f4f6'};
        --fg:${obj.styling?.fg ?? '#111827'};
        grid-column: span ${Number(obj.span) || 1};
      `;

      /* Check if overwriteHTML exists and is not empty */
      const hasCustomHTML = obj.overwriteHTML && obj.overwriteHTML.trim() !== '';
      
      /* Generate content based on overwriteHTML property */
      const content = hasCustomHTML 
        ? obj.overwriteHTML 
        : `
          <span class="kpi-name">${obj.name}</span>
          <span class="kpi-value">${obj.value}</span>
        `;

      return `
        <section id="kpi-${obj.id}" class="kpi-card" style="${style}">
          ${content}
        </section>
      `;
    })
    .join('');

  container.innerHTML = html;
}


