import networkx as nx
import random

class GraphService:
    def __init__(self):
        self.G = nx.DiGraph()
        self.generate_synthetic_data()

    def generate_synthetic_data(self):
        """Creates a realistic banking transaction network with hidden laundering cycles."""
        self.G.clear()
        
        # 1. Create 50 normal accounts
        accounts = [f"ACC_{i:03d}" for i in range(1, 51)]
        for acc in accounts:
            self.G.add_node(acc, type="standard")

        # 2. Add ~150 random 'safe' transactions
        for _ in range(150):
            u, v = random.sample(accounts, 2)
            amount = random.randint(10, 5000)
            self.G.add_edge(u, v, value=amount)

        # 3. Inject a 'Money Laundering Ring' (A -> B -> C -> D -> A)
        bad_actors = ["BAD_001", "BAD_002", "BAD_003", "BAD_004"]
        for i in range(len(bad_actors)):
            u = bad_actors[i]
            v = bad_actors[(i + 1) % len(bad_actors)]
            self.G.add_node(u, type="suspicious")
            self.G.add_edge(u, v, value=50000) # High value layering

        # 4. Inject a 'Smurfing' Hub
        hub = "HUB_WASH"
        self.G.add_node(hub, type="hub")
        smurfs = [f"SMURF_{i}" for i in range(5)]
        for smurf in smurfs:
            self.G.add_edge(smurf, hub, value=9900) # Just below 10k reporting limit

    def get_full_analysis(self):
        """Analyzes the graph for suspicious patterns."""
        # Algorithm 1: Simple Cycle Detection (Finds Circular Flows)
        try:
            cycles = list(nx.simple_cycles(self.G))
        except:
            cycles = []
            
        suspicious_nodes = set()
        for cycle in cycles:
            if len(cycle) > 2: # Ignore simple back-and-forth
                for node in cycle:
                    suspicious_nodes.add(node)

        # Algorithm 2: Degree Centrality (Finds Hubs)
        centrality = nx.degree_centrality(self.G)
        hub_threshold = sorted(centrality.values(), reverse=True)[2] # Top 3 nodes
        for node, score in centrality.items():
            if score >= hub_threshold:
                suspicious_nodes.add(node)

        # Prepare data for frontend (react-force-graph format)
        nodes = []
        for node, data in self.G.nodes(data=True):
            nodes.append({
                "id": node,
                "type": data.get("type", "standard"),
                "val": 10 if node in suspicious_nodes else 5
            })

        links = []
        for u, v, data in self.G.edges(data=True):
            links.append({
                "source": u,
                "target": v,
                "value": data.get("value", 1)
            })

        return {
            "graph": {"nodes": nodes, "links": links},
            "suspicious_nodes": list(suspicious_nodes),
            "stats": {
                "total_accounts": self.G.number_of_nodes(),
                "total_transactions": self.G.number_of_edges(),
                "detected_rings": len(cycles)
            }
        }
