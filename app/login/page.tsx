"use client"
import { useEffect, useState } from 'react'
import { supabaseClient } from '../lib/supabase'
import { useRouter } from 'next/navigation'
import { User, Shield, Loader2 } from 'lucide-react'

export default function LoginPage() {
  const router = useRouter()
  const [users, setUsers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    async function fetchUsers() {
      try {
        const { data, error } = await supabaseClient.from('profiles').select('*').order('role')
        if (error) throw error
        setUsers(data || [])
      } catch (err) {
        console.error("Fetch Error:", err)
      } finally {
        setLoading(false)
      }
    }
    fetchUsers()
  }, [])

  const handleLogin = async (user: any) => {
    // บันทึก Log แบบไม่รอ (Background) เพื่อให้เปลี่ยนหน้าไว
    supabaseClient.from('activity_logs').insert([{
      user_id: user.id,
      action_type: 'login',
      details: `${user.full_name} เข้าสู่ระบบ`
    }])

    localStorage.setItem('dre2_uid', user.id)
    localStorage.setItem('dre2_role', user.role)
    
    // เปลี่ยนหน้าตาม Role
    router.push(user.role === 'mentor' ? '/mentor' : '/student')
  }

  if (loading) return <div className="grid-background min-h-screen flex items-center justify-center font-bold text-slate-400 italic">กำลังเชื่อมต่อฐานข้อมูล...</div>

  return (
    <div className="grid-background min-h-screen flex flex-col items-center justify-center p-6">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-bold text-slate-800">เลือกบัญชีเข้าใช้งาน</h1>
        <p className="text-slate-400 text-sm mt-2 font-medium italic">*** Simulation Mode สำหรับกรรมการตรวจผลงาน ***</p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* นักเรียน */}
        <div className="glass-card p-6 rounded-3xl border-t-4 border-blue-500 shadow-xl shadow-blue-100">
          <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-blue-600"><User size={20}/> นักเรียน (Students)</h2>
          <div className="space-y-3">
            {users.filter(u => u.role === 'student').map(u => (
              <button key={u.id} onClick={() => handleLogin(u)} className="w-full text-left p-4 bg-white hover:bg-blue-50 border border-slate-100 rounded-2xl transition-all active:scale-95 group">
                <div className="font-bold text-slate-700 group-hover:text-blue-700">{u.full_name}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Ready to learn</div>
              </button>
            ))}
            {users.filter(u => u.role === 'student').length === 0 && <p className="text-xs text-center text-slate-400 py-4 italic bg-slate-50 rounded-xl">ไม่พบข้อมูลนักเรียนใน Database</p>}
          </div>
        </div>

        {/* ที่ปรึกษา */}
        <div className="glass-card p-6 rounded-3xl border-t-4 border-emerald-500 shadow-xl shadow-emerald-100">
          <h2 className="text-lg font-bold mb-5 flex items-center gap-2 text-emerald-600"><Shield size={20}/> ที่ปรึกษา (Mentors)</h2>
          <div className="space-y-3">
            {users.filter(u => u.role === 'mentor').map(u => (
              <button key={u.id} onClick={() => handleLogin(u)} className="w-full text-left p-4 bg-white hover:bg-emerald-50 border border-slate-100 rounded-2xl transition-all active:scale-95 group">
                <div className="font-bold text-slate-700 group-hover:text-emerald-700">{u.full_name}</div>
                <div className="text-[10px] text-slate-400 font-bold uppercase mt-1">Administrator</div>
              </button>
            ))}
            {users.filter(u => u.role === 'mentor').length === 0 && <p className="text-xs text-center text-slate-400 py-4 italic bg-slate-50 rounded-xl">ไม่พบข้อมูล Mentor</p>}
          </div>
        </div>
      </div>
    </div>
  )
}