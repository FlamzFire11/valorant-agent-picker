
const agents = [
  "Astra", "Breach", "Brimstone", "Chamber", "Clove", "Cypher",
  "Deadlock", "Fade", "Gekko", "Harbor", "Iso", "Jett",
  "KAY/O", "Killjoy", "Neon", "Omen", "Phoenix", "Raze",
  "Reyna", "Sage", "Skye", "Sova", "Tejo", "Veto",
  "Viper", "Vyse", "Waylay", "Yoru"
];

let history = [];

function pickAgent() {
  let agent;
  while (true) {
    agent = agents[Math.floor(Math.random() * agents.length)];

    if (history.length >= 2 && agent === history[history.length - 2]) continue;
    if (history.length >= 3 && agent === history[history.length - 3]) continue;
    break;
  }

  history.push(agent);
  if (history.length > 3) history.shift();
  return agent;
}

document.getElementById("pickBtn").addEventListener("click", () => {
  const agent = pickAgent();
  document.getElementById("agentDisplay").textContent = agent;
  document.getElementById("history").textContent = 
    `Previous picks: ${history.slice(0, -1).join(", ")}`;
});
