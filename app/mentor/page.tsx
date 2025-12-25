"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, Legend } from 'recharts'
import { 
  Users, CheckSquare, Zap, Search, LogOut, ArrowUpRight, Hexagon, 
  FileText, Download, X, Coins, Heart, Star, Layout 
} from 'lucide-react'

export default function MentorDashboard() {
  const router = useRouter()
  const [stats, setStats] = useState({ students: 45, pending: 8, efficiency: 94 })
  const [submissions, setSubmissions] = useState<any[]>([])
  const [selectedSubmission, setSelectedSubmission] = useState<any>(null)
  
  // Grading State
  const [grade, setGrade] = useState('')
  const [credits, setCredits] = useState(0)
  const [impactPoints, setImpactPoints] = useState(0) // New
  const [feedback, setFeedback] = useState('')

  useEffect(() => {
    // Mock Data
    setSubmissions([
      { 
          id: 1, student_name: 'นายธนกร พงษากลาง', task: 'Final Project: AI for Health', status: 'pending', date: '2025-01-26',
          self_score: { business: 30, analyst: 50, programmer: 90, medical: 10, teacher: 20 }, // Student Self-Assess
          mentor_score: { business: 40, analyst: 60, programmer: 80, medical: 15, teacher: 30 } // Previous Mentor Score
      },
      { 
          id: 2, student_name: 'น.ส.ใจดี รักเรียน', task: 'Data Analysis Report', status: 'graded', date: '2025-01-25',
          self_score: { business: 20, analyst: 80, programmer: 40, medical: 10, teacher: 50 },
          mentor_score: { business: 30, analyst: 70, programmer: 50, medical: 10, teacher: 40 }
      },
    ])
  }, [])

  const handleGradeSubmit = () => {
     alert(`ให้คะแนนสำเร็จ!\nเกรด: ${grade}\nXP: ${credits}\nImpact Points: ${impactPoints}`)
     setSelectedSubmission(null)
     // Reset form
     setGrade(''); setCredits(0); setImpactPoints(0); setFeedback('')
  }

  const COLORS = ['#1e293b', '#334155', '#475569', '#64748b', '#94a3b8']

  const LuxuryCard = ({ children, title, className = "" }: any) => (
    <div className={`relative p-8 bg-white border border-slate-200 hover:shadow-lg transition-all flex flex-col ${className}`}>
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-slate-900"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-slate-900"></div>
        {title && <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-900 mb-6 border-b border-slate-100 pb-2">{title}</h3>}
        {children}
    </div>
  )

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-[#FAFAFA] pb-20 relative">
       <div className="fixed inset-0 bg-[linear-gradient(rgba(0,0,0,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(0,0,0,0.05)_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none"></div>

      {/* Header */}
      <header className="px-8 py-5 border-b border-slate-200 bg-white sticky top-0 z-40 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shadow-lg"><Hexagon size={20}/></div>
            <div>
                <h1 className="text-sm font-black tracking-[0.2em] uppercase">Mentor Command</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">Grading & Analytics</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
            <button onClick={() => router.push('/mentor/assignments')} className="flex items-center gap-2 px-4 py-2 border border-slate-200 text-xs font-bold uppercase hover:bg-slate-50 transition-colors">
                <Layout size={14}/> Manage Assignments
            </button>
            <button onClick={() => router.push('/')} className="text-slate-400 hover:text-red-500"><LogOut size={20}/></button>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto p-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Stats */}
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <LuxuryCard className="min-h-[160px] justify-center">
                <div className="flex justify-between mb-4"><span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Students</span><Users className="text-slate-300"/></div>
                <span className="text-6xl font-black">{stats.students}</span>
            </LuxuryCard>
            <LuxuryCard className="min-h-[160px] justify-center">
                <div className="flex justify-between mb-4"><span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pending</span><CheckSquare className="text-slate-300"/></div>
                <span className="text-6xl font-black text-yellow-600">{stats.pending}</span>
            </LuxuryCard>
            <div className="bg-slate-900 text-white p-8 relative flex flex-col justify-between min-h-[160px] shadow-2xl">
                <Zap className="absolute top-4 right-4 text-slate-700" size={40}/>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Impact Created</span>
                <span className="text-6xl font-black">1.2K</span>
            </div>
        </div>

        {/* Charts */}
        <LuxuryCard title="Class DNA" className="lg:col-span-4 min-h-[300px]">
            <div className="h-[200px] w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie data={[{name:'Prog', value:35}, {name:'Analyst', value:25}, {name:'Biz', value:20}, {name:'Med', value:10}, {name:'Edu', value:10}]} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={2} dataKey="value">
                            {COLORS.map((c, i) => <Cell key={i} fill={c} stroke="none"/>)}
                        </Pie>
                        <Tooltip contentStyle={{borderRadius:0, border:'1px solid #e2e8f0'}}/>
                    </PieChart>
                </ResponsiveContainer>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center pointer-events-none">
                    <span className="text-3xl font-black text-slate-900">{stats.students}</span>
                    <div className="text-[8px] uppercase font-bold text-slate-400">Total</div>
                </div>
            </div>
        </LuxuryCard>

        {/* Submissions List */}
        <div className="lg:col-span-12">
             <div className="bg-white border border-slate-200 shadow-sm">
                <div className="grid grid-cols-12 px-6 py-4 bg-slate-50 border-b border-slate-200 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                    <div className="col-span-3">Student Name</div>
                    <div className="col-span-4">Task</div>
                    <div className="col-span-2">Date</div>
                    <div className="col-span-2">Status</div>
                    <div className="col-span-1 text-right">Action</div>
                </div>
                {submissions.map((sub) => (
                    <div key={sub.id} onClick={() => setSelectedSubmission(sub)} className="grid grid-cols-12 px-6 py-5 items-center hover:bg-slate-50 transition-colors cursor-pointer border-b border-slate-100 group">
                        <div className="col-span-3 font-bold text-sm">{sub.student_name}</div>
                        <div className="col-span-4 text-xs text-slate-500">{sub.task}</div>
                        <div className="col-span-2 text-xs font-mono text-slate-400">{sub.date}</div>
                        <div className="col-span-2">
                             {sub.status === 'graded' ? <span className="text-green-600 text-[10px] font-black uppercase bg-green-50 px-2 py-1">Graded</span> : <span className="text-yellow-600 text-[10px] font-black uppercase bg-yellow-50 px-2 py-1">Pending</span>}
                        </div>
                        <div className="col-span-1 text-right">
                            <ArrowUpRight className="ml-auto text-slate-300 group-hover:text-blue-600" size={18}/>
                        </div>
                    </div>
                ))}
            </div>
        </div>
      </main>

      {/* Side Panel (Enhanced) */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex justify-end">
            <div className="bg-white w-full max-w-lg h-full shadow-2xl p-8 animate-in slide-in-from-right duration-300 overflow-y-auto border-l-4 border-slate-900 flex flex-col">
                <div className="flex justify-between items-center mb-8 border-b border-slate-100 pb-4">
                    <h2 className="text-xl font-black uppercase">Inspection Mode</h2>
                    <button onClick={() => setSelectedSubmission(null)} className="text-slate-400 hover:text-red-500"><X/></button>
                </div>

                <div className="space-y-8">
                    {/* 1. Skill Gap Analysis (Data Storytelling) */}
                    <div>
                        <label className="text-[10px] font-bold uppercase text-slate-400 mb-2 block">Skill Gap Analysis</label>
                        <div className="h-[200px] w-full border border-slate-100 bg-slate-50">
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="60%" data={[
                                    { subject: 'Biz', A: selectedSubmission.self_score.business, B: selectedSubmission.mentor_score.business },
                                    { subject: 'Data', A: selectedSubmission.self_score.analyst, B: selectedSubmission.mentor_score.analyst },
                                    { subject: 'Dev', A: selectedSubmission.self_score.programmer, B: selectedSubmission.mentor_score.programmer },
                                    { subject: 'Med', A: selectedSubmission.self_score.medical, B: selectedSubmission.mentor_score.medical },
                                    { subject: 'Edu', A: selectedSubmission.self_score.teacher, B: selectedSubmission.mentor_score.teacher },
                                ]}>
                                    <PolarGrid stroke="#e2e8f0" />
                                    <PolarAngleAxis dataKey="subject" tick={{fontSize:10, fontWeight:'bold'}}/>
                                    <Radar name="Student" dataKey="A" stroke="#0f172a" fill="#0f172a" fillOpacity={0.1} />
                                    <Radar name="Mentor" dataKey="B" stroke="#2563eb" fill="#2563eb" fillOpacity={0.1} />
                                    <Legend wrapperStyle={{fontSize:'10px'}}/>
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                        <p className="text-[10px] text-slate-400 mt-2 text-center italic">Black = Student Self-Assess, Blue = Your Previous Rating</p>
                    </div>

                    {/* 2. File & Description */}
                    <div className="bg-slate-50 p-4 border border-slate-200">
                        <p className="text-sm font-bold text-slate-900 mb-2">"{selectedSubmission.task}"</p>
                        <a href="#" className="flex items-center gap-2 text-xs font-bold text-blue-600 hover:underline"><FileText size={14}/> Download PDF Submission</a>
                    </div>

                    {/* 3. Grading & Gamification */}
                    <div className="pt-6 border-t border-slate-100 space-y-4">
                        <div className="grid grid-cols-2 gap-4">
                             <div>
                                <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Grade</label>
                                <input className="w-full border p-3 font-black text-center focus:border-slate-900" placeholder="A" value={grade} onChange={e => setGrade(e.target.value)}/>
                             </div>
                             <div>
                                <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">XP</label>
                                <input type="number" className="w-full border p-3 font-black text-center focus:border-slate-900" placeholder="100" value={credits} onChange={e => setCredits(Number(e.target.value))}/>
                             </div>
                        </div>
                        <div>
                             <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block flex items-center gap-1"><Heart size={12} className="text-red-500"/> Impact Points (Social Good)</label>
                             <input type="number" className="w-full border p-3 font-black text-center focus:border-slate-900 border-red-100 bg-red-50" placeholder="0" value={impactPoints} onChange={e => setImpactPoints(Number(e.target.value))}/>
                        </div>
                        <div>
                             <label className="text-[10px] font-bold uppercase text-slate-500 mb-1 block">Feedback</label>
                             <textarea className="w-full border p-3 text-sm min-h-[80px] focus:border-slate-900" placeholder="ข้อเสนอแนะ..." value={feedback} onChange={e => setFeedback(e.target.value)}></textarea>
                        </div>
                        
                        <div className="flex gap-2">
                             <button className="flex-1 py-3 border border-slate-200 text-[10px] font-bold uppercase hover:bg-slate-50 flex items-center justify-center gap-2"><Star size={14} className="text-yellow-500"/> Give Badge</button>
                             <button onClick={handleGradeSubmit} className="flex-[2] py-3 bg-slate-900 text-white font-bold uppercase tracking-widest hover:bg-green-600 transition-colors">Confirm Grading</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
      )}
    </div>
  )
}