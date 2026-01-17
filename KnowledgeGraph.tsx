import React, { useState } from 'react';

interface KnowledgeNode {
  id: string;
  label: string;
  x: number;
  y: number;
  size?: number;
  color?: string;
  level: number; // 知识层级
  connections: string[];
  description?: string; // 知识点描述
  prerequisites?: string[]; // 前置知识
}

interface KnowledgeGraphProps {
  courseTitle: string;
}

const KnowledgeGraph: React.FC<KnowledgeGraphProps> = ({ courseTitle }) => {
  const [selectedNode, setSelectedNode] = useState<string | null>(null);

  // 基于几何学科真实知识体系的逻辑性知识图谱
  const nodes: KnowledgeNode[] = [
    // 核心基础概念 - 第0层（最基础）
    { id: 'point', label: '点', x: 15, y: 25, size: 40, color: '#3b82f6', level: 0, connections: ['line', 'angle'], 
      description: '几何中最基本的概念，没有大小和形状，是构成其他几何图形的基础' },
    { id: 'line', label: '线', x: 40, y: 25, size: 40, color: '#3b82f6', level: 0, connections: ['segment', 'ray', 'angle'], 
      description: '由无数个点组成的无限长的几何图形，没有宽度' },
    { id: 'plane', label: '面', x: 65, y: 25, size: 40, color: '#3b82f6', level: 0, connections: ['polygon', 'circle'], 
      description: '由无数条线组成的无限延展的二维空间' },
    { id: 'solid', label: '体', x: 90, y: 25, size: 40, color: '#3b82f6', level: 0, connections: ['polyhedron', 'sphere'], 
      description: '由面围成的具有长度、宽度和高度的三维空间' },
    
    // 基础几何元素 - 第1层（由基础概念构成）
    { id: 'segment', label: '线段', x: 20, y: 50, size: 38, color: '#10b981', level: 1, connections: ['triangle', 'quadrilateral'], 
      description: '直线上两点间的有限部分' },
    { id: 'ray', label: '射线', x: 40, y: 50, size: 38, color: '#10b981', level: 1, connections: ['angle'], 
      description: '直线上一点和它一旁的部分' },
    { id: 'angle', label: '角', x: 60, y: 50, size: 38, color: '#10b981', level: 1, connections: ['triangle'], 
      description: '由两条有公共端点的射线组成的几何图形' },
    
    // 平面几何图形 - 第2层（由基础元素构成）
    { id: 'triangle', label: '三角形', x: 15, y: 75, size: 36, color: '#f59e0b', level: 2, connections: ['similar', 'congruent'], 
      description: '由三条线段首尾顺次连接所组成的封闭图形' },
    { id: 'quadrilateral', label: '四边形', x: 40, y: 75, size: 36, color: '#f59e0b', level: 2, connections: ['parallelogram', 'trapezoid'], 
      description: '由四条线段首尾顺次连接所组成的封闭图形' },
    { id: 'circle', label: '圆', x: 65, y: 75, size: 36, color: '#f59e0b', level: 2, connections: ['arc', 'chord', 'tangent'], 
      description: '在平面内到定点的距离等于定长的点的集合' },
    
    // 立体几何图形 - 第2层（由面构成）
    { id: 'polyhedron', label: '多面体', x: 90, y: 75, size: 36, color: '#8b5cf6', level: 2, connections: ['prism', 'pyramid'], 
      description: '由若干个平面多边形围成的立体图形' },
    
    // 几何性质与变换 - 第3层（高级概念）
    { id: 'similar', label: '相似', x: 10, y: 95, size: 32, color: '#ef4444', level: 3, connections: [], 
      description: '形状相同但大小不一定相同的图形' },
    { id: 'congruent', label: '全等', x: 25, y: 95, size: 32, color: '#ef4444', level: 3, connections: [], 
      description: '形状和大小都相同的图形' },
    { id: 'transformation', label: '几何变换', x: 50, y: 95, size: 32, color: '#ef4444', level: 3, connections: ['translation', 'rotation', 'reflection'], 
      description: '将一个图形变换成另一个图形的操作' },
    { id: 'coordinate', label: '坐标系', x: 75, y: 95, size: 32, color: '#ef4444', level: 3, connections: ['analytic'], 
      description: '用数字坐标表示点的位置的系统' },
    
    // 解析几何 - 第4层（最高级）
    { id: 'analytic', label: '解析几何', x: 50, y: 115, size: 34, color: '#06b6d4', level: 4, connections: [], 
      description: '用代数方法研究几何图形的数学分支' }
  ];

  // 构建连接线数据
  const getConnections = () => {
    const connections = [];
    for (const node of nodes) {
      for (const connId of node.connections) {
        const targetNode = nodes.find(n => n.id === connId);
        if (targetNode) {
          connections.push({
            source: node,
            target: targetNode
          });
        }
      }
    }
    return connections;
  };

  const connections = getConnections();
  const selectedNodeData = selectedNode ? nodes.find(n => n.id === selectedNode) : null;

  return (
    <div className="w-full">
      {/* 知识图谱标题 */}
      <h5 className="text-sm font-semibold text-slate-800 mb-4 text-center flex items-center justify-center gap-2">
        <span className="material-symbols-outlined text-primary text-sm">schema</span>
        几何学科知识体系 - 逻辑关系图
      </h5>
      
      {/* 知识图谱主区域 */}
      <div className="relative w-full h-[400px] overflow-y-auto bg-white rounded-xl p-4 border border-blue-100 shadow-sm">
        <svg width="100%" height="500" viewBox="0 0 120 140" className="transform scale-90 origin-top">
          {/* 层级参考线 */}
          {[25, 50, 75, 95, 115].map((y, idx) => (
            <line
              key={idx}
              x1="5"
              y1={y}
              x2="115"
              y2={y}
              stroke="#e2e8f0"
              strokeWidth="0.5"
              strokeDasharray="2 2"
              opacity="0.5"
            />
          ))}

          {/* 连接线 - 表示逻辑依赖关系 */}
          {connections.map((conn, idx) => (
            <path
              key={`conn-${idx}`}
              d={`M ${conn.source.x} ${conn.source.y} L ${conn.target.x} ${conn.target.y}`}
              fill="none"
              stroke={conn.source.color || '#3b82f6'}
              strokeWidth="1.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.7"
              className="transition-all duration-300 hover:opacity-100 hover:stroke-width-2"
            >
              {/* 箭头标记 */}
              <marker
                id={`arrow-${idx}`}
                markerWidth="10"
                markerHeight="10"
                refX="9"
                refY="3"
                orient="auto"
                markerUnits="strokeWidth"
              >
                <polygon points="0 0, 10 3, 0 6" fill={conn.source.color || '#3b82f6'} />
              </marker>
              <use href={`#arrow-${idx}`} />
            </path>
          ))}

          {/* 知识节点 */}
          {nodes.map((node) => (
            <g key={node.id} className="group cursor-pointer">
              {/* 节点选择状态 */}
              {selectedNode === node.id && (
                <circle
                  cx={node.x}
                  cy={node.y}
                  r={(node.size || 36) * 1.3}
                  fill={node.color || '#3b82f6'}
                  opacity="0.1"
                  className="transition-all duration-300"
                />
              )}
              
              {/* 节点主体 */}
              <circle
                cx={node.x}
                cy={node.y}
                r={node.size || 36}
                fill={node.color || '#3b82f6'}
                stroke="white"
                strokeWidth="2"
                className={`transition-all duration-400 ${selectedNode === node.id ? 'scale-110 shadow-lg' : 'hover:scale-105 hover:shadow-md'}`}
                onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              />
              
              {/* 节点标签 */}
              <text
                x={node.x}
                y={node.y + 3}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="3.2"
                fill="white"
                fontWeight="bold"
                className="pointer-events-none transition-all duration-400 group-hover:scale-110"
                onClick={() => setSelectedNode(selectedNode === node.id ? null : node.id)}
              >
                {node.label}
              </text>
              
              {/* 层级指示器 */}
              <circle
                cx={node.x + (node.size || 36) - 5}
                cy={node.y - (node.size || 36) + 5}
                r="3"
                fill="white"
                stroke={node.color || '#3b82f6'}
                strokeWidth="1"
                className="pointer-events-none"
              />
              <text
                x={node.x + (node.size || 36) - 5}
                y={node.y - (node.size || 36) + 4}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize="1.8"
                fill={node.color || '#3b82f6'}
                fontWeight="bold"
                className="pointer-events-none"
              >
                {node.level}
              </text>
            </g>
          ))}
        </svg>
      </div>

      {/* 知识点详情面板 */}
      {selectedNodeData && (
        <div className="mt-6 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border border-blue-100 shadow-sm">
          <div className="flex justify-between items-start mb-3">
            <h4 className="text-base font-bold text-slate-800 flex items-center gap-2">
              <span className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedNodeData.color }}></span>
              {selectedNodeData.label}
            </h4>
            <span className="text-xs font-medium bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
              层级 {selectedNodeData.level}
            </span>
          </div>
          
          <p className="text-sm text-slate-600 mb-3 leading-relaxed">
            {selectedNodeData.description}
          </p>
          
          {selectedNodeData.prerequisites && selectedNodeData.prerequisites.length > 0 && (
            <div className="mb-3">
              <p className="text-xs font-semibold text-slate-700 mb-1">前置知识：</p>
              <div className="flex flex-wrap gap-2">
                {selectedNodeData.prerequisites.map((prereq, idx) => {
                  const prereqNode = nodes.find(n => n.id === prereq);
                  return (
                    <span
                      key={idx}
                      className="text-xs bg-white px-2 py-1 rounded-full border border-slate-200 flex items-center gap-1"
                      style={{ borderColor: prereqNode?.color || '#3b82f6' }}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: prereqNode?.color || '#3b82f6' }}></span>
                      {prereqNode?.label}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
          
          {selectedNodeData.connections && selectedNodeData.connections.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-slate-700 mb-1">后续知识：</p>
              <div className="flex flex-wrap gap-2">
                {selectedNodeData.connections.map((conn, idx) => {
                  const connNode = nodes.find(n => n.id === conn);
                  return (
                    <span
                      key={idx}
                      className="text-xs bg-white px-2 py-1 rounded-full border border-slate-200 flex items-center gap-1"
                      style={{ borderColor: connNode?.color || '#3b82f6' }}
                    >
                      <span className="w-2 h-2 rounded-full" style={{ backgroundColor: connNode?.color || '#3b82f6' }}></span>
                      {connNode?.label}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      )}

      {/* 层级说明 */}
      <div className="mt-6 text-xs text-gray-500 text-center flex items-center justify-center gap-6">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-500"></span>
          <span>核心概念</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-green-500"></span>
          <span>基础元素</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
          <span>几何图形</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-red-500"></span>
          <span>性质与变换</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
          <span>高级应用</span>
        </div>
      </div>
    </div>
  );
};

export default KnowledgeGraph;