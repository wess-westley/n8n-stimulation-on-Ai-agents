# AutoParts Inc. AI Agent System Simulation

A real-time, interactive simulation demonstrating how multiple AI agents collaborate to optimize production, maintenance, quality control, and workforce management in a mid-sized automotive parts manufacturing facility.

## 🎯 Overview

This simulation models a complete AI-powered factory management system where four autonomous agents work together to monitor operations, predict issues, and optimize performance across production lines.

## 🤖 AI Agents

### 1. Quality Control Agent
- **Monitors**: Production defect rates in real-time
- **Triggers**: Alerts when defect rate exceeds 10% threshold
- **Actions**: Recommends machine inspections and corrective measures
- **Goal**: Maintain quality standards and minimize waste

### 2. Maintenance Agent
- **Monitors**: Machine sensor data (temperature, vibration)
- **Predicts**: Equipment failures before they occur
- **Actions**: Schedules preventive maintenance automatically
- **Goal**: Reduce unplanned downtime and extend equipment life

### 3. Production Planning Agent
- **Monitors**: Order progress against deadlines
- **Optimizes**: Resource allocation across production lines
- **Actions**: Reallocates resources to prevent delays, expedites at-risk orders
- **Goal**: Maximize on-time delivery and throughput

### 4. HR/Skill Management Agent
- **Monitors**: Worker skill levels and performance
- **Identifies**: Training gaps and inefficiencies
- **Actions**: Recommends upskilling, dynamically reassigns workers
- **Goal**: Optimize workforce efficiency and capability

## 📊 Key Features

### Real-Time Monitoring
- Live production metrics and KPIs
- Machine health indicators (temperature, vibration, status)
- Order tracking with progress bars
- Worker skill levels and assignments

### Interactive Dashboard
- **5 Core KPIs**: Production time, defect rate, operational machines, parts completed, average worker skill
- **Machine Health Monitor**: Real-time sensor data with critical threshold alerts
- **Workforce Management**: Skill tracking, efficiency metrics, dynamic assignments
- **Production Orders**: Progress tracking, deadline monitoring, status indicators
- **Event Log**: Chronological record of all agent decisions and actions

### Advanced Analytics
- **Downtime Reduction**: Percentage improvement vs. baseline
- **Productivity Gain**: Efficiency increase from agent interventions
- **Cost Savings**: Estimated financial impact
- **AI Recommendations**: Context-aware suggestions for optimization

### Data Export
- Complete simulation data export as JSON
- Includes all metrics, events, machine states, worker data
- Timestamped for analysis and reporting

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required - runs entirely in browser

### Running the Simulation

1. **Start**: Click the "Start" button to begin the simulation
2. **Observe**: Watch as production events occur and AI agents respond
3. **Analyze**: Click "Analytics" to view performance metrics and recommendations
4. **Export**: Click "Export" to download simulation data
5. **Reset**: Click "Reset" to start fresh

### Simulation Controls
- **Play/Pause**: Start or pause the simulation
- **Analytics**: Toggle the analytics dashboard
- **Export**: Download complete simulation data as JSON
- **Reset**: Clear all data and restart from initial state

## 📈 Understanding the Simulation

### Production Flow
1. Parts are manufactured on 3 machines (M1, M2, M3)
2. Each part has a chance of being defective (~8% baseline)
3. Workers are assigned to machines and quality control
4. Orders are fulfilled based on production output

### Agent Interventions
- **Quality alerts** trigger when defect rate > 10%
- **Maintenance scheduling** occurs when temp > 90°C or vibration > 1.0
- **Resource reallocation** happens when orders are at risk
- **Training recommendations** appear when worker skill < 70

### Time Scale
- Simulation runs in "hours" (1 hour = ~0.8 seconds real time)
- Events occur every tick
- Analytics update every 25 hours
- HR interventions every 20 hours

## 🏭 Simulated Components

### Machines (3)
- **Initial State**: Operational, normal temperature/vibration
- **Sensors**: Temperature (70-95°C), Vibration (0.1-1.2)
- **States**: Operational, Maintenance
- **Maintenance Duration**: ~5 hours

### Workers (4)
- **Alice Chen**: Machining specialist (Level 85)
- **Bob Martinez**: Quality control expert (Level 75)
- **Carol Zhang**: Junior machinist (Level 60)
- **David Kim**: Maintenance lead (Level 90)

### Orders (3)
- **O1**: 50 parts, 30h deadline
- **O2**: 75 parts, 45h deadline
- **O3**: 100 parts, 60h deadline

## 📋 Sample Use Cases

### Manufacturing Operations
- Simulate factory operations before implementing real systems
- Test different threshold settings for alerts
- Evaluate ROI of predictive maintenance

### Training & Education
- Demonstrate AI agent concepts
- Teach production optimization
- Illustrate Industry 4.0 principles

### System Design
- Prototype workflow automation
- Design agent interaction patterns
- Model multi-agent systems

## 🔧 Technical Details

### Architecture
- **Frontend**: React with hooks for state management
- **Styling**: Tailwind CSS for responsive design
- **Icons**: Lucide React icon library
- **State Management**: In-memory (no persistence)

### Agent Logic
- **Rule-based**: Deterministic thresholds and conditions
- **Event-driven**: Responds to data changes in real-time
- **Asynchronous**: Agents operate independently
- **Logged**: All decisions recorded for audit trail

### Data Structure
```javascript
{
  machines: [{ id, temp, vibration, status, lastMaintenance }],
  workers: [{ id, name, skill, level, assigned, efficiency }],
  orders: [{ id, parts, deadline, progress, status }],
  production: { total, defects, completed },
  events: [{ id, type, message, time }],
  analytics: { downtimeReduction, productivityGain, costSavings, recommendations }
}
```

## 📊 Exported Data Format

```json
{
  "timestamp": "2024-12-01T10:30:00Z",
  "simulationTime": 100,
  "production": { "total": 250, "defects": 18, "completed": 232 },
  "machines": [...],
  "workers": [...],
  "orders": [...],
  "analytics": {...},
  "events": [...],
  "summary": {
    "defectRate": 7.2,
    "onTimeDelivery": 66.7,
    "operationalMachines": 3,
    "completedOrders": 2
  }
}
```

## 🎓 Learning Objectives

### For Students
- Understand multi-agent system design
- Learn about predictive maintenance
- Explore production optimization concepts

### For Engineers
- See practical AI agent implementation
- Study event-driven architecture patterns
- Analyze workflow automation strategies

### For Business Leaders
- Visualize Industry 4.0 benefits
- Estimate ROI of smart manufacturing
- Understand AI agent capabilities

## 🔮 Future Enhancements

- Machine learning models for better predictions
- Historical trend analysis
- Customizable thresholds and parameters
- Multi-shift scheduling
- Supply chain integration
- Energy consumption tracking
- Real-time collaboration features

## 📝 Notes

- This is a simulation with randomized events, not connected to real equipment
- Agent logic uses simplified rules; production systems would use ML models
- Performance metrics are illustrative and would vary in real implementations
- Worker training effects are accelerated for demonstration purposes

## 🤝 Workflow Integration

This simulation demonstrates concepts that could be implemented in workflow automation platforms like:
- **n8n**: Open-source workflow automation
- **Make.com**: Visual automation platform
- **Zapier**: Integration and automation
- **Custom Solutions**: Using the exported JSON structure

The modular agent design allows easy translation to workflow nodes in these platforms.

## 📄 License

This simulation is provided as an educational demonstration. Feel free to adapt and extend for your specific use cases.

---

**Built with**: React, Tailwind CSS, and Lucide Icons  
**Purpose**: AI Agent System Education & Demonstration  
**Industry**: Manufacturing & Production Optimization
here is thr link to view it 
https://claude.ai/public/artifacts/966ba27b-0a84-4704-a7e0-7adc9a7e4a48
