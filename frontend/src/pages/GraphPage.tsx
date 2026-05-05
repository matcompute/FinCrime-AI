import { useState, useEffect, useRef } from 'react';
import ForceGraph2D from 'react-force-graph-2d';
import { Shield, AlertTriangle, Search, Activity, Database, Info } from 'lucide-react';
import api from '../api/client';

export default function GraphPage() {
  const [graphData, setGraphData] = useState({ nodes: [], links: [] });
  const [selectedNode, setSelectedNode] = useState<any>(null);
  const [suspiciousNodes, setSuspiciousNodes] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const fgRef = useRef<any>();

  useEffect(() => {
    fetchGraph();
  }, []);

  const fetchGraph = async () => {
    console.log("FETCHING GRAPH...");
    try {
      const res = await api.get('/graph');
      console.log("GRAPH DATA RECEIVED:", res.data);
      setGraphData(res.data.graph);
      setSuspiciousNodes(res.data.suspicious_nodes);
      setLoading(false);
    } catch (err) {
      console.error("GRAPH FETCH ERROR:", err);
      setLoading(false);
    }
  };

  const handleNodeClick = (node: any) => {
    setSelectedNode(node);
    if (fgRef.current) {
      fgRef.current.centerAt(node.x, node.y, 1000);
      fgRef.current.zoom(2.5, 1000);
    }
  };

  return (
    <div className="app-container">
      {/* Sidebar */}
      <div className="sidebar">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <Shield color="#38bdf8" size={32} />
          <h1 style={{ margin: 0, fontSize: '24px', letterSpacing: '-1px' }}>FinCrime AI</h1>
        </div>

        <div className="crimelog-card" style={{ marginBottom: '24px', borderLeft: '4px solid #ef4444' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#ef4444', marginBottom: '8px' }}>
            <AlertTriangle size={16} />
            <span style={{ fontSize: '12px', fontWeight: 700 }}>AML THREAT DETECTED</span>
          </div>
          <p style={{ margin: 0, fontSize: '13px', color: '#94a3b8' }}>
            System found {suspiciousNodes.length} accounts involved in potential circular transaction rings.
          </p>
        </div>

        <div style={{ flex: 1, overflowY: 'auto' }}>
          <h3 style={{ fontSize: '14px', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px' }}>System Logs</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {suspiciousNodes.map(nodeId => (
              <div key={nodeId} className="crimelog-card" style={{ marginTop: 0, padding: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '12px', fontWeight: 600 }}>{nodeId}</span>
                  <span className="status-badge status-suspicious">High Risk</span>
                </div>
                <div style={{ fontSize: '11px', color: '#94a3b8', marginTop: '4px' }}>
                   Pattern: Potential Layering Cycle
                </div>
              </div>
            ))}
          </div>
        </div>

        <button className="action-btn" onClick={fetchGraph}>
          RUN RE-SCAN ENGINE
        </button>
      </div>

      {/* Graph Area */}
      <div className="graph-viewport">
        {loading ? (
          <div style={{ position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', textAlign: 'center' }}>
            <Activity className="spinner" size={48} color="#38bdf8" />
            <p>Analyzing Transaction Network...</p>
          </div>
        ) : (
          <ForceGraph2D
            ref={fgRef}
            graphData={graphData}
            width={window.innerWidth - 350}
            height={window.innerHeight}
            nodeLabel="id"
            nodeColor={node => suspiciousNodes.includes((node as any).id) ? '#ef4444' : '#22c55e'}
            nodeRelSize={6}
            linkColor={() => 'rgba(255,255,255,0.1)'}
            linkDirectionalParticles={2}
            linkDirectionalParticleSpeed={d => (d as any).value * 0.001}
            onNodeClick={handleNodeClick}
            backgroundColor="#020617"
          />
        )}

        {/* Selected Node Info */}
        {selectedNode && (
          <div className="node-info-float" style={{ pointerEvents: 'auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '16px' }}>
              <div>
                <div style={{ fontSize: '10px', color: '#94a3b8', textTransform: 'uppercase' }}>Account ID</div>
                <div style={{ fontSize: '20px', fontWeight: 700 }}>{selectedNode.id}</div>
              </div>
              <span className={`status-badge ${suspiciousNodes.includes(selectedNode.id) ? 'status-suspicious' : 'status-safe'}`}>
                {suspiciousNodes.includes(selectedNode.id) ? 'Suspicious' : 'Verified'}
              </span>
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
               <div className="crimelog-card" style={{ margin: 0, padding: '10px' }}>
                 <div style={{ fontSize: '10px', color: '#94a3b8' }}>In-Degree</div>
                 <div style={{ fontSize: '16px' }}>{selectedNode.val || 0}</div>
               </div>
               <div className="crimelog-card" style={{ margin: 0, padding: '10px' }}>
                 <div style={{ fontSize: '10px', color: '#94a3b8' }}>Risk Score</div>
                 <div style={{ fontSize: '16px', color: suspiciousNodes.includes(selectedNode.id) ? '#ef4444' : 'inherit' }}>
                    {suspiciousNodes.includes(selectedNode.id) ? '98%' : '2%'}
                 </div>
               </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
