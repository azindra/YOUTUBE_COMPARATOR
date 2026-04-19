/**
 * Format large numbers into human-readable strings.
 * Use Copilot to fill in each function body.
 */

// 1200000 → "1.2M", 45000 → "45K", 999 → "999"
export function formatCount(n) {
  if (n >= 1_000_000) return (n / 1_000_000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1_000) return (n / 1_000).toFixed(1).replace(/\.0$/, '') + 'K';
  return n.toString();
}

// 0.0342 → "3.4%"
export function formatPercent(n, decimals = 1) {
  return (n * 100).toFixed(decimals).replace(/\.0+$/, '') + '%';
}

// "2024-01-15T10:30:00Z" → "Jan 2024"
export function formatMonthYear(isoString) {
  const d = new Date(isoString);
  return d.toLocaleString('en-US', { month: 'short', year: 'numeric' });
}

// 142 (seconds) → "2:22", 3661 → "1:01:01"
export function formatDuration(seconds) {
  seconds = Math.round(seconds);
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;
  if (h > 0) return `${h}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  return `${m}:${s.toString().padStart(2, '0')}`;
}

// 1.7 → "1.7 / week", 0.5 → "2 / month"
export function formatFrequency(perWeek) {
  if (perWeek >= 1) {
    return `${perWeek.toFixed(1).replace(/\.0$/, '')} / week`;
  } else {
    // Convert to per month (approx 4.3 weeks per month)
    const perMonth = perWeek * 4.34524;
    return `${Math.round(perMonth)} / month`;
  }
}
