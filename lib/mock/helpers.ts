export async function simulateLatency(duration = 120): Promise<void> {
  await new Promise((resolve) => setTimeout(resolve, duration));
}
