/**
 * PostingHeatmap — grid showing when each channel posts most frequently.
 *
 * Props:
 *   videosA: Video[]
 *   videosB: Video[]
 *   nameA: string
 *   nameB: string
 *
 * Use Copilot to implement:
 * - Build a 7 (days) x 4 (time buckets) grid for each channel
 *   Time buckets: Morning (6-12), Afternoon (12-18), Evening (18-24), Night (0-6)
 *   Days: Mon Tue Wed Thu Fri Sat Sun
 * - Cell color intensity = number of uploads in that slot
 *   Low = dark cell, High = bright red (A) or bright blue (B)
 * - Show both channels side by side with their names as headers
 * - Tooltip on hover showing exact upload count
 * - Legend: "More uploads →" with color gradient strip
 * - Chart title: "Upload timing pattern"
 * - Implemented as a pure CSS/div grid (no chart library needed)
 */
export default function PostingHeatmap({ videosA, videosB, nameA, nameB }) {
  // TODO: implement using Copilot
  return <div />
}
