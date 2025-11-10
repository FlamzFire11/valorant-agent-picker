import random

agents = [
    "Astra", "Breach", "Brimstone", "Chamber", "Clove", "Cypher",
    "Deadlock", "Fade", "Gekko", "Harbor", "Iso", "Jett",
    "KAY/O", "Killjoy", "Neon", "Omen", "Phoenix", "Raze",
    "Reyna", "Sage", "Skye", "Sova", "Tejo", "Veto",
    "Viper", "Vyse", "Waylay", "Yoru"
]

history = []  # keep track of the last few picks

def pick_agent():
    global history
    while True:
        agent = random.choice(agents)
        # Check restriction: cannot pick agent from 2 turns ago
        if len(history) >= 2 and agent == history[-2]:
            continue
        # cannot pick agent from 3 turns ago
        if len(history) >= 3 and agent == history[-3]:
            continue
        return agent
pick_agent()
# while True:
#     agent = pick_agent()
#     print(f"Your agent: {agent}")
#     history.append(agent)
#     # keep history manageable (only need last 3)
#     if len(history) > 3:
#         history.pop(0)
#     input("Press Enter to pick again...")



    
