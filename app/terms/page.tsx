"use client"
import Link from 'next/link'
import { 
  ArrowLeft, Shield, FileText, Target, Lock, Hexagon, Square 
} from 'lucide-react'

export default function TermsPage() {
  
  // Component: Luxury Card (Reused for consistency)
  const LuxuryCard = ({ children, className = "" }: any) => (
    <div className={`relative p-8 md:p-12 bg-white/95 backdrop-blur border border-slate-200 shadow-xl transition-all flex flex-col ${className}`}>
        {/* Decorative Sharp Corners */}
        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-slate-900 z-10"></div>
        <div className="absolute top-0 right-0 w-4 h-4 border-t-2 border-r-2 border-slate-900 z-10"></div>
        <div className="absolute bottom-0 left-0 w-4 h-4 border-b-2 border-l-2 border-slate-900 z-10"></div>
        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-slate-900 z-10"></div>
        {children}
    </div>
  )

  return (
    <div className="min-h-screen font-sans text-slate-900 bg-[#FAFAFA] relative overflow-x-hidden">
      {/* Grid Background */}
      <style jsx global>{`
        .grid-background {
          background-color: #FFFFFF;
          background-image: 
            linear-gradient(rgba(200, 200, 200, 0.5) 1px, transparent 1px),
            linear-gradient(90deg, rgba(200, 200, 200, 0.5) 1px, transparent 1px);
          background-size: 80px 80px;
        }
      `}</style>
      <div className="absolute inset-0 grid-background pointer-events-none z-0"></div>

      {/* Header */}
      <header className="px-8 py-6 border-b border-slate-200 bg-white/80 backdrop-blur sticky top-0 z-40 flex justify-between items-center">
        <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-slate-900 text-white flex items-center justify-center shadow-lg"><Hexagon size={20}/></div>
            <div>
                <h1 className="text-sm font-black tracking-[0.2em] uppercase text-slate-900">DRE2 Platform</h1>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Terms & Agreements</p>
            </div>
        </div>
        <Link href="/" className="group flex items-center gap-2 text-xs font-bold uppercase hover:text-blue-600 transition-colors">
            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform"/> Back to Home
        </Link>
      </header>

      <main className="max-w-4xl mx-auto p-8 relative z-10 py-16">
        
        {/* Title Section */}
        <div className="mb-10 text-center">
            <span className="inline-block px-3 py-1 bg-slate-100 border border-slate-200 text-[10px] font-black uppercase tracking-widest mb-4">
                Official Document
            </span>
            <h1 className="text-4xl md:text-5xl font-black text-slate-900 uppercase tracking-tight mb-4">
                Terms of Service <br/>& User Agreement
            </h1>
            <div className="w-24 h-1 bg-slate-900 mx-auto"></div>
        </div>

        {/* Content Card */}
        <LuxuryCard>
            <div className="prose prose-slate max-w-none">
                
                {/* Intro */}
                <div className="mb-10">
                    <p className="text-lg font-bold text-slate-900 leading-relaxed">
                        ยินดีต้อนรับสู่ <span className="text-blue-600">DRE2 Platform</span> (The Project)
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-2">
                        เว็บไซต์นี้เป็นส่วนหนึ่งของแฟ้มสะสมผลงาน (Portfolio) ของ <strong className="text-slate-900">นายธนกร พงษากลาง</strong> 
                        เพื่อยื่นสมัครคัดเลือกเข้าศึกษาต่อในระดับอุดมศึกษา ณ สถาบันเทคโนโลยีพระจอมเกล้าเจ้าคุณทหารลาดกระบัง คณะวิทยาศาสตร์ สาขาสถิติประยุกต์และการวิเคราะห์ข้อมูล (Data Science & Analytics)
                    </p>
                </div>

                {/* Section 1 */}
                <div className="mb-8 border-l-4 border-slate-900 pl-6 py-1">
                    <h3 className="flex items-center gap-2 text-lg font-black uppercase text-slate-900 mb-3">
                        <FileText size={20}/> 1. ที่มาและแรงบันดาลใจ (Project Background)
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed text-justify">
                        โปรเจกต์ <strong>DRE2 Platform</strong> นี้ถือกำเนิดขึ้นจากการที่ข้าพเจ้าได้เข้าร่วมโครงการ 
                        <strong className="text-slate-900"> "Dream to Do" (DREAMABLE)</strong> ของ <strong className="text-slate-900">มูลนิธิไทยคม</strong> 
                        ซึ่งมีเป้าหมายในการสร้างพื้นที่ปลอดภัยให้นักเรียนได้ค้นหาตัวตนและศักยภาพที่แท้จริง 
                    </p>
                    <p className="text-sm text-slate-600 leading-relaxed mt-3 text-justify">
                        จากการวิเคราะห์ปัญหา (Systematic Analysis) พบว่า "นักเรียนจำนวนมากขาดความเข้าใจในตนเอง ทำให้เลือกเส้นทางตามความคาดหวังของสังคมมากกว่าความถนัดจริง" 
                        ข้าพเจ้าจึงได้ริเริ่มพัฒนาระบบนี้ขึ้นโดยผ่านกระบวนการตั้งแต่วิเคราะห์ปัญหา, ออกแบบ System/UX/UI, พัฒนาระบบ, จนถึงการทดสอบใช้งานจริง
                        เพื่อให้เป็น <strong>Digital Learning Management System</strong> ที่ช่วยจัดการ Challenge และติดตามความก้าวหน้าของผู้เรียนได้อย่างเป็นระบบ 
                    </p>
                </div>

                {/* Section 2 */}
                <div className="mb-8 bg-slate-50 p-6 border border-slate-100">
                    <h3 className="flex items-center gap-2 text-lg font-black uppercase text-slate-900 mb-4">
                        <Target size={20}/> 2. วัตถุประสงค์ (Objectives)
                    </h3>
                    <ul className="space-y-3">
                        <li className="flex gap-3 text-sm text-slate-600">
                            <Square size={12} className="mt-1 shrink-0 fill-slate-900 text-slate-900"/>
                            <span>
                                <strong className="text-slate-900 uppercase text-xs tracking-wide">การจัดการการเรียนรู้:</strong> เพื่อสร้างระบบที่รองรับการส่งงาน (Assignment), การจัดการ Challenge และติดตามผล Dashboard แยกตามบทบาท (Mentor/Student) 
                            </span>
                        </li>
                        <li className="flex gap-3 text-sm text-slate-600">
                            <Square size={12} className="mt-1 shrink-0 fill-slate-900 text-slate-900"/>
                            <span>
                                <strong className="text-slate-900 uppercase text-xs tracking-wide">การบริหารจัดการข้อมูล:</strong> เพื่อสาธิตการออกแบบฐานข้อมูล (Database Design) และการนำข้อมูลมาแสดงผลเป็นสถิติแบบ Real-time (Data Visualization) 
                            </span>
                        </li>
                        <li className="flex gap-3 text-sm text-slate-600">
                            <Square size={12} className="mt-1 shrink-0 fill-slate-900 text-slate-900"/>
                            <span>
                                <strong className="text-slate-900 uppercase text-xs tracking-wide">การลงมือทำจริง (Tangible Outcome):</strong> เพื่อพิสูจน์ความสามารถในการนำความรู้ทางทฤษฎี (Programming & Statistics) มาประยุกต์ใช้สร้างชิ้นงานที่จับต้องได้ 
                            </span>
                        </li>
                    </ul>
                </div>

                {/* Section 3 */}
                <div className="mb-8">
                    <h3 className="flex items-center gap-2 text-lg font-black uppercase text-slate-900 mb-3">
                        <Shield size={20}/> 3. ความเป็นส่วนตัวและข้อมูล (Data Privacy)
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">
                        ระบบมีการบันทึกข้อมูลการเข้าใช้งาน (Activity Logs) และข้อมูลจำลองต่างๆ เพื่อใช้ในการแสดงผล Dashboard ทางสถิติเท่านั้น 
                        ข้อมูลทั้งหมดในระบบเป็นข้อมูลจำลองเพื่อการศึกษา (Simulation Mode) ไม่มีการนำไปใช้ในเชิงพาณิชย์
                    </p>
                </div>

            </div>

            {/* Footer Action */}
            <div className="mt-10 pt-8 border-t border-slate-100 flex justify-between items-center">
                <div className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
                    Last Updated: {new Date().toLocaleDateString('en-GB')}
                </div>
                <Link href="/" className="px-8 py-3 bg-slate-900 text-white font-bold text-xs uppercase tracking-widest hover:bg-blue-600 transition-colors shadow-lg">
                    Acknowledge & Return
                </Link>
            </div>
        </LuxuryCard>

      </main>
    </div>
  )
}