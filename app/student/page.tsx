"use client"
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabaseClient } from '../lib/supabase'
import { 
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, ResponsiveContainer, 
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, Legend
} from 'recharts'
import { 
  User, Zap, Target, BookOpen, UploadCloud, FileText, X, 
  Trophy, Coins, Star, LogOut, Hexagon, MessageSquare, GraduationCap, Users, Heart,
  ArrowUpRight
} from 'lucide-react'

// 📌 Roadmap & Education Mapping
const TEAM_DATA: any = {
    'PROGRAMMER': {
        skills: ['Python & Logic', 'Git Version Control', 'API Integration', 'System Architecture'],
        faculties: ['วิศวกรรมคอมพิวเตอร์', 'วิทยาการคอมพิวเตอร์', 'เทคโนโลยีสารสนเทศ (IT)', 'AI & Robotics'],
        jobs: ['Software Engineer', 'Data Scientist', 'AI Researcher']
    },
    'ANALYST': {
        skills: ['Data Cleaning', 'SQL & Database', 'Data Visualization', 'Business Intelligence'],
        faculties: ['สถิติประยุกต์', 'Data Science', 'เศรษฐศาสตร์', 'บริหารธุรกิจ (MIS)'],
        jobs: ['Data Analyst', 'Business Analyst', 'Market Researcher']
    },
    'BUSINESS': {
        skills: ['Business Model Canvas', 'Financial Planning', 'Market Analysis', 'Pitching Skills'],
        faculties: ['บริหารธุรกิจ (BBA)', 'การตลาด', 'การเงิน', 'การจัดการนวัตกรรม'],
        jobs: ['Entrepreneur', 'Project Manager', 'Consultant']
    },
    'MEDICAL': {
        skills: ['Basic Anatomy', 'First Aid Response', 'Public Health', 'Empathy & Care'],
        faculties: ['แพทยศาสตร์', 'พยาบาลศาสตร์', 'สาธารณสุขศาสตร์', 'เทคนิคการแพทย์'],
        jobs: ['Doctor', 'Nurse', 'Health Data Analyst']
    },
    'TEACHER': {
        skills: ['Communication', 'Psychology', 'Curriculum Design', 'Storytelling'],
        faculties: ['ครุศาสตร์/ศึกษาศาสตร์', 'จิตวิทยา', 'นิเทศศาสตร์', 'มนุษยศาสตร์'],
        jobs: ['Teacher', 'Corporate Trainer', 'HRD Specialist']
    }
}

export default function StudentDashboard() {
  const router = useRouter()
  const [profile, setProfile] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  
  // States for Modals & AI
  const [showSubmitModal, setShowSubmitModal] = useState(false)
  const [showAIChat, setShowAIChat] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [submitDetails, setSubmitDetails] = useState('')
  const [uploading, setUploading] = useState(false)

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    const { data: { user } } = await supabaseClient.auth.getUser()
    if (user) {
        const { data } = await supabaseClient.from('profiles').select('*').eq('id', user.id).single()
        setProfile(data)
    } else {
        // Mock Profile with History for Data Storytelling
        const tempName = localStorage.getItem('dre2_temp_name') || 'Student User'
        const tempTeam = localStorage.getItem('dre2_temp_team') || 'PROGRAMMER TEAM'
        setProfile({ 
            full_name: tempName, 
            identity_label: tempTeam,
            credits: 250, 
            xp: 1450, 
            impact_points: 85, // New Metric
            role: 'student',
            attributes: { business: 30, analyst: 50, programmer: 90, medical: 10, teacher: 20 },
            // Mock History Data for "Passion Evolution"
            history: [
                { phase: 'Dare', score: 60 },
                { phase: 'Dream (Wk2)', score: 75 },
                { phase: 'Dream (Wk4)', score: 85 },
                { phase: 'Do (Now)', score: 90 },
            ],
            // Mock Mentor Feedback for "Skill Gap"
            mentor_score: { business: 40, analyst: 60, programmer: 80, medical: 15, teacher: 30 },
            badges: ['Self-Reflection Excellence', 'Tech Savvy', 'Fast Learner']
        })
    }
    setLoading(false)
  }

  const handleLogout = async () => {
    await supabaseClient.auth.signOut()
    localStorage.removeItem('dre2_temp_name')
    router.push('/')
  }

  const handleFileChange = (e: any) => {
    if (e.target.files && e.target.files[0]) setSelectedFile(e.target.files[0])
  }

  const handleSubmit = async () => {
    if (!selectedFile) return
    setUploading(true)
    setTimeout(() => {
        alert(`ส่งงานสำเร็จ!\nระบบได้รับไฟล์: ${selectedFile.name}\n\n[System]: คุณได้รับ +5 Impact Points จากการส่งงานตรงเวลา!`)
        setUploading(false)
        setShowSubmitModal(false)
        setSelectedFile(null)
        setSubmitDetails('')
    }, 1500)
  }

  const teamName = profile?.identity_label?.split(' ')[0] || 'GENERAL'
  const teamInfo = TEAM_DATA[teamName] || TEAM_DATA['PROGRAMMER']

  // Component: Luxury Card
  const LuxuryCard = ({ children, title, className = "" }: any) => (
    <div className={`relative p-8 border border-slate-200 bg-white/90 backdrop-blur shadow-sm hover:shadow-lg transition-all group flex flex-col ${className}`}>
        <div className="absolute top-0 left-0 w-3 h-3 border-t-2 border-l-2 border-slate-900 z-10"></div>
        <div className="absolute top-0 right-0 w-3 h-3 border-t-2 border-r-2 border-slate-900 z-10"></div>
        {title && <h3 className="text-xs font-black uppercase tracking-[0.2em] text-slate-400 mb-6 border-b border-slate-100 pb-2">{title}</h3>}
        {children}
    </div>
  )

  if (loading) return <div className="min-h-screen flex items-center justify-center font-bold uppercase tracking-widest text-slate-400">Loading Digital Profile...</div>

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-[#FAFAFA] pb-20 relative overflow-x-hidden">
      <style jsx global>{`
        .grid-background { background-image: linear-gradient(rgba(0,0,0,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,0,0,0.05) 1px, transparent 1px); background-size: 40px 40px; }
      `}</style>
      <div className="fixed inset-0 grid-background pointer-events-none"></div>

      {/* Header */}
      <header className="px-8 py-5 border-b border-slate-200 bg-white sticky top-0 z-40 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shadow-lg"><Hexagon size={20}/></div>
            <div>
                <h1 className="text-sm font-black tracking-[0.2em] uppercase">Student Portal</h1>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest">DRE2 Learning System</p>
            </div>
        </div>
        <div className="flex items-center gap-4">
             <div className="flex items-center gap-2 px-3 py-1 bg-yellow-50 border border-yellow-200 rounded-none">
                <Coins size={14} className="text-yellow-600"/>
                <span className="text-xs font-bold text-yellow-700">{profile?.credits || 0} Credits</span>
            </div>
            <button onClick={handleLogout} className="text-xs font-bold uppercase hover:text-red-600 transition-colors flex items-center gap-2"><LogOut size={14}/> Sign Out</button>
        </div>
      </header>

      <div className="max-w-7xl mx-auto p-8 grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* 1. Identity & Badges */}
        <LuxuryCard className="lg:col-span-3 min-h-[250px] justify-center">
            <div className="flex justify-between items-start">
                <div>
                    <div className="flex gap-2 mb-2">
                        <span className="bg-slate-900 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest">Identity Verified</span>
                        <span className="bg-blue-600 text-white px-3 py-1 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1"><Heart size={10}/> Impact: {profile?.impact_points}</span>
                    </div>
                    <h1 className="text-4xl md:text-6xl font-black uppercase mt-2 mb-2">{profile?.full_name}</h1>
                    <p className="text-xl font-bold text-blue-600 uppercase tracking-widest flex items-center gap-2">
                        <User size={20}/> {profile?.identity_label}
                    </p>
                    {/* Badges Display */}
                    <div className="flex gap-2 mt-6">
                        {profile?.badges?.map((badge: string, i: number) => (
                            <div key={i} className="px-3 py-1 border border-slate-200 bg-slate-50 text-[10px] font-bold uppercase text-slate-500 flex items-center gap-1 rounded-full">
                                <Star size={10} className="text-yellow-500"/> {badge}
                            </div>
                        ))}
                    </div>
                </div>
                <div className="text-right hidden md:block">
                    <div className="text-6xl font-black text-slate-200">LV.{Math.floor((profile?.xp || 0)/1000) + 1}</div>
                    <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Top 5% Performer</div>
                </div>
            </div>
        </LuxuryCard>

        {/* 2. XP & Impact Stats */}
        <div className="bg-slate-900 text-white p-8 relative shadow-2xl flex flex-col justify-between group overflow-hidden">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-blue-600 rounded-full blur-[80px] opacity-20 group-hover:opacity-40 transition-opacity"></div>
            <div>
                <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Total XP</div>
                <div className="text-5xl font-black mt-2">{profile?.xp || 0} <span className="text-xl text-yellow-500">XP</span></div>
            </div>
            <div className="mt-8 relative z-10">
                <div className="w-full h-1 bg-slate-800"><div className="h-full bg-blue-500" style={{width: `${(profile?.xp % 1000) / 10 || 0}%`}}></div></div>
                <p className="text-[10px] text-slate-500 mt-2 text-right">Next Reward in {1000 - (profile?.xp % 1000)} XP</p>
            </div>
        </div>

        {/* 3. Data Storytelling: Passion Evolution (New!) */}
        <LuxuryCard title="Passion Evolution Tracking" className="lg:col-span-2 min-h-[350px]">
            <div className="h-[250px] w-full text-xs">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={profile?.history}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
                        <XAxis dataKey="phase" stroke="#94a3b8" fontSize={10} tickLine={false}/>
                        <YAxis stroke="#94a3b8" fontSize={10} tickLine={false}/>
                        <RechartsTooltip contentStyle={{border:'1px solid #e2e8f0', borderRadius:'0px', fontSize:'12px'}}/>
                        <Line type="monotone" dataKey="score" stroke="#2563eb" strokeWidth={3} dot={{r:4, fill:'#1e293b'}} activeDot={{r:6}} />
                    </LineChart>
                </ResponsiveContainer>
                [cite_start]<p className="text-[10px] text-center text-slate-400 mt-2 uppercase">พัฒนาการความสนใจจากระยะ Dare สู่ Do [cite: 70]</p>
            </div>
        </LuxuryCard>

        {/* 4. Data Storytelling: Skill Gap Analysis (New!) */}
        <LuxuryCard title="Skill Gap: Self vs Mentor" className="lg:col-span-2 min-h-[350px]">
             <div className="h-[250px] w-full text-xs">
                {profile && (
                    <ResponsiveContainer width="100%" height="100%">
                        <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                            { subject: 'Biz', A: profile.attributes?.business, B: profile.mentor_score?.business },
                            { subject: 'Data', A: profile.attributes?.analyst, B: profile.mentor_score?.analyst },
                            { subject: 'Dev', A: profile.attributes?.programmer, B: profile.mentor_score?.programmer },
                            { subject: 'Med', A: profile.attributes?.medical, B: profile.mentor_score?.medical },
                            { subject: 'Edu', A: profile.attributes?.teacher, B: profile.mentor_score?.teacher },
                        ]}>
                            <PolarGrid stroke="#e2e8f0" />
                            <PolarAngleAxis dataKey="subject" tick={{fill:'#64748b', fontSize:10, fontWeight:'bold'}}/>
                            <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                            <Radar name="Self Assessment" dataKey="A" stroke="#0f172a" strokeWidth={2} fill="#0f172a" fillOpacity={0.1} />
                            <Radar name="Mentor Insight" dataKey="B" stroke="#2563eb" strokeWidth={2} fill="#2563eb" fillOpacity={0.1} />
                            <Legend wrapperStyle={{fontSize:'10px', paddingTop:'10px'}}/>
                            <RechartsTooltip contentStyle={{fontSize:'12px'}}/>
                        </RadarChart>
                    </ResponsiveContainer>
                )}
                <p className="text-[10px] text-center text-slate-400 mt-2 uppercase">เปรียบเทียบมุมมองเพื่อลดช่องว่างทักษะ</p>
             </div>
        </LuxuryCard>

        {/* 5. Career & Education Mapping (New!) */}
        <LuxuryCard title={`Career & Education Path: ${teamName}`} className="lg:col-span-2">
            <div className="space-y-6">
                <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase text-slate-900 mb-3"><GraduationCap size={16}/> คณะที่แนะนำ</h4>
                    <div className="flex flex-wrap gap-2">
                        {teamInfo.faculties.map((fac: string, i: number) => (
                            <span key={i} className="px-3 py-2 border border-slate-100 bg-slate-50 text-[10px] font-bold text-slate-600 uppercase hover:bg-slate-100 transition-colors cursor-default">{fac}</span>
                        ))}
                    </div>
                </div>
                <div>
                    <h4 className="flex items-center gap-2 text-xs font-bold uppercase text-slate-900 mb-3"><Target size={16}/> อาชีพในอนาคต</h4>
                    <div className="flex flex-wrap gap-2">
                        {teamInfo.jobs.map((job: string, i: number) => (
                            <span key={i} className="px-3 py-2 bg-blue-50 text-blue-700 text-[10px] font-bold uppercase border border-blue-100">{job}</span>
                        ))}
                    </div>
                </div>
            </div>
        </LuxuryCard>

        {/* 6. Community & Alumni (Do -> Drive) (New!) */}
        <LuxuryCard title="Alumni Connect (Do -> Drive)" className="lg:col-span-2">
             <div className="space-y-4">
                <div className="p-4 border border-slate-200 bg-white hover:border-blue-500 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-900 rounded-full flex items-center justify-center text-white text-xs font-bold">MK</div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600">พี่มาร์ค (Senior Developer)</h4>
                            <p className="text-[10px] text-slate-500 uppercase">Google Developer Expert</p>
                        </div>
                        <span className="ml-auto px-2 py-1 bg-green-50 text-green-700 text-[8px] font-bold uppercase">Online</span>
                    </div>
                </div>
                <div className="p-4 border border-slate-200 bg-white hover:border-blue-500 transition-all cursor-pointer group">
                    <div className="flex items-center gap-4">
                        <div className="w-10 h-10 bg-slate-200 rounded-full flex items-center justify-center text-slate-500 text-xs font-bold">JS</div>
                        <div>
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-blue-600">พี่เจน (Data Analyst)</h4>
                            <p className="text-[10px] text-slate-500 uppercase">Shopee Data Team</p>
                        </div>
                        <button className="ml-auto text-[10px] font-bold uppercase text-blue-600 border border-blue-600 px-3 py-1 hover:bg-blue-600 hover:text-white transition-all">Connect</button>
                    </div>
                </div>
             </div>
        </LuxuryCard>

        {/* 7. Skill Roadmap & Submission */}
        <LuxuryCard title="Active Mission: Dream Phase" className="lg:col-span-4">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6 p-6 border-2 border-slate-900 bg-white relative">
                 <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-slate-900 text-white text-[10px] font-bold px-4 py-1 uppercase tracking-widest">Current Challenge</div>
                 <div className="flex items-center gap-6 w-full">
                    <div className="w-16 h-16 bg-blue-600 text-white flex items-center justify-center font-black text-2xl shadow-lg shrink-0">12</div>
                    <div>
                        <h4 className="text-xl font-black uppercase text-slate-900">Final Project Submission</h4>
                        <p className="text-xs font-bold text-slate-500 mt-1">Due Date: 12 Feb 2025 • Reward: 50 Impact Points</p>
                        <div className="flex gap-2 mt-3">
                             {teamInfo.skills.slice(0,3).map((s:string, i:number) => (
                                 <span key={i} className="text-[10px] uppercase font-bold text-slate-400 bg-slate-100 px-2 py-1">{s}</span>
                             ))}
                        </div>
                    </div>
                 </div>
                 <button onClick={() => setShowSubmitModal(true)} className="w-full md:w-auto px-8 py-4 bg-slate-900 text-white font-bold text-xs uppercase tracking-[0.2em] hover:bg-blue-600 transition-all shadow-xl shrink-0">
                    Upload Work
                 </button>
            </div>
        </LuxuryCard>

      </div>

      {/* AI Assistant FAB */}
      <div className="fixed bottom-8 right-8 z-50">
        <button 
            onClick={() => setShowAIChat(!showAIChat)}
            className="w-14 h-14 bg-slate-900 text-white rounded-full shadow-2xl flex items-center justify-center hover:bg-blue-600 transition-all hover:scale-110"
        >
            {showAIChat ? <X/> : <MessageSquare/>}
        </button>
      </div>

      {/* AI Chat Window */}
      {showAIChat && (
        <div className="fixed bottom-24 right-8 w-80 bg-white border border-slate-200 shadow-2xl p-6 z-50 animate-in slide-in-from-bottom-10 fade-in">
            <div className="flex justify-between items-center mb-4 border-b border-slate-100 pb-2">
                <h3 className="font-black text-slate-900 uppercase text-xs flex items-center gap-2"><Zap size={14} className="text-yellow-500"/> AI Reflection Guide</h3>
            </div>
            <div className="space-y-4 h-60 overflow-y-auto mb-4 text-xs">
                <div className="bg-slate-100 p-3 rounded-tr-lg rounded-br-lg rounded-bl-lg text-slate-700">
                    สวัสดีครับ! ลองเล่าสิ่งที่ได้เรียนรู้จากการทำโปรเจกต์วันนี้ให้ฟังหน่อยครับ? ผมจะช่วยสรุปเป็น Reflection ให้
                </div>
                <div className="text-center text-[10px] text-slate-400 my-2">-- Today --</div>
            </div>
            <div className="flex gap-2">
                <input className="w-full border border-slate-200 p-2 text-xs outline-none focus:border-slate-900" placeholder="พิมพ์ข้อความ..."/>
                <button className="bg-slate-900 text-white p-2 hover:bg-blue-600"><ArrowUpRight size={14}/></button>
            </div>
        </div>
      )}

      {/* Submission Modal (Reused Logic) */}
      {showSubmitModal && (
        <div className="fixed inset-0 bg-slate-900/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white w-full max-w-lg p-8 relative shadow-2xl animate-in zoom-in-95 duration-200 border-t-4 border-slate-900">
                <button onClick={() => setShowSubmitModal(false)} className="absolute top-4 right-4 text-slate-400 hover:text-slate-900"><X size={24}/></button>
                <h2 className="text-xl font-black uppercase mb-6 flex items-center gap-2"><UploadCloud/> ส่งงาน (Phase 2)</h2>
                
                <div className="space-y-5">
                    <div className="border-2 border-dashed border-slate-300 p-10 text-center hover:bg-slate-50 transition-all cursor-pointer relative group">
                        <input type="file" accept=".pdf" className="absolute inset-0 opacity-0 cursor-pointer" onChange={handleFileChange}/>
                        <FileText className="mx-auto text-slate-400 mb-3 group-hover:text-slate-900 transition-colors" size={40}/>
                        <p className="text-sm font-bold text-slate-600 group-hover:text-slate-900">{selectedFile ? selectedFile.name : 'ลากไฟล์ PDF มาวาง หรือคลิกเพื่อเลือก'}</p>
                    </div>
                    
                    <div>
                        <label className="block text-xs font-bold uppercase text-slate-500 mb-2">สิ่งที่ได้เรียนรู้ (Reflection)</label>
                        <textarea 
                            className="w-full border border-slate-200 p-3 text-sm focus:border-slate-900 focus:outline-none min-h-[100px]"
                            placeholder="อธิบายสรุปสั้นๆ..."
                            value={submitDetails}
                            onChange={(e) => setSubmitDetails(e.target.value)}
                        ></textarea>
                    </div>

                    <button 
                        onClick={handleSubmit} 
                        disabled={!selectedFile || uploading}
                        className="w-full py-4 bg-blue-600 text-white font-bold uppercase tracking-widest hover:bg-blue-700 disabled:bg-slate-300 transition-colors"
                    >
                        {uploading ? 'กำลังอัปโหลด...' : 'ยืนยันการส่งงาน'}
                    </button>
                </div>
            </div>
        </div>
      )}
    </div>
  )
}