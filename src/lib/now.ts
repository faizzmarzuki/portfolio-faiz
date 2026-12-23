/** What Faiz is probably doing, from the weekday (0 = Sunday) and hour in Kuala Lumpur. */
export function nowState(day: number, hour: number) {
  if (hour < 7) return { state: "Asleep", activity: "Back in the morning", color: "#8b8b94" };
  if (day === 0 || day === 6)
    return { state: "Off the clock", activity: "Weekend mode", color: "#f5a524" };
  if (hour >= 9 && hour < 18)
    return { state: "At work", activity: "Silverlake Axis", color: "#30c463" };
  if (hour >= 20)
    return { state: "Building", activity: "Aztech IT Solutions", color: "#8638e5" };
  return { state: "Around", activity: "Between work and side projects", color: "#30c463" };
}
