// app/lib/assessment.ts

export type Question = {
  id: number;
  text: string;
  category: 'passion' | 'skill' | 'environment';
  options: {
    label: string;
    scores: { [key: string]: number };
  }[];
};

export const TEAMS = {
  BUSINESS: 'นักธุรกิจ',
  ANALYST: 'นักวิเคราะห์',
  PROGRAMMER: 'โปรแกรมเมอร์',
  MEDICAL: 'แพทย์',
  TEACHER: 'คุณครู'
};

export const ASSESSMENT_QUESTIONS: Question[] = [
  // --- หมวด Passion (ความสุขและแรงบันดาลใจ) ---
  {
    id: 1,
    text: "เวลาว่าง 1 ชั่วโมงที่คุณรู้สึกว่าผ่านไปเร็วที่สุด คุณมักจะกำลังทำอะไร?",
    category: 'passion',
    options: [
      { label: "วางแผนโปรเจกต์ใหม่ หรือหาวิธีสร้างรายได้เสริม", scores: { business: 5, analyst: 2 } },
      { label: "นั่งอ่านกราฟหุ้น สถิติ หรือเจาะลึกข้อมูลที่สนใจ", scores: { analyst: 5, business: 3 } },
      { label: "เขียนโค้ด แก้โจทย์ Logic หรือลองเล่น Tool ใหม่ๆ", scores: { programmer: 5, analyst: 2 } },
      { label: "อ่านบทความสุขภาพ หรือดูแลคนที่บ้านที่ไม่สบาย", scores: { medical: 5, teacher: 2 } },
      { label: "สอนการบ้านเพื่อน หรือแชร์ความรู้ลง Social Media", scores: { teacher: 5, business: 2 } },
    ]
  },
  {
    id: 2,
    text: "ถ้าต้องดู Netflix สารคดีเรื่องหนึ่ง คุณจะเลือกเรื่องเกี่ยวกับอะไร?",
    category: 'passion',
    options: [
      { label: "Inside Bill's Brain (แนวคิดมหาเศรษฐี)", scores: { business: 5 } },
      { label: "The Great Hack (เบื้องหลังข้อมูล)", scores: { analyst: 5 } },
      { label: "The Social Dilemma (เทคโนโลยี)", scores: { programmer: 5 } },
      { label: "Lenox Hill (ชีวิตแพทย์ในโรงพยาบาล)", scores: { medical: 5 } },
      { label: "Won't You Be My Neighbor (จิตวิทยา/การสอน)", scores: { teacher: 5 } },
    ]
  },
  {
    id: 3,
    text: "ความรู้สึกแบบไหนที่ทำให้คุณ 'ฟิน' ที่สุด?",
    category: 'passion',
    options: [
      { label: "ตอนที่เห็นกำไรพุ่ง หรือปิดดีลสำเร็จ", scores: { business: 5 } },
      { label: "ตอนที่เจอคำตอบที่ซ่อนอยู่ในกองข้อมูล", scores: { analyst: 5 } },
      { label: "ตอนที่รันโค้ดผ่าน หรือระบบทำงานได้จริง", scores: { programmer: 5 } },
      { label: "ตอนที่เห็นคนป่วยอาการดีขึ้นเพราะเรา", scores: { medical: 5 } },
      { label: "ตอนที่เห็นคนอื่นเข้าใจในสิ่งที่เราอธิบาย", scores: { teacher: 5 } },
    ]
  },

  // --- หมวด Skill (ทักษะและการแก้ปัญหา) ---
  {
    id: 4,
    text: "เมื่อเจอปัญหาที่ซับซ้อน สิ่งแรกที่คุณมักจะทำคือ?",
    category: 'skill',
    options: [
      { label: "มองหาโอกาสในวิกฤต แล้วสั่งการทันที", scores: { business: 5 } },
      { label: "เก็บข้อมูล หาหลักฐาน มาวิเคราะห์สาเหตุก่อน", scores: { analyst: 5 } },
      { label: "แยกปัญหาเป็นส่วนย่อยๆ แล้วแก้ทีละจุด (Debug)", scores: { programmer: 5 } },
      { label: "ประเมินความเสี่ยงต่อชีวิต/ความรู้สึก แล้วรีบเยียวยา", scores: { medical: 5 } },
      { label: "เรียกทุกคนมาคุย เพื่อสื่อสารให้เข้าใจตรงกัน", scores: { teacher: 5 } },
    ]
  },
  {
    id: 5,
    text: "เพื่อนมักจะเดินมาปรึกษาคุณเรื่องอะไร?",
    category: 'skill',
    options: [
      { label: "เรื่องเงินๆ ทองๆ หรือการลงทุน", scores: { business: 5 } },
      { label: "ช่วยคิดคำนวณ หรือหาข้อเท็จจริง", scores: { analyst: 5 } },
      { label: "คอมพิวเตอร์พัง หรือแอปใช้งานไม่ได้", scores: { programmer: 5 } },
      { label: "ไม่สบาย ปวดหัว ตัวร้อน ต้องกินยาอะไร", scores: { medical: 5 } },
      { label: "ให้ช่วยติวหนังสือ หรือขอคำปรึกษาชีวิต", scores: { teacher: 5 } },
    ]
  },
  {
    id: 6,
    text: "เครื่องมือคู่ใจที่คุณขาดไม่ได้คือ?",
    category: 'skill',
    options: [
      { label: "แผนธุรกิจ และ Connection", scores: { business: 5 } },
      { label: "Excel และ Dashboard", scores: { analyst: 5 } },
      { label: "Laptop และ Code Editor", scores: { programmer: 5 } },
      { label: "อุปกรณ์ปฐมพยาบาล และความใส่ใจ", scores: { medical: 5 } },
      { label: "iPad/กระดาน และทักษะการพูด", scores: { teacher: 5 } },
    ]
  },

  // --- หมวด Environment (สภาพแวดล้อมที่ชอบ) ---
  {
    id: 7,
    text: "บรรยากาศการทำงานแบบไหนที่คุณชอบ?",
    category: 'environment',
    options: [
      { label: "การแข่งขันสูง ท้าทาย ต้องแอคทีฟตลอด", scores: { business: 5 } },
      { label: "เงียบสงบ มีข้อมูลให้วิเคราะห์คนเดียวลึกๆ", scores: { analyst: 5 } },
      { label: "หน้าจอคอม ใส่หูฟัง โลกส่วนตัวสูง", scores: { programmer: 5 } },
      { label: "สะอาด เป็นระเบียบ ได้ช่วยเหลือผู้คน", scores: { medical: 5 } },
      { label: "อบอุ่น ได้พูดคุยแลกเปลี่ยนกับผู้คนเยอะๆ", scores: { teacher: 5 } },
    ]
  },
  {
    id: 8,
    text: "ถ้าต้องเลือกของขวัญให้ตัวเอง 1 ชิ้น?",
    category: 'environment',
    options: [
      { label: "ตั๋วเครื่องบินไปดูงานต่างประเทศ", scores: { business: 5 } },
      { label: "หนังสือ Data Science เล่มหนาๆ", scores: { analyst: 5 } },
      { label: "Mechanical Keyboard เท่ๆ", scores: { programmer: 5 } },
      { label: "วิตามินบำรุงสุขภาพเกรดพรีเมียม", scores: { medical: 5 } },
      { label: "คอร์สเรียนจิตวิทยาการสื่อสาร", scores: { teacher: 5 } },
    ]
  },
  {
    id: 9,
    text: "คุณรับมือกับ 'ความผิดพลาด' อย่างไร?",
    category: 'environment',
    options: [
      { label: "ขาดทุนคือบทเรียน รีบหาทางคืนทุน", scores: { business: 5 } },
      { label: "วิเคราะห์หา Outlier ว่าผิดที่ตรงไหน", scores: { analyst: 5 } },
      { label: "มองเป็น Bug ที่ต้อง Fix ให้ระบบเสถียรขึ้น", scores: { programmer: 5 } },
      { label: "ต้องรีบแก้ไข เพราะอาจส่งผลต่อชีวิตคน", scores: { medical: 5 } },
      { label: "ใช้อธิบายเป็นกรณีศึกษา ให้คนอื่นเรียนรู้", scores: { teacher: 5 } },
    ]
  },
  {
    id: 10,
    text: "เป้าหมายสูงสุดในชีวิตการทำงานของคุณคือ?",
    category: 'passion',
    options: [
      { label: "เป็นเจ้าของกิจการที่ประสบความสำเร็จ", scores: { business: 5 } },
      { label: "เป็นผู้เชี่ยวชาญที่ใครๆ ก็ต้องมาถามข้อมูล", scores: { analyst: 5 } },
      { label: "สร้างนวัตกรรมที่เปลี่ยนโลกได้", scores: { programmer: 5 } },
      { label: "ช่วยชีวิตคนให้ได้มากที่สุด", scores: { medical: 5 } },
      { label: "สร้างคนรุ่นใหม่ที่มีคุณภาพสู่สังคม", scores: { teacher: 5 } },
    ]
  }
];

export function calculateResult(answers: number[]) {
  const finalScores: any = { business: 0, analyst: 0, programmer: 0, medical: 0, teacher: 0 };

  answers.forEach((optionIndex, qIndex) => {
    const question = ASSESSMENT_QUESTIONS[qIndex];
    const selectedOption = question.options[optionIndex];
    
    // Weighting Logic: ถ้าเป็นหมวด Passion ให้คูณ 1.5 (ตามที่คุณขอไว้ก่อนหน้านี้)
    const multiplier = question.category === 'passion' ? 1.5 : 1.0;

    Object.entries(selectedOption.scores).forEach(([team, score]) => {
      finalScores[team] += score * multiplier;
    });
  });

  // หาผู้ชนะ
  const winner = Object.keys(finalScores).reduce((a, b) => finalScores[a] > finalScores[b] ? a : b);
  
  return { scores: finalScores, winner };
}