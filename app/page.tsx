"use client"
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link' // ✅ 1. เพิ่ม Import Link
import { ASSESSMENT_QUESTIONS, calculateResult } from './lib/assessment'
import { RadarChart, PolarGrid, PolarAngleAxis, Radar, ResponsiveContainer } from 'recharts'
import { 
  ArrowRight, CheckSquare, Square, Hexagon, 
  Cpu, Users, Target, Lock, Brain, FileText, ExternalLink // ✅ 2. เพิ่ม Icon ExternalLink
} from 'lucide-react'

export default function LandingPage() {
  const router = useRouter()
  const [step, setStep] = useState<'intro' | 'terms' | 'quiz' | 'result'>('intro')
  const [currentQ, setCurrentQ] = useState(0)
  const [answers, setAnswers] = useState<number[]>([])
  const [result, setResult] = useState<any>(null)
  const [fullName, setFullName] = useState('')
  const [loading, setLoading] = useState(false) 
  const [acceptedTerms, setAcceptedTerms] = useState(false)

  const handleAnswer = (optionIndex: number) => {
    const newAnswers = [...answers, optionIndex]
    setAnswers(newAnswers)
    if (currentQ < ASSESSMENT_QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1)
    } else {
      setResult(calculateResult(newAnswers))
      setStep('result')
    }
  }

  const handleStartJourney = async () => {
    if (!fullName) return;
    setLoading(true);
    try {
        localStorage.setItem('dre2_temp_name', fullName);
        setTimeout(() => router.push('/student'), 800);
    } catch (error) {
      console.error(error);
      setLoading(false);
    }
  }

  const LuxuryCard = ({ children, title, className="" }: any) => (
    <div className={`relative z-10 p-1 w-full animate-in fade-in slide-in-from-bottom-8 duration-700 ${className}`}>
       <div className="bg-white/95 backdrop-blur-[10px] border border-slate-900/10 shadow-[0_40px_100px_rgba(0,0,0,0.05)] h-full w-full relative flex flex-col transition-all hover:shadow-2xl">
          <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-slate-900 z-20"></div>
          <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-slate-900 z-20"></div>
          <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-slate-900 z-20"></div>
          <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-slate-900 z-20"></div>

          {title && (
            <div className="px-8 py-5 border-b border-slate-100 flex justify-between items-center bg-white/50">
                <span className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 flex items-center gap-2">
                <Square size={8} fill="currentColor"/> {title}
                </span>
                <div className="flex gap-1"><div className="w-1 h-1 bg-slate-900"></div></div>
            </div>
          )}
          <div className="p-8 md:p-12 relative z-10 flex-1 flex flex-col justify-center">
            {children}
          </div>
       </div>
    </div>
  )

  return (
    <div className="min-h-screen flex items-center justify-center p-6 font-sans text-slate-900 relative overflow-hidden">
      <style jsx global>{`
        .grid-background {
          background-color: #FFFFFF;
          background-image: linear-gradient(rgba(200, 200, 200, 0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(200, 200, 200, 0.5) 1px, transparent 1px);
          background-size: 80px 80px;
        }
      `}</style>
      <div className="absolute inset-0 grid-background pointer-events-none z-0"></div>

      {/* Mentor Login Button */}
      <div className="absolute top-6 right-6 z-50 flex gap-4">
        {/* ✅ ปุ่มลิงก์ไปหน้า Terms (แบบปุ่มเล็กด้านบน) */}
        <Link 
            href="/terms" 
            className="hidden md:flex items-center gap-2 px-4 py-2 text-[10px] font-bold uppercase tracking-widest text-slate-400 hover:text-slate-900 transition-colors"
        >
            <FileText size={12}/> Terms of Service
        </Link>
        <button 
            onClick={() => router.push('/mentor')}
            className="flex items-center gap-2 px-5 py-3 bg-white/80 backdrop-blur border border-slate-200 rounded-none hover:bg-slate-900 hover:text-white transition-all text-[10px] font-bold uppercase tracking-widest text-slate-500 shadow-sm"
        >
            <Lock size={12} /> Mentor Access
        </button>
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 items-start relative z-10 my-10">
        
        {/* LEFT SIDE: Project Info */}
        <div className={`space-y-10 h-full flex flex-col justify-center ${step !== 'intro' ? 'hidden lg:flex opacity-30 blur-[2px] transition-all duration-1000' : 'animate-in slide-in-from-left duration-700'}`}>
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-slate-900 text-white text-[10px] font-bold uppercase tracking-widest w-fit">
                <Hexagon size={12}/> DREAM TO DO PROJECT
            </div>
            
            <div className="space-y-6">
                <h1 className="text-4xl md:text-6xl font-black text-slate-900 leading-[1.1] tracking-tight">
                    จากปัญหาความสับสน<br/>สู่การค้นพบ <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-700 to-indigo-900">ตัวตนที่แท้จริง</span>
                </h1>
                <p className="text-sm text-slate-600 font-medium leading-relaxed text-justify max-w-lg border-l-4 border-slate-200 pl-4">
                    "นักเรียนจำนวนมากยังขาดความเข้าใจในศักยภาพของตนเอง เลือกเรียนตามความคาดหวังของสังคม ส่งผลให้เกิดความเครียดและสูญเสียโอกาส"
                </p>
            </div>
            
            {/* ... (เนื้อหา Project Info ส่วนอื่นๆ เหมือนเดิม) ... */}
            <div className="grid gap-4 max-w-lg">
                <div className="p-5 border border-slate-200 bg-white/60 backdrop-blur hover:border-slate-900 transition-colors cursor-default">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 uppercase text-xs tracking-wide mb-2">
                        <Target size={16} className="text-red-500"/> Core Problem
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                       การขาดพี่เลี้ยง (Mentorship) และสภาพแวดล้อมที่เน้นการแข่งขันมากกว่าการเรียนรู้ ทำให้นักเรียนรู้สึกด้อยค่า
                    </p>
                </div>
                <div className="p-5 border border-slate-200 bg-white/60 backdrop-blur hover:border-slate-900 transition-colors cursor-default">
                    <h3 className="flex items-center gap-2 font-bold text-slate-900 uppercase text-xs tracking-wide mb-2">
                        <Cpu size={16} className="text-blue-500"/> Project Solution
                    </h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                        พัฒนา <strong>DRE2 Platform</strong> เพื่อเป็นเครื่องมือช่วยวิเคราะห์อัตลักษณ์ (Data Analysis) และจัดการการเรียนรู้ (LMS)
                    </p>
                </div>
            </div>

            <div className="flex gap-6 pt-6 border-t border-slate-200">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"><Users size={14}/> Target: 13-18 Years</div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400 uppercase tracking-widest"><Brain size={14}/> Simulation Mode</div>
            </div>
        </div>

        {/* RIGHT SIDE: Interactive Application */}
        <div className="flex justify-center w-full sticky top-10">
            
            {/* STEP 1: ENTRY */}
            {step === 'intro' && (
                <LuxuryCard title="DRE2 System Access" className="max-w-md">
                    <div className="text-center space-y-8 py-8">
                        <div className="w-24 h-24 bg-slate-900 text-white mx-auto flex items-center justify-center shadow-2xl relative group cursor-pointer rounded-none hover:bg-blue-900 transition-colors" onClick={() => setStep('terms')}>
                            <div className="absolute inset-0 border border-white/20 group-hover:scale-110 transition-transform"></div>
                            <ArrowRight size={32} />
                        </div>
                        <div>
                            <h2 className="text-2xl font-black text-slate-900 uppercase">เริ่มต้นใช้งานระบบ</h2>
                            <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mt-2">Start Assessment Simulation</p>
                        </div>
                        <button onClick={() => setStep('terms')} className="w-full py-4 bg-slate-900 text-white font-bold tracking-[0.2em] text-xs uppercase hover:bg-blue-800 transition-all shadow-lg">
                            คลิกเพื่อเริ่มวิเคราะห์ตัวตน
                        </button>
                    </div>
                </LuxuryCard>
            )}

            {/* STEP 2: TERMS */}
            {step === 'terms' && (
                <LuxuryCard title="ข้อตกลงการใช้งาน (Simulation)">
                    <div className="space-y-6">
                        <div className="bg-slate-50 p-6 border border-slate-200 text-xs text-slate-500 font-medium leading-relaxed h-[280px] overflow-y-auto text-justify custom-scrollbar relative">
                            <h3 className="font-bold text-slate-900 mb-2 text-sm">[SIMULATION MODE NOTICE]</h3>
                            <p className="mb-2">1. ระบบนี้เป็นส่วนหนึ่งของ Portfolio เพื่อสาธิตทักษะ <strong>Systematic Analysis</strong> และ <strong>Data Management</strong></p>
                            <p className="mb-2">2. วัตถุประสงค์เพื่อช่วยให้นักเรียนสำรวจอัตลักษณ์และตั้งเป้าหมายที่สอดคล้องกับความเป็นจริง</p>
                            <p className="mb-2">3. ข้อมูลการตอบคำถามจะถูกใช้เพื่อประมวลผลกราฟ Passion แบบ Real-time และจะถูกรีเซ็ตเมื่อจบ Session</p>
                            <p>4. ข้าพเจ้ารับทราบว่าข้อมูลทั้งหมดเป็นข้อมูลจำลอง (Mock Data) เพื่อการศึกษาเท่านั้น</p>
                        </div>
                        
                        {/* ✅ เพิ่มลิงก์ไปอ่าน Terms ฉบับเต็ม */}
                        <div className="text-right -mt-2">
                             <Link href="/terms" target="_blank" className="text-[10px] font-bold text-blue-600 hover:text-blue-800 uppercase tracking-wide flex items-center justify-end gap-1">
                                 อ่านข้อตกลงและที่มาโครงการฉบับเต็ม <ExternalLink size={10}/>
                             </Link>
                        </div>

                        <label className="flex items-center gap-4 cursor-pointer group bg-white p-4 border border-slate-100 hover:border-slate-900 transition-all">
                            <div className={`w-5 h-5 border-2 flex items-center justify-center transition-all ${acceptedTerms ? 'bg-slate-900 border-slate-900' : 'border-slate-300'}`}>
                                {acceptedTerms && <CheckSquare size={12} className="text-white" />}
                                <input type="checkbox" className="hidden" onChange={(e) => setAcceptedTerms(e.target.checked)}/>
                            </div>
                            <span className="text-xs font-bold text-slate-600 uppercase group-hover:text-slate-900">ข้าพเจ้ายอมรับเงื่อนไขและข้อตกลง</span>
                        </label>
                        <button disabled={!acceptedTerms} onClick={() => setStep('quiz')} className="w-full py-4 bg-slate-900 text-white font-bold tracking-[0.2em] text-xs uppercase hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all shadow-md">
                            เข้าสู่แบบทดสอบ
                        </button>
                    </div>
                </LuxuryCard>
            )}

            {/* STEP 3 & 4 (Quiz & Result) ... คงเดิม ... */}
            {step === 'quiz' && (
                <LuxuryCard title={`Question ${currentQ + 1} / ${ASSESSMENT_QUESTIONS.length}`}>
                    <div className="space-y-8">
                        <h2 className="text-lg md:text-xl font-bold text-slate-900 leading-normal min-h-[60px]">
                            {ASSESSMENT_QUESTIONS[currentQ].text}
                        </h2>
                        <div className="grid gap-3">
                            {ASSESSMENT_QUESTIONS[currentQ].options.map((opt, i) => (
                                <button key={i} onClick={() => handleAnswer(i)} className="group w-full text-left p-5 border border-slate-200 hover:border-slate-900 hover:bg-slate-50 transition-all flex items-center justify-between bg-white shadow-sm hover:shadow-md">
                                    <span className="font-bold text-slate-600 group-hover:text-slate-900 text-sm transition-colors">{opt.label}</span>
                                    <div className="w-6 h-6 flex items-center justify-center border border-slate-200 text-slate-300 text-[10px] group-hover:bg-slate-900 group-hover:text-white group-hover:border-slate-900 transition-all font-mono">{String.fromCharCode(65+i)}</div>
                                </button>
                            ))}
                        </div>
                        <div className="w-full h-[2px] bg-slate-100 mt-4"><div className="h-full bg-slate-900 transition-all duration-500" style={{ width: `${((currentQ + 1) / ASSESSMENT_QUESTIONS.length) * 100}%` }}></div></div>
                    </div>
                </LuxuryCard>
            )}

            {step === 'result' && result && (
                <LuxuryCard title="Analysis Complete">
                    <div className="space-y-6">
                        <div className="h-[280px] w-full border border-slate-100 bg-slate-50/50 p-2 relative">
                            <div className="absolute top-2 left-2 text-[8px] font-black uppercase tracking-widest text-slate-400 bg-white px-2 py-1 border border-slate-100">Passion Visualization</div>
                            <ResponsiveContainer width="100%" height="100%">
                                <RadarChart cx="50%" cy="50%" outerRadius="70%" data={[
                                    { subject: 'Business', A: result.scores.business },
                                    { subject: 'Analyst', A: result.scores.analyst },
                                    { subject: 'Programmer', A: result.scores.programmer },
                                    { subject: 'Medical', A: result.scores.medical },
                                    { subject: 'Teacher', A: result.scores.teacher },
                                ]}>
                                    <PolarGrid stroke="#cbd5e1" />
                                    <PolarAngleAxis dataKey="subject" tick={{fill:'#0f172a', fontSize:10, fontWeight:'bold'}}/>
                                    <Radar dataKey="A" stroke="#0f172a" strokeWidth={2} fill="#0f172a" fillOpacity={0.2} />
                                </RadarChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="text-center">
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">Recommended Team</p>
                            <h2 className="text-4xl font-black text-blue-600 uppercase mt-2 tracking-tight">{result.winner}</h2>
                            <p className="text-xs text-slate-500 mt-2 max-w-xs mx-auto border-t border-slate-100 pt-2">
                                จากการวิเคราะห์ Passion และทักษะของคุณสอดคล้องกับทีมนี้มากที่สุด
                            </p>
                        </div>
                        <div className="pt-4 border-t border-slate-100">
                            <label className="block text-[10px] font-black tracking-widest uppercase text-slate-900 mb-2">Identify Name</label>
                            <div className="flex gap-0 shadow-sm group">
                                <input 
                                    type="text" 
                                    autoFocus 
                                    value={fullName} 
                                    placeholder="กรอกชื่อของคุณ..." 
                                    className="flex-1 bg-white border border-slate-300 border-r-0 px-4 py-3 font-bold text-slate-900 outline-none focus:border-slate-900 text-sm transition-colors" 
                                    onChange={(e) => setFullName(e.target.value)}
                                />
                                <button 
                                    onClick={handleStartJourney} 
                                    disabled={!fullName || loading} 
                                    className="bg-slate-900 text-white px-6 font-bold text-xs uppercase hover:bg-blue-800 disabled:bg-slate-200 disabled:text-slate-400 disabled:cursor-not-allowed transition-all"
                                >
                                    {loading ? 'Processing...' : 'เข้าสู่ Dashboard'}
                                </button>
                            </div>
                        </div>
                    </div>
                </LuxuryCard>
            )}
        </div>
      </div>
    </div>
  )
}