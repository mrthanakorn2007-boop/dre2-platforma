"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { 
  Layout, Plus, Calendar, Users, Trash2, Edit, Save, X, 
  Hexagon, LogOut, ChevronRight, Zap 
} from 'lucide-react'

export default function AssignmentManager() {
  const router = useRouter()
  const [showModal, setShowModal] = useState(false)
  
  // Mock Data: รายการงานที่มีอยู่ [cite: 53]
  const [assignments, setAssignments] = useState([
    { id: 1, title: 'Project Proposal: Dare to Dream', team: 'ALL TEAMS', dueDate: '2025-01-30', xp: 100, active: true },
    { id: 2, title: 'System Architecture Design', team: 'PROGRAMMER', dueDate: '2025-02-05', xp: 150, active: true },
    { id: 3, title: 'Market Analysis Report', team: 'BUSINESS', dueDate: '2025-02-10', xp: 120, active: true },
    { id: 4, title: 'Data Visualization Draft', team: 'ANALYST', dueDate: '2025-02-12', xp: 130, active: false },
  ])

  // Form State
  const [newAssign, setNewAssign] = useState({ title: '', team: 'ALL TEAMS', dueDate: '', xp: 0, description: '' })

  const handleCreate = () => {
    // Logic บันทึกจริงจะเชื่อมต่อกับ Supabase [cite: 53]
    const newId = assignments.length + 1
    setAssignments([...assignments, { ...newAssign, id: newId, active: true } as any])
    setShowModal(false)
    setNewAssign({ title: '', team: 'ALL TEAMS', dueDate: '', xp: 0, description: '' })
    alert('สร้าง Assignment สำเร็จ! ระบบจะแจ้งเตือนนักเรียนในกลุ่มเป้าหมาย')
  }

  const handleDelete = (id: number) => {
    if(confirm('ยืนยันการลบภารกิจนี้? ข้อมูลการส่งงานของนักเรียนอาจได้รับผลกระทบ')) {
        setAssignments(assignments.filter(a => a.id !== id))
    }
  }

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-[#FAFAFA] pb-20 relative">
      <div className="fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Header */}
      <header className="px-8 py-5 border-b border-slate-200 bg-white sticky top-0 z-40 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shadow-lg"><Hexagon size={20}/></div>
            <div>
                <h1 className="text-sm font-black tracking-[0.2em] uppercase">Mentor Command</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Assignment Manager</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
             <button onClick={() => router.push('/mentor')} className="text-xs font-bold uppercase hover:text-blue-600 transition-colors">Dashboard</button>
             <button onClick={() => router.push('/')} className="text-slate-400 hover:text-red-500 flex items-center gap-2"><LogOut size={20}/></button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-8 grid grid-cols-1 gap-8">
        
        {/* Top Bar */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h2 className="text-4xl font-black uppercase tracking-tight text-slate-900">Mission Control</h2>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-2">Create & Manage Class Assignments</p>
            </div>
            <button 
                onClick={() => setShowModal(true)}
                className="px-8 py-4 bg-slate-900 text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all flex items-center gap-2 shadow-lg group"
            >
                <Plus size={16} className="group-hover:rotate-90 transition-transform"/> Create New Assignment
            </button>
        </div>

        {/* Assignments Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {assignments.map((assign) => (
                <div key={assign.id} className="relative p-8 bg-white border border-slate-200 hover:shadow-lg transition-all flex flex-col group min-h-[250px] justify-between">
                    {/* Decorative Corners */}
                    <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-slate-900"></div>
                    <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-slate-900"></div>

                    <div>
                        <div className="flex justify-between items-start mb-4">
                            <span className={`text-[10px] font-black px-2 py-1 uppercase border ${assign.active ? 'bg-green-50 text-green-700 border-green-200' : 'bg-slate-100 text-slate-400 border-slate-200'}`}>
                                {assign.active ? 'Active' : 'Closed'}
                            </span>
                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button className="text-slate-400 hover:text-blue-600"><Edit size={16}/></button>
                                <button onClick={() => handleDelete(assign.id)} className="text-slate-400 hover:text-red-600"><Trash2 size={16}/></button>
                            </div>
                        </div>
                        <h3 className="text-xl font-black uppercase leading-tight mb-2 group-hover:text-blue-700 transition-colors">{assign.title}</h3>
                        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 uppercase">
                            <Users size={14}/> {assign.team} Team
                        </div>
                    </div>
                    
                    <div className="pt-6 border-t border-slate-100 mt-6 space-y-3">
                        <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-400 uppercase flex items-center gap-2"><Calendar size={14}/> Due Date</span>
                            <span className="font-bold text-slate-900">{assign.dueDate}</span>
                        </div>
                        <div className="flex justify-between items-center text-xs">
                            <span className="font-bold text-slate-400 uppercase flex items-center gap-2"><Zap size={14}/> Credit/XP</span>
                            <span className="font-black text-yellow-600">{assign.xp} XP</span>
                        </div>
                    </div>
                </div>
            ))}
        </div>
      </main>

      {/* Create Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-2xl p-8 relative shadow-2xl animate-in zoom-in-95 duration-200 border-t-4 border-slate-900">
                <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                    <h2 className="text-2xl font-black uppercase flex items-center gap-3"><Layout/> Setup Assignment</h2>
                    <button onClick={() => setShowModal(false)} className="text-slate-400 hover:text-slate-900"><X size={24}/></button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="md:col-span-2">
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Title</label>
                        <input 
                            type="text" 
                            className="w-full border border-slate-200 p-4 font-bold text-lg outline-none focus:border-slate-900 placeholder:text-slate-300 uppercase"
                            placeholder="ex. FINAL PROJECT PRESENTATION"
                            value={newAssign.title}
                            onChange={(e) => setNewAssign({...newAssign, title: e.target.value})}
                        />
                    </div>
                    
                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Assign To (Team)</label>
                        <select 
                            className="w-full border border-slate-200 p-3 font-bold text-sm outline-none focus:border-slate-900 uppercase bg-white"
                            value={newAssign.team}
                            onChange={(e) => setNewAssign({...newAssign, team: e.target.value})}
                        >
                            <option value="ALL TEAMS">All Teams (General)</option>
                            <option value="PROGRAMMER">Programmer</option>
                            <option value="ANALYST">Data Analyst</option>
                            <option value="BUSINESS">Business</option>
                            <option value="MEDICAL">Medical</option>
                            <option value="TEACHER">Teacher</option>
                        </select>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Due Date</label>
                        <input 
                            type="date" 
                            className="w-full border border-slate-200 p-3 font-bold text-sm outline-none focus:border-slate-900 uppercase"
                            value={newAssign.dueDate}
                            onChange={(e) => setNewAssign({...newAssign, dueDate: e.target.value})}
                        />
                    </div>

                    <div className="md:col-span-2">
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">Description</label>
                        <textarea 
                            className="w-full border border-slate-200 p-3 text-sm font-medium outline-none focus:border-slate-900 min-h-[100px]"
                            placeholder="รายละเอียดของงาน..."
                            value={newAssign.description}
                            onChange={(e) => setNewAssign({...newAssign, description: e.target.value})}
                        ></textarea>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">XP Reward</label>
                        <input 
                            type="number" 
                            className="w-full border border-slate-200 p-3 font-bold text-sm outline-none focus:border-slate-900"
                            placeholder="ex. 100"
                            value={newAssign.xp}
                            onChange={(e) => setNewAssign({...newAssign, xp: Number(e.target.value)})}
                        />
                    </div>
                </div>

                <div className="mt-8 flex justify-end gap-4 border-t border-slate-100 pt-6">
                    <button onClick={() => setShowModal(false)} className="px-6 py-3 font-bold text-xs uppercase text-slate-500 hover:text-slate-900">Cancel</button>
                    <button 
                        onClick={handleCreate}
                        disabled={!newAssign.title}
                        className="px-8 py-3 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg disabled:bg-slate-300 flex items-center gap-2"
                    >
                        <Save size={16}/> Publish
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  )
}