import React, { useState, useEffect } from 'react';
import './App.css';

// --- MAIN APP COMPONENT ---
function App() {
  const [screen, setScreen] = useState('dashboard'); // Controls active screen
  const [showModal, setShowModal] = useState(false); // Controls modal visibility

  // Navigation function
  const navigate = (screenName) => {
    setScreen(screenName);
    window.scrollTo(0, 0);
  };

  return (
    <div className="wireframe-container">
      <h1 className="page-title">Recruitment Screening Call Automation</h1>

      {/* --- NAVIGATION BAR --- */}
      <nav className="top-nav">
        <div className="nav-left">
          <div className="logo-box" onClick={() => navigate('dashboard')}>RECRUITER</div>
          <div className={`nav-item ${screen === 'dashboard' ? 'active' : ''}`} onClick={() => navigate('dashboard')}>Candidates</div>
          <div className="nav-item">Call History</div>
          <div className="nav-item">Reports</div>
        </div>
        
        {/* Settings & Profile */}
        <div style={{display: 'flex', alignItems: 'center', gap: '15px'}}>
            <div className="nav-item" style={{cursor:'pointer'}}>⚙️ Settings</div>
            <div className="nav-item">User Profile ▼</div>
        </div>
      </nav>

      {/* --- SCREEN RENDERER --- */}
      {screen === 'dashboard' && <Dashboard onNavigate={navigate} onOpenModal={() => setShowModal(true)} />}
      {screen === 'active-call' && <ActiveCall onNavigate={navigate} />}
      {screen === 'report' && <Report onNavigate={navigate} />}
      {screen === 'automated' && <AutomatedCampaign onNavigate={navigate} />}

      {/* --- MODAL OVERLAY --- */}
      {showModal && (
        <Modal 
          onClose={() => setShowModal(false)} 
          onStartCall={() => { setShowModal(false); navigate('active-call'); }} 
        />
      )}
    </div>
  );
}

// --- SCREEN 1: CANDIDATE LIST (DASHBOARD) ---
function Dashboard({ onNavigate, onOpenModal }) {
  const handleDownload = () => {
    alert("📥 Downloading Report PDF...");
  };

  return (
    <section className="screen">
      <div className="screen-header">
        <div className="screen-title">Screen 1: Candidate List & Job Details</div>
      </div>
      <div className="screen-content">
        
        {/* --- FILTERS SECTION --- */}
        <div className="filters-section">
            <div className="filter-item">
                <label className="filter-label">Job Position</label>
                <select className="filter-input">
                    <option>All Positions</option>
                    <option>Senior Software Engineer</option>
                    <option>Product Manager</option>
                    <option>Data Scientist</option>
                </select>
            </div>
            <div className="filter-item">
                <label className="filter-label">Department</label>
                <select className="filter-input">
                    <option>All Departments</option>
                    <option>Engineering</option>
                    <option>Product</option>
                    <option>Design</option>
                </select>
            </div>
            <div className="filter-item">
                <label className="filter-label">Job Description (JD)</label>
                <select className="filter-input">
                    <option>Select JD...</option>
                    <option>JD-2026-A (Sr. Dev)</option>
                    <option>JD-2026-B (Prod Mgmt)</option>
                    <option>JD-2026-C (AI Research)</option>
                </select>
            </div>
            <div className="filter-item">
                <label className="filter-label">Status</label>
                <select className="filter-input">
                    <option>All Statuses</option>
                    <option>Pending</option>
                    <option>Completed</option>
                    <option>In Progress</option>
                </select>
            </div>
            <div className="filter-item">
                <label className="filter-label">Search</label>
                <div style={{display: 'flex', gap: '5px'}}>
                    <input type="text" className="filter-input" placeholder="🔍 Name or ID..." />
                    <button className="btn btn-primary" style={{padding: '0.5rem 1rem'}}>Search</button>
                </div>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-value" style={{color: 'var(--color-primary)'}}>15</div>
            <div className="stat-label">Total Queued</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{color: 'var(--color-success)'}}>8</div>
            <div className="stat-label">Completed</div>
          </div>
          <div className="stat-card" onClick={() => onNavigate('active-call')}>
            <div className="stat-value" style={{color: 'var(--color-info)'}}>1</div>
            <div className="stat-label">Active Call</div>
          </div>
          <div className="stat-card">
            <div className="stat-value" style={{color: 'var(--color-danger)'}}>2</div>
            <div className="stat-label">Failed</div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="top-nav" style={{borderBottom:'none', marginBottom:'1rem'}}>
          <div className="nav-left">
            <button className="btn">☐ Select All</button>
            <button className="btn">📥 Import Candidates</button>
            <button className="btn">📤 Export List</button>
          </div>
          <div className="nav-left">
            <button className="btn btn-primary" onClick={() => onNavigate('automated')}>⚡ Start Automated Calls</button>
            <button className="btn btn-success" onClick={onOpenModal}>📞 Manual Override</button>
          </div>
        </div>

        {/* Candidate Table */}
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th style={{width: '50px'}}><input type="checkbox"/></th>
                <th>Candidate Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Experience</th>
                <th>Applied Date</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {/* Active Candidate - Nandith */}
              <tr style={{background: '#f0fdf4'}}>
                <td><input type="checkbox"/></td>
                <td><strong>Nandith Sree Kumar</strong></td>
                <td>nandith.sk@email.com</td>
                <td>+91 98765 43210</td>
                <td>3 Years</td>
                <td>Feb 05, 2026</td>
                <td><span className="status-badge status-in-progress">In Progress</span></td>
                <td><button className="btn btn-primary" onClick={() => onNavigate('active-call')}>👁️ Monitor</button></td>
              </tr>
              {/* Completed Candidate - Sarah */}
              <tr>
                <td><input type="checkbox"/></td>
                <td><strong>Sarah Johnson</strong></td>
                <td>sarah.j@email.com</td>
                <td>+1 234-567-8901</td>
                <td>7 Years</td>
                <td>Jan 14, 2026</td>
                <td><span className="status-badge status-completed">Completed</span></td>
                <td>
                  <div style={{display:'flex', gap:'8px'}}>
                    <button className="btn" onClick={() => onNavigate('report')}>📄 Report</button>
                    <button className="btn btn-primary" onClick={handleDownload} title="Download Report">📥 PDF</button>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

// --- SCREEN 2: MODAL ---
function Modal({ onClose, onStartCall }) {
  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">Initiate Screening Call</div>
        <div className="modal-body">
          <div className="form-group">
            <label className="form-label">Candidate</label>
            <input type="text" className="form-input" value="Nandith Sree Kumar" disabled style={{background: '#f3f4f6'}}/>
          </div>
          <div className="form-group">
            <label className="form-label">Contact Number</label>
            <input type="tel" className="form-input" defaultValue="+91 98765 43210" />
          </div>
          <div className="form-group">
            <label className="form-label">Call Mode</label>
            <div style={{display:'flex', gap:'15px'}}>
              <label><input type="radio" name="mode" defaultChecked/> Manual Override</label>
              <label><input type="radio" name="mode"/> Automated AI</label>
            </div>
          </div>
          {/* <div className="form-group">
            <label className="form-label">Interview Template</label>
            <select className="form-input">
              <option>AI Engineer - Technical Screening</option>
              <option>Full Stack Developer</option>
              <option>Behavioral Interview</option>
            </select>
          </div> */}
          {/* Estimated Duration */}
          {/* <div className="form-group">
            <label className="form-label">Estimated Duration</label>
            <select className="form-input">
              <option>15 Minutes</option>
              <option>30 Minutes</option>
              <option>45 Minutes</option>
              <option>60 Minutes</option>
            </select>
          </div> */}
        </div>
        
        {/* Footer with Cancel and Start Call Buttons */}
        <div className="modal-footer">
          <button className="btn" onClick={onClose}>Cancel</button>
          <button className="btn btn-success" onClick={onStartCall}>📞 Start Call</button>
        </div>
      </div>
    </div>
  );
}

// --- SCREEN 3: ACTIVE CALL ---
function ActiveCall({ onNavigate }) {
  const [seconds, setSeconds] = useState(0);
  
  useEffect(() => {
    const timer = setInterval(() => setSeconds(s => s + 1), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (totalSeconds) => {
    const mins = Math.floor(totalSeconds / 60).toString().padStart(2, '0');
    const secs = (totalSeconds % 60).toString().padStart(2, '0');
    return `${mins}:${secs}`;
  };

  return (
    <section className="screen">
      <div className="screen-header">
        <div className="screen-title">Screen 3: Active Call Interface</div>
        <div style={{background: 'rgba(255,255,255,0.2)', padding: '5px 12px', borderRadius: '6px'}}>🔴 RECORDING</div>
      </div>
      <div className="screen-content">
        <button className="btn" onClick={() => onNavigate('dashboard')} style={{marginBottom: '20px'}}>← Back to Dashboard</button>
        
        <div className="call-interface">
          {/* Left Column: Info & Transcript */}
          <div>
            <div className="candidate-info" style={{border:'1px solid var(--color-gray-200)', borderRadius:'12px', padding:'20px', marginBottom:'20px', background:'white'}}>
              <h3 style={{borderBottom:'2px solid var(--color-primary)', paddingBottom:'10px', marginBottom:'15px'}}>Candidate Information</h3>
              <p><strong>Name:</strong> Nandith Sree Kumar</p>
              <p><strong>Email:</strong> nandith.sk@email.com</p>
              <p><strong>Position:</strong> AI Engineer</p>
              <p><strong>Experience:</strong> 3 Years</p>
            </div>
            
            <div style={{background: '#f9fafb', padding: '20px', borderRadius: '12px', border: '1px solid #e5e7eb'}}>
              <h4>Live Transcript</h4>
              <div style={{marginTop: '15px'}}>
                <div style={{background: 'white', padding: '15px', borderRadius: '8px', borderLeft: '4px solid var(--color-primary)', marginBottom: '10px'}}>
                  <strong>AI Agent:</strong> Can you explain your experience with Large Language Models and RAG pipelines?
                </div>
                <div style={{background: '#dbeafe', padding: '15px', borderRadius: '8px', textAlign: 'right', border: '1px solid #bfdbfe'}}>
                  <strong>Nandith:</strong> Yes, I have built several RAG applications using LangChain and Pinecone. I'm also familiar with fine-tuning Llama models...
                </div>
              </div>
            </div>

            <div style={{marginTop:'20px'}}>
              <label className="form-label">Interview Notes:</label>
              <textarea className="form-input" style={{minHeight:'100px'}} placeholder="Add detailed notes here..."></textarea>
            </div>
          </div>

          {/* Right Column: Controls */}
          <div>
            <div className="call-status-active">
              <h3 style={{color: 'var(--color-success)', margin:0}}>CALL IN PROGRESS</h3>
              <div style={{fontSize: '2.5rem', fontWeight: 'bold', margin: '10px 0', fontFamily: 'monospace'}}>{formatTime(seconds)}</div>
              <small>🔴 Recording active</small>
            </div>
            
            <div style={{display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '20px'}}>
              <button className="btn btn-danger" style={{justifyContent:'center'}} onClick={() => onNavigate('report')}>🔴 End Call</button>
              <button className="btn btn-warning" style={{justifyContent:'center'}}>⏸️ Pause Interview</button>
              <button className="btn" style={{justifyContent:'center'}}>🔇 Mute Microphone</button>
              <button className="btn btn-primary" style={{justifyContent:'center'}}>⏭️ Next Question</button>
            </div>

            <div style={{marginTop:'20px', padding:'20px', background:'#cffafe', borderRadius:'12px', border:'1px solid #06b6d4'}}>
                <h4 style={{marginBottom:'10px'}}>Quick Actions</h4>
                <button className="btn" style={{width:'100%', marginBottom:'5px'}}>📋 View Job Description</button>
                <button className="btn" style={{width:'100%'}}>📄 View Resume</button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- SCREEN 4: REPORT ---
function Report({ onNavigate }) {
  return (
    <section className="screen">
      <div className="screen-header">
        <div className="screen-title">Screen 4: Call Completed Report</div>
      </div>
      <div className="screen-content">
        <div style={{textAlign: 'center', padding: '40px', background: '#f0fdf4', borderRadius: '12px', marginBottom: '30px', border:'1px solid #bbf7d0'}}>
          <div style={{fontSize: '3rem'}}>✓</div>
          <h2 style={{color: '#065f46'}}>Call Completed Successfully</h2>
          <p>Duration: 15m 20s • Recorded on Feb 06, 2026</p>
        </div>

        <div className="report-preview">
          <h3>Interview Report Preview</h3>
          
          <div className="report-section">
            <strong>📋 Interview Details:</strong><br/>
            Candidate: <strong>Nandith Sree Kumar</strong><br/>
            Position: <strong>AI Engineer</strong><br/>
            Email: nandith.sk@email.com
          </div>

          <div className="report-section">
            <strong>💬 AI Transcript Summary:</strong><br/>
            Candidate demonstrated strong proficiency in Generative AI concepts. Discussed experience with LangChain, Vector Databases (Pinecone/Chroma), and optimizing RAG pipelines. Showed good understanding of model fine-tuning techniques (LoRA/QLoRA). Communication was clear and technical depth was sufficient for the Senior AI Engineer role.
          </div>
          
          <div className="report-section">
            <strong>⭐ Assessment Scores:</strong><br/>
            <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'10px', marginTop:'10px'}}>
                <div>AI/ML Knowledge: <strong>9/10</strong></div>
                <div>Python Coding: <strong>8/10</strong></div>
                <div>System Design: <strong>8/10</strong></div>
                <div>Communication: <strong>9/10</strong></div>
            </div>
          </div>
          
          <div className="report-section" style={{borderLeftColor: 'var(--color-success)', background: '#d1fae5'}}>
            <strong>✅ Final Recommendation:</strong><br/>
            <span style={{fontSize:'1.2rem', fontWeight:'bold', color: '#065f46'}}>PROCEED TO NEXT ROUND</span>
          </div>

          <div style={{display: 'flex', gap: '15px', justifyContent: 'center', marginTop: '30px'}}>
            <button className="btn btn-primary" onClick={() => alert("📥 Downloading PDF...")}>📥 Download PDF Report</button>
            <button className="btn" onClick={() => alert("📧 Report Sent to HR!")}>📧 Email HR</button>
            <button className="btn" onClick={() => onNavigate('dashboard')}>🔙 Back to Candidates</button>
          </div>
        </div>
      </div>
    </section>
  );
}

// --- SCREEN 5: AUTOMATED CAMPAIGN ---
function AutomatedCampaign({ onNavigate }) {
  return (
    <section className="screen">
      <div className="screen-header">
        <div className="screen-title">Screen 5: Automated Campaign</div>
      </div>
      <div className="screen-content">
        <button className="btn" onClick={() => onNavigate('dashboard')} style={{marginBottom: '20px'}}>← Back to Dashboard</button>
        
        <div style={{padding: '30px', background: '#cffafe', borderRadius: '12px', marginBottom: '30px', border: '1px solid #06b6d4'}}>
          <h2>🤖 Auto-Dialer Active</h2>
          <p><strong>Status:</strong> Processing Queue (1 Active Call)</p>
        </div>

        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:'20px'}}>
            <h3>Call Queue Status</h3>
            <div style={{display:'flex', gap:'10px'}}>
                <button className="btn btn-warning">⏸️ Pause Queue</button>
                <button className="btn btn-danger">⏹️ Stop All</button>
            </div>
        </div>

        <div className="table-container">
          <table>
            <thead>
              <tr><th>Candidate</th><th>Email</th><th>Status</th><th>Progress</th><th>Action</th></tr>
            </thead>
            <tbody>
              {/* ACTIVE ROW - NANDITH */}
              <tr style={{background: '#f0f9ff'}}>
                <td><strong>Nandith Sree Kumar</strong></td>
                <td>nandith.sk@email.com</td>
                <td><span className="status-badge status-in-progress">Calling...</span></td>
                <td>
                    <div className="progress-bar"><div className="progress-fill" style={{width: '45%'}}></div></div>
                    <small>04:12 - Interviewing</small>
                </td>
                <td><button className="btn btn-primary" onClick={() => onNavigate('active-call')}>👁️ Monitor</button></td>
              </tr>

              {/* WAITING ROW */}
              <tr>
                <td><strong>Lisa Anderson</strong></td>
                <td>lisa.a@email.com</td>
                <td><span className="status-badge status-pending">Queued</span></td>
                <td>
                    <div className="progress-bar"><div className="progress-fill" style={{width: '0%'}}></div></div>
                    <small>Next in line</small>
                </td>
                <td><button className="btn">⏭️ Skip</button></td>
              </tr>

              {/* COMPLETED ROW */}
              <tr>
                <td><strong>Michael Chen</strong></td>
                <td>m.chen@email.com</td>
                <td><span className="status-badge status-completed">Completed</span></td>
                <td><div className="progress-bar"><div className="progress-fill" style={{width: '100%'}}></div></div></td>
                <td><button className="btn" onClick={() => onNavigate('report')}>📄 Report</button></td>
              </tr>
            </tbody>
          </table>
        </div>
        
        <div className="annotation">
           <strong>📝 Sequential Logic:</strong> The system calls one candidate at a time. "Nandith Sree Kumar" is currently active. The next candidate is dialed only after the current call ends.
        </div>
      </div>
    </section>
  );
}

export default App;