import React, { useState, useEffect } from 'react';
import { 
  BookOpen, 
  CheckCircle, 
  Compass, 
  Award, 
  Volume2, 
  PenTool,
  Grid,
  Search, 
  Send, 
  Menu, 
  X, 
  Heart, 
  ChevronRight, 
  Coffee, 
  BookOpenCheck,
  User,
  Mail,
  Phone,
  HelpCircle,
  Sparkles,
  Info,
  Calendar,
  Clock,
  Check,
  LogIn,
  LogOut,
  UserPlus,
  Lock
} from 'lucide-react';

// DỮ LIỆU CHƯƠNG TRÌNH HỌC (DATA-DRIVEN STRUCTURE) CẬP NHẬT CHUẨN XÁC TỪ SÁCH GIÁO TRÌNH
const AUTH_USERS_KEY = 'thai_auth_users';
const AUTH_SESSION_KEY = 'thai_auth_session';
const AUTH_TOKEN_KEY = 'thai_auth_token';
const API_BASE_URL = (import.meta as any).env?.VITE_API_BASE_URL || '/api';
const DEFAULT_FREE_LESSON_LIMIT = 3;

const getStoredUsers = () => {
  try {
    return JSON.parse(localStorage.getItem(AUTH_USERS_KEY) || '[]');
  } catch {
    return [];
  }
};

const saveStoredUsers = (users) => {
  localStorage.setItem(AUTH_USERS_KEY, JSON.stringify(users));
};

const apiRequest = async (path, options: any = {}) => {
  const token = localStorage.getItem(AUTH_TOKEN_KEY);
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {})
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers
  });

  const data = await response.json().catch(async () => {
    const text = await response.text().catch(() => '');
    return { message: text?.slice(0, 180) };
  });
  if (!response.ok) {
    throw new Error(data.message || `Khong the ket noi server. HTTP ${response.status}`);
  }
  return data;
};

const LESSONS_DATA = [
  {
    id: "B1",
    title: "การทักทาย (Chào hỏi)",
    shortTitle: "B.1 Chào hỏi",
    description: "Học cách chào hỏi cơ bản, xưng hô lịch sự và các câu làm quen đầu tiên trong tiếng Thái.",
    vocabularies: [
      { thai: "สวัสดี", transliteration: "Sawatdee", meaning: "Xin chào" },
      { thai: "ครับ", transliteration: "Krap", meaning: "Dạ, vâng (nam giới dùng lịch sự cuối câu)" },
      { thai: "ค่ะ", transliteration: "Kha", meaning: "Dạ, vâng (nữ giới dùng lịch sự cuối câu)" },
      { thai: "สบายดีไหม", transliteration: "Sabaidee mai", meaning: "Bạn khỏe không?" },
      { thai: "สบายดี", transliteration: "Sabaidee", meaning: "Khỏe" },
      { thai: "ขอบคุณ", transliteration: "Khop khun", meaning: "Cảm ơn" },
      { thai: "ขอโทษ", transliteration: "Kho thot", meaning: "Xin lỗi / Xin phép" },
      { thai: "ชื่อ", transliteration: "Chue", meaning: "Tên" },
      { thai: "คุณ", transliteration: "Khun", meaning: "Bạn / Anh / Chị" },
      { thai: "ผม", transliteration: "Phom", meaning: "Tôi / Em (nam xưng)" },
      { thai: "ฉัน", transliteration: "Chan", meaning: "Tôi / Em (nữ xưng)" },
      { thai: "ยินดีที่ได้รู้จัก", transliteration: "Yindee thee dai roojak", meaning: "Rất vui được gặp bạn" },
      { thai: "เช่นกัน", transliteration: "Chen kan", meaning: "Cũng vậy / Như nhau" },
      { thai: "ลาก่อน", transliteration: "La kon", meaning: "Tạm biệt" },
      { thai: "แล้วพบกันใหม่", transliteration: "Laew phop kan mai", meaning: "Hẹn gặp lại" },
      { thai: "ใช่", transliteration: "Chai", meaning: "Đúng / Phải" },
      { thai: "ไม่ใช่", transliteration: "Mai chai", meaning: "Không phải" },
      { thai: "มาจาก", transliteration: "Ma chak", meaning: "Đến từ" },
      { thai: "ประเทศ", transliteration: "Prathet", meaning: "Đất nước / Quốc gia" },
      { thai: "เวียดนาม", transliteration: "Wiatnam", meaning: "Việt Nam" }
    ],
    conversation: {
      situation: "Somchai (Nam, người Thái) gặp Lan (Nữ, người Việt Nam mới sang Bangkok) tại một quán cà phê và bắt đầu làm quen.",
      dialogues: [
        { speaker: "Somchai (Nam)", text: "สวัสดีครับ ยินดีที่ได้รู้จักครับ", transliteration: "Sawatdee krap. Yindee thee dai roojak krap.", meaning: "Xin chào ạ. Rất vui được biết bạn ạ." },
        { speaker: "Lan (Nữ)", text: "สวัสดีค่ะ ยินดีที่ได้รู้จักเช่นกันค่ะ", transliteration: "Sawatdee kha. Yindee thee dai roojak chen kan kha.", meaning: "Xin chào ạ. Tôi cũng rất vui được biết bạn ạ." },
        { speaker: "Somchai (Nam)", text: "คุณชื่ออะไรครับ", transliteration: "Khun chue arai krap?", meaning: "Bạn tên là gì vậy ạ?" },
        { speaker: "Lan (Nữ)", text: "ฉันชื่อลานค่ะ แล้วคุณล่ะคะ", transliteration: "Chan chue Lan kha. Laew khun la kha?", meaning: "Tôi tên là Lan ạ. Còn bạn thì sao ạ?" },
        { speaker: "Somchai (Nam)", text: "ผมชื่อสมชายครับ คุณมาจากประเทศอะไรครับ", transliteration: "Phom chue Somchai krap. Khun ma chak prathet arai krap?", meaning: "Tôi tên là Somchai ạ. Bạn đến từ nước nào vậy ạ?" },
        { speaker: "Lan (Nữ)", text: "ฉันมาจากประเทศเวียดนามค่ะ", transliteration: "Chan ma chak prathet Wiatnam kha.", meaning: "Tôi đến từ Việt Nam ạ." },
        { speaker: "Somchai (Nam)", text: "ยินดีต้อนรับสู่ประเทศไทยครับ สบายดีไหมครับ", transliteration: "Yindee ton rap soo prathet Thai krap. Sabaidee mai krap?", meaning: "Chào mừng bạn đến với Thái Lan. Bạn khỏe không ạ?" },
        { speaker: "Lan (Nữ)", text: "สบายดีค่ะ ขอบคุณค่ะ แล้วคุณสบายดีไหมคะ", transliteration: "Sabaidee kha. Khop khun kha. Laew khun sabaidee mai ka?", meaning: "Tôi khỏe ạ. Cảm ơn anh. Còn anh khỏe không ạ?" },
        { speaker: "Somchai (Nam)", text: "ผมสบายดีครับ ขอบคุณครับ แล้วพบกันใหม่นะครับ", transliteration: "Phom sabaidee krap. Khop khun krap. Laew phop kan mai na krap.", meaning: "Tôi khỏe ạ. Cảm ơn bạn. Hẹn gặp lại nhé ạ." },
        { speaker: "Lan (Nữ)", text: "ค่ะ แล้วพบกันใหม่ค่ะ ลาก่อนค่ะ", transliteration: "Kha. Laew phop kan mai kha. La kon kha.", meaning: "Vâng ạ. Hẹn gặp lại ạ. Tạm biệt nhé ạ." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B1_ex1",
        question: "Điền từ thích hợp vào chỗ trống để hoàn thành câu chào lịch sự của NỮ giới: 'สวัสดี...'",
        correctAnswer: "ค่ะ",
        hint: "ค่ะ (Kha) dành cho nữ giới",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B1_ex2",
        question: "Bạn muốn hỏi 'Bạn khỏe không?' bằng tiếng Thái như thế nào?",
        correctAnswer: "สบายดีไหม",
        hint: "Sabaidee mai",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B1_ex3",
        question: "Dịch sang tiếng Thái: 'Tôi đến từ nước Việt Nam' (dành cho Nam giới nói)",
        correctAnswer: "ผมมาจากประเทศเวียดนามครับ",
        hint: "Phom ma chak prathet Wiatnam krap",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    extendedVocabularies: [
      { thai: "ยินดีต้อนรับ", transliteration: "Yindee ton rap", meaning: "Chào mừng" },
      { thai: "ไม่สบาย", transliteration: "Mai sabaidee", meaning: "Không khỏe / Bị ốm" },
      { thai: "เหนื่อย", transliteration: "Nuay", meaning: "Mệt" },
      { thai: "ง่วงนอน", transliteration: "Nguang non", meaning: "Buồn ngủ" },
      { thai: "หิว", transliteration: "Hiu", meaning: "Đói" },
      { thai: "อิ่ม", transliteration: "Im", meaning: "No" },
      { thai: "ดีมาก", transliteration: "Dee mak", meaning: "Rất tốt" },
      { thai: "ไม่เป็นไร", transliteration: "Mai pen rai", meaning: "Không sao đâu / Không có gì" }
    ],
    practiceSentences: [
      { thai: "สวัสดีครับ ยินดีที่ได้รู้จักครับ", transliteration: "Sawatdee krap. Yindee thee dai roojak krap.", meaning: "Xin chào ạ. Rất vui được gặp bạn." },
      { thai: "คุณสบายดีไหมครับ", transliteration: "Khun sabaidee mai krap?", meaning: "Bạn khỏe không ạ?" }
    ]
  },
  {
    id: "B2",
    title: "ห้องเรียนของเรา (Lớp học của chúng ta)",
    shortTitle: "B.2 Lớp học",
    description: "Học cách nói về lớp học, nơi học, thầy cô, môn học, đồ dùng học tập và các mẫu giao tiếp trong lớp.",
    vocabularies: [
      { thai: "ห้องเรียน", transliteration: "hawng-rian", meaning: "phòng học, lớp học" },
      { thai: "ของ", transliteration: "khawng", meaning: "của" },
      { thai: "ครู", transliteration: "khruu", meaning: "thầy/cô giáo dạy phổ thông" },
      { thai: "อาจารย์", transliteration: "aa-jaan", meaning: "thầy/cô giáo, giảng viên đại học" },
      { thai: "นักเรียน", transliteration: "nak-rian", meaning: "học sinh" },
      { thai: "นักศึกษา", transliteration: "nak-suek-saa", meaning: "sinh viên" },
      { thai: "ลูกศิษย์", transliteration: "luuk-sit", meaning: "học trò" },
      { thai: "เรียน", transliteration: "rian", meaning: "học" },
      { thai: "สอน", transliteration: "sawn", meaning: "dạy" },
      { thai: "โรงเรียน", transliteration: "roong-rian", meaning: "trường học" },
      { thai: "มหาวิทยาลัย", transliteration: "ma-haa-wit-tha-yaa-lai", meaning: "trường đại học" },
      { thai: "วิชา", transliteration: "wi-chaa", meaning: "môn học" },
      { thai: "วิชาเอก", transliteration: "wi-chaa-eek", meaning: "môn chính, chuyên ngành chính" },
      { thai: "วิชาโท", transliteration: "wi-chaa-thoo", meaning: "môn phụ, chuyên ngành phụ" },
      { thai: "ยาก", transliteration: "yaak", meaning: "khó" },
      { thai: "ง่าย", transliteration: "ngaai", meaning: "dễ" },
      { thai: "ฟัง", transliteration: "fang", meaning: "nghe" },
      { thai: "พูด", transliteration: "phuut", meaning: "nói" },
      { thai: "อ่าน", transliteration: "aan", meaning: "đọc" },
      { thai: "เขียน", transliteration: "khian", meaning: "viết" }
    ],
    conversation: {
      situation: "Chị Duangdao, người Thái nói chuyện với Thống, sinh viên Việt Nam.",
      dialogues: [
        { speaker: "ดวงดาว", text: "คุณธงเรียนภาษาไทยที่ไหนคะ", transliteration: "Khun Thong rian phaa-saa Thai thii-nai kha?", meaning: "Bạn Thống học tiếng Thái ở đâu?" },
        { speaker: "โท้ง", text: "ผมเรียนที่มหาวิทยาลัยฮานอยครับ", transliteration: "Phom rian thii ma-haa-wit-tha-yaa-lai Haa-noi krap.", meaning: "Tôi học ở Đại học Hà Nội." },
        { speaker: "ดวงดาว", text: "ขอโทษ คุณเรียนกับใครคะ", transliteration: "Kho-thot, khun rian kap khrai kha?", meaning: "Xin lỗi, bạn học với ai?" },
        { speaker: "โท้ง", text: "เรียนกับอาจารย์คนไทย ชื่อ รังรอง ครับ", transliteration: "Rian kap aa-jaan khon Thai chue Rang-rong krap.", meaning: "Tôi học với cô giáo người Thái tên là Rangrong." },
        { speaker: "ดวงดาว", text: "ภาษาไทยยากไหมคะ", transliteration: "Phaa-saa Thai yaak mai kha?", meaning: "Tiếng Thái có khó không?" },
        { speaker: "โท้ง", text: "ยากนิดหน่อยครับ", transliteration: "Yaak nit-noi krap.", meaning: "Hơi khó một chút." },
        { speaker: "ดวงดาว", text: "คุณเรียนเป็นวิชาเอกหรือวิชาโทคะ", transliteration: "Khun rian pen wi-chaa-eek rue wi-chaa-thoo kha?", meaning: "Bạn học là môn chính hay môn phụ?" },
        { speaker: "โท้ง", text: "ผมเรียนเป็นวิชาโทครับ", transliteration: "Phom rian pen wi-chaa-thoo krap.", meaning: "Tôi học là môn phụ." },
        { speaker: "ดวงดาว", text: "คุณพูดภาษาไทยเก่งมาก", transliteration: "Khun phuut phaa-saa Thai geng maak.", meaning: "Bạn nói tiếng Thái rất giỏi." },
        { speaker: "โท้ง", text: "ขอบคุณครับ", transliteration: "Khop-khun krap.", meaning: "Cảm ơn." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B2_ex1",
        question: "Điền từ thích hợp: 'ผมเป็นนักศึกษาของ...' (Tôi là sinh viên của...)",
        correctAnswer: "มหาวิทยาลัย",
        hint: "ma-haa-wit-tha-yaa-lai (Đại học)",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B2_ex2",
        question: "Từ tiếng Thái nào có nghĩa là 'Dạy học'?",
        correctAnswer: "สอน",
        hint: "soon",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B2_ex3",
        question: "Dịch sang tiếng Thái: 'Tiếng Thái khó không?'",
        correctAnswer: "ภาษาไทยยากไหม",
        hint: "Phasa Thai yaak mai",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    extendedVocabularies: [
      { thai: "ชั้น", transliteration: "chan", meaning: "năm, lớp, tầng" },
      { thai: "ปี", transliteration: "bpii", meaning: "năm" },
      { thai: "นี่", transliteration: "nii", meaning: "đây" },
      { thai: "นั่น", transliteration: "nan", meaning: "kia, đó" },
      { thai: "โน่น", transliteration: "noon", meaning: "đó, đằng kia" },
      { thai: "หนังสือ", transliteration: "nang-sue", meaning: "sách" },
      { thai: "สมุด", transliteration: "sa-mut", meaning: "vở" },
      { thai: "ปากกา", transliteration: "paak-gaa", meaning: "bút" },
      { thai: "ดินสอ", transliteration: "din-saw", meaning: "bút chì" },
      { thai: "ยางลบ", transliteration: "yaang-lop", meaning: "tẩy" },
      { thai: "ไม้บรรทัด", transliteration: "mai-ban-that", meaning: "thước kẻ" },
      { thai: "กระดาษ", transliteration: "gra-daat", meaning: "giấy" },
      { thai: "เอกสาร", transliteration: "eek-ga-saan", meaning: "tài liệu" },
      { thai: "ชอล์ก", transliteration: "chawk", meaning: "phấn" },
      { thai: "กระดานดำ", transliteration: "gra-daan-dam", meaning: "bảng đen" },
      { thai: "กระเป๋า", transliteration: "gra-bpao", meaning: "cặp sách, túi" },
      { thai: "โต๊ะ", transliteration: "dto", meaning: "bàn" },
      { thai: "เก้าอี้", transliteration: "gao-ii", meaning: "ghế" },
      { thai: "ห้องสมุด", transliteration: "hawng-sa-mut", meaning: "thư viện" },
      { thai: "ต้นฉบับ", transliteration: "dton-cha-bap", meaning: "bản gốc" },
      { thai: "ถ่ายเอกสาร", transliteration: "thaai-eek-ga-saan", meaning: "sao, photo tài liệu" },
      { thai: "สำเนา", transliteration: "sam-nao", meaning: "bản sao" },
      { thai: "หัวหน้าชั้น", transliteration: "hua-naa-chan", meaning: "lớp trưởng" },
      { thai: "เข้าเรียน", transliteration: "khao-rian", meaning: "vào học" },
      { thai: "เลิกเรียน", transliteration: "loek-rian", meaning: "tan học" },
      { thai: "มาเรียน", transliteration: "maa-rian", meaning: "đến học" },
      { thai: "มาสาย", transliteration: "maa-saai", meaning: "đến muộn" },
      { thai: "ขาดเรียน", transliteration: "khaat-rian", meaning: "nghỉ học, vắng học" },
      { thai: "อย่า", transliteration: "yaa", meaning: "đừng" },
      { thai: "ต้อง", transliteration: "dtawng", meaning: "phải" },
      { thai: "จำ", transliteration: "jam", meaning: "nhớ" },
      { thai: "ขยัน", transliteration: "kha-yan", meaning: "chăm chỉ" },
      { thai: "ขี้เกียจ", transliteration: "khii-giat", meaning: "lười" },
      { thai: "ตั้งใจ", transliteration: "dtang-jai", meaning: "quyết tâm, chú tâm" },
      { thai: "สนใจ", transliteration: "son-jai", meaning: "quan tâm" },
      { thai: "พยายาม", transliteration: "pha-yaa-yaam", meaning: "cố gắng" },
      { thai: "เข้าใจ", transliteration: "khao-jai", meaning: "hiểu" },
      { thai: "สงสัย", transliteration: "song-sai", meaning: "thắc mắc, nghi ngờ" },
      { thai: "ทราบ", transliteration: "saap", meaning: "biết, nắm được" },
      { thai: "ถาม", transliteration: "thaam", meaning: "hỏi" },
      { thai: "คำถาม", transliteration: "kham-thaam", meaning: "câu hỏi" },
      { thai: "ตอบ", transliteration: "dtawp", meaning: "đáp, trả lời" },
      { thai: "คำตอบ", transliteration: "kham-dtawp", meaning: "câu trả lời" },
      { thai: "ยกมือ", transliteration: "yok-mue", meaning: "giơ tay" },
      { thai: "ยืนขึ้น", transliteration: "yuen-khuen", meaning: "đứng lên" },
      { thai: "นั่งลง", transliteration: "nang-long", meaning: "ngồi xuống" },
      { thai: "ถูก", transliteration: "thuuk", meaning: "đúng" },
      { thai: "ผิด", transliteration: "phit", meaning: "sai" },
      { thai: "ดี", transliteration: "dii", meaning: "tốt" },
      { thai: "การบ้าน", transliteration: "gaan-baan", meaning: "bài tập về nhà" },
      { thai: "ทำ", transliteration: "tham", meaning: "làm" },
      { thai: "ฝึก", transliteration: "fuek", meaning: "luyện" },
      { thai: "แบบฝึกหัด", transliteration: "baep-fuek-hat", meaning: "bài tập luyện" },
      { thai: "ทบทวน", transliteration: "thop-thuan", meaning: "ôn tập" },
      { thai: "สอบ", transliteration: "sawp", meaning: "thi, kiểm tra" },
      { thai: "คะแนน", transliteration: "kha-naen", meaning: "điểm" },
      { thai: "สอบได้", transliteration: "sawp-dai", meaning: "thi đỗ, thi qua" },
      { thai: "สอบตก", transliteration: "sawp-dtok", meaning: "thi trượt" },
      { thai: "ผลการเรียน", transliteration: "phon-gaan-rian", meaning: "kết quả học tập" },
      { thai: "เกรด", transliteration: "greet", meaning: "xếp loại, điểm chữ, grade" }
    ],
    practiceSentences: [
      { thai: "นี่คืออะไร", transliteration: "Nii khue arai?", meaning: "Đây là cái gì?" },
      { thai: "นั่นคือปากกา", transliteration: "Nan khue paak-gaa.", meaning: "Đó là bút." },
      { thai: "ฉันชอบเรียนภาษาไทย", transliteration: "Chan chop rian phaa-saa Thai.", meaning: "Tôi thích học tiếng Thái." },
      { thai: "เราต้องขยันเรียน", transliteration: "Rao dtawng kha-yan rian.", meaning: "Chúng ta phải chăm chỉ học." },
      { thai: "ใครเป็นหัวหน้าชั้น", transliteration: "Khrai pen hua-naa-chan?", meaning: "Ai là lớp trưởng?" },
      { thai: "นักศึกษาฝึกพูดภาษาไทย", transliteration: "Nak-suek-saa fuek phuut phaa-saa Thai.", meaning: "Sinh viên luyện nói tiếng Thái." },
      { thai: "เขาทำการบ้าน", transliteration: "Khao tham gaan-baan.", meaning: "Anh ấy/cô ấy làm bài tập về nhà." },
      { thai: "เธอสอบได้คะแนนดี", transliteration: "Thoe sawp dai kha-naen dii.", meaning: "Bạn ấy/cô ấy thi được điểm tốt." },
      { thai: "ใครตอบได้ยกมือ", transliteration: "Khrai dtawp dai yok-mue.", meaning: "Ai trả lời được thì giơ tay." },
      { thai: "คุณเข้าใจไหมครับ", transliteration: "Khun khao-jai mai krap?", meaning: "Bạn hiểu không?" }
    ],
    askAnswerPractice: [
      { question: "คุณเรียนที่ไหนครับ/คะ", meaning: "Bạn học ở đâu?", answer: "ผม/ดิฉันเรียนที่มหาวิทยาลัยฮานอยครับ/ค่ะ" },
      { question: "คุณเรียนวิชาเอกอะไรครับ/คะ", meaning: "Bạn học môn chính là môn gì?", answer: "ผม/ดิฉันเรียนวิชาเอกภาษาอังกฤษครับ/ค่ะ" },
      { question: "อาจารย์สอนภาษาไทยชื่ออะไรครับ/คะ", meaning: "Thầy/cô giáo dạy tiếng Thái tên là gì?", answer: "อาจารย์ชื่อ ... ครับ/ค่ะ" },
      { question: "คุณพูดภาษาไทยได้ไหมครับ/คะ", meaning: "Bạn có nói được tiếng Thái không?", answer: "ผม/ดิฉันพูดภาษาไทยได้ครับ/ค่ะ" },
      { question: "คุณเรียนชั้นปีอะไรครับ/คะ", meaning: "Bạn học năm thứ mấy?", answer: "ผม/ดิฉันเรียนชั้นปีที่ 3 ครับ/ค่ะ" }
    ],
    sentencePractice: [
      { word: "หนังสือ", sentence: "นี่คือหนังสือ 1 เล่ม" },
      { word: "เรียน", sentence: "เขากำลังเรียนภาษาเวียดนามที่มหาวิทยาลัยฮานอย" },
      { word: "สอน", sentence: "อาจารย์สอนสนุกมาก" },
      { word: "วิชา", sentence: "วิชาภาษาไทยยากนิดหน่อย" },
      { word: "ต้อง", sentence: "เราต้องตั้งใจเรียน" }
    ],
    correctnessPractice: [
      { a: "ผมพูดภาษาไทยได้ครับ", b: "ผมพูดได้ภาษาไทยครับ", correct: "ผมพูดภาษาไทยได้ครับ", note: "Trật tự tự nhiên: พูด + ภาษา + ได้" },
      { a: "ฉันเรียนที่ฮานอยมหาวิทยาลัย", b: "ฉันเรียนที่มหาวิทยาลัยฮานอย", correct: "ฉันเรียนที่มหาวิทยาลัยฮานอย", note: "Cách gọi trường: มหาวิทยาลัยฮานอย" },
      { a: "เพื่อนของผมชื่อ ดวงใจ", b: "เพื่อนของผมชื่อเป็น ดวงใจ", correct: "เพื่อนของผมชื่อ ดวงใจ", note: "Không cần เป็น sau ชื่อ" },
      { a: "คุณเรียนกับอาจารย์อะไร", b: "คุณเรียนกับอาจารย์ใคร", correct: "คุณเรียนกับอาจารย์ใคร", note: "Hỏi với thầy/cô nào/ai dùng ใคร" },
      { a: "ผมไม่จำได้ครับ", b: "ผมจำไม่ได้ครับ", correct: "ผมจำไม่ได้ครับ", note: "Không nhớ được = จำไม่ได้" }
    ],
    grammarFocus: [
      { title: "Hỏi nơi học", pattern: "คุณเรียนที่ไหนครับ/คะ", male: "ผมเรียนที่มหาวิทยาลัยฮานอยครับ", female: "ดิฉันเรียนที่มหาวิทยาลัยฮานอยค่ะ" },
      { title: "Hỏi học với ai", pattern: "คุณเรียนกับใครครับ/คะ", male: "ผมเรียนกับอาจารย์คนไทยครับ", female: "ดิฉันเรียนกับอาจารย์คนไทยค่ะ" },
      { title: "Hỏi môn chính / chuyên ngành", pattern: "คุณเรียนวิชาเอกอะไรครับ/คะ", male: "ผมเรียนวิชาเอกภาษาอังกฤษครับ", female: "ดิฉันเรียนวิชาเอกภาษาอังกฤษค่ะ" },
      { title: "Hỏi mức độ khó", pattern: "ภาษาไทยยากไหมครับ/คะ", male: "ยากนิดหน่อยครับ / ไม่ยากครับ", female: "ยากนิดหน่อยค่ะ / ไม่ยากค่ะ" },
      { title: "Hỏi có hiểu không", pattern: "คุณเข้าใจไหมครับ/คะ", male: "เข้าใจครับ / ไม่เข้าใจครับ", female: "เข้าใจค่ะ / ไม่เข้าใจค่ะ" }
    ]
  },
  {
    id: "B3",
    title: "การนับเลข (Đếm số)",
    shortTitle: "B.3 Đếm số",
    description: "Tìm hiểu số Thái, cách đọc số từ 0 đến hàng triệu, lượng từ, phép tính, số điện thoại, phần trăm và hỏi đáp số lượng.",
    vocabularies: [
      { thai: "เลข", transliteration: "leek", meaning: "số" },
      { thai: "การนับ", transliteration: "gaan-nap", meaning: "sự đếm, việc đếm" },
      { thai: "จำนวน", transliteration: "jam-nuan", meaning: "số lượng" },
      { thai: "ลำดับที่", transliteration: "lam-dap-thii", meaning: "số thứ tự" },
      { thai: "มาก", transliteration: "maak", meaning: "nhiều" },
      { thai: "น้อย", transliteration: "naawy", meaning: "ít" },
      { thai: "เท่ากับ", transliteration: "thao-gap", meaning: "bằng" },
      { thai: "กี่", transliteration: "gii", meaning: "mấy" },
      { thai: "เท่าไร", transliteration: "thao-rai", meaning: "bao nhiêu" },
      { thai: "ลักษณนาม", transliteration: "lak-sa-na-naam", meaning: "lượng từ" },
      { thai: "คน", transliteration: "khon", meaning: "người" },
      { thai: "อัน", transliteration: "an", meaning: "cái" },
      { thai: "ตัว", transliteration: "dtua", meaning: "cái/con" },
      { thai: "เล่ม", transliteration: "lem", meaning: "quyển" },
      { thai: "ด้าม", transliteration: "daam", meaning: "cái, chiếc; dùng với bút/cán/vật có tay cầm" },
      { thai: "มี", transliteration: "mii", meaning: "có" },
      { thai: "ไม่มี", transliteration: "mai-mii", meaning: "không có" },
      { thai: "แรก", transliteration: "raek", meaning: "đầu tiên" },
      { thai: "สุดท้าย", transliteration: "sut-thaai", meaning: "cuối cùng" },
      { thai: "วันนี้", transliteration: "wan-nii", meaning: "hôm nay" }
    ],
    conversation: {
      situation: "Cô giáo nói chuyện với học sinh trong lớp học vào ngày đầu tiên của khóa học.",
      dialogues: [
        { speaker: "ครู", text: "สวัสดีค่ะ นักเรียนทุกคน", transliteration: "Sawatdee kha, nak-rian thuk khon.", meaning: "Xin chào tất cả các em học sinh." },
        { speaker: "นักเรียน", text: "สวัสดีครับ/ค่ะ", transliteration: "Sawatdee krap/kha.", meaning: "Chúng em chào cô ạ." },
        { speaker: "ครู", text: "ห้องเรียนของเรามีนักเรียนกี่คนคะ", transliteration: "Hawng-rian khawng rao mii nak-rian gii khon kha?", meaning: "Lớp học của chúng ta có bao nhiêu học sinh?" },
        { speaker: "นักเรียน", text: "มีทั้งหมด 21 คนครับ/ค่ะ", transliteration: "Mii thang-mot yii-sip-et khon krap/kha.", meaning: "Có tất cả 21 người ạ." },
        { speaker: "ครู", text: "มีผู้ชายและผู้หญิงกี่คนคะ", transliteration: "Mii phuu-chaai lae phuu-ying gii khon kha?", meaning: "Có bao nhiêu nam và bao nhiêu nữ?" },
        { speaker: "นักเรียน", text: "ผู้ชาย 15 คน ผู้หญิง 6 คนครับ/ค่ะ", transliteration: "Phuu-chaai sip-haa khon, phuu-ying hok khon krap/kha.", meaning: "Nam 15 người, nữ 6 người ạ." },
        { speaker: "ครู", text: "วันนี้มาเรียนครบไหมคะ", transliteration: "Wan-nii maa-rian khrop mai kha?", meaning: "Hôm nay đi học đủ không?" },
        { speaker: "นักเรียน", text: "ขาดไป 3 คน มา 18 คนครับ/ค่ะ", transliteration: "Khaat pai saam khon, maa sip-bpaet khon krap/kha.", meaning: "Vắng 3 người, đi học 18 người ạ." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B3_ex1",
        question: "Nhập số 21 bằng chữ tiếng Thái: 'ยี่สิบ...'",
        correctAnswer: "ยี่สิบเอ็ด",
        hint: "yee-sip-et",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B3_ex2",
        question: "Từ tiếng Thái nào là lượng từ chỉ người (khon)?",
        correctAnswer: "คน",
        hint: "khon",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B3_ex3",
        question: "Dịch sang tiếng Thái: 'Hôm nay vắng 3 người'",
        correctAnswer: "วันนี้ขาด 3 คน",
        hint: "Wan-nee khaat saam khon",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    thaiNumbers: [
      { arab: "0", thai: "๐", read: "ศูนย์", trans: "suun", meaning: "không" },
      { arab: "1", thai: "๑", read: "หนึ่ง", trans: "nueng", meaning: "một" },
      { arab: "2", thai: "๒", read: "สอง", trans: "saawng", meaning: "hai" },
      { arab: "3", thai: "๓", read: "สาม", trans: "saam", meaning: "ba" },
      { arab: "4", thai: "๔", read: "สี่", trans: "sii", meaning: "bốn" },
      { arab: "5", thai: "๕", read: "ห้า", trans: "haa", meaning: "năm" },
      { arab: "6", thai: "๖", read: "หก", trans: "hok", meaning: "sáu" },
      { arab: "7", thai: "๗", read: "เจ็ด", trans: "jet", meaning: "bảy" },
      { arab: "8", thai: "๘", read: "แปด", trans: "bpaet", meaning: "tám" },
      { arab: "9", thai: "๙", read: "เก้า", trans: "gao", meaning: "chín" },
      { arab: "10", thai: "๑๐", read: "สิบ", trans: "sip", meaning: "mười" }
    ],
    numberReadings: [
      { number: "11", thai: "สิบเอ็ด", transliteration: "sip-et", meaning: "mười một" },
      { number: "12", thai: "สิบสอง", transliteration: "sip-saawng", meaning: "mười hai" },
      { number: "20", thai: "ยี่สิบ", transliteration: "yii-sip", meaning: "hai mươi" },
      { number: "21", thai: "ยี่สิบเอ็ด", transliteration: "yii-sip-et", meaning: "hai mươi mốt" },
      { number: "22", thai: "ยี่สิบสอง", transliteration: "yii-sip-saawng", meaning: "hai mươi hai" },
      { number: "30", thai: "สามสิบ", transliteration: "saam-sip", meaning: "ba mươi" },
      { number: "31", thai: "สามสิบเอ็ด", transliteration: "saam-sip-et", meaning: "ba mươi mốt" },
      { number: "40", thai: "สี่สิบ", transliteration: "sii-sip", meaning: "bốn mươi" },
      { number: "50", thai: "ห้าสิบ", transliteration: "haa-sip", meaning: "năm mươi" },
      { number: "100", thai: "หนึ่งร้อย", transliteration: "nueng-raawy", meaning: "một trăm" },
      { number: "101", thai: "หนึ่งร้อยเอ็ด", transliteration: "nueng-raawy-et", meaning: "một trăm linh một" },
      { number: "102", thai: "หนึ่งร้อยสอง", transliteration: "nueng-raawy-saawng", meaning: "một trăm linh hai" },
      { number: "200", thai: "สองร้อย", transliteration: "saawng-raawy", meaning: "hai trăm" },
      { number: "1,000", thai: "หนึ่งพัน", transliteration: "nueng-phan", meaning: "một nghìn" },
      { number: "1,250", thai: "หนึ่งพันสองร้อยห้าสิบ", transliteration: "nueng-phan-saawng-raawy-haa-sip", meaning: "một nghìn hai trăm năm mươi" },
      { number: "10,000", thai: "หนึ่งหมื่น", transliteration: "nueng-muen", meaning: "mười nghìn" },
      { number: "12,500", thai: "หนึ่งหมื่นสองพันห้าร้อย", transliteration: "nueng-muen-saawng-phan-haa-raawy", meaning: "mười hai nghìn năm trăm" },
      { number: "12,550", thai: "หนึ่งหมื่นสองพันห้าร้อยห้าสิบ", transliteration: "nueng-muen-saawng-phan-haa-raawy-haa-sip", meaning: "mười hai nghìn năm trăm năm mươi" },
      { number: "100,000", thai: "หนึ่งแสน", transliteration: "nueng-saen", meaning: "một trăm nghìn" },
      { number: "125,500", thai: "หนึ่งแสนสองหมื่นห้าพันห้าร้อย", transliteration: "nueng-saen-saawng-muen-haa-phan-haa-raawy", meaning: "một trăm hai mươi lăm nghìn năm trăm" },
      { number: "1,000,000", thai: "หนึ่งล้าน", transliteration: "nueng-laan", meaning: "một triệu" }
    ],
    numberRules: [
      { rule: "Số 1 ở hàng đơn vị sau hàng chục đọc là เอ็ด", example: "11 = สิบเอ็ด, 21 = ยี่สิบเอ็ด" },
      { rule: "Số 20 đọc là ยี่สิบ, không đọc là สองสิบ", example: "20 = ยี่สิบ" },
      { rule: "Hàng chục từ 30 trở lên dùng: số + สิบ", example: "30 = สามสิบ, 40 = สี่สิบ" },
      { rule: "Hàng trăm dùng ร้อย", example: "100 = หนึ่งร้อย" },
      { rule: "Hàng nghìn dùng พัน", example: "1,000 = หนึ่งพัน" },
      { rule: "Hàng chục nghìn dùng หมื่น", example: "10,000 = หนึ่งหมื่น" },
      { rule: "Hàng trăm nghìn dùng แสน", example: "100,000 = หนึ่งแสน" },
      { rule: "Hàng triệu dùng ล้าน", example: "1,000,000 = หนึ่งล้าน" }
    ],
    extendedVocabularies: [
      { thai: "จุด", transliteration: "jut", meaning: "chấm, điểm thập phân" },
      { thai: "เศษ", transliteration: "seet", meaning: "lẻ, phần lẻ" },
      { thai: "ส่วน", transliteration: "suan", meaning: "phần" },
      { thai: "ทับ", transliteration: "thap", meaning: "phần, gạch chéo, đọc dấu /" },
      { thai: "ถึง", transliteration: "thueng", meaning: "đến" },
      { thai: "บวก", transliteration: "buak", meaning: "cộng" },
      { thai: "ลบ", transliteration: "lop", meaning: "trừ" },
      { thai: "คูณ", transliteration: "khuun", meaning: "nhân" },
      { thai: "หาร", transliteration: "haan", meaning: "chia" },
      { thai: "เท่ากัน", transliteration: "thao-gan", meaning: "bằng nhau" },
      { thai: "ส่วนมาก", transliteration: "suan-maak", meaning: "phần nhiều, đa số" },
      { thai: "ส่วนน้อย", transliteration: "suan-naawy", meaning: "phần ít, thiểu số" },
      { thai: "เหลือ", transliteration: "luea", meaning: "thừa, còn" },
      { thai: "หมด", transliteration: "mot", meaning: "hết" },
      { thai: "ทั้งหมด", transliteration: "thang-mot", meaning: "tất cả" },
      { thai: "ทั้งสอง", transliteration: "thang-saawng", meaning: "cả hai" },
      { thai: "เกิน", transliteration: "goen", meaning: "hơn, quá" },
      { thai: "ขาด", transliteration: "khaat", meaning: "thiếu" },
      { thai: "เต็ม", transliteration: "dtem", meaning: "đủ, tối đa, đầy" },
      { thai: "ครบ", transliteration: "khrop", meaning: "đủ" },
      { thai: "ได้", transliteration: "dai", meaning: "được" },
      { thai: "เสีย", transliteration: "sia", meaning: "mất" },
      { thai: "ร้อยละ", transliteration: "raawy-la", meaning: "phần trăm" },
      { thai: "เปอร์เซ็นต์", transliteration: "bpoe-sen", meaning: "percent" },
      { thai: "ประมาณ", transliteration: "bpra-maan", meaning: "khoảng" },
      { thai: "เลขที่", transliteration: "leek-thii", meaning: "số nhà, địa chỉ số" },
      { thai: "หมายเลข", transliteration: "maai-leek", meaning: "số, mã số" },
      { thai: "เบอร์", transliteration: "boe", meaning: "số, number" },
      { thai: "โทรศัพท์", transliteration: "thoo-ra-sap", meaning: "điện thoại" },
      { thai: "ที่", transliteration: "thii", meaning: "thứ, vị trí, tại" },
      { thai: "ต่อไป", transliteration: "dtaw-bpai", meaning: "tiếp theo" },
      { thai: "เพิ่ม", transliteration: "phoem", meaning: "thêm" },
      { thai: "ลด", transliteration: "lot", meaning: "bớt, giảm" },
      { thai: "เท่า", transliteration: "thao", meaning: "gấp, lần" },
      { thai: "นับไม่ถ้วน", transliteration: "nap-mai-thuan", meaning: "đếm không xuể" },
      { thai: "ทุก", transliteration: "thuk", meaning: "hằng, mọi" },
      { thai: "บาง", transliteration: "baang", meaning: "một số, vài" },
      { thai: "อีก", transliteration: "iik", meaning: "nữa" },
      { thai: "หลาย", transliteration: "laai", meaning: "nhiều" },
      { thai: "เยอะ", transliteration: "yoe", meaning: "nhiều" },
      { thai: "กว่า", transliteration: "gwaa", meaning: "hơn" },
      { thai: "ที่สุด", transliteration: "thii-sut", meaning: "nhất" },
      { thai: "อายุ", transliteration: "aa-yu", meaning: "tuổi" },
      { thai: "เงิน", transliteration: "ngoen", meaning: "tiền" },
      { thai: "รวม", transliteration: "ruam", meaning: "tổng cộng" }
    ],
    practiceSentences: [
      { thai: "เรามีอาจารย์สอนภาษาไทย 3 คน", transliteration: "Rao mii aa-jaan saawn phaa-saa Thai saam khon.", meaning: "Chúng tôi có 3 giáo viên dạy tiếng Thái." },
      { thai: "เธอมาเรียนทุกวัน", transliteration: "Thoe maa-rian thuk wan.", meaning: "Cô ấy/bạn ấy đi học hằng ngày." },
      { thai: "เขาสอบได้ที่ 1", transliteration: "Khao sawp dai thii nueng.", meaning: "Anh ấy/cô ấy thi được hạng nhất." },
      { thai: "ดวงดาวและนามอายุเท่ากัน", transliteration: "Duangdao lae Naam aa-yu thao-gan.", meaning: "Duangdao và Nam bằng tuổi nhau." },
      { thai: "นักศึกษาภาษาไทยมีกี่คน", transliteration: "Nak-suek-saa phaa-saa Thai mii gii khon?", meaning: "Sinh viên tiếng Thái có bao nhiêu người?" },
      { thai: "ฉันอยู่บ้านเลขที่ 18", transliteration: "Chan yuu baan leek-thii sip-bpaet.", meaning: "Tôi ở nhà số 18." },
      { thai: "นักศึกษาผู้หญิงมีมากกว่าผู้ชาย", transliteration: "Nak-suek-saa phuu-ying mii maak gwaa phuu-chaai.", meaning: "Sinh viên nữ nhiều hơn sinh viên nam." },
      { thai: "เขาได้คะแนนน้อยที่สุด", transliteration: "Khao dai kha-naen naawy thii-sut.", meaning: "Anh ấy/cô ấy được điểm ít nhất." },
      { thai: "คุณอายุเท่าไร", transliteration: "Khun aa-yu thao-rai?", meaning: "Bạn bao nhiêu tuổi?" },
      { thai: "ฉันมาเรียนคนแรก", transliteration: "Chan maa-rian khon raek.", meaning: "Tôi là người đầu tiên đến học." }
    ],
    readingPractice: [
      { number: "21", thai: "ยี่สิบเอ็ด" },
      { number: "115", thai: "หนึ่งร้อยสิบห้า" },
      { number: "1,520", thai: "หนึ่งพันห้าร้อยยี่สิบ" },
      { number: "80%", thai: "แปดสิบเปอร์เซ็นต์" },
      { number: "บ้านเลขที่ 33/551", thai: "บ้านเลขที่สามสิบสามทับห้าร้อยห้าสิบเอ็ด" },
      { number: "โทรศัพท์ 084 989 195 261", thai: "โทรศัพท์ ศูนย์แปดสี่ เก้าแปดเก้า หนึ่งเก้าห้า สองหกหนึ่ง" },
      { number: "วันที่ 12", thai: "วันที่สิบสอง" },
      { number: "1/2", thai: "หนึ่งส่วนสอง" },
      { number: "150,310", thai: "หนึ่งแสนห้าหมื่นสามร้อยสิบ" },
      { number: "11,000,000", thai: "สิบเอ็ดล้าน" }
    ],
    askAnswerPractice: [
      { question: "11 + 12 เป็นเท่าไร", meaning: "11 + 12 bằng bao nhiêu?", answer: "ยี่สิบสาม" },
      { question: "คุณเรียนกี่วิชา", meaning: "Bạn học mấy môn?", answer: "ผมเรียนสองวิชา เอกภาษาอังกฤษ โทภาษาไทยครับ" },
      { question: "ห้องของเรามีนักศึกษาทั้งหมดเท่าไร", meaning: "Lớp/phòng của chúng ta có tất cả bao nhiêu sinh viên?", answer: "ห้องของเรามีนักศึกษาทั้งหมดสี่สิบหกคนครับ" },
      { question: "ขอโทษ คุณอายุเท่าไร", meaning: "Xin lỗi, bạn bao nhiêu tuổi?", answer: "ผมอายุสี่สิบปีครับ" },
      { question: "โทรศัพท์ของคุณเบอร์อะไร", meaning: "Số điện thoại của bạn là gì?", answer: "โทรศัพท์ของผมเบอร์ศูนย์เก้า...ครับ" }
    ],
    grammarFocus: [
      { title: "Hỏi số lượng với กี่", pattern: "กี่ + ลักษณนาม", male: "คุณเรียนกี่วิชา", female: "มีกี่คน / มีกี่เล่ม / มีกี่วิชา" },
      { title: "Hỏi số lượng với เท่าไร", pattern: "ห้องของเรามีนักศึกษาทั้งหมดเท่าไร", male: "ห้องของเรามีนักศึกษาทั้งหมดสี่สิบหกคนครับ", female: "ห้องของเรามีนักศึกษาทั้งหมดสี่สิบหกคนค่ะ" },
      { title: "Hỏi tuổi", pattern: "คุณอายุเท่าไรครับ/คะ", male: "ผมอายุ ... ปีครับ", female: "ดิฉันอายุ ... ปีค่ะ" },
      { title: "Hỏi số điện thoại", pattern: "โทรศัพท์ของคุณเบอร์อะไร", male: "โทรศัพท์ของผมเบอร์ ...", female: "โทรศัพท์ของดิฉันเบอร์ ..." },
      { title: "Hỏi phép tính", pattern: "11 + 12 เป็นเท่าไร", male: "ยี่สิบสาม", female: "ยี่สิบสาม" }
    ]
  },
  {
    id: "B4",
    title: "เวลา (Thời gian)",
    shortTitle: "B.4 Thời gian",
    description: "Học cách hỏi giờ, nói giờ, diễn tả thời điểm, khoảng thời gian, hẹn giờ, trễ giờ và các mẫu câu giao tiếp về thời gian.",
    vocabularies: [
      { thai: "เวลา", transliteration: "wee-laa", meaning: "thời gian", note: "" },
      { thai: "นาฬิกา", transliteration: "naa-li-gaa", meaning: "đồng hồ, giờ", note: "viết tắt: น." },
      { thai: "โมง", transliteration: "moong", meaning: "giờ", note: "dùng trong cách nói giờ" },
      { thai: "ชั่วโมง", transliteration: "chua-moong", meaning: "tiếng, giờ đồng hồ", note: "1 ชั่วโมง = 60 นาที" },
      { thai: "นาที", transliteration: "naa-thii", meaning: "phút", note: "" },
      { thai: "วินาที", transliteration: "wi-naa-thii", meaning: "giây", note: "" },
      { thai: "ตอน", transliteration: "dton", meaning: "lúc", note: "" },
      { thai: "เช้า", transliteration: "chao", meaning: "sáng", note: "" },
      { thai: "สาย", transliteration: "saai", meaning: "muộn, trưa", note: "thường là muộn buổi sáng" },
      { thai: "บ่าย", transliteration: "baai", meaning: "chiều", note: "đầu/giữa buổi chiều" },
      { thai: "เย็น", transliteration: "yen", meaning: "chiều muộn", note: "" },
      { thai: "กลางวัน", transliteration: "glaang-wan", meaning: "ban ngày", note: "" },
      { thai: "กลางคืน", transliteration: "glaang-khuen", meaning: "buổi đêm", note: "" },
      { thai: "ตอนนี้", transliteration: "dton-nii", meaning: "bây giờ", note: "" },
      { thai: "หรือยัง", transliteration: "rue-yang", meaning: "chưa?", note: "dùng để hỏi đã... chưa" },
      { thai: "ยัง", transliteration: "yang", meaning: "chưa", note: "" },
      { thai: "แล้ว", transliteration: "laew", meaning: "rồi", note: "" },
      { thai: "เสร็จ", transliteration: "set", meaning: "xong", note: "" },
      { thai: "จะ", transliteration: "ja", meaning: "sẽ", note: "" },
      { thai: "เคย", transliteration: "khoei", meaning: "từng, đã từng", note: "" }
    ],
    conversation: {
      situation: "Sumalee và Ninh hỏi giờ, hẹn giờ và nói về lịch học/lịch làm việc trong ngày.",
      dialogues: [
        { speaker: "Ninh", text: "คุณสุมาลี ตอนนี้กี่โมงครับ", transliteration: "Khun Sumalee, dton-nii kii moong krap?", meaning: "Chị Sumalee, bây giờ là mấy giờ rồi ạ?" },
        { speaker: "Sumalee", text: "ตอนนี้เวลา 9.15 น. ค่ะ", transliteration: "Dton-nii wee-laa kao mong sip-haa naa-thii kha.", meaning: "Bây giờ là 9 giờ 15 phút ạ." },
        { speaker: "Ninh", text: "วันนี้ผมมีนัดตอน 2 ทุ่มครับ", transliteration: "Wan-nii phom mii nat dton soong thum krap.", meaning: "Hôm nay tôi có hẹn lúc 8 giờ tối ạ." },
        { speaker: "Sumalee", text: "เราเรียนตั้งแต่ 8 โมงถึงเที่ยงค่ะ", transliteration: "Rao rian dtang-dtae bpaet moong thueng thiang kha.", meaning: "Chúng ta học từ 8 giờ đến 12 giờ trưa." },
        { speaker: "Ninh", text: "รอสักครู่นะครับ", transliteration: "Ro sak-khruu na krap.", meaning: "Đợi một lát nhé ạ." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B4_ex1",
        question: "Điền cụm từ hỏi giờ vào chỗ trống: 'ตอนนี้...แล้วครับ/คะ' (Bây giờ là mấy giờ rồi?)",
        correctAnswer: "กี่โมง",
        hint: "กี่โมง = kii moong = mấy giờ",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B4_ex2",
        question: "Một tiếng đồng hồ có bao nhiêu phút? Trả lời bằng tiếng Thái: 'หนึ่งชั่วโมงมี ... นาที'",
        correctAnswer: "60",
        hint: "หนึ่งชั่วโมงมี 60 นาที",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B4_ex3",
        question: "Dịch sang tiếng Thái: 'Tôi đi ngủ khoảng 11 giờ đêm mỗi ngày'",
        correctAnswer: "ฉันเข้านอนประมาณ 5 ทุ่มทุกวัน",
        hint: "ฉันเข้านอนประมาณ 5 ทุ่มทุกวัน",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    timeChart: [
      { time: "06:00", thai: "หกโมงเช้า", trans: "hok-moong-chao", period: "Sáng" },
      { time: "08:00", thai: "8 โมงเช้า", trans: "bpaet moong chao", period: "Sáng" },
      { time: "09:15", thai: "เวลา 9.15 น.", trans: "wee-laa kao mong sip-haa naa-thii", period: "Giờ chính thức" },
      { time: "11:30", thai: "11 โมงครึ่ง", trans: "sip-et moong khrueng", period: "Trưa" },
      { time: "12:00", thai: "เที่ยง", trans: "thiang", period: "Trưa" },
      { time: "17:00", thai: "5 โมงเย็น", trans: "haa moong yen", period: "Chiều muộn" },
      { time: "20:00", thai: "2 ทุ่ม", trans: "soong thum", period: "Tối" },
      { time: "21:00", thai: "3 ทุ่ม", trans: "saam thum", period: "Tối" },
      { time: "23:00", thai: "5 ทุ่ม", trans: "haa thum", period: "Đêm" }
    ],
    extendedVocabularies: [
      { thai: "วันละ", transliteration: "wan-la", meaning: "mỗi ngày" },
      { thai: "เกือบ", transliteration: "gueap", meaning: "gần" },
      { thai: "เพิ่ง", transliteration: "phoeng", meaning: "mới, vừa mới" },
      { thai: "เดี๋ยวนี้", transliteration: "diao-nii", meaning: "lúc này, hiện nay" },
      { thai: "ขณะนี้", transliteration: "kha-na-nii", meaning: "lúc này, hiện tại" },
      { thai: "สักครู่", transliteration: "sak-khruu", meaning: "một lát" },
      { thai: "รอ", transliteration: "ro", meaning: "đợi" },
      { thai: "รอสักครู่", transliteration: "ro sak-khruu", meaning: "đợi một lát" },
      { thai: "ก่อน", transliteration: "gon", meaning: "trước" },
      { thai: "หลัง", transliteration: "lang", meaning: "sau" },
      { thai: "ตั้งแต่", transliteration: "dtang-dtae", meaning: "từ" },
      { thai: "ถึง", transliteration: "thueng", meaning: "đến" },
      { thai: "ช้า", transliteration: "chaa", meaning: "chậm" },
      { thai: "เร็ว", transliteration: "reo", meaning: "nhanh" },
      { thai: "ไว ๆ", transliteration: "wai-wai", meaning: "nhanh" },
      { thai: "รีบ", transliteration: "riip", meaning: "vội" },
      { thai: "ด่วน", transliteration: "duan", meaning: "gấp" },
      { thai: "ทันที", transliteration: "than-thii", meaning: "ngay lập tức" },
      { thai: "เลย", transliteration: "loei", meaning: "luôn" },
      { thai: "นะ", transliteration: "na", meaning: "nhé" },
      { thai: "มาช้า", transliteration: "maa-chaa", meaning: "đến muộn" },
      { thai: "มาสาย", transliteration: "maa-saai", meaning: "đến muộn, đến trễ" },
      { thai: "เริ่ม", transliteration: "roem", meaning: "bắt đầu" },
      { thai: "เลิก", transliteration: "loek", meaning: "tan, kết thúc" },
      { thai: "ระหว่าง", transliteration: "ra-waang", meaning: "trong khoảng thời gian" },
      { thai: "ระยะ", transliteration: "ra-ya", meaning: "khoảng thời gian, giai đoạn" },
      { thai: "มืด", transliteration: "muet", meaning: "tối trời" },
      { thai: "เช้ามืด", transliteration: "chao-muet", meaning: "sáng tinh mơ" },
      { thai: "ค่ำ", transliteration: "kham", meaning: "sẩm tối" },
      { thai: "หัวค่ำ", transliteration: "hua-kham", meaning: "đầu tối, sẩm tối" },
      { thai: "ดึก", transliteration: "duek", meaning: "khuya" },
      { thai: "ทุก", transliteration: "thuk", meaning: "mọi" },
      { thai: "ทุก ๆ", transliteration: "thuk-thuk", meaning: "mọi" },
      { thai: "ครั้ง", transliteration: "khrang", meaning: "lần" },
      { thai: "ทุกครั้ง", transliteration: "thuk-khrang", meaning: "mọi lần" },
      { thai: "บางครั้ง", transliteration: "baang-khrang", meaning: "đôi khi" },
      { thai: "นาน ๆ ครั้ง", transliteration: "naan-naan-khrang", meaning: "thỉnh thoảng, lâu lâu một lần" },
      { thai: "บ่อย", transliteration: "boi", meaning: "hay, thường xuyên" },
      { thai: "บ่อย ๆ", transliteration: "boi-boi", meaning: "hay, thường xuyên, nhấn mạnh" },
      { thai: "เสมอ", transliteration: "sa-moe", meaning: "luôn luôn" },
      { thai: "เสมอ ๆ", transliteration: "sa-moe-sa-moe", meaning: "luôn luôn, nhấn mạnh" },
      { thai: "ตลอดไป", transliteration: "dta-lot-pai", meaning: "mãi mãi" },
      { thai: "ตลอดเวลา", transliteration: "dta-lot-wee-laa", meaning: "suốt thời gian" },
      { thai: "มักจะ", transliteration: "mak-ja", meaning: "thường hay" },
      { thai: "ตรงเวลา", transliteration: "dtrong-wee-laa", meaning: "đúng giờ" },
      { thai: "ทัน / ทันเวลา", transliteration: "than / than-wee-laa", meaning: "kịp, kịp giờ" },
      { thai: "เสียเวลา", transliteration: "sia-wee-laa", meaning: "tốn thời gian" },
      { thai: "ได้เวลา", transliteration: "dai-wee-laa", meaning: "đến giờ, đến thời điểm phù hợp" },
      { thai: "ถึงเวลา", transliteration: "thueng-wee-laa", meaning: "đến giờ" },
      { thai: "หมดเวลา", transliteration: "mot-wee-laa", meaning: "hết giờ" },
      { thai: "ไม่มีเวลา", transliteration: "mai-mii-wee-laa", meaning: "không có thời gian" },
      { thai: "เกินเวลา", transliteration: "goen-wee-laa", meaning: "quá giờ" },
      { thai: "ใช้เวลา", transliteration: "chai-wee-laa", meaning: "mất, tốn thời gian" },
      { thai: "นอกเวลา", transliteration: "nok-wee-laa", meaning: "ngoài giờ" },
      { thai: "นัด", transliteration: "nat", meaning: "hẹn" },
      { thai: "ผิดนัด", transliteration: "phit-nat", meaning: "sai hẹn, lỡ hẹn" },
      { thai: "ผิดเวลา", transliteration: "phit-wee-laa", meaning: "sai giờ" },
      { thai: "ฆ่าเวลา", transliteration: "khaa-wee-laa", meaning: "giết thời gian" },
      { thai: "เปิด", transliteration: "poet", meaning: "mở cửa, mở theo thời gian" },
      { thai: "ปิด", transliteration: "pit", meaning: "đóng cửa, đóng theo thời gian" }
    ],
    practiceSentences: [
      { thai: "ฉันเริ่มเรียนเวลา 8.30 น.", transliteration: "Chan roem rian wee-laa bpaet saam-sip naa-thii.", meaning: "Tôi bắt đầu học lúc 8 giờ 30." },
      { thai: "ผมมีนัดตอน 9 โมงเช้า", transliteration: "Phom mii nat dton kao moong chao.", meaning: "Tôi có hẹn lúc 9 giờ sáng." },
      { thai: "อาจารย์เพิ่งมาจากเมืองไทย", transliteration: "Aa-jaan phoeng maa jaak mueang Thai.", meaning: "Giáo viên vừa mới đến từ Thái Lan." },
      { thai: "เราทำงานวันละ 8 ชั่วโมง", transliteration: "Rao tham-ngaan wan-la bpaet chua-moong.", meaning: "Chúng ta/Chúng tôi làm việc mỗi ngày 8 tiếng." },
      { thai: "ฉันทำงานเสร็จแล้ว", transliteration: "Chan tham-ngaan set laew.", meaning: "Tôi làm việc xong rồi." },
      { thai: "รอสักครู่นะคะ", transliteration: "Ro sak-khruu na kha.", meaning: "Đợi một lát nhé." },
      { thai: "เธอมักจะนอนดึก", transliteration: "Thoe mak-ja non duek.", meaning: "Cô ấy thường ngủ khuya." },
      { thai: "เขามาสายบ่อย ๆ", transliteration: "Khao maa-saai boi-boi.", meaning: "Anh ấy thường xuyên đến muộn." },
      { thai: "เราต้องเป็นคนตรงเวลา", transliteration: "Rao dtong bpen khon dtrong-wee-laa.", meaning: "Chúng ta phải là người đúng giờ." },
      { thai: "ฉันเข้านอนประมาณ 5 ทุ่ม", transliteration: "Chan khao-non bpra-maan haa thum.", meaning: "Tôi đi ngủ khoảng 11 giờ tối." }
    ],
    translationPractice: [
      { vietnamese: "Bây giờ là mấy giờ ạ?", thai: "ตอนนี้กี่โมงแล้วครับ/คะ", transliteration: "Dton-nii kii moong laew krap/kha." },
      { vietnamese: "Bây giờ là 9.15.", thai: "ตอนนี้เวลา 9.15 น.", transliteration: "Dton-nii wee-laa kao mong sip-haa naa-thii." },
      { vietnamese: "Tôi có hẹn lúc 8 giờ tối.", thai: "ฉันมีนัดตอน 2 ทุ่ม", transliteration: "Chan mii nat dton soong thum." },
      { vietnamese: "Anh ấy không có thời gian đi chơi.", thai: "เขาไม่มีเวลาไปเที่ยว", transliteration: "Khao mai-mii wee-laa pai-thiao." },
      { vietnamese: "Chúng ta học từ 8h đến 12h trưa.", thai: "เราเรียนตั้งแต่ 8 โมงถึงเที่ยง", transliteration: "Rao rian dtang-dtae bpaet moong thueng thiang." }
    ],
    questionAnswerPractice: [
      { question: "คุณไปเรียนกี่โมง", transliteration: "Khun pai rian kii moong?", meaning: "Bạn đi học lúc mấy giờ?", answer: "ผม/ฉันไปเรียนตอน 8 โมงเช้า" },
      { question: "คุณทำงานวันละกี่ชั่วโมง", transliteration: "Khun tham-ngaan wan-la kii chua-moong?", meaning: "Bạn làm việc mỗi ngày mấy tiếng?", answer: "ผม/ฉันทำงานวันละ 8 ชั่วโมง" },
      { question: "ห้องสมุดเปิดกี่โมง", transliteration: "Hong-sa-mut poet kii moong?", meaning: "Thư viện mở cửa lúc mấy giờ?", answer: "ห้องสมุดเปิดตอน 8 โมงเช้า" },
      { question: "คุณเลิกงานตอนไหน", transliteration: "Khun loek-ngaan dton-nai?", meaning: "Bạn tan làm lúc nào?", answer: "ผม/ฉันเลิกงานตอน 5 โมงเย็น" },
      { question: "คุณมาถึงกี่โมง", transliteration: "Khun maa-thueng kii moong?", meaning: "Bạn đến lúc mấy giờ?", answer: "ผม/ฉันมาถึงตอน 7 โมงครึ่ง" }
    ],
    questionPromptPractice: [
      { answer: "ตอนนี้ประมาณ 3 ทุ่ม", meaning: "Bây giờ khoảng 9 giờ tối.", prompt: "ตอนนี้กี่โมงแล้ว" },
      { answer: "ฉันเลิกเรียน 11 โมงครึ่ง", meaning: "Tôi tan học 11 rưỡi.", prompt: "คุณเลิกเรียนกี่โมง" },
      { answer: "ฉันยังไม่เคยไปเมืองไทย", meaning: "Tôi chưa bao giờ đi Thái Lan.", prompt: "คุณเคยไปเมืองไทยหรือยัง" },
      { answer: "ผมเรียนภาษาไทยตอนเช้า", meaning: "Tôi học tiếng Thái vào buổi sáng.", prompt: "คุณเรียนภาษาไทยตอนไหน" },
      { answer: "หนึ่งชั่วโมงมี 60 นาที", meaning: "Một tiếng có 60 phút.", prompt: "หนึ่งชั่วโมงมีกี่นาที" }
    ],
    quiz: [
      { question: "คำว่า 'bây giờ' trong tiếng Thái là gì?", options: ["ตอนนี้", "เมื่อวาน", "พรุ่งนี้"], answer: "ตอนนี้" },
      { question: "'2 ทุ่ม' tương ứng mấy giờ tối?", options: ["8 giờ tối", "9 giờ tối", "10 giờ tối"], answer: "8 giờ tối" },
      { question: "Từ nào có nghĩa là 'đúng giờ'?", options: ["ตรงเวลา", "เสียเวลา", "หมดเวลา"], answer: "ตรงเวลา" },
      { question: "'Bạn làm việc mỗi ngày mấy tiếng?' nói thế nào?", options: ["คุณทำงานวันละกี่ชั่วโมง", "คุณมาถึงกี่โมง", "ห้องสมุดเปิดกี่โมง"], answer: "คุณทำงานวันละกี่ชั่วโมง" },
      { question: "'Đợi một lát nhé' là câu nào?", options: ["รอสักครู่นะคะ", "เขามาสายบ่อย ๆ", "ฉันทำงานเสร็จแล้ว"], answer: "รอสักครู่นะคะ" }
    ]
  },
  {
    id: "B5",
    title: "วัน เดือน ปี (Ngày tháng năm)",
    shortTitle: "B.5 Ngày tháng",
    description: "Học cách nói ngày, thứ, tháng, năm, ngày sinh, lịch trình, ngày nghỉ và các mẫu hỏi đáp thời gian theo lịch.",
    vocabularies: [
      { thai: "วัน", transliteration: "wan", meaning: "thứ / ngày" },
      { thai: "วันที่", transliteration: "wan-thii", meaning: "ngày, ngày thứ" },
      { thai: "วันนี้", transliteration: "wan-nii", meaning: "hôm nay" },
      { thai: "เมื่อวาน", transliteration: "muea-waan", meaning: "hôm qua" },
      { thai: "พรุ่งนี้", transliteration: "phrung-nii", meaning: "ngày mai" },
      { thai: "สัปดาห์", transliteration: "sap-daa", meaning: "tuần" },
      { thai: "เดือน", transliteration: "duean", meaning: "tháng" },
      { thai: "ปี", transliteration: "bpii", meaning: "năm" },
      { thai: "ก่อน", transliteration: "gawn", meaning: "tháng/năm trước" },
      { thai: "หน้า", transliteration: "naa", meaning: "tháng/năm sau" },
      { thai: "ตรงกับ", transliteration: "dtrong-gap", meaning: "trùng với" },
      { thai: "โอกาส", transliteration: "oo-gaat", meaning: "cơ hội, dịp" },
      { thai: "เมื่อไร", transliteration: "muea-rai", meaning: "bao giờ, khi nào" },
      { thai: "นาน", transliteration: "naan", meaning: "lâu" },
      { thai: "ไปเที่ยว", transliteration: "bpai-thiao", meaning: "đi chơi, đi du lịch" },
      { thai: "เชิญ", transliteration: "choen", meaning: "mời" },
      { thai: "กลับ", transliteration: "glap", meaning: "về, quay lại" },
      { thai: "ไปส่ง", transliteration: "bpai-song", meaning: "đi tiễn, đưa đi" },
      { thai: "คง", transliteration: "khong", meaning: "chắc là" },
      { thai: "ยินดีต้อนรับ", transliteration: "yin-dii-dtaawn-rap", meaning: "hân hạnh đón tiếp" }
    ],
    conversation: {
      situation: "Chị Thu, người Việt Nam nói chuyện với chị Wandee, người Thái về việc đi về Thái.",
      dialogues: [
        { speaker: "Thu", text: "คุณวันดีจะกลับเมืองไทยเมื่อไรคะ", transliteration: "Khun Wandee ja glap mueang Thai muea-rai kha?", meaning: "Chị Wandee sẽ về Thái khi nào?" },
        { speaker: "วันดี", text: "ประมาณวันที่ 22 เดือนตุลาคมค่ะ", transliteration: "Bpra-maan wan-thii yii-sip-saawng duean dtu-laa-khom kha.", meaning: "Khoảng ngày 22 tháng 10." },
        { speaker: "Thu", text: "วันนั้นเป็นวันอะไรคะ", transliteration: "Wan-nan bpen wan a-rai kha?", meaning: "Hôm đó là thứ mấy?" },
        { speaker: "วันดี", text: "เป็นวันจันทร์ค่ะ", transliteration: "Bpen wan-jan kha.", meaning: "Là thứ hai." },
        { speaker: "Thu", text: "ขอโทษ ดิฉันทำงาน คงไปส่งไม่ได้", transliteration: "Kho-thot, di-chan tham-ngaan, khong bpai-song mai-dai.", meaning: "Xin lỗi, tôi phải làm việc, chắc không đi tiễn được." },
        { speaker: "วันดี", text: "ไม่เป็นไรค่ะ", transliteration: "Mai bpen rai kha.", meaning: "Không sao." },
        { speaker: "Thu", text: "คุณจะอยู่เมืองไทยนานไหมคะ", transliteration: "Khun ja yuu mueang Thai naan mai kha?", meaning: "Chị sẽ ở Thái lâu không?" },
        { speaker: "วันดี", text: "ประมาณเดือนครึ่งค่ะ เชิญไปเที่ยวเมืองไทยนะคะ", transliteration: "Bpra-maan duean khrueng kha. Choen bpai-thiao mueang Thai na kha.", meaning: "Khoảng một tháng rưỡi. Mời chị sang Thái chơi nhé." },
        { speaker: "Thu", text: "ขอบคุณค่ะ มีโอกาสจะไป", transliteration: "Khop-khun kha. Mii oo-gaat ja bpai.", meaning: "Cảm ơn. Có dịp tôi sẽ đi." },
        { speaker: "วันดี", text: "ยินดีต้อนรับค่ะ แล้วพบกันที่เมืองไทยนะ", transliteration: "Yin-dii dtaawn-rap kha. Laew phop gan thii mueang Thai na.", meaning: "Rất hân hạnh đón tiếp. Hẹn gặp nhau ở Thái nhé." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B5_ex1",
        question: "Điền: 'วันนี้คือ...' (Hôm nay là thứ hai)",
        correctAnswer: "วันจันทร์",
        hint: "wan chan",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B5_ex2",
        question: "Từ viết đầy đủ tiếng Thái tháng 1 là gì?",
        correctAnswer: "มกราคม",
        hint: "ma-ka-ra-khom",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B5_ex3",
        question: "Dịch: 'Ngày mai là ngày nghỉ'",
        correctAnswer: "พรุ่งนี้เป็นวันหยุด",
        hint: "phrung-nee pen wan-yut",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    weekDays: [
      { num: 1, thai: "วันอาทิตย์", trans: "wan-aa-thit", meaning: "Chủ nhật" },
      { num: 2, thai: "วันจันทร์", trans: "wan-chan", meaning: "Thứ hai" },
      { num: 3, thai: "วันอังคาร", trans: "wan-ang-khan", meaning: "Thứ ba" },
      { num: 4, thai: "วันพุธ", trans: "wan-phut", meaning: "Thứ tư" },
      { num: 5, thai: "วันพฤหัสบดี", trans: "wan-pha-rue-hat-sa-baaw-dii", meaning: "Thứ năm" },
      { num: 6, thai: "วันศุกร์", trans: "wan-suk", meaning: "Thứ sáu" },
      { num: 7, thai: "วันเสาร์", trans: "wan-sao", meaning: "Thứ bảy" }
    ],
    monthsOfYear: [
      { num: 1, thai: "มกราคม", short: "ม.ค.", trans: "mok-ga-raa-khom", meaning: "Tháng 1", days: 31 },
      { num: 2, thai: "กุมภาพันธ์", short: "ก.พ.", trans: "gum-phaa-phan", meaning: "Tháng 2", days: 28 },
      { num: 3, thai: "มีนาคม", short: "มี.ค.", trans: "mii-naa-khom", meaning: "Tháng 3", days: 31 },
      { num: 4, thai: "เมษายน", short: "เม.ย.", trans: "mee-saa-yon", meaning: "Tháng 4", days: 30 },
      { num: 5, thai: "พฤษภาคม", short: "พ.ค.", trans: "phrue-sa-phaa-khom", meaning: "Tháng 5", days: 31 },
      { num: 6, thai: "มิถุนายน", short: "มิ.ย.", trans: "mi-thu-naa-yon", meaning: "Tháng 6", days: 30 },
      { num: 7, thai: "กรกฎาคม", short: "ก.ค.", trans: "ga-ra-ga-daa-khom", meaning: "Tháng 7", days: 31 },
      { num: 8, thai: "สิงหาคม", short: "ส.ค.", trans: "sing-haa-khom", meaning: "Tháng 8", days: 31 },
      { num: 9, thai: "กันยายน", short: "ก.ย.", trans: "gan-yaa-yon", meaning: "Tháng 9", days: 30 },
      { num: 10, thai: "ตุลาคม", short: "ต.ค.", trans: "dtu-laa-khom", meaning: "Tháng 10", days: 31 },
      { num: 11, thai: "พฤศจิกายน", short: "พ.ย.", trans: "phrue-sa-ji-gaa-yon", meaning: "Tháng 11", days: 30 },
      { num: 12, thai: "ธันวาคม", short: "ธ.ค.", trans: "than-waa-khom", meaning: "Tháng 12", days: 31 }
    ],
    groupedExtendedVocabularies: {
      "Từ nối và mô tả thời gian": [
        { thai: "และ", transliteration: "lae", meaning: "và" },
        { thai: "เก่า", transliteration: "gao", meaning: "cũ, xưa" },
        { thai: "ใหม่", transliteration: "mai", meaning: "mới" },
        { thai: "ยาว", transliteration: "yaao", meaning: "dài" },
        { thai: "สั้น", transliteration: "san", meaning: "ngắn" },
        { thai: "อาทิตย์ = สัปดาห์", transliteration: "aa-thit / sap-daa", meaning: "tuần" },
        { thai: "ที่แล้ว", transliteration: "thii-laew", meaning: "tháng/năm vừa rồi" },
        { thai: "ต้น", transliteration: "dton", meaning: "đầu tháng/năm" },
        { thai: "กลาง", transliteration: "glaang", meaning: "giữa tháng/năm" },
        { thai: "ปลาย", transliteration: "bplaai", meaning: "cuối tháng/năm" },
        { thai: "สิ้น", transliteration: "sin", meaning: "cuối tháng/năm" }
      ],
      "Thời kỳ và mốc thời gian": [
        { thai: "ฤดู", transliteration: "rue-duu", meaning: "mùa" },
        { thai: "ภาคเรียน", transliteration: "phaak-rian", meaning: "học kỳ" },
        { thai: "เทอม", transliteration: "thoem", meaning: "học kỳ, term" },
        { thai: "เมื่อวานซืน", transliteration: "muea-waan-sueen", meaning: "hôm kia" },
        { thai: "มะรืนนี้", transliteration: "ma-ruen-nii", meaning: "ngày kia" },
        { thai: "เมื่อก่อน", transliteration: "muea-gawn", meaning: "lúc trước, hồi trước" },
        { thai: "หลังจาก", transliteration: "lang-jaak", meaning: "sau khi" },
        { thai: "ปัจจุบัน", transliteration: "bpat-ju-ban", meaning: "hiện tại" },
        { thai: "อดีต", transliteration: "a-diit", meaning: "quá khứ" },
        { thai: "อนาคต", transliteration: "a-naa-khot", meaning: "tương lai" },
        { thai: "ยุค", transliteration: "yuk", meaning: "thời, thời đại" },
        { thai: "สมัย", transliteration: "sa-mai", meaning: "thời kỳ, thời đại" },
        { thai: "สมัยโบราณ", transliteration: "sa-mai-boo-raan", meaning: "thời cổ xưa" },
        { thai: "สมัยก่อน", transliteration: "sa-mai-gawn", meaning: "thời trước" },
        { thai: "สมัยใหม่", transliteration: "sa-mai-mai", meaning: "thời đại mới" },
        { thai: "ทันสมัย", transliteration: "than-sa-mai", meaning: "hiện đại, theo kịp thời đại" },
        { thai: "เปลี่ยน", transliteration: "bplian", meaning: "thay đổi" },
        { thai: "เหมือนเดิม", transliteration: "muean-doem", meaning: "như cũ, như trước" },
        { thai: "สัก", transliteration: "sak", meaning: "khoảng, chừng" },
        { thai: "สองสามวัน", transliteration: "saawng-saam-wan", meaning: "2-3 ngày" },
        { thai: "เร็ว ๆ นี้", transliteration: "reo-reo-nii", meaning: "sắp tới, gần đây" },
        { thai: "เรื่อย ๆ", transliteration: "rueai-rueai", meaning: "cứ, đều đều, liên tục" }
      ],
      "Ngày quan trọng và lịch": [
        { thai: "วันสำคัญ", transliteration: "wan-sam-khan", meaning: "ngày quan trọng" },
        { thai: "วันเกิด", transliteration: "wan-goet", meaning: "ngày sinh, sinh nhật" },
        { thai: "วันหยุด / วันปิด", transliteration: "wan-yut / wan-bpit", meaning: "ngày nghỉ" },
        { thai: "วันหยุดราชการ", transliteration: "wan-yut-raat-cha-gaan", meaning: "ngày nghỉ hành chính" },
        { thai: "วันทำงาน", transliteration: "wan-tham-ngaan", meaning: "ngày làm việc" },
        { thai: "วันธรรมดา", transliteration: "wan-tham-ma-daa", meaning: "ngày thường" },
        { thai: "วันสุดสัปดาห์", transliteration: "wan-sut-sap-daa", meaning: "ngày cuối tuần" },
        { thai: "วันเสาร์อาทิตย์", transliteration: "wan-sao-aa-thit", meaning: "Thứ bảy, Chủ nhật" },
        { thai: "วันปีใหม่", transliteration: "wan-bpii-mai", meaning: "ngày đầu năm, Tết" },
        { thai: "วันสงกรานต์", transliteration: "wan-song-graan", meaning: "ngày Songkran, Tết té nước của Thái" },
        { thai: "วันตรุษจีน", transliteration: "wan-dtrut-jiin", meaning: "Tết Nguyên Đán" },
        { thai: "วันลอยกระทง", transliteration: "wan-loi-gra-thong", meaning: "lễ hội thả đèn hoa đăng của Thái" },
        { thai: "วันแรงงาน", transliteration: "wan-raeng-ngaan", meaning: "ngày lao động quốc tế" },
        { thai: "วันแม่", transliteration: "wan-mae", meaning: "ngày mẹ" },
        { thai: "วันพ่อ", transliteration: "wan-phaw", meaning: "ngày bố" },
        { thai: "วันเด็ก", transliteration: "wan-dek", meaning: "ngày thiếu nhi" },
        { thai: "วันชาติ", transliteration: "wan-chaat", meaning: "quốc khánh" },
        { thai: "วันครู", transliteration: "wan-khruu", meaning: "ngày nhà giáo" },
        { thai: "เวลาว่าง", transliteration: "wee-laa-waang", meaning: "thời gian rỗi" },
        { thai: "เวลาพักผ่อน", transliteration: "wee-laa-phak-phawn", meaning: "thời gian nghỉ ngơi" },
        { thai: "พุทธศักราช (พ.ศ.)", transliteration: "phut-tha-sak-ga-raat", meaning: "Phật lịch" },
        { thai: "คริสต์ศักราช (ค.ศ.)", transliteration: "khrit-sak-ga-raat", meaning: "Công lịch, lịch Tây" }
      ]
    },
    practiceSentences: [
      { thai: "ฉันเกิดวันที่ 14 ธันวาคม พ.ศ. 2524", transliteration: "Chan goet wan-thii sip-sii than-waa-khom phaw-saw 2524.", meaning: "Tôi sinh ngày 14 tháng 12 năm Phật lịch 2524." },
      { thai: "ฉันจะไปเมืองไทยปีหน้า", transliteration: "Chan ja bpai mueang Thai bpii-naa.", meaning: "Tôi sẽ đi Thái Lan năm sau." },
      { thai: "พรุ่งนี้เป็นวันหยุด", transliteration: "Phrung-nii bpen wan-yut.", meaning: "Ngày mai là ngày nghỉ." },
      { thai: "เราทำงานสัปดาห์ละ 5 วัน", transliteration: "Rao tham-ngaan sap-daa la haa wan.", meaning: "Chúng tôi làm việc 5 ngày một tuần." },
      { thai: "วันที่ 13 เมษายน เป็นวันสงกรานต์", transliteration: "Wan-thii sip-saam mee-saa-yon bpen wan-song-graan.", meaning: "Ngày 13 tháng 4 là ngày Songkran." },
      { thai: "วันเสาร์ อาทิตย์คือวันหยุดราชการ", transliteration: "Wan-sao aa-thit khue wan-yut-raat-cha-gaan.", meaning: "Thứ bảy, Chủ nhật là ngày nghỉ." },
      { thai: "ฉันมาฮานอยตั้งแต่เดือนพฤษภาคม", transliteration: "Chan maa Haa-noi dtang-dtae duean phrue-sa-phaa-khom.", meaning: "Tôi đến Hà Nội từ tháng 5." },
      { thai: "เขาเรียนภาษาไทยวันจันทร์และวันพุธ", transliteration: "Khao rian phaa-saa Thai wan-jan lae wan-phut.", meaning: "Anh ấy học tiếng Thái vào thứ hai và thứ tư." },
      { thai: "เราจะสอบกลางเดือนนี้", transliteration: "Rao ja sawp glaang duean nii.", meaning: "Chúng tôi sẽ thi giữa tháng này." },
      { thai: "วันก่อนฉันไปอ่าวฮาลอง", transliteration: "Wan-gawn chan bpai aao Haa-long.", meaning: "Hôm trước tôi đi vịnh Hạ Long." }
    ],
    askAnswerPractice: [
      { question: "วันนี้วันอะไร", meaning: "Hôm nay là thứ mấy?", answer: "วันนี้คือวันจันทร์ครับ/ค่ะ" },
      { question: "คุณเกิดวันที่เท่าไร", meaning: "Bạn sinh ngày bao nhiêu?", answer: "ผมเกิดวันที่ 24 เดือนมิถุนายน" },
      { question: "วันที่ 1 มกราคม เป็นวันอะไร", meaning: "Ngày 1 tháng 1 là ngày gì?", answer: "วันที่ 1 มกราคม เป็นวันปีใหม่ / วันนี้เป็นวันหยุด" },
      { question: "คุณเรียนภาษาไทยนานเท่าไรแล้ว", meaning: "Bạn học tiếng Thái được bao lâu rồi?", answer: "ผมเรียนภาษาไทยได้ประมาณ 2 เดือนแล้ว" },
      { question: "เดือนสุดท้ายของปีคือเดือนอะไร", meaning: "Tháng cuối cùng của năm là tháng nào?", answer: "เดือนสุดท้ายของปีคือเดือนธันวาคม" }
    ],
    questionPromptPractice: [
      { answer: "ฉันเรียนภาษาไทยวันอังคารและวันศุกร์", prompt: "คุณเรียนภาษาไทยวันอะไรบ้าง" },
      { answer: "สัปดาห์หนึ่งมี 7 วัน", prompt: "สัปดาห์หนึ่งมีกี่วัน" },
      { answer: "เดือนนี้คือเดือนกุมภาพันธ์", prompt: "เดือนนี้คือเดือนอะไร" },
      { answer: "ปีนี้ พ.ศ. 2552", prompt: "ปีนี้ พ.ศ. อะไร" },
      { answer: "ฉันปิดเทอมเดือนมิถุนายน", prompt: "คุณปิดเทอมเมื่อไร" }
    ],
    pairPractice: [
      { question: "วันนี้คือวันอะไร", answer: "วันนี้คือวันจันทร์", meaning: "Hôm nay là thứ hai." },
      { question: "คุณเกิดเดือนอะไร", answer: "ฉันเกิดเดือนมิถุนายน", meaning: "Bạn sinh vào tháng nào? - Tôi sinh tháng 6." },
      { question: "เมื่อวานนี้ตรงกับวันที่เท่าไร", answer: "เมื่อวานนี้ตรงกับวันที่ 2 มกราคม", meaning: "Hôm qua trùng với ngày bao nhiêu? - Ngày 2 tháng 1." },
      { question: "เดือนที่แล้วคือเดือนอะไร", answer: "เดือนที่แล้วคือเดือนธันวาคม", meaning: "Tháng vừa rồi là tháng nào? - Tháng 12." },
      { question: "เดือนหน้าคือเดือนอะไร", answer: "เดือนหน้าคือเดือนกุมภาพันธ์", meaning: "Tháng sau là tháng mấy? - Tháng 2." }
    ],
    grammarFocus: [
      { title: "Hỏi hôm nay là thứ mấy", pattern: "วันนี้วันอะไร", male: "วันนี้วันจันทร์", female: "วันนี้คือวันจันทร์ครับ/ค่ะ" },
      { title: "Hỏi ngày sinh", pattern: "คุณเกิดวันที่เท่าไร", male: "ผมเกิดวันที่ ... เดือน ...", female: "ดิฉันเกิดวันที่ ... เดือน ..." },
      { title: "Hỏi tháng sinh", pattern: "คุณเกิดเดือนอะไร", male: "ผมเกิดเดือนมิถุนายนครับ", female: "ดิฉันเกิดเดือนมิถุนายนค่ะ" },
      { title: "Hỏi khi nào", pattern: "คุณจะกลับเมืองไทยเมื่อไร", male: "ประมาณวันที่ 22 เดือนตุลาคม", female: "ประมาณเดือนหน้า" },
      { title: "Hỏi bao lâu", pattern: "คุณจะอยู่เมืองไทยนานไหม", male: "ประมาณเดือนครึ่ง", female: "ไม่นานครับ/ค่ะ" }
    ]
  },
  {
    id: "B6",
    title: "กิจวัตรประจำวัน (Hoạt động hàng ngày)",
    shortTitle: "B.6 Hoạt động",
    description: "Học cách nói về thời gian biểu một ngày, các hoạt động từ sáng thức dậy, dọn dẹp nhà cửa, giải trí đến đi ngủ.",
    vocabularies: [
      { thai: "กิจวัตร", transliteration: "kit-cha-wat", meaning: "hoạt động" },
      { thai: "ประจำวัน", transliteration: "pra-cham-wan", meaning: "hàng ngày" },
      { thai: "ตื่นนอน", transliteration: "tuen-noon", meaning: "ngủ dậy" },
      { thai: "เข้าห้องน้ำ", transliteration: "khao-hoong-nam", meaning: "đi vệ sinh" },
      { thai: "แปรงฟัน", transliteration: "preng-fan", meaning: "đánh răng" },
      { thai: "ล้างหน้า", transliteration: "laang-naa", meaning: "rửa mặt" },
      { thai: "อาบน้ำ", transliteration: "aap-nam", meaning: "tắm" },
      { thai: "แต่งตัว", transliteration: "taeng-tua", meaning: "mặc quần áo" },
      { thai: "กินข้าว", transliteration: "kin-khao", meaning: "ăn cơm" },
      { thai: "ไปไหน", transliteration: "pay-nai", meaning: "đi đâu?" },
      { thai: "ไปทำงาน", transliteration: "pay-tham-ngan", meaning: "đi làm" },
      { thai: "พักผ่อน", transliteration: "phak-phoon", meaning: "nghỉ ngơi" },
      { thai: "ดูโทรทัศน์ (ดูทีวี)", transliteration: "doo-thoo-ra-that (doo thi-wi)", meaning: "xem ti-vi" },
      { thai: "อ่านหนังสือ", transliteration: "aan-nang-sue", meaning: "đọc sách" },
      { thai: "ฟังเพลง", transliteration: "fang-pheeng", meaning: "nghe nhạc" },
      { thai: "เข้านอน", transliteration: "khao-noon", meaning: "đi ngủ" },
      { thai: "รีบ", transliteration: "reep", meaning: "vội" },
      { thai: "หรือยัง", transliteration: "rue-yang", meaning: "chưa?" },
      { thai: "ยัง", transliteration: "yang", meaning: "chưa (làm)" },
      { thai: "แล้ว", transliteration: "laew", meaning: "(làm) rồi" }
    ],
    conversation: {
      situation: "Anh Damrong (ดำรง) nói chuyện với chị Hương (เฮือง) đồng nghiệp về kế hoạch công việc và ăn uống khẩn trương buổi sáng.",
      dialogues: [
        { speaker: "ดำรง (Damrong)", text: "สวัสดีครับ คุณเฮือง จะไปไหนครับ", transliteration: "Sawatdee krap, khun Huong cha pay nay krap?", meaning: "Xin chào Hương, bạn chuẩn bị đi đâu thế?" },
        { speaker: "เฮือง (Huong)", text: "สวัสดีค่ะ คุณดำรง ฉันจะไปเรียนค่ะ", transliteration: "Sawatdee kha khun Damrong, chan cha pay rian kha.", meaning: "Chào anh Damrong, em đi học đây ạ." },
        { speaker: "ดำรง (Damrong)", text: "คุณกินข้าวหรือยังครับ", transliteration: "Khun kin khao rue yang krap?", meaning: "Em đã ăn cơm chưa vậy?" },
        { speaker: "เฮือง (Huong)", text: "กินแล้วค่ะ แล้วคุณล่ะคะ", transliteration: "Kin laew kha, laew khun la kha?", meaning: "Em ăn rồi ạ, còn anh thì sao?" },
        { speaker: "ดำรง (Damrong)", text: "ยังครับ วันนี้ผมรีบ ต้องขอไปทำงานก่อน", transliteration: "Yang krap, wan-nee phom reep, toong kho pay tham-ngan koon.", meaning: "Chưa em ạ, hôm nay anh vội, phải xin phép đi làm trước." },
        { speaker: "เฮือง (Huong)", text: "เชิญค่ะ แล้วพบกันใหม่", transliteration: "Choen kha, laew phop kan mai.", meaning: "Vâng mời anh, hẹn gặp lại sau nhé." },
        { speaker: "ดำรง (Damrong)", text: "ครับ สวัสดีครับ", transliteration: "Krap, sawatdee krap.", meaning: "Vâng chào em." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B6_ex1",
        question: "Anh Damrong vội đi làm nên nói: 'วันนี้ผม... ต้องขอไปทำงานก่อน'",
        correctAnswer: "รีบ",
        hint: "reep (vội vã)",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B6_ex2",
        question: "Cụm từ tiếng Thái ghép từ 'ngủ' (นอน) và 'nhắm mắt/nhắm' (หลับ) thành từ 'ngủ' là gì?",
        correctAnswer: "นอนหลับ",
        hint: "noon-lap (ngủ)",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B6_ex3",
        question: "Dịch sang tiếng Thái câu mẫu: 'Trẻ con rửa mặt và đánh răng' (Dùng từ: เด็ก, ล้างหน้า, และ, แปรงฟัน)",
        correctAnswer: "เด็กล้างหน้าและแปรงฟัน",
        hint: "dek laang naa lae preng fan",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    // Hệ thống 50 từ vựng mở rộng của Bài 6 được chia thành 6 nhóm logic và không bỏ sót
    groupedExtendedVocabularies: {
      "Nhóm 1: Hoạt động tự do & Ước lượng": [
        { thai: "ทำอะไร", transliteration: "tham-a-ray", meaning: "làm gì" },
        { thai: "ที่", transliteration: "thee", meaning: "ở, tại" },
        { thai: "ที่ไหน", transliteration: "thee-nay", meaning: "ở đâu" },
        { thai: "ประมาณ", transliteration: "pra-man", meaning: "khoảng" },
        { thai: "เวลาว่าง", transliteration: "we-la-wang", meaning: "thời gian rỗi" },
        { thai: "งานอดิเรก", transliteration: "ngan-a-di-rek", meaning: "sở thích" },
        { thai: "อยู่เฉยๆ", transliteration: "yuu-choey-choey", meaning: "ngồi không, không làm gì" },
        { thai: "อยู่บ้าน", transliteration: "yuu-baan", meaning: "ở nhà" },
        { thai: "พักเที่ยง", transliteration: "phak-thiang", meaning: "nghỉ trưa" },
        { thai: "เลิกงาน", transliteration: "loek-ngan", meaning: "tan làm" },
        { thai: "เลิกเรียน", transliteration: "loek-rian", meaning: "tan học" },
        { thai: "กลับบ้าน", transliteration: "klap-baan", meaning: "về nhà" }
      ],
      "Nhóm 2: Tư thế & Di chuyển thể chất": [
        { thai: "นั่ง", transliteration: "nang", meaning: "ngồi" },
        { thai: "ยืน", transliteration: "yuen", meaning: "đứng" },
        { thai: "เดิน", transliteration: "doen", meaning: "đi (đi bộ)" },
        { thai: "เดินเล่น", transliteration: "doen-len", meaning: "đi dạo" },
        { thai: "ไปเที่ยว", transliteration: "pay-thiao", meaning: "đi chơi" },
        { thai: "เล่นกีฬา", transliteration: "len-ki-la", meaning: "chơi thể thao" },
        { thai: "ขับรถ", transliteration: "khap-rot", meaning: "lái xe (ô tô)" },
        { thai: "ขี่มอเตอร์ไซค์", transliteration: "khee-moo-toe-say", meaning: "đi xe máy" },
        { thai: "ขี่จักรยาน", transliteration: "khee-chak-kra-yan", meaning: "đi xe đạp" }
      ],
      "Nhóm 3: Chăm dọn nhà cửa & Đi chợ": [
        { thai: "จัดบ้าน", transliteration: "chat-baan", meaning: "dọn nhà" },
        { thai: "กวาดบ้าน", transliteration: "kvaat-baan", meaning: "quét nhà" },
        { thai: "ถูบ้าน", transliteration: "thuu-baan", meaning: "lau nhà" },
        { thai: "ไปตลาด", transliteration: "pay-ta-laat", meaning: "đi chợ" },
        { thai: "ซื้อของ", transliteration: "sue-khoong", meaning: "mua đồ" },
        { thai: "ทำอาหาร", transliteration: "tham-aa-haan", meaning: "nấu ăn" },
        { thai: "ล้างจาน", transliteration: "laang-chaan", meaning: "rửa bát" },
        { thai: "ซักผ้า", transliteration: "sak-phaa", meaning: "giặt quần áo" },
        { thai: "รีดผ้า", transliteration: "reet-phaa", meaning: "là quần áo" }
      ],
      "Nhóm 4: Chăm sóc cá nhân & Trạng thái ngủ": [
        { thai: "โกนหนวด", transliteration: "koon-nuat", meaning: "cạo râu" },
        { thai: "สระผม", transliteration: "sa-phom", meaning: "gội đầu" },
        { thai: "หวีผม", transliteration: "vee-phom", meaning: "chải đầu" },
        { thai: "ง่วงนอน", transliteration: "nguang-noon", meaning: "buồn ngủ (Trang 35)" },
        { thai: "นอนหลับ", transliteration: "noon-lap", meaning: "ngủ (Trang 35)" },
        { thai: "ฝัน", transliteration: "fan", meaning: "mơ (Trang 35)" }
      ],
      "Nhóm 5: Trang phục & Phụ kiện khoác ngoài": [
        { thai: "ใส่เสื้อ", transliteration: "say-suea", meaning: "mặc áo" },
        { thai: "นุ่งกางเกง", transliteration: "nung-kang-keng", meaning: "mặc quần" },
        { thai: "นุ่งกระโปรง", transliteration: "nung-kra-proong", meaning: "mặc váy" },
        { thai: "ใส่รองเท้า", transliteration: "say-roong-thao", meaning: "đi giày" },
        { thai: "ใส่ถุงเท้า", transliteration: "say-thung-thao", meaning: "đi tất" },
        { thai: "ใส่ถุงมือ", transliteration: "say-thung-mue", meaning: "đi găng tay" },
        { thai: "ใส่แว่นตา", transliteration: "say-vaen-taa", meaning: "đeo kính" },
        { thai: "สวมหมวก", transliteration: "suam-muak", meaning: "đội mũ" },
        { thai: "ถอดเสื้อผ้า", transliteration: "thoot-suea-phaa", meaning: "cởi quần áo" }
      ],
      "Nhóm 6: Sở thích, Ăn uống & Tin tức": [
        { thai: "คุยกัน", transliteration: "khuy-kan", meaning: "nói chuyện" },
        { thai: "ดื่มกาแฟ", transliteration: "duem-ka-fe", meaning: "uống cà phê" },
        { thai: "ดูหนัง", transliteration: "doo-nang", meaning: "xem phim" },
        { thai: "ฟังวิทยุ", transliteration: "fang-wit-tha-yu", meaning: "nghe đài" },
        { thai: "อ่านหนังสือพิมพ์", transliteration: "aan-nang-sue-phim", meaning: "đọc báo" }
      ]
    },
    practiceSentences: [
      { thai: "ฉันตื่นนอนประมาณ 6 โมงเช้าทุกวัน", transliteration: "Chan tuen-noon pra-man hok moong chao thuk wan.", meaning: "Tôi thức dậy khoảng 6 giờ sáng mỗi ngày." },
      { thai: "เด็กล้างหน้าและแปรงฟัน", transliteration: "Dek laang-naa lae preng-fan.", meaning: "Trẻ con rửa mặt và đánh răng." },
      { thai: "เราเข้าห้องน้ำตอนเช้า", transliteration: "Rao khao-hoong-nam toon-chao.", meaning: "Chúng ta đi vệ sinh vào buổi sáng." },
      { thai: "ผู้หญิงกำลังหวีผม", transliteration: "Phoo-ying kam-lang vee-phom.", meaning: "Người phụ nữ đang chải đầu." },
      { thai: "เธอแต่งตัวไปโรงเรียน", transliteration: "Thoe taeng-tua pay roong-rian.", meaning: "Cô ấy mặc quần áo đi học." },
      { thai: "คนไทยอาบน้ำวันละ 2 ครั้ง", transliteration: "Khon Thai aap-nam wan-la soong khrang.", meaning: "Người Thái tắm ngày 2 lần." },
      { thai: "เขากินข้าวก่อนไปทำงาน", transliteration: "Khao kin-khao koon pay tham-ngan.", meaning: "Anh ấy ăn cơm trước khi đi làm." },
      { thai: "เขาชอบดูทีวีในเวลาพักผ่อน", transliteration: "Khao choop doo thi-wi nay we-la phak-phoon.", meaning: "Anh ấy thích xem ti-vi vào thời gian nghỉ ngơi." },
      { thai: "ฉันชอบอ่านหนังสือก่อนนอน", transliteration: "Chan choop aan nang-sue koon noon.", meaning: "Tôi thích đọc sách trước khi đi ngủ." },
      { thai: "คุณเข้านอนกี่ทุ่ม", transliteration: "Khun khao-noon kee thum?", meaning: "Bạn đi ngủ lúc mấy giờ tối?" }
    ]
  },
  {
    id: "B7",
    title: "ครอบครัว (Gia đình)",
    shortTitle: "B.7 Gia đình",
    description: "Học từ vựng và mẫu câu hỏi đáp về gia đình, anh chị em, hôn nhân, con cái, quê quán và cách giới thiệu gia đình mình.",
    vocabularies: [
      { thai: "ครอบครัว", transliteration: "khraawp-khrua", meaning: "gia đình" },
      { thai: "บ้าน", transliteration: "baan", meaning: "nhà" },
      { thai: "พ่อ", transliteration: "phaw", meaning: "bố" },
      { thai: "แม่", transliteration: "mae", meaning: "mẹ" },
      { thai: "ปู่", transliteration: "bpuu", meaning: "ông nội" },
      { thai: "ย่า", transliteration: "yaa", meaning: "bà nội" },
      { thai: "ตา", transliteration: "dtaa", meaning: "ông ngoại" },
      { thai: "ยาย", transliteration: "yaai", meaning: "bà ngoại" },
      { thai: "ลูก", transliteration: "luuk", meaning: "con" },
      { thai: "ลูกสาว", transliteration: "luuk-saao", meaning: "con gái" },
      { thai: "ลูกชาย", transliteration: "luuk-chaai", meaning: "con trai" },
      { thai: "พี่", transliteration: "phii", meaning: "anh, chị" },
      { thai: "พี่สาว", transliteration: "phii-saao", meaning: "chị gái" },
      { thai: "พี่ชาย", transliteration: "phii-chaai", meaning: "anh trai" },
      { thai: "น้อง", transliteration: "naawng", meaning: "em" },
      { thai: "น้องสาว", transliteration: "naawng-saao", meaning: "em gái" },
      { thai: "น้องชาย", transliteration: "naawng-chaai", meaning: "em trai" },
      { thai: "พี่น้อง", transliteration: "phii-naawng", meaning: "anh chị em" },
      { thai: "แต่งงาน", transliteration: "dtaeng-ngaan", meaning: "kết hôn" },
      { thai: "เลี้ยง", transliteration: "liang", meaning: "nuôi" }
    ],
    notes: [
      "ผัว / เมีย là chồng / vợ theo cách nói thân mật, không trang trọng; không nên dùng trong bối cảnh lịch sự.",
      "สามี / ภรรยา là chồng / vợ theo cách nói chuẩn, lịch sự hơn.",
      "ลูกเลี้ยง nghĩa là con riêng; ลูกบุญธรรม nghĩa là con nuôi."
    ],
    conversation: {
      situation: "Hai người bạn thân, Manop và Ladda, nói chuyện với nhau về gia đình.",
      dialogues: [
        { speaker: "มานพ", text: "ลัดดา ตอนนี้คุณอยู่บ้านกับใครครับ", transliteration: "Latdaa, dton-nii khun yuu baan kap khrai krap?", meaning: "Ladda, bây giờ bạn sống ở nhà với ai?" },
        { speaker: "ลัดดา", text: "ฉันอยู่กับพ่อแม่", transliteration: "Chan yuu kap phaw-mae.", meaning: "Tôi sống với bố mẹ." },
        { speaker: "มานพ", text: "คุณมีพี่น้องกี่คน", transliteration: "Khun mii phii-naawng kii khon?", meaning: "Bạn có mấy anh chị em?" },
        { speaker: "ลัดดา", text: "ฉันมีพี่น้อง 4 คน แล้วคุณล่ะ", transliteration: "Chan mii phii-naawng sii khon, laew khun la?", meaning: "Tôi có 4 anh chị em. Còn bạn thì sao?" },
        { speaker: "มานพ", text: "ผมมีพี่ชาย 1 คน เขาแต่งงานแล้ว", transliteration: "Phom mii phii-chaai nueng khon, khao dtaeng-ngaan laew.", meaning: "Tôi có 1 anh trai. Anh ấy kết hôn rồi." },
        { speaker: "ลัดดา", text: "เขามีลูกหรือยัง", transliteration: "Khao mii luuk rue-yang?", meaning: "Anh ấy có con chưa?" },
        { speaker: "มานพ", text: "มีแล้ว ลูกชาย 1 คน ลูกสาว 1 คน", transliteration: "Mii laew, luuk-chaai nueng khon, luuk-saao nueng khon.", meaning: "Có rồi. Một con trai, một con gái." }
      ]
    },
    exercises: {
      fillBlank: {
        id: "B7_ex1",
        question: "Điền từ còn thiếu: 'คุณมี...กี่คน' (Bạn có mấy anh chị em?)",
        correctAnswer: "พี่น้อง",
        hint: "พี่น้อง = phii-naawng = anh chị em",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      textQuestion: {
        id: "B7_ex2",
        question: "Từ tiếng Thái nào nghĩa là 'kết hôn'?",
        correctAnswer: "แต่งงาน",
        hint: "แต่งงาน = dtaeng-ngaan",
        placeholder: "Nhập chữ tiếng Thái..."
      },
      translation: {
        id: "B7_ex3",
        question: "Dịch sang tiếng Thái: 'Tôi rất yêu gia đình'",
        correctAnswer: "ผมรักครอบครัวมาก",
        hint: "ผมรักครอบครัวมาก / ฉันรักครอบครัวมาก",
        placeholder: "Dịch sang tiếng Thái..."
      }
    },
    extendedVocabularies: [
      { thai: "ตระกูล", transliteration: "dtra-guun", meaning: "dòng họ, dòng dõi" },
      { thai: "บรรพบุรุษ", transliteration: "ban-pha-bu-rut", meaning: "tổ tiên" },
      { thai: "บ้านเกิด", transliteration: "baan-goet", meaning: "quê, quê quán" },
      { thai: "ต่างจังหวัด", transliteration: "dtaang-jang-wat", meaning: "tỉnh ngoài, tỉnh khác" },
      { thai: "สามี", transliteration: "saa-mii", meaning: "chồng" },
      { thai: "ภรรยา", transliteration: "phan-ra-yaa", meaning: "vợ" },
      { thai: "ผัว", transliteration: "phua", meaning: "chồng, cách nói không trang trọng" },
      { thai: "เมีย", transliteration: "mia", meaning: "vợ, cách nói không trang trọng" },
      { thai: "พ่อสามี", transliteration: "phaw-saa-mii", meaning: "bố chồng" },
      { thai: "แม่สามี", transliteration: "mae-saa-mii", meaning: "mẹ chồng" },
      { thai: "พ่อตา", transliteration: "phaw-dtaa", meaning: "bố vợ" },
      { thai: "แม่ยาย", transliteration: "mae-yaai", meaning: "mẹ vợ" },
      { thai: "ลูกเขย", transliteration: "luuk-khoei", meaning: "con rể" },
      { thai: "ลูกสะใภ้", transliteration: "luuk-sa-phai", meaning: "con dâu" },
      { thai: "ญาติ", transliteration: "yaat", meaning: "họ hàng" },
      { thai: "ลูกพี่ลูกน้อง", transliteration: "luuk-phii-luuk-naawng", meaning: "anh em họ, chị em họ" },
      { thai: "กำพร้า", transliteration: "gam-phraa", meaning: "mồ côi" },
      { thai: "ลูกเลี้ยง", transliteration: "luuk-liang", meaning: "con riêng" },
      { thai: "ลูกบุญธรรม", transliteration: "luuk-bun-tham", meaning: "con nuôi" },
      { thai: "หลาน", transliteration: "laan", meaning: "cháu" },
      { thai: "ลุง", transliteration: "lung", meaning: "bác trai, chú lớn tuổi" },
      { thai: "ป้า", transliteration: "bpaa", meaning: "bác gái, cô/dì lớn tuổi" },
      { thai: "น้า", transliteration: "naa", meaning: "cậu, dì phía mẹ" },
      { thai: "อา", transliteration: "aa", meaning: "chú, cô phía bố" },
      { thai: "เด็ก", transliteration: "dek", meaning: "trẻ con, đứa bé" },
      { thai: "ทารก", transliteration: "thaa-rok", meaning: "trẻ sơ sinh" },
      { thai: "ผู้ใหญ่", transliteration: "phuu-yai", meaning: "người lớn, trưởng thành" },
      { thai: "หนุ่ม", transliteration: "num", meaning: "trẻ, thanh niên nam" },
      { thai: "สาว", transliteration: "saao", meaning: "trẻ, thanh niên nữ" },
      { thai: "แก่", transliteration: "gae", meaning: "già" },
      { thai: "คนโต", transliteration: "khon-dtoo", meaning: "con lớn, con đầu lòng" },
      { thai: "คนกลาง", transliteration: "khon-glaang", meaning: "con giữa" },
      { thai: "คนสุดท้อง", transliteration: "khon-sut-thaawng", meaning: "con út" },
      { thai: "คนเล็ก", transliteration: "khon-lek", meaning: "con út, người nhỏ nhất" },
      { thai: "แฝด / ลูกแฝด", transliteration: "faet / luuk-faet", meaning: "con sinh đôi" },
      { thai: "หมั้น", transliteration: "man", meaning: "ăn hỏi, đính hôn" },
      { thai: "เจ้าบ่าว", transliteration: "jao-baao", meaning: "chú rể" },
      { thai: "เจ้าสาว", transliteration: "jao-saao", meaning: "cô dâu" },
      { thai: "สมรส", transliteration: "som-rot", meaning: "kết hôn, hôn nhân" },
      { thai: "มีครอบครัว", transliteration: "mii-khraawp-khrua", meaning: "có gia đình" },
      { thai: "โสด", transliteration: "soot", meaning: "độc thân" },
      { thai: "หัวหน้าครอบครัว", transliteration: "hua-naa-khraawp-khrua", meaning: "trụ cột gia đình" },
      { thai: "คนรัก", transliteration: "khon-rak", meaning: "người yêu" },
      { thai: "แฟน", transliteration: "faen", meaning: "người yêu, bạn trai/bạn gái, vợ/chồng đời thường" },
      { thai: "รัก", transliteration: "rak", meaning: "yêu" },
      { thai: "ชอบ", transliteration: "chaawp", meaning: "thích, quý" },
      { thai: "เคารพ", transliteration: "khao-rop", meaning: "kính trọng" },
      { thai: "นับถือ", transliteration: "nap-thue", meaning: "kính trọng, tôn trọng" },
      { thai: "อบอุ่น", transliteration: "op-un", meaning: "ấm áp" },
      { thai: "ผูกพัน", transliteration: "phuuk-phan", meaning: "gắn bó" },
      { thai: "ความสุข", transliteration: "khwaam-suk", meaning: "niềm vui, hạnh phúc" },
      { thai: "สนิท", transliteration: "sa-nit", meaning: "thân, thân thiết" },
      { thai: "คนเดียว", transliteration: "khon-diaao", meaning: "một mình" },
      { thai: "หย่า", transliteration: "yaa", meaning: "li dị" },
      { thai: "เลิกกัน", transliteration: "loek-gan", meaning: "chia tay nhau, bỏ nhau" },
      { thai: "เลี้ยงดู", transliteration: "liang-duu", meaning: "nuôi dưỡng" },
      { thai: "ดูแล", transliteration: "duu-lae", meaning: "chăm sóc, trông nom" },
      { thai: "อบรม", transliteration: "op-rom", meaning: "dạy dỗ, huấn luyện" },
      { thai: "สั่งสอน", transliteration: "sang-saawn", meaning: "dạy dỗ, giáo huấn" },
      { thai: "บุญคุณ", transliteration: "bun-khun", meaning: "ơn nghĩa, công ơn" },
      { thai: "กตัญญู", transliteration: "ga-dtan-yuu", meaning: "có hiếu, hiếu thảo" },
      { thai: "อกตัญญู", transliteration: "a-ga-dtan-yuu", meaning: "bất hiếu" },
      { thai: "ตอบแทน", transliteration: "dtawp-thaen", meaning: "đền đáp, đáp lại" },
      { thai: "ตาย", transliteration: "dtaai", meaning: "chết" },
      { thai: "เสีย", transliteration: "sia", meaning: "mất, qua đời" }
    ],
    practiceSentences: [
      { thai: "บ้านเกิดของผมอยู่สายฟอง", transliteration: "Baan-goet khawng phom yuu Saai-fong.", meaning: "Quê tôi ở Sayphong." },
      { thai: "ผมรักครอบครัวมาก", transliteration: "Phom rak khraawp-khrua maak.", meaning: "Tôi rất yêu gia đình." },
      { thai: "ผมเป็นลูกคนโต", transliteration: "Phom pen luuk khon-dtoo.", meaning: "Tôi là con cả/con lớn." },
      { thai: "เธอเกิดในฮานอย", transliteration: "Thoe goet nai Haa-noi.", meaning: "Cô ấy sinh ra ở Hà Nội." },
      { thai: "ฉันเป็นคนต่างจังหวัด", transliteration: "Chan pen khon dtaang-jang-wat.", meaning: "Tôi là người tỉnh ngoài." },
      { thai: "พ่อเป็นหัวหน้าครอบครัว", transliteration: "Phaw pen hua-naa khraawp-khrua.", meaning: "Bố là trụ cột gia đình." },
      { thai: "ฉันสนิทกับพี่ชายมาก", transliteration: "Chan sa-nit kap phii-chaai maak.", meaning: "Tôi rất thân với anh trai." },
      { thai: "ฉันมีครอบครัวอบอุ่น", transliteration: "Chan mii khraawp-khrua op-un.", meaning: "Tôi có một gia đình ấm áp." },
      { thai: "สามีของเขาเป็นครู", transliteration: "Saa-mii khawng khao pen khruu.", meaning: "Chồng của cô ấy là giáo viên." },
      { thai: "เขาอยู่บ้านคนเดียว", transliteration: "Khao yuu baan khon-diaao.", meaning: "Anh ấy/cô ấy ở nhà một mình." }
    ],
    askAnswerPractice: [
      { question: "คุณมีพี่น้องกี่คน", meaning: "Bạn có mấy anh chị em?", answer: "ผมมีพี่น้องทั้งหมด 2 คน" },
      { question: "ขอโทษ คุณมีครอบครัวหรือยัง", meaning: "Xin lỗi, bạn có gia đình chưa?", answer: "ผมยังไม่ได้แต่งงาน ดังนั้นผมยังไม่มีครอบครัว" },
      { question: "บ้านเกิดคุณอยู่ที่ไหน", meaning: "Quê/bản quán của bạn ở đâu?", answer: "บ้านเกิดผมอยู่ต่างจังหวัด" },
      { question: "คุณเป็นลูกคนที่เท่าไร", meaning: "Bạn là con thứ mấy?", answer: "ผมเป็นลูกคนเล็ก" },
      { question: "คุณมีน้องสาวไหม", meaning: "Bạn có em gái không?", answer: "ผมไม่มีน้องสาว แต่ผมมีน้องชาย" }
    ],
    sentencePractice: [
      { word: "รัก", sentence: "ผมรักภาษาไทย / ผมรักครอบครัวมาก" },
      { word: "ลูก", sentence: "ผมเป็นลูกคนเล็ก" },
      { word: "พี่น้อง", sentence: "เรามีพี่น้องทั้งหมด 4 คน" },
      { word: "คนสุดท้อง", sentence: "เขามีน้องสาวเป็นคนสุดท้อง" },
      { word: "สนิท", sentence: "เขาเป็นเพื่อนสนิทของผม" }
    ],
    readingPractice: [
      {
        title: "ตัวอย่าง 1",
        thai: "ครอบครัวของฉันเป็นครอบครัวอบอุ่น ฉันรักคุณพ่อและคุณแม่มาก เรามีพี่น้องทั้งหมด 3 คน ฉันเป็นคนกลาง พี่คนโตเป็นผู้ชาย และมีน้องสาวเป็นคนสุดท้อง บ้านเกิดของฉันอยู่ที่สายฟอง แต่ตอนนี้ฉันมาอยู่ในฮานอยคนเดียว ฉันกำลังเรียนหนังสือที่มหาวิทยาลัยฮานอย วิชาเอกภาษาอังกฤษ วิชาโทภาษาไทย",
        meaning: "Gia đình tôi là một gia đình ấm áp. Tôi rất yêu bố mẹ. Chúng tôi có tất cả 3 anh chị em. Tôi là con giữa. Anh cả là nam và tôi có một em gái là con út. Quê tôi ở Sayphong, nhưng hiện nay tôi sống một mình ở Hà Nội. Tôi đang học ở Đại học Hà Nội, chuyên ngành chính tiếng Anh, chuyên ngành phụ tiếng Thái."
      },
      {
        title: "ตัวอย่าง 2",
        thai: "บ้านเกิดของฉันอยู่ดานัง ในครอบครัวของฉันมีทั้งหมด 5 คน มีคุณพ่อ คุณแม่ พี่ชาย พี่สาว และฉัน ตอนนี้ฉันมาเรียนที่มหาวิทยาลัยในเมืองโฮจิมินห์ ฉันเรียนวิชาเอกภาษาไทย ฉันชอบภาษาไทยมาก เมื่อปิดเทอม ฉันจะกลับไปบ้านเกิด พบกับทุกคนในครอบครัว",
        meaning: "Quê tôi ở Đà Nẵng. Trong gia đình tôi có tất cả 5 người: bố, mẹ, anh trai, chị gái và tôi. Hiện nay tôi học ở một trường đại học tại thành phố Hồ Chí Minh. Tôi học chuyên ngành chính tiếng Thái. Tôi rất thích tiếng Thái. Khi nghỉ học kỳ, tôi sẽ về quê gặp mọi người trong gia đình."
      }
    ],
    grammarFocus: [
      { title: "Hỏi sống với ai", pattern: "ตอนนี้คุณอยู่บ้านกับใครครับ/คะ", male: "ผมอยู่กับพ่อแม่ครับ", female: "ดิฉันอยู่กับพ่อแม่ค่ะ" },
      { title: "Hỏi có mấy anh chị em", pattern: "คุณมีพี่น้องกี่คนครับ/คะ", male: "ผมมีพี่น้องทั้งหมด 2 คนครับ", female: "ดิฉันมีพี่น้องทั้งหมด 4 คนค่ะ" },
      { title: "Hỏi đã có gia đình chưa", pattern: "คุณมีครอบครัวหรือยังครับ/คะ", male: "ผมยังไม่ได้แต่งงานครับ", female: "ดิฉันยังไม่ได้แต่งงานค่ะ" },
      { title: "Hỏi có con chưa", pattern: "เขามีลูกหรือยังครับ/คะ", male: "มีแล้วครับ / ยังไม่มีครับ", female: "มีแล้วค่ะ / ยังไม่มีค่ะ" },
      { title: "Hỏi là con thứ mấy", pattern: "คุณเป็นลูกคนที่เท่าไรครับ/คะ", male: "ผมเป็นลูกคนโตครับ", female: "ดิฉันเป็นลูกคนเล็กค่ะ" }
    ],
    quiz: [
      { question: "Từ nào có nghĩa là 'gia đình'?", options: ["ครอบครัว", "พี่ชาย", "ลูก"], answer: "ครอบครัว" },
      { question: "'Bạn có mấy anh chị em?' nói thế nào?", options: ["คุณมีพี่น้องกี่คน", "คุณเป็นลูกคนที่เท่าไร", "คุณอยู่บ้านกับใคร"], answer: "คุณมีพี่น้องกี่คน" },
      { question: "Từ nào có nghĩa là 'kết hôn'?", options: ["แต่งงาน", "โสด", "หย่า"], answer: "แต่งงาน" },
      { question: "'Con trai' trong tiếng Thái là gì?", options: ["ลูกชาย", "ลูกสาว", "ลูกเขย"], answer: "ลูกชาย" },
      { question: "Cặp từ nào là cách nói lịch sự cho 'chồng/vợ'?", options: ["สามี / ภรรยา", "ผัว / เมีย", "พ่อ / แม่"], answer: "สามี / ภรรยา" }
    ]
  },
  {
    id: "B8",
    title: "อาชีพ (Nghề nghiệp)",
    shortTitle: "B.8 Nghề nghiệp",
    description: "Học cách hỏi nghề nghiệp, nơi làm việc, vị trí công việc, tuyển dụng, ứng tuyển và nói về mong muốn nghề nghiệp.",
    vocabularies: [
      { thai: "อาชีพ", transliteration: "aa-chiip", meaning: "nghề nghiệp" },
      { thai: "การงาน", transliteration: "gaan-ngaan", meaning: "công việc" },
      { thai: "งาน", transliteration: "ngaan", meaning: "việc, công việc" },
      { thai: "ทำงาน", transliteration: "tham-ngaan", meaning: "làm việc" },
      { thai: "ที่ทำงาน", transliteration: "thii-tham-ngaan", meaning: "nơi làm việc" },
      { thai: "รับราชการ", transliteration: "rap-raat-cha-gaan", meaning: "làm công chức, làm việc nhà nước" },
      { thai: "ราชการ", transliteration: "raat-cha-gaan", meaning: "hành chính, nhà nước" },
      { thai: "บริษัท", transliteration: "baw-ri-sat", meaning: "công ty" },
      { thai: "แห่ง", transliteration: "haeng", meaning: "nơi, cơ sở, lượng từ chỉ địa điểm" },
      { thai: "เตรียม", transliteration: "dtriiam", meaning: "chuẩn bị" },
      { thai: "หางาน", transliteration: "haa-ngaan", meaning: "tìm việc" },
      { thai: "สมัครงาน", transliteration: "sa-mak-ngaan", meaning: "xin việc, ứng tuyển" },
      { thai: "ได้งาน", transliteration: "dai-ngaan", meaning: "tìm được việc, có việc" },
      { thai: "ตำแหน่ง", transliteration: "dtam-naeng", meaning: "vị trí, chức vụ" },
      { thai: "เลขานุการ", transliteration: "lee-khaa-nu-gaan", meaning: "thư ký" },
      { thai: "ประสบการณ์", transliteration: "bpra-sop-gaan", meaning: "kinh nghiệm" },
      { thai: "เหมาะสม", transliteration: "maw-som", meaning: "thích hợp, phù hợp" },
      { thai: "มั่นคง", transliteration: "man-khong", meaning: "ổn định" },
      { thai: "ก็", transliteration: "gaw", meaning: "cũng, thì" },
      { thai: "ขอให้โชคดี", transliteration: "khaw-hai-chok-dii", meaning: "chúc may mắn" }
    ],
    conversation: {
      situation: "นักศึกษา 2 คนกำลังจะเรียนจบ คุยกันเรื่องหางานทำ - Hai sinh viên sắp tốt nghiệp nói chuyện với nhau về việc tìm việc làm.",
      dialogues: [
        { speaker: "โชคชัย", text: "ไพลิน คุณเตรียมหางานหรือยัง", transliteration: "Phai-lin, khun dtriiam haa-ngaan rue-yang?", meaning: "Pailin, bạn đã chuẩn bị tìm việc chưa?" },
        { speaker: "ไพลิน", text: "ฉันสมัครงานแล้ว ที่บริษัทแห่งหนึ่ง", transliteration: "Chan sa-mak-ngaan laew thii baw-ri-sat haeng nueng.", meaning: "Tôi đã ứng tuyển rồi, ở một công ty." },
        { speaker: "โชคชัย", text: "ตำแหน่งอะไรครับ", transliteration: "Dtam-naeng a-rai krap?", meaning: "Vị trí gì vậy?" },
        { speaker: "ไพลิน", text: "เป็นเลขานุการค่ะ", transliteration: "Bpen lee-khaa-nu-gaan kha.", meaning: "Là thư ký." },
        { speaker: "โชคชัย", text: "ดีมาก เหมาะสมกับเธอ", transliteration: "Dii maak, maw-som gap thoe.", meaning: "Rất tốt, phù hợp với bạn." },
        { speaker: "ไพลิน", text: "แล้วคุณล่ะ อยากทำงานอะไร", transliteration: "Laew khun la, yaak tham-ngaan a-rai?", meaning: "Còn bạn thì sao, muốn làm công việc gì?" },
        { speaker: "โชคชัย", text: "ผมคิดว่าจะรับราชการครับ", transliteration: "Phom khit waa ja rap-raat-cha-gaan krap.", meaning: "Tôi nghĩ sẽ làm công chức." },
        { speaker: "ไพลิน", text: "ก็ดี เป็นงานที่มั่นคง ขอให้ได้งานนะ", transliteration: "Gaw dii, bpen ngaan thii man-khong, khaw-hai dai-ngaan na.", meaning: "Cũng tốt, đó là công việc ổn định. Chúc bạn tìm được việc nhé." },
        { speaker: "โชคชัย", text: "ขอบคุณครับ ขอให้โชคดีเช่นกัน", transliteration: "Khop-khun krap, khaw-hai chok-dii chen-gan.", meaning: "Cảm ơn. Chúc bạn cũng may mắn." }
      ]
    },
    exercises: {
      fillBlank: { id: "B8_ex1", question: "Điền từ: 'คุณมี...อะไร' (Bạn làm nghề gì?)", correctAnswer: "อาชีพ", hint: "อาชีพ = aa-chiip = nghề nghiệp", placeholder: "Nhập chữ tiếng Thái..." },
      textQuestion: { id: "B8_ex2", question: "Từ tiếng Thái nào nghĩa là 'xin việc, ứng tuyển'?", correctAnswer: "สมัครงาน", hint: "สมัครงาน = sa-mak-ngaan", placeholder: "Nhập chữ tiếng Thái..." },
      translation: { id: "B8_ex3", question: "Dịch sang tiếng Thái: 'Tôi muốn làm công chức'", correctAnswer: "ผมอยากรับราชการ", hint: "ผม/ดิฉัน + อยาก + รับราชการ", placeholder: "Dịch sang tiếng Thái..." }
    },
    extendedVocabularies: [
      { thai: "หน่วยงาน", transliteration: "nuai-ngaan", meaning: "cơ quan, đơn vị nhà nước" },
      { thai: "เอกชน", transliteration: "eek-ga-chon", meaning: "tư nhân" },
      { thai: "ธุรกิจ", transliteration: "thu-ra-git", meaning: "kinh doanh, làm ăn" },
      { thai: "ข้าราชการ", transliteration: "khaa-raat-cha-gaan", meaning: "công chức nhà nước" },
      { thai: "ลูกจ้าง", transliteration: "luuk-jaang", meaning: "người làm thuê, nhân viên thuê ngoài" },
      { thai: "นายจ้าง", transliteration: "naai-jaang", meaning: "chủ thuê, chủ lao động" },
      { thai: "รับจ้าง", transliteration: "rap-jaang", meaning: "làm thuê" },
      { thai: "ประกาศ", transliteration: "bpra-gaat", meaning: "thông báo" },
      { thai: "รับสมัคร", transliteration: "rap-sa-mak", meaning: "nhận tuyển người" },
      { thai: "สัมภาษณ์", transliteration: "sam-phaat", meaning: "phỏng vấn" },
      { thai: "คัดเลือก", transliteration: "khat-lueak", meaning: "tuyển chọn" },
      { thai: "เรียกตัว", transliteration: "riiak-dtua", meaning: "gọi đến" },
      { thai: "ทดลองงาน", transliteration: "thot-laawng-ngaan", meaning: "thử việc" },
      { thai: "ฝึกงาน", transliteration: "fuek-ngaan", meaning: "thực tập" },
      { thai: "บรรจุ", transliteration: "ban-ju", meaning: "nhận làm công chức, bổ nhiệm vào biên chế" },
      { thai: "ตกงาน", transliteration: "dtok-ngaan", meaning: "thất nghiệp" },
      { thai: "ประวัติส่วนตัว", transliteration: "bpra-wat-suan-dtua", meaning: "sơ yếu lý lịch, thông tin cá nhân" },
      { thai: "คุณสมบัติ", transliteration: "khun-na-som-bat", meaning: "phẩm chất, tiêu chuẩn" },
      { thai: "ความรู้", transliteration: "khwaam-ruu", meaning: "trình độ, hiểu biết" },
      { thai: "วุฒิ", transliteration: "wut-thi", meaning: "học vị, trình độ" },
      { thai: "ปริญญาบัตร", transliteration: "bpa-rin-yaa-bat", meaning: "bằng tốt nghiệp" },
      { thai: "ประวัติการศึกษา", transliteration: "bpra-wat-gaan-sueksa", meaning: "lý lịch học tập" },
      { thai: "ความสามารถ", transliteration: "khwaam-saa-maat", meaning: "khả năng, năng lực" },
      { thai: "ความสามารถพิเศษ", transliteration: "khwaam-saa-maat-phi-set", meaning: "năng lực đặc biệt" },
      { thai: "หลักฐาน", transliteration: "lak-thaan", meaning: "chứng cứ, bằng chứng" },
      { thai: "สำเนาทะเบียนบ้าน", transliteration: "sam-nao-tha-biian-baan", meaning: "bản sao hộ khẩu" },
      { thai: "ใบสมัคร", transliteration: "bai-sa-mak", meaning: "đơn xin, đơn đăng ký" },
      { thai: "กรอก", transliteration: "graawk", meaning: "điền, viết vào biểu mẫu" },
      { thai: "ระเบียบการ", transliteration: "ra-biiap-gaan", meaning: "quy chế, quy định" },
      { thai: "กำหนดการ", transliteration: "gam-not-gaan", meaning: "quy định, lịch trình" },
      { thai: "ใบแสดงผลการเรียน", transliteration: "bai-sa-daeng-phon-gaan-rian", meaning: "bảng điểm" },
      { thai: "ใบรับรองแพทย์", transliteration: "bai-rap-raawng-phaet", meaning: "giấy chứng nhận sức khỏe" },
      { thai: "บัตรประชาชน", transliteration: "bat-bpra-chaa-chon", meaning: "chứng minh nhân dân, căn cước" },
      { thai: "โรงงาน", transliteration: "roong-ngaan", meaning: "nhà máy" },
      { thai: "คนงาน", transliteration: "khon-ngaan", meaning: "nhân công, người lao động" },
      { thai: "งานประจำ", transliteration: "ngaan-bpra-jam", meaning: "nghề chính, công việc thường xuyên" },
      { thai: "งานพิเศษ", transliteration: "ngaan-phi-set", meaning: "việc làm thêm" },
      { thai: "หน้าที่", transliteration: "naa-thii", meaning: "nhiệm vụ, trách nhiệm" },
      { thai: "พนักงาน", transliteration: "pha-nak-ngaan", meaning: "nhân viên tư nhân" },
      { thai: "เจ้าหน้าที่", transliteration: "jao-naa-thii", meaning: "nhân viên, cán bộ, viên chức" },
      { thai: "หัวหน้า", transliteration: "hua-naa", meaning: "lãnh đạo, trưởng nhóm, cấp trên" },
      { thai: "ลูกน้อง", transliteration: "luuk-naawng", meaning: "cấp dưới" },
      { thai: "เจ้านาย", transliteration: "jao-naai", meaning: "thủ trưởng, sếp" },
      { thai: "ประธาน", transliteration: "bpra-thaan", meaning: "chủ tịch" },
      { thai: "ผู้จัดการ", transliteration: "phuu-jat-gaan", meaning: "giám đốc, quản lý" },
      { thai: "กรรมการ", transliteration: "gam-ma-gaan", meaning: "ủy viên" },
      { thai: "เสมียน", transliteration: "sa-miian", meaning: "văn thư, thư ký văn phòng" },
      { thai: "เงินเดือน", transliteration: "ngoen-duean", meaning: "lương tháng" },
      { thai: "รายได้", transliteration: "raai-dai", meaning: "thu nhập" },
      { thai: "เบี้ยเลี้ยง", transliteration: "biia-liiang", meaning: "tiền trợ cấp, phụ cấp" },
      { thai: "ภาษี", transliteration: "phaa-sii", meaning: "thuế" },
      { thai: "ค่าแรง", transliteration: "khaa-raeng", meaning: "tiền công lao động" },
      { thai: "ค่าจ้าง", transliteration: "khaa-jaang", meaning: "tiền thuê, tiền công thuê" },
      { thai: "ค่าตอบแทน", transliteration: "khaa-dtaawp-thaen", meaning: "tiền thù lao" },
      { thai: "ค่าล่วงเวลา", transliteration: "khaa-luang-wee-laa", meaning: "tiền làm ngoài giờ" },
      { thai: "เงินโบนัส", transliteration: "ngoen-boo-nat", meaning: "tiền thưởng, bonus" },
      { thai: "สวัสดิการ", transliteration: "sa-wat-di-gaan", meaning: "phúc lợi" },
      { thai: "ลากิจ", transliteration: "laa-git", meaning: "xin nghỉ việc riêng" },
      { thai: "ลาหยุด / ลางาน", transliteration: "laa-yut / laa-ngaan", meaning: "xin nghỉ, nghỉ làm" },
      { thai: "ลาออก", transliteration: "laa-aawk", meaning: "xin nghỉ việc, thôi việc" },
      { thai: "ครู / อาจารย์", transliteration: "khruu / aa-jaan", meaning: "thầy, cô giáo" },
      { thai: "หมอ / แพทย์", transliteration: "maaw / phaet", meaning: "bác sĩ" },
      { thai: "สัตวแพทย์", transliteration: "sat-dta-wa-phaet", meaning: "bác sĩ thú y" },
      { thai: "ทันตแพทย์", transliteration: "than-dta-phaet", meaning: "bác sĩ nha khoa" },
      { thai: "มัคคุเทศก์ / ไกด์", transliteration: "mak-khu-theet / gai", meaning: "hướng dẫn viên du lịch" },
      { thai: "ล่าม", transliteration: "laam", meaning: "phiên dịch" },
      { thai: "ทนายความ", transliteration: "tha-naai-khwaam", meaning: "luật sư" },
      { thai: "สถาปนิก", transliteration: "sa-thaa-bpa-nik", meaning: "kiến trúc sư" },
      { thai: "บรรณารักษ์", transliteration: "ban-naa-rak", meaning: "thủ thư" },
      { thai: "ตำรวจ", transliteration: "dtam-ruat", meaning: "công an, cảnh sát" },
      { thai: "ทหาร", transliteration: "tha-haan", meaning: "bộ đội" },
      { thai: "วิศวกร", transliteration: "wit-sa-wa-gaawn", meaning: "kỹ sư" },
      { thai: "เภสัชกร", transliteration: "phee-sat-cha-gaawn", meaning: "dược sĩ" },
      { thai: "เกษตรกร", transliteration: "ga-set-dtra-gaawn", meaning: "nông dân" },
      { thai: "กรรมกร", transliteration: "gam-ma-gaawn", meaning: "công nhân" },
      { thai: "จิตรกร", transliteration: "jit-dtra-gaawn", meaning: "họa sĩ" },
      { thai: "ชาวนา", transliteration: "chaao-naa", meaning: "nông dân, người làm đồng" },
      { thai: "ช่าง", transliteration: "chaang", meaning: "thợ" },
      { thai: "ช่างยนต์", transliteration: "chaang-yon", meaning: "thợ máy" },
      { thai: "ช่างไฟฟ้า", transliteration: "chaang-fai-faa", meaning: "thợ điện" },
      { thai: "ช่างก่อสร้าง", transliteration: "chaang-gaaw-saang", meaning: "thợ xây" },
      { thai: "ช่างตัดผม", transliteration: "chaang-dtat-phom", meaning: "thợ cắt tóc" },
      { thai: "ช่างตัดเสื้อ", transliteration: "chaang-dtat-suea", meaning: "thợ may" },
      { thai: "นักธุรกิจ", transliteration: "nak-thu-ra-git", meaning: "thương gia, doanh nhân" },
      { thai: "นักร้อง", transliteration: "nak-raawng", meaning: "ca sĩ" },
      { thai: "นักดนตรี", transliteration: "nak-don-dtrii", meaning: "nhạc công" },
      { thai: "นักแสดง", transliteration: "nak-sa-daeng", meaning: "diễn viên" },
      { thai: "นักเขียน / นักประพันธ์", transliteration: "nak-khiian / nak-bpra-phan", meaning: "nhà văn" },
      { thai: "นักบิน", transliteration: "nak-bin", meaning: "phi công" },
      { thai: "สจ๊วต", transliteration: "sa-juat", meaning: "tiếp viên hàng không nam" },
      { thai: "แอร์โฮสเตส", transliteration: "ae-hoos-dtet", meaning: "tiếp viên hàng không nữ" },
      { thai: "นักการเมือง", transliteration: "nak-gaan-mueang", meaning: "chính trị gia" },
      { thai: "นักข่าว", transliteration: "nak-khaao", meaning: "nhà báo" },
      { thai: "ยาม", transliteration: "yaam", meaning: "bảo vệ" },
      { thai: "คนขับรถ", transliteration: "khon-khap-rot", meaning: "lái xe" },
      { thai: "แม่ค้า", transliteration: "mae-khaa", meaning: "người bán hàng nữ" },
      { thai: "พ่อค้า", transliteration: "phaaw-khaa", meaning: "người bán hàng nam" }
    ],
    practiceSentences: [
      { thai: "พ่อของเขารับราชการทหาร", transliteration: "Phaw khawng khao rap-raat-cha-gaan tha-haan.", meaning: "Bố của anh ấy làm trong quân đội." },
      { thai: "ครู อาจารย์ มีหน้าที่สอนหนังสือ", transliteration: "Khruu aa-jaan mii naa-thii saawn nang-sue.", meaning: "Thầy cô giáo có nhiệm vụ dạy học." },
      { thai: "วิศวกรทำงานได้เงินเดือนสูง", transliteration: "Wit-sa-wa-gaawn tham-ngaan dai ngoen-duean suung.", meaning: "Kỹ sư làm việc có lương cao." },
      { thai: "โรงงานแห่งนี้มีคนงานจำนวนมาก", transliteration: "Roong-ngaan haeng nii mii khon-ngaan jam-nuan maak.", meaning: "Nhà máy này có nhiều công nhân." },
      { thai: "บริษัทกำลังประกาศรับสมัครงาน", transliteration: "Baw-ri-sat gam-lang bpra-gaat rap-sa-mak-ngaan.", meaning: "Công ty đang thông báo tuyển dụng." },
      { thai: "บริษัทเรียกตัวผมไปสัมภาษณ์", transliteration: "Baw-ri-sat riiak-dtua phom bpai sam-phaat.", meaning: "Công ty gọi tôi đi phỏng vấn." },
      { thai: "เขาต้องทดลองงานก่อน 3 เดือน", transliteration: "Khao dtong thot-laawng-ngaan gawn saam duean.", meaning: "Anh ấy phải thử việc trước 3 tháng." },
      { thai: "เธอบรรจุเป็นข้าราชการ", transliteration: "Thoe ban-ju bpen khaa-raat-cha-gaan.", meaning: "Cô ấy được nhận vào làm công chức." },
      { thai: "ดิฉันมีความสามารถพิเศษคือพูดภาษาไทยได้", transliteration: "Di-chan mii khwaam-saa-maat phi-set khue phuut phaa-saa Thai dai.", meaning: "Năng lực đặc biệt của tôi là nói được tiếng Thái." },
      { thai: "ปัจจุบันนี้มีคนตกงานมาก", transliteration: "Bpat-ju-ban nii mii khon dtok-ngaan maak.", meaning: "Hiện nay có nhiều người thất nghiệp." }
    ],
    askAnswerPractice: [
      { question: "คุณมีอาชีพอะไร", meaning: "Bạn làm nghề gì?", answer: "ผมยังไม่มีอาชีพ แต่ผมกำลังทำงานพิเศษเป็นอาจารย์" },
      { question: "คุณทำงานที่ไหน", meaning: "Bạn làm việc ở đâu?", answer: "ผมสอนที่บ้านของนักเรียน" },
      { question: "คุณทำงานตำแหน่งอะไร", meaning: "Bạn làm việc ở vị trí gì?", answer: "ผมเป็นอาจารย์" },
      { question: "คุณอยากทำงานเอกชนหรือราชการ", meaning: "Bạn muốn làm tư nhân hay nhà nước?", answer: "ผมอยากทำงานราชการ" },
      { question: "คุณชอบอาชีพอะไรมากที่สุด", meaning: "Bạn thích nghề gì nhất?", answer: "ผมชอบอาชีพผู้จัดการมากที่สุด" }
    ],
    translationPractice: [
      { vietnamese: "Y tá phần lớn là phụ nữ.", thai: "พยาบาลส่วนมากเป็นผู้หญิง", transliteration: "Pha-yaa-baan suan-maak bpen phuu-ying." },
      { vietnamese: "Tôi đang điền đơn xin việc.", thai: "ผมกำลังกรอกใบสมัครงาน", transliteration: "Phom gam-lang graawk bai-sa-mak-ngaan." },
      { vietnamese: "Công ty này có phúc lợi xã hội tốt.", thai: "บริษัทนี้มีสวัสดิการสังคมดี", transliteration: "Baw-ri-sat nii mii sa-wat-di-gaan sang-khom dii." },
      { vietnamese: "Em của tôi đi thực tập ở nhà máy.", thai: "น้องของผมไปฝึกงานที่โรงงาน", transliteration: "Naawng khawng phom bpai fuek-ngaan thii roong-ngaan." },
      { vietnamese: "Tất cả các cơ quan cần người có khả năng.", thai: "หน่วยงานทั้งหมดต้องการคนมีความสามารถ", transliteration: "Nuai-ngaan thang-mot dtawng-gaan khon mii khwaam-saa-maat." }
    ],
    picturePractice: [
      { thai: "เขาทำงานพิเศษเป็นนักดนตรี", meaning: "Anh ấy làm thêm là nhạc công." },
      { thai: "ฉันอยากมีอาชีพเป็นนักร้อง", meaning: "Tôi muốn có nghề là ca sĩ." },
      { thai: "เธอฝันจะเป็นแอร์โฮสเตส", meaning: "Cô ấy mơ trở thành tiếp viên hàng không." },
      { thai: "ช่างก่อสร้างกำลังทำงาน", meaning: "Thợ xây đang làm việc." },
      { thai: "ผู้หญิงคนนี้เป็นช่างตัดเสื้อ", meaning: "Người phụ nữ này là thợ may." },
      { thai: "แม่ของฉันมีอาชีพเป็นแม่ค้า", meaning: "Mẹ tôi làm nghề bán hàng." },
      { thai: "ผู้ชายคนนี้เป็นตำรวจ", meaning: "Người đàn ông này là cảnh sát." },
      { thai: "จิตรกรคนนี้เป็นเพื่อนของผม", meaning: "Họa sĩ này là bạn của tôi." },
      { thai: "คนต่างจังหวัดส่วนมากเป็นชาวนา", meaning: "Người ở tỉnh phần lớn là nông dân." },
      { thai: "ช่างตัดผมกำลังทำผม", meaning: "Thợ cắt tóc đang làm tóc." }
    ],
    grammarFocus: [
      { title: "Hỏi nghề nghiệp", pattern: "คุณมีอาชีพอะไรครับ/คะ", male: "ผมเป็นวิศวกรครับ", female: "ดิฉันเป็นเลขานุการค่ะ" },
      { title: "Hỏi nơi làm việc", pattern: "คุณทำงานที่ไหนครับ/คะ", male: "ผมทำงานที่บริษัทแห่งหนึ่งครับ", female: "ดิฉันทำงานที่โรงงานค่ะ" },
      { title: "Hỏi vị trí công việc", pattern: "คุณทำงานตำแหน่งอะไรครับ/คะ", male: "ผมทำงานตำแหน่งผู้จัดการครับ", female: "ดิฉันทำงานตำแหน่งเลขานุการค่ะ" },
      { title: "Hỏi mong muốn nghề nghiệp", pattern: "คุณอยากทำงานอะไรครับ/คะ", male: "ผมอยากรับราชการครับ", female: "ดิฉันอยากทำงานบริษัทค่ะ" },
      { title: "Nói về tuyển dụng", pattern: "บริษัทกำลังประกาศรับสมัครงาน", male: "บริษัทเรียกตัวผมไปสัมภาษณ์", female: "เขาต้องทดลองงานก่อน 3 เดือน" }
    ],
    quiz: [
      { question: "Từ nào có nghĩa là 'nghề nghiệp'?", options: ["อาชีพ", "บริษัท", "ตำแหน่ง"], answer: "อาชีพ" },
      { question: "'Xin việc, ứng tuyển' trong tiếng Thái là gì?", options: ["สมัครงาน", "ทดลองงาน", "ตกงาน"], answer: "สมัครงาน" },
      { question: "'Bạn làm việc ở đâu?' nói thế nào?", options: ["คุณทำงานที่ไหน", "คุณมีอาชีพอะไร", "คุณชอบอาชีพอะไร"], answer: "คุณทำงานที่ไหน" },
      { question: "Từ nào nghĩa là 'phỏng vấn'?", options: ["สัมภาษณ์", "รับสมัคร", "คัดเลือก"], answer: "สัมภาษณ์" },
      { question: "'Thư ký' trong tiếng Thái là gì?", options: ["เลขานุการ", "ผู้จัดการ", "พนักงาน"], answer: "เลขานุการ" }
    ]
  },
  { id: "B9", title: "สิ่งของ (Đồ vật)", shortTitle: "B.9 Đồ vật", description: "Định vị vị trí và tên gọi các đồ vật học tập.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B10", title: "การซื้อขาย (Mua bán)", shortTitle: "B.10 Mua bán", description: "Mặc cả giá cả tại khu mua sắm sầm uất Thái Lan.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B11", title: "สี (Màu sắc)", shortTitle: "B.11 Màu sắc", description: "Sự sặc sỡ của các màu sắc bản địa rực rỡ.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B12", title: "อาหารการกิน (Ăn uống)", shortTitle: "B.12 Ăn uống", description: "Đặt các món ăn truyền thống Thái Lan siêu cay ngon.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B13", title: "การเดินทาง (Đi lại)", shortTitle: "B.13 Đi lại", description: "Cách đặt vé xe bus, tàu điện MRT nhanh gọn.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B14", title: "โทรศัพท์ (Điện thoại)", shortTitle: "B.14 Điện thoại", description: "Đàm thoại trao đổi công việc qua điện thoại.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B15", title: "ความรู้สึก (Cảm xúc)", shortTitle: "B.15 Cảm xúc", description: "Thể hiện buồn vui, mệt mỏi trong cuộc sống.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] },
  { id: "B16", title: "คำตรงข้าม (Từ trái nghĩa)", shortTitle: "B.16 Trái nghĩa", description: "Phụ lục các từ đối lập ngữ nghĩa siêu tốc.", vocabularies: [], conversation: { situation: "", dialogues: [] }, exercises: {}, extendedVocabularies: [], practiceSentences: [] }
];

export default function App() {
  const [activeTab, setActiveTab] = useState('Home');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  
  const [completedLessons, setCompletedLessons] = useState([]);
  const [exerciseProgress, setExerciseProgress] = useState({
    B1: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B2: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B3: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B4: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B5: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B6: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B7: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
    B8: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false }
  });
  const [practicedSentences, setPracticedSentences] = useState({});
  
  const [exFeedback, setExFeedback] = useState({
    fillBlank: { checked: false, correct: false },
    textQuestion: { checked: false, correct: false },
    translation: { checked: false, correct: false }
  });

  const [formData, setFormData] = useState({ fullName: '', email: '', phone: '', purpose: 'Học thuật / Sở thích' });
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [authMode, setAuthMode] = useState('login');
  const [currentUser, setCurrentUser] = useState(null);
  const [freeLessonLimit, setFreeLessonLimit] = useState(DEFAULT_FREE_LESSON_LIMIT);
  const [authForm, setAuthForm] = useState({ name: '', email: '', password: '', googleEmail: '' });
  const [authMessage, setAuthMessage] = useState('');
  const [adminUsers, setAdminUsers] = useState([]);
  const [adminMessage, setAdminMessage] = useState('');
  const [b4QuizAnswers, setB4QuizAnswers] = useState({});
  const [b4QuizSubmitted, setB4QuizSubmitted] = useState(false);

  useEffect(() => {
    const savedCompleted = localStorage.getItem('thai_completed_lessons');
    if (savedCompleted) setCompletedLessons(JSON.parse(savedCompleted));
    
    const savedExerciseProgress = localStorage.getItem('thai_exercise_progress');
    if (savedExerciseProgress) {
      setExerciseProgress(prev => ({
        ...prev,
        ...JSON.parse(savedExerciseProgress),
        B8: JSON.parse(savedExerciseProgress).B8 || prev.B8
      }));
    }
    
    const savedPracticed = localStorage.getItem('thai_practiced_sentences');
    if (savedPracticed) setPracticedSentences(JSON.parse(savedPracticed));

    const savedSession = localStorage.getItem(AUTH_SESSION_KEY);
    const savedToken = localStorage.getItem(AUTH_TOKEN_KEY);
    if (savedSession) setCurrentUser(JSON.parse(savedSession));
    if (savedToken) {
      apiRequest('/auth/me')
        .then(data => {
          setCurrentUser(data.user);
          setFreeLessonLimit(data.freeLessonLimit || DEFAULT_FREE_LESSON_LIMIT);
          localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(data.user));
        })
        .catch(() => {
          localStorage.removeItem(AUTH_SESSION_KEY);
          localStorage.removeItem(AUTH_TOKEN_KEY);
          setCurrentUser(null);
        });
    }
  }, []);

  const userHasFullAccess = currentUser?.membership === 'vip' || currentUser?.role === 'admin';

  const isLessonLocked = (lessonId) => {
    const lessonIndex = LESSONS_DATA.findIndex(lesson => lesson.id === lessonId);
    if (lessonIndex < 0) return false;
    return lessonIndex >= freeLessonLimit && !userHasFullAccess;
  };

  const handleTabChange = (tabId) => {
    if (tabId !== 'Home' && isLessonLocked(tabId)) {
      setAuthMessage(currentUser
        ? 'Tai khoan Free chi xem duoc 3 bai dau. Vui long nang cap VIP de xem toan bo bai hoc.'
        : 'Dang nhap tai khoan Free de xem 3 bai dau, hoac dung tai khoan VIP de xem toan bo bai hoc.');
      setAuthMode(currentUser ? 'login' : 'login');
      setAuthModalOpen(true);
      return;
    }

    setActiveTab(tabId);
    setSidebarOpen(false);
    setSearchQuery('');
    setExFeedback({
      fillBlank: { checked: false, correct: false },
      textQuestion: { checked: false, correct: false },
      translation: { checked: false, correct: false }
    });
  };

  useEffect(() => {
    if (activeTab !== 'Home' && isLessonLocked(activeTab)) {
      setActiveTab('Home');
    }
  }, [currentUser, freeLessonLimit]);

  const toggleLessonComplete = (lessonId) => {
    let updated;
    if (completedLessons.includes(lessonId)) {
      updated = completedLessons.filter(id => id !== lessonId);
    } else {
      updated = [...completedLessons, lessonId];
    }
    setCompletedLessons(updated);
    localStorage.setItem('thai_completed_lessons', JSON.stringify(updated));
  };

  const speakThai = (text) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'th-TH';
      utterance.rate = 0.82;
      window.speechSynthesis.speak(utterance);
    } else {
      alert("Hệ thống âm thanh AI không hỗ trợ trên trình duyệt này.");
    }
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (formData.fullName && formData.email && formData.phone) {
      setFormSubmitted(true);
      setTimeout(() => {
        setFormSubmitted(false);
        setFormData({ fullName: '', email: '', phone: '', purpose: 'Học thuật / Sở thích' });
      }, 5000);
    }
  };

  const openAuthModal = (mode = 'login') => {
    setAuthMode(mode);
    setAuthMessage('');
    setAuthModalOpen(true);
  };

  const persistSession = (user, token, limit = DEFAULT_FREE_LESSON_LIMIT) => {
    setCurrentUser(user);
    setFreeLessonLimit(limit);
    localStorage.setItem(AUTH_SESSION_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, token);
    setAuthModalOpen(false);
    setAuthMessage('');
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    const name = authForm.name.trim();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;

    if (!name || !email || password.length < 6) {
      setAuthMessage('Nhap ten, email va mat khau toi thieu 6 ky tu.');
      return;
    }

    try {
      const data = await apiRequest('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password })
      });
      setAuthForm({ name: '', email, password: '', googleEmail: '' });
      persistSession(data.user, data.token, data.freeLessonLimit);
    } catch (error) {
      setAuthMessage(error.message);
    }
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;

    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({ email, password })
      });
      setAuthForm({ name: '', email: '', password: '', googleEmail: '' });
      persistSession(data.user, data.token, data.freeLessonLimit);
    } catch (error) {
      setAuthMessage(error.message);
    }
  };

  const handleGoogleLogin = async () => {
    const email = (authForm.googleEmail || authForm.email || 'google.user@gmail.com').trim().toLowerCase();
    const name = email.split('@')[0].replace(/[._-]+/g, ' ').replace(/\b\w/g, char => char.toUpperCase()) || 'Google User';

    try {
      const data = await apiRequest('/auth/google', {
        method: 'POST',
        body: JSON.stringify({ email, name })
      });
      setAuthForm({ name: '', email: '', password: '', googleEmail: '' });
      persistSession(data.user, data.token, data.freeLessonLimit);
    } catch (error) {
      setAuthMessage(error.message);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem(AUTH_SESSION_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
    setCurrentUser(null);
    setAdminUsers([]);
  };

  const loadAdminUsers = async () => {
    try {
      const data = await apiRequest('/admin/users');
      setAdminUsers(data.users || []);
      setAdminMessage('');
    } catch (error) {
      setAdminMessage(error.message);
    }
  };

  const updateUserMembership = async (userId, membership) => {
    try {
      await apiRequest(`/admin/users/${userId}/membership`, {
        method: 'PATCH',
        body: JSON.stringify({ membership })
      });
      setAdminMessage('Da cap nhat quyen thanh vien.');
      loadAdminUsers();
    } catch (error) {
      setAdminMessage(error.message);
    }
  };

  const checkExercise = (type, lessonId) => {
    const lessonIndex = LESSONS_DATA.findIndex(l => l.id === lessonId);
    const lesson = LESSONS_DATA[lessonIndex];
    if (!lesson || !exerciseProgress[lessonId]) return;

    const userAnswer = (exerciseProgress[lessonId][type] || '').trim().toLowerCase();
    const correctAns = lesson.exercises[type].correctAnswer.toLowerCase();
    
    let isCorrect = userAnswer === correctAns;

    setExFeedback(prev => ({
      ...prev,
      [type]: { checked: true, correct: isCorrect }
    }));

    const updatedProg = {
      ...exerciseProgress,
      [lessonId]: {
        ...exerciseProgress[lessonId],
        [type]: exerciseProgress[lessonId][type],
        isCompleted: true
      }
    };
    setExerciseProgress(updatedProg);
    localStorage.setItem('thai_exercise_progress', JSON.stringify(updatedProg));
  };

  const toggleSentencePractice = (sentenceId) => {
    const updated = {
      ...practicedSentences,
      [sentenceId]: !practicedSentences[sentenceId]
    };
    setPracticedSentences(updated);
    localStorage.setItem('thai_practiced_sentences', JSON.stringify(updated));
  };

  const totalLessons = LESSONS_DATA.length;
  const completedCount = completedLessons.length;
  const learningPercentage = Math.round((completedCount / totalLessons) * 100);
  
  const completedExercisesCount = Object.keys(exerciseProgress).filter(key => {
    const ep = exerciseProgress[key];
    return ep && (ep.fillBlank || ep.textQuestion || ep.translation);
  }).length;

  const currentLesson = LESSONS_DATA.find(l => l.id === activeTab);

  return (
    <div className="min-h-screen bg-amber-50/40 text-slate-800 font-sans flex flex-col antialiased">
      
      {/* HEADER WEBSITE */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-amber-100 shadow-xs transition-all">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center space-x-3 cursor-pointer" onClick={() => handleTabChange('Home')}>
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-amber-500 to-red-500 flex items-center justify-center text-white shadow-md shadow-amber-500/20">
              <span className="font-extrabold text-lg tracking-wider">ไทย</span>
            </div>
            <div>
              <h1 className="font-extrabold text-base sm:text-lg tracking-tight bg-gradient-to-r from-amber-700 to-red-600 bg-clip-text text-transparent">
                THÁI DỄ HỌC
              </h1>
              <p className="text-xs text-amber-600 font-medium tracking-wide">Đồng hành cùng bạn học tiếng Thái</p>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-2 bg-amber-50 px-3 py-1.5 rounded-full border border-amber-100">
              <Award className="w-4 h-4 text-amber-600" />
              <span className="text-xs font-semibold text-amber-800">Tiến trình: {learningPercentage}%</span>
              <div className="w-20 bg-slate-200 h-2 rounded-full overflow-hidden">
                <div className="bg-gradient-to-r from-amber-500 to-red-500 h-full transition-all duration-500" style={{ width: `${learningPercentage}%` }}></div>
              </div>
            </div>

            {currentUser ? (
              <div className="hidden sm:flex items-center gap-2">
                <div className="px-3 py-1.5 rounded-full bg-slate-50 border border-slate-200 text-xs font-semibold text-slate-700 flex items-center gap-2 max-w-52">
                  <User className="w-4 h-4 text-amber-600 shrink-0" />
                  <span className="truncate">{currentUser.name}</span>
                  <span className={`shrink-0 px-1.5 py-0.5 rounded-full text-[10px] font-black ${userHasFullAccess ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'}`}>
                    {userHasFullAccess ? 'VIP' : 'FREE'}
                  </span>
                </div>
                <button
                  onClick={handleLogout}
                  className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors"
                  title="Dang xuat"
                  aria-label="Dang xuat"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <button
                  onClick={() => openAuthModal('login')}
                  className="px-3 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <LogIn className="w-4 h-4" /> Dang nhap
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-colors flex items-center gap-1.5"
                >
                  <UserPlus className="w-4 h-4" /> Dang ky
                </button>
              </div>
            )}

            <button 
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors"
              aria-label="Menu"
            >
              {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </header>

      {/* HERO BANNER TRANG CHỦ */}
      {activeTab === 'Home' && (
        <div className="relative overflow-hidden bg-gradient-to-b from-amber-100 via-orange-50/50 to-transparent py-10 md:py-16">
          <div className="absolute top-0 right-0 w-96 h-96 bg-amber-200/20 rounded-full blur-3xl -z-10 transform translate-x-20 -translate-y-20"></div>
          
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative animate-fadeIn">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-amber-100 text-amber-800 mb-4 animate-pulse">
              <Sparkles className="w-3.5 h-3.5 text-amber-600" />
              Đã số hóa thành công Bài B.6: กิจวัตรประจำวัน (Hoạt động hàng ngày)
            </span>
            <h2 className="text-3.5xl sm:text-5xl font-black text-slate-900 leading-tight tracking-tight mb-4">
              Học đàm thoại tiếng Thái <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-600 via-orange-600 to-red-600">
                Thức dậy • Làm việc • Nghỉ ngơi
              </span>
            </h2>
            <p className="max-w-xl mx-auto text-sm sm:text-base text-slate-600 mb-8 leading-relaxed">
              Trang web hỗ trợ làm bài tập chấm điểm, luyện phát âm AI tự động và lưu tiến trình học bám sát theo danh mục giáo trình sách thực tế của bạn.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <button 
                onClick={() => handleTabChange('B1')}
                className="px-6 py-3 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-xl font-bold shadow-lg shadow-orange-500/20 hover:shadow-xl hover:shadow-orange-500/30 transform hover:-translate-y-0.5 transition-all text-sm"
              >
                Vào học Bài 1
              </button>
              <button 
                onClick={() => handleTabChange('B6')}
                className="px-6 py-3 bg-rose-500 hover:bg-rose-600 text-white rounded-xl font-bold shadow-lg transition-all text-sm"
              >
                Học bài Hoạt động mới (Bài B.6)
              </button>
            </div>
          </div>
        </div>
      )}

      {/* BỐ CỤC CHÍNH */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8 flex gap-8 relative">
        
        {/* NỘI DUNG CHÍNH (LEFT PANEL) */}
        <div className="flex-1 min-w-0">
          
          {/* TRANG CHỦ HOME */}
          {activeTab === 'Home' && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* DASHBOARD TIẾN ĐỘ */}
              <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100/70">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                      <Compass className="w-5 h-5 text-amber-600" /> Bảng điều khiển học tập cá nhân
                    </h3>
                    <p className="text-xs text-slate-500 mt-1">Dữ liệu lưu trữ tự động trên thiết bị của bạn</p>
                  </div>
                  <button 
                    onClick={() => {
                      if(window.confirm("Bạn muốn xóa tiến độ đã học và thiết lập lại từ đầu chứ?")) {
                        localStorage.removeItem('thai_completed_lessons');
                        localStorage.removeItem('thai_exercise_progress');
                        localStorage.removeItem('thai_practiced_sentences');
                        setCompletedLessons([]);
                        setExerciseProgress({
                          B1: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B2: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B3: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B4: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B5: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B6: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false },
                          B7: { fillBlank: '', textQuestion: '', translation: '', isCompleted: false }
                        });
                        setPracticedSentences({});
                        window.location.reload();
                      }
                    }}
                    className="text-xs font-semibold text-red-500 hover:text-red-600 hover:underline px-3 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 transition-all"
                  >
                    Reset tiến trình học
                  </button>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
                    <div className="p-2.5 bg-amber-500/10 text-amber-700 rounded-lg">
                      <BookOpen className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Tổng số bài học</p>
                      <p className="text-xl font-black text-slate-900">{totalLessons}</p>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
                    <div className="p-2.5 bg-green-500/10 text-green-700 rounded-lg">
                      <CheckCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Số bài đã xong</p>
                      <p className="text-xl font-black text-slate-900">{completedCount} <span className="text-xs text-slate-400 font-normal">/ {totalLessons}</span></p>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
                    <div className="p-2.5 bg-blue-500/10 text-blue-700 rounded-lg">
                      <BookOpenCheck className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Luyện tập hoàn thành</p>
                      <p className="text-xl font-black text-slate-900">{completedExercisesCount} <span className="text-xs text-slate-400 font-normal">/ 7</span></p>
                    </div>
                  </div>

                  <div className="bg-amber-50/50 p-4 rounded-xl border border-amber-100 flex items-center gap-3">
                    <div className="p-2.5 bg-orange-500/10 text-orange-700 rounded-lg">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-slate-500 font-bold">Tiến độ tổng thể</p>
                      <p className="text-xl font-black text-slate-900">{learningPercentage}%</p>
                    </div>
                  </div>
                </div>
              </section>

              {/* DANH SÁCH BÀI HỌC CHUẨN SÁCH */}
              {currentUser?.role === 'admin' && (
                <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 space-y-4">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-black text-slate-900">Quan ly user va phan quyen</h3>
                      <p className="text-xs text-slate-500 mt-1">Tai khoan Free xem 3 bai dau. Tai khoan VIP xem toan bo bai hoc.</p>
                    </div>
                    <button onClick={loadAdminUsers} className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-black">
                      Tai danh sach user
                    </button>
                  </div>

                  {adminMessage && (
                    <div className="rounded-xl bg-slate-50 border border-slate-100 px-4 py-3 text-xs font-bold text-slate-700">
                      {adminMessage}
                    </div>
                  )}

                  {adminUsers.length > 0 && (
                    <div className="overflow-x-auto rounded-xl border border-slate-100">
                      <table className="w-full text-left text-xs">
                        <thead className="bg-slate-50 text-slate-500 uppercase tracking-wider">
                          <tr>
                            <th className="px-4 py-3">User</th>
                            <th className="px-4 py-3">Email</th>
                            <th className="px-4 py-3">Role</th>
                            <th className="px-4 py-3">Membership</th>
                            <th className="px-4 py-3">Thao tac</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-100">
                          {adminUsers.map(user => (
                            <tr key={user.id} className="bg-white">
                              <td className="px-4 py-3 font-bold text-slate-800">{user.name}</td>
                              <td className="px-4 py-3 text-slate-600">{user.email}</td>
                              <td className="px-4 py-3">
                                <span className="px-2 py-1 rounded-lg bg-slate-100 text-slate-700 font-bold">{user.role}</span>
                              </td>
                              <td className="px-4 py-3">
                                <span className={`px-2 py-1 rounded-lg font-bold ${user.membership === 'vip' ? 'bg-amber-100 text-amber-800' : 'bg-slate-100 text-slate-700'}`}>
                                  {user.membership.toUpperCase()}
                                </span>
                              </td>
                              <td className="px-4 py-3">
                                <div className="flex gap-2">
                                  <button onClick={() => updateUserMembership(user.id, 'free')} className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold">
                                    Free
                                  </button>
                                  <button onClick={() => updateUserMembership(user.id, 'vip')} className="px-3 py-1.5 rounded-lg bg-amber-500 hover:bg-amber-600 text-white font-bold">
                                    VIP
                                  </button>
                                </div>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              )}

              <section className="space-y-4">
                <h3 className="text-xl font-black text-slate-900">
                  Lộ trình chi tiết cập nhật từ Sách giáo khoa
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {LESSONS_DATA.map((lesson, idx) => {
                    const isDone = completedLessons.includes(lesson.id);
                    const isHasData = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'].includes(lesson.id);
                    const locked = isLessonLocked(lesson.id);
                    return (
                      <div 
                        key={lesson.id}
                        className={`group relative rounded-2xl border p-5 transition-all flex flex-col justify-between ${
                          isHasData 
                            ? 'bg-white border-amber-200 shadow-xs hover:shadow-md hover:border-amber-400' 
                            : 'bg-white/50 border-slate-100 text-slate-400'
                        }`}
                      >
                        <div>
                          <div className="flex justify-between items-start mb-2">
                            <span className="px-2.5 py-1 rounded-md text-xs font-bold bg-amber-50 text-amber-700">
                              {lesson.id === "B16" ? "PHỤ LỤC" : `BÀI ${idx + 1}`}
                            </span>
                            {isDone && (
                              <span className="flex items-center gap-1 text-[11px] font-bold text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                                <CheckCircle className="w-3.5 h-3.5" /> Đã hoàn thành
                              </span>
                            )}
                            {locked && !isDone && (
                              <span className="flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full">
                                <Lock className="w-3.5 h-3.5" /> VIP
                              </span>
                            )}
                          </div>
                          
                          <h4 className={`text-base font-extrabold ${isHasData ? 'text-slate-900 group-hover:text-amber-600' : 'text-slate-400'} transition-colors`}>
                            {lesson.title}
                          </h4>
                          <p className="text-xs text-slate-500 mt-2 line-clamp-2 leading-relaxed">
                            {lesson.description || "Nội dung bài học đàm thoại và làm bài tập thực tế bám sát theo giáo trình sách gốc của bạn."}
                          </p>
                        </div>

                        <div className="mt-5 pt-4 border-t border-slate-100 flex items-center justify-between">
                          <span className="text-[11px] text-slate-400 font-medium italic">
                            {isHasData ? "✓ Có bài giảng chi tiết & Bài tập tự luận" : "Đang chờ số hóa dữ liệu"}
                          </span>
                          <button
                            onClick={() => handleTabChange(lesson.id)}
                            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 transition-all ${
                              isHasData 
                                ? 'bg-amber-500 text-white hover:bg-amber-600' 
                                : 'bg-slate-100 text-slate-400 cursor-not-allowed'
                            }`}
                          >
                            {isHasData ? "Vào học" : "Xem khung"} <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* ỦNG HỘ DỰ ÁN */}
              <section className="bg-gradient-to-r from-red-500 to-amber-500 rounded-2xl p-6 text-white shadow-lg shadow-amber-500/10">
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="flex-1 space-y-3">
                    <span className="px-2.5 py-1 bg-white/20 text-white text-xs font-bold rounded-full uppercase tracking-wider inline-flex items-center gap-1.5">
                      <Heart className="w-3 h-3 text-red-200 fill-red-200 animate-pulse" /> Đồng hành cùng đội ngũ dịch giả
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black">Ủng Hộ Thái Dễ Học</h3>
                    <p className="text-xs sm:text-sm text-amber-50/90 leading-relaxed">
                      Ủng hộ của các bạn học viên giúp chúng tôi có thêm động lực hoàn thiện tất cả bài học tiếp theo trên giáo án và liên tục cập nhật thêm file đàm thoại chuẩn.
                    </p>
                    <div className="p-3.5 bg-black/15 rounded-xl text-xs space-y-1 inline-block border border-white/10 font-mono">
                      <div><strong className="text-amber-200">Ngân hàng:</strong> MB Bank</div>
                      <div><strong className="text-amber-200">Số tài khoản:</strong> 123456789999</div>
                      <div><strong className="text-amber-200">Chủ tài khoản:</strong> NGUYEN HOANG NAM</div>
                      <div><strong className="text-amber-200">Nội dung chuyển khoản:</strong> THAIDEHOC</div>
                    </div>
                  </div>
                  <div className="flex-shrink-0 bg-white p-3.5 rounded-xl shadow-lg flex flex-col items-center text-slate-800">
                    <div className="w-36 h-36 bg-slate-50 rounded-lg flex flex-col items-center justify-center p-2 border-2 border-dashed border-amber-300">
                      <div className="grid grid-cols-3 gap-1.5 w-full h-full opacity-90">
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-amber-600 rounded"></div>
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-amber-600 rounded"></div>
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-slate-900 rounded"></div>
                        <div className="bg-amber-600 rounded"></div>
                      </div>
                      <span className="text-[10px] text-slate-800 font-bold mt-2">QUÉT QR PAY</span>
                    </div>
                  </div>
                </div>
              </section>

            </div>
          )}

          {/* TRANG BÀI HỌC CHI TIẾT (B1 ĐẾN B6) */}
          {activeTab !== 'Home' && currentLesson && (
            <div className="space-y-8 animate-fadeIn">
              
              {/* TIÊU ĐỀ BÀI HỌC */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <div className="flex items-center gap-2 mb-1.5">
                    <span className="px-2.5 py-0.5 rounded bg-amber-100 text-amber-800 text-xs font-bold">
                      Bài {currentLesson.id}
                    </span>
                    <span className="text-xs text-slate-400">Giáo trình đàm thoại chuẩn</span>
                  </div>
                  <h2 className="text-2xl font-black text-slate-900">{currentLesson.title}</h2>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1">{currentLesson.description}</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <button 
                    onClick={() => toggleLessonComplete(currentLesson.id)}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all ${
                      completedLessons.includes(currentLesson.id)
                        ? 'bg-green-100 text-green-800 border border-green-200'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200 border border-slate-200'
                    }`}
                  >
                    <CheckCircle className={`w-4 h-4 ${completedLessons.includes(currentLesson.id) ? 'text-green-600' : 'text-slate-400'}`} />
                    {completedLessons.includes(currentLesson.id) ? "Đã học xong" : "Đánh dấu hoàn thành"}
                  </button>
                  <button 
                    onClick={() => handleTabChange('Home')}
                    className="px-4 py-2 bg-amber-50 text-amber-800 hover:bg-amber-100 rounded-xl text-xs font-bold transition-all border border-amber-100"
                  >
                    Về Trang Chủ
                  </button>
                </div>
              </div>

              {/* SKELETON CHỜ BIÊN SOẠN BÀI 7 - 16 */}
              {currentLesson.id === "B3" && (
                <div className="space-y-8 animate-fadeIn">
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Grid className="w-5 h-5 text-amber-600" /> Bảng số Thái cơ bản 0-10
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Bấm loa để nghe từng số.</p>
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                      {currentLesson.thaiNumbers?.map((n) => (
                        <div key={n.arab} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4 text-center">
                          <div className="text-xs font-black text-amber-700">Số {n.arab}</div>
                          <div className="text-3xl font-black text-slate-900 mt-1">{n.thai}</div>
                          <div className="text-lg font-black text-amber-800 mt-1">{n.read}</div>
                          <div className="text-xs text-slate-500 italic">[{n.trans}] - {n.meaning}</div>
                          <button onClick={() => speakThai(n.read)} className="mt-3 w-full py-1.5 rounded-lg bg-white hover:bg-amber-100 text-amber-700 text-xs font-bold border border-amber-100 flex items-center justify-center gap-1">
                            <Volume2 className="w-3.5 h-3.5" /> Nghe
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <BookOpenCheck className="w-5 h-5 text-amber-600" /> Cách đọc số 11-1,000,000
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                      {currentLesson.numberReadings?.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4 flex items-start justify-between gap-3">
                          <div>
                            <div className="text-xs font-black text-amber-700">{item.number}</div>
                            <div className="text-lg font-black text-slate-900">{item.thai}</div>
                            <div className="text-xs text-slate-500 italic">[{item.transliteration}] - {item.meaning}</div>
                          </div>
                          <button onClick={() => speakThai(item.thai)} className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-100">
                            <Volume2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-3">
                      {currentLesson.numberRules?.map((item, idx) => (
                        <div key={idx} className="rounded-xl bg-amber-50/30 border border-amber-100 p-4">
                          <div className="text-sm font-black text-slate-900">{idx + 1}. {item.rule}</div>
                          <div className="text-xs font-semibold text-amber-800 mt-1">{item.example}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <PenTool className="w-5 h-5 text-amber-600" /> Luyện đọc số và hỏi đáp
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Đọc các số sau</h4>
                        <div className="space-y-3">
                          {currentLesson.readingPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4 flex items-center justify-between gap-3">
                              <div>
                                <div className="text-sm font-black text-slate-600">{item.number}</div>
                                <div className="text-lg font-black text-slate-900">{item.thai}</div>
                              </div>
                              <button onClick={() => speakThai(item.thai)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center gap-1">
                                <Volume2 className="w-3.5 h-3.5" /> Nghe
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Trả lời câu hỏi</h4>
                        <div className="space-y-3">
                          {currentLesson.askAnswerPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-base font-black text-slate-900">{idx + 1}. {item.question}</p>
                                  <p className="text-xs text-slate-500">{item.meaning}</p>
                                </div>
                                <button onClick={() => speakThai(item.question)} className="p-1.5 rounded-lg bg-white border border-slate-100 text-amber-700">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Check className="w-5 h-5 text-amber-600" /> Cấu trúc giao tiếp trọng tâm
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {currentLesson.grammarFocus?.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                          <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                          <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                          <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                            <p>{item.male}</p>
                            <p>{item.female}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {false && currentLesson.id === "B2" && (
                <div className="space-y-8 animate-fadeIn">
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <BookOpenCheck className="w-5 h-5 text-amber-600" /> Luyện tập theo giáo trình {currentLesson.id}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Ghép hỏi đáp, đặt câu và phân biệt câu đúng/sai trong ngữ cảnh lớp học.</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyện tập hỏi và trả lời</h4>
                        <div className="space-y-3">
                          {currentLesson.askAnswerPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                                <div>
                                  <p className="text-base font-black text-slate-900">{idx + 1}. {item.question}</p>
                                  <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                </div>
                                <button onClick={() => speakThai(item.question)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center gap-1">
                                  <Volume2 className="w-3.5 h-3.5" /> Nghe câu hỏi
                                </button>
                              </div>
                              <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Đặt câu với từ gợi ý</h4>
                          <div className="space-y-3">
                            {currentLesson.sentencePractice?.map((item, idx) => (
                              <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4 flex items-start justify-between gap-3">
                                <div>
                                  <span className="text-[11px] font-black text-amber-700 uppercase">Từ: {item.word}</span>
                                  <p className="text-base font-black text-slate-900 mt-1">{item.sentence}</p>
                                </div>
                                <button onClick={() => speakThai(item.sentence)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>

                        {currentLesson.correctnessPractice && (
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Nghe và chọn câu đúng hơn</h4>
                          <div className="space-y-3">
                            {currentLesson.correctnessPractice?.map((item, idx) => (
                              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                                <div className="grid grid-cols-1 gap-2">
                                  {[item.a, item.b].map((sentence) => (
                                    <div key={sentence} className={`rounded-lg border px-3 py-2 text-sm font-bold flex items-center justify-between gap-2 ${sentence === item.correct ? 'bg-green-50 border-green-200 text-green-800' : 'bg-white border-slate-100 text-slate-600'}`}>
                                      <span>{sentence}</span>
                                      <button onClick={() => speakThai(sentence)} className="p-1 rounded bg-white/80 border border-slate-100">
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                                <p className="text-xs text-slate-500 mt-2">{item.note}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                        )}
                      </div>
                    </div>
                  </section>

                  {currentLesson.notes && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                      <div className="mb-4 border-b border-slate-100 pb-3">
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <Info className="w-5 h-5 text-amber-600" /> Ghi chú dùng từ
                        </h3>
                      </div>
                      <div className="space-y-2">
                        {currentLesson.notes.map((note, idx) => (
                          <div key={idx} className="rounded-xl bg-amber-50/40 border border-amber-100 px-4 py-3 text-sm font-semibold text-slate-700">
                            {note}
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  {currentLesson.readingPractice && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                      <div className="mb-5 border-b border-slate-100 pb-3">
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <BookOpen className="w-5 h-5 text-amber-600" /> Luyện nói về gia đình mình
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Đọc mẫu, nghe phát âm và dựa vào cấu trúc để tự giới thiệu gia đình.</p>
                      </div>
                      <div className="space-y-4">
                        {currentLesson.readingPractice.map((item, idx) => (
                          <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4">
                            <div className="flex items-center justify-between gap-3 mb-3">
                              <h4 className="text-sm font-black text-amber-700">{item.title}</h4>
                              <button onClick={() => speakThai(item.thai)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center gap-1">
                                <Volume2 className="w-3.5 h-3.5" /> Nghe đoạn
                              </button>
                            </div>
                            <p className="text-lg font-bold text-slate-900 leading-relaxed">{item.thai}</p>
                            <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                              <strong>Dịch nghĩa:</strong> {item.meaning}
                            </div>
                          </div>
                        ))}
                      </div>
                    </section>
                  )}

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Check className="w-5 h-5 text-amber-600" /> Cấu trúc giao tiếp trọng tâm
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {currentLesson.grammarFocus?.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                          <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                          <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                          <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                            <p>Nam: {item.male}</p>
                            <p>Nữ: {item.female}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {false && currentLesson.id === "B4" && (
                <div className="space-y-8 animate-fadeIn">
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-4 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-amber-600" /> Bảng tra nhanh cách nói giờ
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Nhấn loa để nghe phát âm tiếng Thái từng mẫu giờ.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                      {currentLesson.timeChart?.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4 flex items-center justify-between gap-3">
                          <div>
                            <div className="text-[11px] font-black uppercase tracking-widest text-amber-700">{item.period} - {item.time}</div>
                            <div className="text-xl font-black text-slate-900 mt-1">{item.thai}</div>
                            <div className="text-xs text-slate-500 italic">[{item.trans}]</div>
                          </div>
                          <button onClick={() => speakThai(item.thai)} className="p-2 rounded-lg bg-white hover:bg-amber-100 text-amber-700 border border-amber-100" aria-label="Nghe giờ">
                            <Volume2 className="w-4 h-4" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <PenTool className="w-5 h-5 text-amber-600" /> Bài luyện tập theo giáo trình
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Bao gồm dịch câu, trả lời câu hỏi và đặt câu hỏi từ câu trả lời.</p>
                    </div>

                    <div className="space-y-6">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyện tập dịch câu</h4>
                        <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 overflow-hidden">
                          {currentLesson.translationPractice?.map((item, idx) => (
                            <div key={idx} className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_auto] gap-3 p-4 items-center hover:bg-amber-50/20">
                              <div className="text-sm font-semibold text-slate-700">{idx + 1}. {item.vietnamese}</div>
                              <div>
                                <div className="text-lg font-black text-slate-900">{item.thai}</div>
                                <div className="text-xs text-slate-500 italic">[{item.transliteration}]</div>
                              </div>
                              <button onClick={() => speakThai(item.thai)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center gap-1">
                                <Volume2 className="w-3.5 h-3.5" /> Nghe
                              </button>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                        <div>
                          <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Trả lời câu hỏi</h4>
                          <div className="space-y-3">
                            {currentLesson.questionAnswerPractice?.map((item, idx) => (
                              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                                <div className="flex items-start justify-between gap-3">
                                  <div>
                                    <p className="text-base font-black text-slate-900">{item.question}</p>
                                    <p className="text-xs text-slate-500 italic">[{item.transliteration}] - {item.meaning}</p>
                                  </div>
                                  <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-white border border-slate-200 text-amber-700">
                                    <Volume2 className="w-3.5 h-3.5" />
                                  </button>
                                </div>
                                <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                              </div>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Đặt câu hỏi cho câu trả lời</h4>
                          <div className="space-y-3">
                            {currentLesson.questionPromptPractice?.map((item, idx) => (
                              <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                                <p className="text-base font-black text-slate-900">{item.answer}</p>
                                <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-amber-800">Gợi ý hỏi: {item.prompt}</div>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <Check className="w-5 h-5 text-amber-600" /> Quiz nhanh Bài 4
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Chọn đáp án đúng rồi bấm chấm điểm.</p>
                      </div>
                      {b4QuizSubmitted && (
                        <span className="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 border border-green-100 text-xs font-black">
                          Đúng {currentLesson.quiz?.filter((q, idx) => b4QuizAnswers[idx] === q.answer).length || 0}/{currentLesson.quiz?.length || 0}
                        </span>
                      )}
                    </div>

                    <div className="space-y-4">
                      {currentLesson.quiz?.map((q, idx) => (
                        <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4">
                          <p className="text-sm font-black text-slate-900 mb-3">{idx + 1}. {q.question}</p>
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                            {q.options.map((option) => {
                              const selected = b4QuizAnswers[idx] === option;
                              const checked = b4QuizSubmitted;
                              const correct = option === q.answer;
                              return (
                                <button
                                  key={option}
                                  onClick={() => {
                                    setB4QuizSubmitted(false);
                                    setB4QuizAnswers(prev => ({ ...prev, [idx]: option }));
                                  }}
                                  className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all ${
                                    checked && correct
                                      ? 'bg-green-50 border-green-300 text-green-700'
                                      : checked && selected && !correct
                                        ? 'bg-red-50 border-red-300 text-red-700'
                                        : selected
                                          ? 'bg-amber-100 border-amber-300 text-amber-800'
                                          : 'bg-white border-slate-200 text-slate-700 hover:border-amber-200'
                                  }`}
                                >
                                  {option}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    <button onClick={() => setB4QuizSubmitted(true)} className="mt-5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-black">
                      Chấm điểm quiz
                    </button>
                  </section>
                </div>
              )}

              {false && currentLesson.id === "B5" && (
                <div className="space-y-8 animate-fadeIn">
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-4 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <Calendar className="w-5 h-5 text-amber-600" /> Bang 12 thang trong nam
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Bang tra cuu ten thang, viet tat, phat am va so ngay.</p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                      {currentLesson.monthsOfYear?.map((m) => (
                        <div key={m.num} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4 hover:border-amber-300 transition-colors">
                          <div className="flex items-start justify-between gap-3">
                            <div>
                              <span className="text-[10px] font-black uppercase tracking-widest text-amber-700">{m.meaning} - {m.days} ngay</span>
                              <div className="text-xl font-black text-slate-900 mt-1">{m.thai}</div>
                              <div className="text-xs text-slate-500 italic">[{m.trans}]</div>
                            </div>
                            <span className="px-2 py-1 rounded-lg bg-white border border-amber-100 text-xs font-black text-amber-800">{m.short}</span>
                          </div>
                          <button onClick={() => speakThai(m.thai)} className="mt-3 w-full py-1.5 rounded-lg bg-white hover:bg-amber-100 text-amber-700 text-xs font-bold border border-amber-100 flex items-center justify-center gap-1">
                            <Volume2 className="w-3.5 h-3.5" /> Nghe phat am
                          </button>
                        </div>
                      ))}
                    </div>

                    <div className="mt-4 rounded-xl bg-slate-50 border border-slate-100 p-4 text-xs font-semibold text-slate-600 leading-relaxed">
                      Ghi chu nhanh: cac thang ket thuc bang "-khom" thuong co 31 ngay; cac thang ket thuc bang "-yon" thuong co 30 ngay; thang 2 la "kum-phaa-phan".
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <PenTool className="w-5 h-5 text-amber-600" /> Luyen tap hoi dap theo giao trinh
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Tap hoi ngay thang, ngay sinh, lich hoc, ngay nghi va dat cau hoi tu cau tra loi.</p>
                    </div>

                    <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Hoi va tra loi</h4>
                        <div className="space-y-3">
                          {currentLesson.askAnswerPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-base font-black text-slate-900">{item.question}</p>
                                  <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                </div>
                                <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-white border border-slate-200 text-amber-700" aria-label="Nghe cau hoi">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Dat cau hoi</h4>
                        <div className="space-y-3">
                          {currentLesson.questionPromptPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                              <p className="text-base font-black text-slate-900">{item.answer}</p>
                              <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-amber-800">Goi y hoi: {item.prompt}</div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div>
                        <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen cap cau</h4>
                        <div className="space-y-3">
                          {currentLesson.pairPractice?.map((item, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/40 p-4">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <p className="text-sm font-black text-slate-900">{idx + 1}. {item.question}</p>
                                  <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                </div>
                                <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-white border border-slate-200 text-amber-700" aria-label="Nghe cau hoi">
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                              <div className="mt-3 rounded-lg bg-white border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </section>

                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-5 border-b border-slate-100 pb-3">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <BookOpenCheck className="w-5 h-5 text-amber-600" /> Cau truc giao tiep trong tam
                      </h3>
                    </div>
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                      {currentLesson.grammarFocus?.map((item, idx) => (
                        <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                          <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                          <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                          <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                            <p>Nam: {item.male}</p>
                            <p>Nu: {item.female}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              )}

              {currentLesson.vocabularies.length === 0 ? (
                <div className="bg-white rounded-2xl p-10 text-center border border-dashed border-amber-200">
                  <div className="w-16 h-16 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-4 text-amber-600 animate-pulse">
                    <BookOpen className="w-8 h-8" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-800">Tài liệu học tập đang được hoàn thiện!</h3>
                  <p className="text-sm text-slate-500 max-w-md mx-auto mt-2 leading-relaxed">
                    Hệ thống menu của bài <strong className="text-amber-700">"{currentLesson.title}"</strong> đã được thiết lập sẵn sàng. Ban giáo vụ đang số hóa nội dung từ vựng đàm thoại và file thu âm chuẩn cho bài này.
                  </p>
                  <button 
                    onClick={() => handleTabChange('B6')}
                    className="mt-6 px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white rounded-xl text-sm font-bold transition-all shadow-md"
                  >
                    Vào học bài Hoạt động hàng ngày (Bài B.6)
                  </button>
                </div>
              ) : (
                // NỘI DUNG THỰC TẾ CHI TIẾT CỦA BÀI HỌC
                <div className="space-y-10">

                  {/* THÊM BẢNG THỨ & THÁNG CỦA BÀI 5: วัน เดือน ปี (Ngày tháng năm) */}
                  {false && currentLesson.id === "B5" && (
                    <div className="space-y-8 animate-fadeIn">
                      
                      {/* Bảng 7 Thứ trong tuần */}
                      <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                        <div className="mb-4 border-b border-slate-100 pb-3">
                          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                            <Calendar className="w-5 h-5 text-amber-600" /> Bảng 7 Thứ Trong Tuần (สัปดาห์หนึ่งมี 7 วัน)
                          </h3>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                          {currentLesson.weekDays?.map((d, dIdx) => (
                            <div key={dIdx} className="bg-amber-50/15 p-3 rounded-xl border border-amber-100/60 text-center space-y-1 hover:border-amber-400 transition-colors">
                              <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-full">Thứ {d.num === 1 ? 'CN' : d.num}</span>
                              <div className="text-base font-extrabold text-slate-900 pt-1.5">{d.thai}</div>
                              <p className="text-[10px] text-slate-400 italic">[{d.trans}]</p>
                              <p className="text-xs font-bold text-slate-700">{d.meaning}</p>
                              <button 
                                onClick={() => speakThai(d.thai)}
                                className="w-full mt-2 py-0.5 bg-white hover:bg-amber-100 text-amber-700 text-[10px] font-bold border border-amber-200 rounded-lg transition-colors flex items-center justify-center gap-0.5"
                              >
                                <Volume2 className="w-3 h-3" /> Nghe
                              </button>
                            </div>
                          ))}
                        </div>
                      </section>
                    </div>
                  )}

                  {/* I. TỪ VỰNG CƠ BẢN (20 TỪ) */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="flex items-center justify-between mb-6 border-b border-slate-100 pb-4">
                      <div>
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <span className="text-amber-500">I.</span> Từ vựng giao tiếp cơ bản (20 từ)
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Nhấp vào loa phát âm để rèn luyện kỹ năng nghe nói</p>
                      </div>
                      <span className="px-3 py-1 bg-amber-50 text-amber-800 rounded-lg text-xs font-bold">Mục từ vựng</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {currentLesson.vocabularies.map((v, i) => (
                        <div key={i} className="flex items-center justify-between p-3.5 rounded-xl border border-slate-100 hover:border-amber-200 bg-slate-50/30 hover:bg-white transition-all">
                          <div className="space-y-1">
                            <div className="flex items-baseline gap-2">
                              {/* Chữ tiếng Thái cực lớn dễ nhìn */}
                              <span className="text-xl font-bold text-amber-800 tracking-wide">{v.thai}</span>
                              {v.transliteration && <span className="text-xs text-slate-400 italic">[{v.transliteration}]</span>}
                            </div>
                            <p className="text-xs font-semibold text-slate-600 uppercase tracking-wide">{v.meaning}</p>
                            {v.note && <p className="text-[11px] text-slate-400">{v.note}</p>}
                          </div>
                          
                          <button 
                            onClick={() => speakThai(v.thai)}
                            className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 transition-colors flex items-center gap-1 text-[11px] font-semibold"
                          >
                            <Volume2 className="w-4 h-4" /> Phát âm
                          </button>
                        </div>
                      ))}
                    </div>
                  </section>

                  {/* II. HỘI THOẠI MẪU */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-6 border-b border-slate-100 pb-4">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <span className="text-amber-500">II.</span> Hội thoại đàm thoại mẫu thực tế
                      </h3>
                      {currentLesson.conversation.situation && (
                        <div className="mt-3 bg-amber-50/40 border border-amber-100 p-3 rounded-lg text-xs text-slate-600 leading-relaxed italic">
                          <strong>Tình huống:</strong> {currentLesson.conversation.situation}
                        </div>
                      )}
                    </div>

                    <div className="space-y-4">
                      {currentLesson.conversation.dialogues.map((d, idx) => {
                        const isA = idx % 2 === 0;
                        return (
                          <div key={idx} className={`flex flex-col ${isA ? 'items-start' : 'items-end'}`}>
                            <div className={`max-w-[85%] rounded-2xl p-4 shadow-xs border ${
                              isA 
                                ? 'bg-amber-50/40 border-amber-100 rounded-tl-none' 
                                : 'bg-rose-50/40 border-rose-100 rounded-tr-none'
                            }`}>
                              <span className={`text-[10px] font-bold uppercase tracking-wider block mb-1 ${isA ? 'text-amber-700' : 'text-rose-700'}`}>
                                {d.speaker}
                              </span>
                              
                              <p className="text-lg font-extrabold text-slate-900 tracking-wide mb-1">
                                {d.text}
                              </p>
                              
                              {d.transliteration && <p className="text-xs text-slate-400 italic mb-2">[{d.transliteration}]</p>}
                              
                              <div className="pt-2 border-t border-slate-100/80 flex justify-between items-center gap-4">
                                <span className="text-xs font-semibold text-slate-600">{d.meaning}</span>
                                <button 
                                  onClick={() => speakThai(d.text)}
                                  className="p-1 rounded bg-white hover:bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-700 transition-colors flex items-center gap-1 text-[10px]"
                                >
                                  <Volume2 className="w-3 h-3" /> Phát âm
                                </button>
                              </div>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* III. LUYỆN TẬP PHẢN XẠ (ĐỘNG CHO TỪNG BÀI) */}
                  {exerciseProgress[currentLesson.id] && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                      <div className="mb-6 border-b border-slate-100 pb-4">
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <span className="text-amber-500">III.</span> Luyện tập thực hành phản xạ trực quan
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Nhập câu trả lời bằng tiếng Thái và ấn nút kiểm tra đáp án tự động</p>
                      </div>

                      <div className="space-y-6">
                        
                        {/* Luyện tập 1: Điền từ */}
                        <div className="bg-slate-50/50 p-5 rounded-xl border border-slate-100">
                          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-2">Luyện tập 1: Điền vào chỗ trống</span>
                          <p className="text-sm font-semibold text-slate-800 mb-3">{currentLesson.exercises.fillBlank.question}</p>
                          
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder={currentLesson.exercises.fillBlank.placeholder}
                              value={exerciseProgress[currentLesson.id].fillBlank || ''}
                              onChange={(e) => setExerciseProgress({
                                ...exerciseProgress,
                                [currentLesson.id]: { ...exerciseProgress[currentLesson.id], fillBlank: e.target.value }
                              })}
                              className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:border-amber-500 bg-white text-sm"
                            />
                            <button 
                              onClick={() => checkExercise('fillBlank', currentLesson.id)}
                              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all"
                            >
                              Kiểm tra
                            </button>
                          </div>
                          
                          {exFeedback.fillBlank.checked && (
                            <div className={`mt-3 text-xs p-3 rounded-lg font-medium flex items-center gap-2 ${
                              exFeedback.fillBlank.correct 
                                ? 'bg-green-50 text-green-700 border border-green-200' 
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              <span>{exFeedback.fillBlank.correct ? "✓ Đúng rồi! Bạn học rất cẩn thận." : "✗ Chưa chính xác. Xem gợi ý:"}</span>
                              <span className="text-slate-500 italic">({currentLesson.exercises.fillBlank.hint})</span>
                            </div>
                          )}
                        </div>

                        {/* Luyện tập 2: Câu hỏi tự luận ngắn */}
                        <div className="bg-slate-50/50 p-5 rounded-xl border border-slate-100">
                          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-2">Luyện tập 2: Câu hỏi tự luận ngắn</span>
                          <p className="text-sm font-semibold text-slate-800 mb-3">{currentLesson.exercises.textQuestion.question}</p>
                          
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder={currentLesson.exercises.textQuestion.placeholder}
                              value={exerciseProgress[currentLesson.id].textQuestion || ''}
                              onChange={(e) => setExerciseProgress({
                                ...exerciseProgress,
                                [currentLesson.id]: { ...exerciseProgress[currentLesson.id], textQuestion: e.target.value }
                              })}
                              className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:border-amber-500 bg-white text-sm"
                            />
                            <button 
                              onClick={() => checkExercise('textQuestion', currentLesson.id)}
                              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all"
                            >
                              Kiểm tra
                            </button>
                          </div>

                          {exFeedback.textQuestion.checked && (
                            <div className={`mt-3 text-xs p-3 rounded-lg font-medium flex items-center gap-2 ${
                              exFeedback.textQuestion.correct 
                                ? 'bg-green-50 text-green-700 border border-green-200' 
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              <span>{exFeedback.textQuestion.correct ? "✓ Hoàn hảo! Bạn nhớ bài rất xuất sắc." : "✗ Chưa đúng. Gợi ý:"}</span>
                              <span className="text-slate-500 italic">({currentLesson.exercises.textQuestion.hint})</span>
                            </div>
                          )}
                        </div>

                        {/* Luyện tập 3: Dịch câu dịch nghĩa */}
                        <div className="bg-slate-50/50 p-5 rounded-xl border border-slate-100">
                          <span className="text-xs font-bold text-amber-600 uppercase tracking-widest block mb-2">Luyện tập 3: Dịch câu dịch nghĩa</span>
                          <p className="text-sm font-bold text-slate-800 mb-3">{currentLesson.exercises.translation.question}</p>
                          
                          <div className="flex gap-2">
                            <input 
                              type="text"
                              placeholder={currentLesson.exercises.translation.placeholder}
                              value={exerciseProgress[currentLesson.id].translation || ''}
                              onChange={(e) => setExerciseProgress({
                                ...exerciseProgress,
                                [currentLesson.id]: { ...exerciseProgress[currentLesson.id], translation: e.target.value }
                              })}
                              className="flex-1 px-4 py-2 border rounded-xl focus:outline-none focus:border-amber-500 bg-white text-sm"
                            />
                            <button 
                              onClick={() => checkExercise('translation', currentLesson.id)}
                              className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white rounded-xl text-xs font-bold transition-all"
                            >
                              Kiểm tra
                            </button>
                          </div>

                          {exFeedback.translation.checked && (
                            <div className={`mt-3 text-xs p-3 rounded-lg font-medium flex items-center gap-2 ${
                              exFeedback.translation.correct 
                                ? 'bg-green-50 text-green-700 border border-green-200' 
                                : 'bg-red-50 text-red-700 border border-red-200'
                            }`}>
                              <span>{exFeedback.translation.correct ? "✓ Chuẩn luôn! Bạn dịch câu rất chuẩn ngữ pháp Thái." : "✗ Chưa khớp đáp án chính xác. Tham khảo:"}</span>
                              <span className="text-slate-500 italic">({currentLesson.exercises.translation.hint})</span>
                            </div>
                          )}
                        </div>

                        {currentLesson.id === "B2" && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap hoi va tra loi</h4>
                                <div className="space-y-3">
                                  {currentLesson.askAnswerPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-base font-black text-slate-900">{idx + 1}. {item.question}</p>
                                          <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Dat cau voi tu goi y</h4>
                                <div className="space-y-3">
                                  {currentLesson.sentencePractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4 flex items-start justify-between gap-3">
                                      <div>
                                        <span className="text-[11px] font-black text-amber-700 uppercase">Tu: {item.word}</span>
                                        <p className="text-base font-black text-slate-900 mt-1">{item.sentence}</p>
                                      </div>
                                      <button onClick={() => speakThai(item.sentence)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau">
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {currentLesson.correctnessPractice && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Nghe va chon cau dung hon</h4>
                                <div className="grid grid-cols-1 xl:grid-cols-2 gap-3">
                                  {currentLesson.correctnessPractice.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="space-y-2">
                                        {[item.a, item.b].map((sentence) => (
                                          <div key={sentence} className={`rounded-lg border px-3 py-2 text-sm font-bold flex items-center justify-between gap-2 ${sentence === item.correct ? 'bg-green-50 border-green-200 text-green-800' : 'bg-slate-50 border-slate-100 text-slate-600'}`}>
                                            <span>{sentence}</span>
                                            <button onClick={() => speakThai(sentence)} className="p-1 rounded bg-white/80 border border-slate-100" aria-label="Nghe cau">
                                              <Volume2 className="w-3.5 h-3.5" />
                                            </button>
                                          </div>
                                        ))}
                                      </div>
                                      <p className="text-xs text-slate-500 mt-2">{item.note}</p>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {currentLesson.notes && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Ghi chu dung tu</h4>
                                <div className="space-y-2">
                                  {currentLesson.notes.map((note, idx) => (
                                    <div key={idx} className="rounded-xl bg-amber-50/40 border border-amber-100 px-4 py-3 text-sm font-semibold text-slate-700">
                                      {note}
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {currentLesson.grammarFocus && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Cau truc giao tiep trong tam</h4>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                  {currentLesson.grammarFocus.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                                      <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                                      <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                                      <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                                        <p>Nam: {item.male}</p>
                                        <p>Nu: {item.female}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {currentLesson.id === "B4" && (
                          <div className="space-y-6">
                            {currentLesson.timeChart && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Bang tra nhanh cach noi gio</h4>
                                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                  {currentLesson.timeChart.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-amber-100 bg-white p-4 flex items-center justify-between gap-3">
                                      <div>
                                        <div className="text-[11px] font-black uppercase tracking-widest text-amber-700">{item.period} - {item.time}</div>
                                        <div className="text-xl font-black text-slate-900 mt-1">{item.thai}</div>
                                        <div className="text-xs text-slate-500 italic">[{item.trans}]</div>
                                      </div>
                                      <button onClick={() => speakThai(item.thai)} className="p-2 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-100" aria-label="Nghe gio">
                                        <Volume2 className="w-4 h-4" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {currentLesson.translationPractice && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap dich cau</h4>
                                <div className="divide-y divide-slate-100 rounded-xl border border-slate-100 overflow-hidden bg-white">
                                  {currentLesson.translationPractice.map((item, idx) => (
                                    <div key={idx} className="grid grid-cols-1 lg:grid-cols-[1fr_1.2fr_auto] gap-3 p-4 items-center hover:bg-amber-50/20">
                                      <div className="text-sm font-semibold text-slate-700">{idx + 1}. {item.vietnamese}</div>
                                      <div>
                                        <div className="text-lg font-black text-slate-900">{item.thai}</div>
                                        <div className="text-xs text-slate-500 italic">[{item.transliteration}]</div>
                                      </div>
                                      <button onClick={() => speakThai(item.thai)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center justify-center gap-1">
                                        <Volume2 className="w-3.5 h-3.5" /> Nghe
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Tra loi cau hoi</h4>
                                <div className="space-y-3">
                                  {currentLesson.questionAnswerPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-base font-black text-slate-900">{item.question}</p>
                                          <p className="text-xs text-slate-500 italic">[{item.transliteration}] - {item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-amber-50 border border-amber-100 text-amber-700" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Dat cau hoi cho cau tra loi</h4>
                                <div className="space-y-3">
                                  {currentLesson.questionPromptPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <p className="text-base font-black text-slate-900">{item.answer}</p>
                                      <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-amber-800">Goi y hoi: {item.prompt}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {currentLesson.id === "B5" && (
                          <div className="space-y-6">
                            <div>
                              <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Bang 7 thu trong tuan</h4>
                              <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-3">
                                {currentLesson.weekDays?.map((d, dIdx) => (
                                  <div key={dIdx} className="bg-white p-3 rounded-xl border border-amber-100 text-center space-y-1 hover:border-amber-400 transition-colors">
                                    <span className="text-[10px] font-bold text-amber-800 bg-amber-100 px-1.5 py-0.5 rounded-full">Thu {d.num === 1 ? 'CN' : d.num}</span>
                                    <div className="text-base font-extrabold text-slate-900 pt-1.5">{d.thai}</div>
                                    <p className="text-[10px] text-slate-400 italic">[{d.trans}]</p>
                                    <p className="text-xs font-bold text-slate-700">{d.meaning}</p>
                                    <button onClick={() => speakThai(d.thai)} className="w-full mt-2 py-0.5 bg-amber-50 hover:bg-amber-100 text-amber-700 text-[10px] font-bold border border-amber-200 rounded-lg transition-colors flex items-center justify-center gap-0.5">
                                      <Volume2 className="w-3 h-3" /> Nghe
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div>
                              <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Bang 12 thang trong nam</h4>
                              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
                                {currentLesson.monthsOfYear?.map((m) => (
                                  <div key={m.num} className="rounded-xl border border-amber-100 bg-white p-4 hover:border-amber-300 transition-colors">
                                    <div className="flex items-start justify-between gap-3">
                                      <div>
                                        <span className="text-[10px] font-black uppercase tracking-widest text-amber-700">{m.meaning} - {m.days} ngay</span>
                                        <div className="text-xl font-black text-slate-900 mt-1">{m.thai}</div>
                                        <div className="text-xs text-slate-500 italic">[{m.trans}]</div>
                                      </div>
                                      <span className="px-2 py-1 rounded-lg bg-amber-50 border border-amber-100 text-xs font-black text-amber-800">{m.short}</span>
                                    </div>
                                    <button onClick={() => speakThai(m.thai)} className="mt-3 w-full py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold border border-amber-100 flex items-center justify-center gap-1">
                                      <Volume2 className="w-3.5 h-3.5" /> Nghe phat am
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            <div className="grid grid-cols-1 xl:grid-cols-3 gap-5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Hoi va tra loi</h4>
                                <div className="space-y-3">
                                  {currentLesson.askAnswerPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-base font-black text-slate-900">{item.question}</p>
                                          <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-amber-50 border border-amber-100 text-amber-700" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Dat cau hoi</h4>
                                <div className="space-y-3">
                                  {currentLesson.questionPromptPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <p className="text-base font-black text-slate-900">{item.answer}</p>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-amber-800">Goi y hoi: {item.prompt}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen cap cau</h4>
                                <div className="space-y-3">
                                  {currentLesson.pairPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-sm font-black text-slate-900">{idx + 1}. {item.question}</p>
                                          <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded bg-amber-50 border border-amber-100 text-amber-700" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                        )}

                        {currentLesson.id === "B7" && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap hoi va tra loi</h4>
                                <div className="space-y-3">
                                  {currentLesson.askAnswerPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-base font-black text-slate-900">{idx + 1}. {item.question}</p>
                                          <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Dat cau voi tu goi y</h4>
                                <div className="space-y-3">
                                  {currentLesson.sentencePractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4 flex items-start justify-between gap-3">
                                      <div>
                                        <span className="text-[11px] font-black text-amber-700 uppercase">Tu: {item.word}</span>
                                        <p className="text-base font-black text-slate-900 mt-1">{item.sentence}</p>
                                      </div>
                                      <button onClick={() => speakThai(item.sentence)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau">
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            {currentLesson.readingPractice && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen noi ve gia dinh minh</h4>
                                <div className="space-y-4">
                                  {currentLesson.readingPractice.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-center justify-between gap-3 mb-3">
                                        <h4 className="text-sm font-black text-amber-700">{item.title}</h4>
                                        <button onClick={() => speakThai(item.thai)} className="px-3 py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 text-xs font-bold flex items-center gap-1">
                                          <Volume2 className="w-3.5 h-3.5" /> Nghe doan
                                        </button>
                                      </div>
                                      <p className="text-lg font-bold text-slate-900 leading-relaxed">{item.thai}</p>
                                      <div className="mt-3 pt-3 border-t border-slate-200 text-xs text-slate-600 leading-relaxed">
                                        <strong>Dich nghia:</strong> {item.meaning}
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}

                            {currentLesson.grammarFocus && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Cau truc giao tiep trong tam</h4>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                  {currentLesson.grammarFocus.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                                      <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                                      <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                                      <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                                        <p>Nam: {item.male}</p>
                                        <p>Nu: {item.female}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                        {currentLesson.id === "B8" && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap hoi va tra loi</h4>
                                <div className="space-y-3">
                                  {currentLesson.askAnswerPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <div className="flex items-start justify-between gap-3">
                                        <div>
                                          <p className="text-base font-black text-slate-900">{idx + 1}. {item.question}</p>
                                          <p className="text-xs text-slate-500 mt-1">{item.meaning}</p>
                                        </div>
                                        <button onClick={() => speakThai(item.question)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau hoi">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                      <div className="mt-3 rounded-lg bg-slate-50 border border-slate-100 px-3 py-2 text-sm font-bold text-slate-700">{item.answer}</div>
                                    </div>
                                  ))}
                                </div>
                              </div>

                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap dich cau</h4>
                                <div className="space-y-3">
                                  {currentLesson.translationPractice?.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4">
                                      <p className="text-sm font-semibold text-slate-700">{idx + 1}. {item.vietnamese}</p>
                                      <div className="mt-2 flex items-start justify-between gap-3">
                                        <div>
                                          <div className="text-lg font-black text-slate-900">{item.thai}</div>
                                          <div className="text-xs text-slate-500 italic">[{item.transliteration}]</div>
                                        </div>
                                        <button onClick={() => speakThai(item.thai)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau">
                                          <Volume2 className="w-3.5 h-3.5" />
                                        </button>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            </div>

                            <div>
                              <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Luyen tap theo tranh va noi thanh cau</h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {currentLesson.picturePractice?.map((item, idx) => (
                                  <div key={idx} className="rounded-xl border border-slate-100 bg-white p-4 flex items-start justify-between gap-3">
                                    <div>
                                      <p className="text-base font-black text-slate-900">{idx + 1}. {item.thai}</p>
                                      <p className="text-xs font-semibold text-slate-600 mt-1">{item.meaning}</p>
                                    </div>
                                    <button onClick={() => speakThai(item.thai)} className="p-1.5 rounded-lg bg-amber-50 text-amber-700 border border-amber-100" aria-label="Nghe cau">
                                      <Volume2 className="w-3.5 h-3.5" />
                                    </button>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {currentLesson.grammarFocus && (
                              <div>
                                <h4 className="text-xs font-black uppercase tracking-widest text-amber-700 mb-3">Cau truc giao tiep trong tam</h4>
                                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                                  {currentLesson.grammarFocus.map((item, idx) => (
                                    <div key={idx} className="rounded-xl border border-amber-100 bg-amber-50/20 p-4">
                                      <h4 className="text-sm font-black text-slate-900">{idx + 1}. {item.title}</h4>
                                      <div className="mt-2 text-lg font-black text-amber-800">{item.pattern}</div>
                                      <div className="mt-3 space-y-1 text-xs font-semibold text-slate-600">
                                        <p>Nam: {item.male}</p>
                                        <p>Nu: {item.female}</p>
                                      </div>
                                    </div>
                                  ))}
                                </div>
                              </div>
                            )}
                          </div>
                        )}

                      </div>
                    </section>
                  )}

                  {/* IV. TỪ VỰNG MỞ RỘNG DẠNG KHUNG BẢNG CHUYÊN NGHIỆP */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6 border-b border-slate-100 pb-4">
                      <div>
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <span className="text-amber-500">IV.</span> Từ vựng bổ trợ mở rộng theo bài
                        </h3>
                        <p className="text-xs text-slate-400 mt-0.5">Nhập từ khóa bất kỳ để tra cứu nhanh siêu tốc</p>
                      </div>
                      
                      <div className="relative w-full sm:w-64">
                        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                        <input 
                          type="text"
                          placeholder="Tra từ Thái, Việt, phiên âm..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full pl-9 pr-4 py-1.5 rounded-lg border border-slate-200 focus:outline-none focus:border-amber-500 text-xs bg-slate-50"
                        />
                      </div>
                    </div>

                    {/* HIỂN THỊ DẠNG CHIA NHÓM KHUNG BẢNG CHO B5 & B6 */}
                    {['B5', 'B6'].includes(currentLesson.id) && currentLesson.groupedExtendedVocabularies && (
                      <div className="space-y-8 animate-fadeIn">
                        {Object.entries(currentLesson.groupedExtendedVocabularies).map(([groupName, vocabList]) => {
                          const filteredList = vocabList.filter(v => 
                            v.thai.includes(searchQuery) || 
                            v.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (v.transliteration && v.transliteration.toLowerCase().includes(searchQuery.toLowerCase()))
                          );

                          if (filteredList.length === 0) return null;

                          return (
                            <div key={groupName} className="border border-amber-100 rounded-xl overflow-hidden shadow-xs bg-white">
                              <div className="bg-gradient-to-r from-amber-500/10 to-amber-600/5 px-4 py-2.5 border-b border-amber-100">
                                <h4 className="text-xs font-bold text-amber-900 uppercase tracking-wider">{groupName}</h4>
                              </div>
                              <div className="divide-y divide-slate-100">
                                <div className="hidden sm:grid grid-cols-3 gap-4 px-4 py-2 bg-slate-50 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
                                  <span>Từ tiếng Thái</span>
                                  <span>Phiên âm đọc</span>
                                  <span>Nghĩa tiếng Việt</span>
                                </div>
                                {vocabList.map((v, vIdx) => (
                                  <div key={vIdx} className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-4 px-4 py-3.5 hover:bg-amber-50/10 transition-colors items-center">
                                    <div className="flex items-center gap-2">
                                      <span className="text-lg font-black text-amber-800 tracking-wide">{v.thai}</span>
                                      <button 
                                        onClick={() => speakThai(v.thai)}
                                        className="p-1 rounded bg-amber-50 text-amber-700 hover:bg-amber-200 transition-colors"
                                        title="Nghe từ"
                                      >
                                        <Volume2 className="w-3.5 h-3.5" />
                                      </button>
                                    </div>
                                    <div className="text-xs text-slate-500 italic">[{v.transliteration}]</div>
                                    <div className="text-xs font-semibold text-slate-700">{v.meaning}</div>
                                  </div>
                                ))}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}

                    {!currentLesson.groupedExtendedVocabularies && currentLesson.extendedVocabularies?.length > 0 && (
                      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                        {currentLesson.extendedVocabularies
                          .filter(v =>
                            v.thai.includes(searchQuery) ||
                            v.meaning.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            (v.transliteration && v.transliteration.toLowerCase().includes(searchQuery.toLowerCase()))
                          )
                          .map((v, idx) => (
                            <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 hover:bg-white hover:border-amber-200 p-3.5 transition-all">
                              <div className="flex items-start justify-between gap-3">
                                <div>
                                  <div className="text-lg font-black text-amber-800">{v.thai}</div>
                                  <div className="text-xs text-slate-500 italic">[{v.transliteration}]</div>
                                  <div className="text-xs font-semibold text-slate-700 mt-1">{v.meaning}</div>
                                </div>
                                <button
                                  onClick={() => speakThai(v.thai)}
                                  className="p-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-amber-700 border border-amber-100"
                                  aria-label="Nghe từ"
                                >
                                  <Volume2 className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            </div>
                          ))}
                      </div>
                    )}
                  </section>

                  {/* V. CÂU MẪU LUYỆN ĐỌC - NGHE - NÓI */}
                  <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                    <div className="mb-6 border-b border-slate-100 pb-4">
                      <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                        <span className="text-amber-500">V.</span> Câu mẫu luyện đọc và rèn luyện nói
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">Luyện phát âm chuẩn theo câu và tích dấu hoàn thành sau khi tự đọc xong</p>
                    </div>

                    <div className="space-y-4">
                      {currentLesson.practiceSentences.map((s, idx) => {
                        const sId = `${currentLesson.id}-${idx}`;
                        const isDone = practicedSentences[sId];
                        return (
                          <div key={idx} className={`p-4 rounded-xl border transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
                            isDone 
                              ? 'bg-green-50/30 border-green-200' 
                              : 'bg-slate-50/30 border-slate-100 hover:border-amber-200'
                          }`}>
                            <div className="space-y-1">
                              <h4 className="text-lg font-extrabold text-slate-900 tracking-wide">{s.thai}</h4>
                              {s.transliteration && <p className="text-xs text-slate-400 italic">[{s.transliteration}]</p>}
                              <p className="text-xs font-semibold text-slate-600 mt-1">{s.meaning}</p>
                            </div>

                            <div className="flex items-center gap-2 shrink-0">
                              <button 
                                onClick={() => speakThai(s.thai)}
                                className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 border border-amber-100 text-amber-800 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                              >
                                <Volume2 className="w-3.5 h-3.5" /> Phát âm
                              </button>
                              <button 
                                onClick={() => toggleSentencePractice(sId)}
                                className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 ${
                                  isDone 
                                    ? 'bg-green-600 text-white hover:bg-green-700' 
                                    : 'bg-slate-100 hover:bg-slate-200 text-slate-700'
                                }`}
                              >
                                <CheckCircle className="w-3.5 h-3.5" /> 
                                {isDone ? "Đã luyện xong" : "Tích luyện nói"}
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </section>

                  {/* THÊM KHỐI BÀI ĐỌC ĐOẠN VĂN MẪU (DÀNH RIÊNG CHO BÀI 6 - TRANG 35) */}
                  {currentLesson.quiz && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                      <div className="mb-5 border-b border-slate-100 pb-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div>
                          <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                            <span className="text-amber-500">VI.</span> Quiz
                          </h3>
                          <p className="text-xs text-slate-400 mt-0.5">Chon dap an dung de on lai tu vung va mau cau cua bai hoc.</p>
                        </div>
                        {b4QuizSubmitted && (
                          <span className="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 border border-green-100 text-xs font-black">
                            Dung {currentLesson.quiz.filter((q, idx) => b4QuizAnswers[idx] === q.answer).length}/{currentLesson.quiz.length}
                          </span>
                        )}
                      </div>

                      <div className="space-y-4">
                        {currentLesson.quiz.map((q, idx) => (
                          <div key={idx} className="rounded-xl border border-slate-100 bg-slate-50/30 p-4">
                            <p className="text-sm font-black text-slate-900 mb-3">{idx + 1}. {q.question}</p>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
                              {q.options.map((option) => {
                                const selected = b4QuizAnswers[idx] === option;
                                const checked = b4QuizSubmitted;
                                const correct = option === q.answer;
                                return (
                                  <button
                                    key={option}
                                    onClick={() => {
                                      setB4QuizSubmitted(false);
                                      setB4QuizAnswers(prev => ({ ...prev, [idx]: option }));
                                    }}
                                    className={`px-3 py-2 rounded-lg border text-xs font-bold transition-all ${
                                      checked && correct
                                        ? 'bg-green-50 border-green-300 text-green-700'
                                        : checked && selected && !correct
                                          ? 'bg-red-50 border-red-300 text-red-700'
                                          : selected
                                            ? 'bg-amber-100 border-amber-300 text-amber-800'
                                            : 'bg-white border-slate-200 text-slate-700 hover:border-amber-200'
                                    }`}
                                  >
                                    {option}
                                  </button>
                                );
                              })}
                            </div>
                          </div>
                        ))}
                      </div>

                      <button onClick={() => setB4QuizSubmitted(true)} className="mt-5 px-5 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-black">
                        Cham diem quiz
                      </button>
                    </section>
                  )}

                  {currentLesson.id === "B6" && (
                    <section className="bg-white rounded-2xl p-6 shadow-sm border border-amber-100">
                      <div className="mb-4 border-b border-slate-100 pb-3">
                        <h3 className="text-lg font-black text-slate-900 flex items-center gap-2">
                          <BookOpenCheck className="w-5 h-5 text-amber-600" /> Luyện Đọc Đoạn Văn: Kể về một ngày của tôi (กิจวัตรประจำวัน)
                        </h3>
                        <p className="text-xs text-slate-400">Đọc và đối chiếu cấu trúc ngữ pháp kể chuyện thực tế.</p>
                      </div>

                      <div className="space-y-6">
                        {/* Ví dụ 1 */}
                        <div className="p-4 rounded-xl bg-amber-50/30 border border-amber-100 space-y-2">
                          <span className="text-xs font-extrabold text-amber-800">Ví dụ 1 (Học sinh/Sinh viên):</span>
                          <p className="text-lg font-bold text-slate-900 leading-relaxed tracking-wide">
                            ฉันตื่นนอนตอน 6 โมงเช้าทุกวัน ล้างหน้าแปรงฟัน และแต่งตัวไปเรียนหนังสือที่มหาวิทยาลัย 
                            ฉันเริ่มเรียนเวลา 9 โมง พักเที่ยงและกินข้าวกับเพื่อนๆ ในตอนบ่ายจะเรียนอีก 2 ชั่วโมง 
                            เลิกเรียน 4 โมงเย็น ฉันขี่มอเตอร์ไซค์กลับบ้าน
                          </p>
                          <div className="pt-2 border-t border-slate-200 text-xs text-slate-500 italic">
                            <strong>Dịch nghĩa:</strong> Tôi thức dậy lúc 6 giờ sáng mỗi ngày, rửa mặt đánh răng và mặc quần áo đi học tại trường đại học. Tôi bắt đầu học lúc 9 giờ, nghỉ trưa và ăn cơm cùng các bạn. Vào buổi chiều học thêm 2 tiếng nữa. Tan học lúc 4 giờ chiều, tôi đi xe máy về nhà.
                          </div>
                        </div>

                        {/* Ví dụ 2 */}
                        <div className="p-4 rounded-xl bg-slate-50 border border-slate-100 space-y-2">
                          <span className="text-xs font-extrabold text-slate-600">Ví dụ 2 (Người đi làm):</span>
                          <p className="text-lg font-bold text-slate-900 leading-relaxed tracking-wide">
                            ผมทำงานสัปดาห์ละ 5 วัน ตั้งแต่วันจันทร์ถึงวันศุกร์ หยุดวันเสาร์อาทิตย์ ผมเข้างาน 7 โมงครึ่ง 
                            เลิกงาน 5 โมงเย็น กลับถึงบ้านกินข้าวประมาณ 1 ทุ่ม ถ้ามีเวลาว่างผมจะพักผ่อน ดูทีวี หรือไปดูหนัง 
                            บางครั้งไปเล่นกีฬากับเพื่อน
                          </p>
                          <div className="pt-2 border-t border-slate-200 text-xs text-slate-500 italic">
                            <strong>Dịch nghĩa:</strong> Tôi làm việc một tuần 5 ngày, từ thứ Hai đến thứ Sáu, nghỉ thứ Bảy và Chủ nhật. Tôi vào làm lúc 7 giờ rưỡi, tan làm lúc 5 giờ chiều. Về đến nhà ăn cơm vào khoảng 7 giờ tối. Nếu có thời gian rảnh rỗi tôi sẽ nghỉ ngơi, xem ti-vi hoặc đi xem phim, thỉnh thoảng đi chơi thể thao cùng bạn bè.
                          </div>
                        </div>
                      </div>
                    </section>
                  )}

                </div>
              )}

            </div>
          )}

        </div>

        {/* THANH CHỌN BÀI CỐ ĐỊNH BÊN PHẢI (DESKTOP) */}
        <aside className="hidden lg:block w-80 shrink-0">
          <div className="sticky top-24 bg-white rounded-2xl p-5 shadow-sm border border-amber-100 max-h-[82vh] flex flex-col justify-between">
            <div>
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-4 flex items-center justify-between">
                <span>Giáo Trình Học</span>
                <span className="text-[10px] text-amber-600 bg-amber-50 px-2 py-0.5 rounded-full font-bold">15 Bài + Phụ lục</span>
              </h3>
              
              <div className="space-y-1 overflow-y-auto max-h-[62vh] pr-1.5 scrollbar-thin">
                <button
                  onClick={() => handleTabChange('Home')}
                  className={`w-full text-left px-3.5 py-2.5 rounded-xl text-xs font-bold transition-all flex items-center justify-between ${
                    activeTab === 'Home'
                      ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-md'
                      : 'bg-amber-50/40 hover:bg-amber-100 text-amber-900 border border-amber-100/50'
                  }`}
                >
                  <span className="flex items-center gap-1.5">🏠 Trang Chủ Thái Dễ Học</span>
                </button>

                <div className="h-px bg-slate-100 my-2"></div>

                {/* Danh sách 16 bài cập nhật chuẩn chỉnh */}
                {LESSONS_DATA.map((lesson) => {
                  const isActive = activeTab === lesson.id;
                  const isDone = completedLessons.includes(lesson.id);
                  const isHasData = ['B1', 'B2', 'B3', 'B4', 'B5', 'B6', 'B7', 'B8'].includes(lesson.id);
                  const locked = isLessonLocked(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => handleTabChange(lesson.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-xl text-xs font-semibold transition-all flex items-center justify-between group ${
                        isActive
                          ? 'bg-amber-600 text-white shadow-xs'
                          : isHasData 
                            ? 'bg-amber-50/10 text-slate-700 hover:bg-slate-100'
                            : 'bg-transparent text-slate-400 hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center gap-2 truncate">
                        <span className={`w-2 h-2 rounded-full ${
                          isActive 
                            ? 'bg-white' 
                            : isDone 
                              ? 'bg-green-500' 
                              : isHasData 
                                ? 'bg-amber-500 animate-pulse' 
                                : 'bg-slate-300'
                        }`} />
                        <span className="truncate" title={lesson.title}>{lesson.shortTitle}</span>
                      </div>
                      
                      {locked && !isDone && (
                        <Lock className={`w-3.5 h-3.5 shrink-0 ml-1 ${isActive ? 'text-white' : 'text-amber-600'}`} />
                      )}
                      {isDone && (
                        <CheckCircle className={`w-3.5 h-3.5 shrink-0 ml-1 ${isActive ? 'text-white' : 'text-green-500'}`} />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-4 pt-3 border-t border-slate-100 text-center">
              <span className="text-[10px] text-slate-400 italic">THÁI DỄ HỌC © 2026</span>
            </div>
          </div>
        </aside>

      </main>

      {/* MOBILE DRAWER MENUBAR */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden bg-slate-900/60 backdrop-blur-xs flex justify-end">
          <div className="w-80 bg-white h-full p-6 shadow-2xl flex flex-col justify-between overflow-y-auto animate-slideLeft">
            <div>
              <div className="flex items-center justify-between mb-6">
                <span className="text-xs font-black uppercase tracking-widest text-slate-400">Mục lục bài học</span>
                <button 
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="mb-5 p-3 rounded-xl bg-amber-50 border border-amber-100">
                {currentUser ? (
                  <div className="space-y-3">
                    <div className="flex items-center gap-2 text-sm font-bold text-slate-800">
                      <User className="w-4 h-4 text-amber-600" />
                      <span className="truncate">{currentUser.name}</span>
                      <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-black ${userHasFullAccess ? 'bg-amber-100 text-amber-800' : 'bg-slate-200 text-slate-600'}`}>
                        {userHasFullAccess ? 'VIP' : 'FREE'}
                      </span>
                    </div>
                    <button
                      onClick={() => { handleLogout(); setSidebarOpen(false); }}
                      className="w-full px-3 py-2 rounded-lg bg-white hover:bg-slate-50 border border-amber-100 text-xs font-bold text-slate-700 flex items-center justify-center gap-2"
                    >
                      <LogOut className="w-4 h-4" /> Dang xuat
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <button
                      onClick={() => { openAuthModal('login'); setSidebarOpen(false); }}
                      className="px-3 py-2 rounded-lg bg-white hover:bg-slate-50 border border-amber-100 text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5"
                    >
                      <LogIn className="w-4 h-4" /> Dang nhap
                    </button>
                    <button
                      onClick={() => { openAuthModal('register'); setSidebarOpen(false); }}
                      className="px-3 py-2 rounded-lg bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold flex items-center justify-center gap-1.5"
                    >
                      <UserPlus className="w-4 h-4" /> Dang ky
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <button
                  onClick={() => handleTabChange('Home')}
                  className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold flex items-center justify-between ${
                    activeTab === 'Home'
                      ? 'bg-amber-500 text-white shadow-md'
                      : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  <span>🏠 Trang Chủ Thái Dễ Học</span>
                </button>

                <div className="h-px bg-slate-100 my-2"></div>

                {LESSONS_DATA.map((lesson) => {
                  const isActive = activeTab === lesson.id;
                  const isDone = completedLessons.includes(lesson.id);
                  const locked = isLessonLocked(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      onClick={() => { handleTabChange(lesson.id); setSidebarOpen(false); }}
                      className={`w-full text-left px-4 py-3 rounded-xl text-xs font-semibold flex items-center justify-between transition-all ${
                        isActive
                          ? 'bg-amber-600 text-white'
                          : 'bg-slate-50 hover:bg-slate-100 text-slate-600'
                      }`}
                    >
                      <span className="truncate">{lesson.title}</span>
                      {locked && !isDone && <Lock className="w-3.5 h-3.5 text-amber-600" />}
                      {isDone && <CheckCircle className="w-3.5 h-3.5 text-green-500" />}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400">Ứng dụng tự học tiếng Thái Lan hiệu quả</p>
            </div>
          </div>
        </div>
      )}

      {authModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl border border-amber-100 overflow-hidden animate-fadeIn">
            <div className="p-5 border-b border-slate-100 flex items-center justify-between bg-amber-50/50">
              <div>
                <h3 className="text-lg font-black text-slate-900">
                  {authMode === 'login' ? 'Dang nhap tai khoan' : 'Dang ky tai khoan'}
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">Luu tien trinh hoc tren trinh duyet nay</p>
              </div>
              <button
                onClick={() => setAuthModalOpen(false)}
                className="p-2 rounded-lg bg-white hover:bg-slate-100 text-slate-600 border border-slate-100"
                aria-label="Dong"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-5 space-y-5">
              <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                <button
                  onClick={() => { setAuthMode('login'); setAuthMessage(''); }}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${authMode === 'login' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Dang nhap
                </button>
                <button
                  onClick={() => { setAuthMode('register'); setAuthMessage(''); }}
                  className={`py-2 rounded-lg text-xs font-bold transition-all ${authMode === 'register' ? 'bg-white text-amber-700 shadow-sm' : 'text-slate-500 hover:text-slate-800'}`}
                >
                  Dang ky
                </button>
              </div>

              <form onSubmit={authMode === 'login' ? handleLogin : handleRegister} className="space-y-3">
                {authMode === 'register' && (
                  <label className="block">
                    <span className="text-xs font-bold text-slate-600">Ho ten</span>
                    <input
                      value={authForm.name}
                      onChange={(e) => setAuthForm(prev => ({ ...prev, name: e.target.value }))}
                      className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                      placeholder="Nguyen Van A"
                    />
                  </label>
                )}

                <label className="block">
                  <span className="text-xs font-bold text-slate-600">Email</span>
                  <input
                    type="email"
                    value={authForm.email}
                    onChange={(e) => setAuthForm(prev => ({ ...prev, email: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                    placeholder="ban@email.com"
                  />
                </label>

                <label className="block">
                  <span className="text-xs font-bold text-slate-600">Mat khau</span>
                  <input
                    type="password"
                    value={authForm.password}
                    onChange={(e) => setAuthForm(prev => ({ ...prev, password: e.target.value }))}
                    className="mt-1 w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                    placeholder="Toi thieu 6 ky tu"
                  />
                </label>

                {authMessage && (
                  <div className="rounded-xl bg-red-50 border border-red-100 px-3 py-2 text-xs font-semibold text-red-600">
                    {authMessage}
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full rounded-xl bg-amber-500 hover:bg-amber-600 text-white py-3 text-sm font-black transition-colors flex items-center justify-center gap-2"
                >
                  {authMode === 'login' ? <LogIn className="w-4 h-4" /> : <UserPlus className="w-4 h-4" />}
                  {authMode === 'login' ? 'Dang nhap' : 'Tao tai khoan'}
                </button>
              </form>

              <div className="flex items-center gap-3">
                <div className="h-px bg-slate-200 flex-1"></div>
                <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">hoac</span>
                <div className="h-px bg-slate-200 flex-1"></div>
              </div>

              <div className="space-y-2">
                <input
                  type="email"
                  value={authForm.googleEmail}
                  onChange={(e) => setAuthForm(prev => ({ ...prev, googleEmail: e.target.value }))}
                  className="w-full rounded-xl border border-slate-200 px-3 py-2.5 text-sm outline-none focus:border-amber-400 focus:ring-2 focus:ring-amber-100"
                  placeholder="Email Google, vi du: ten@gmail.com"
                />
                <button
                  type="button"
                  onClick={handleGoogleLogin}
                  className="w-full rounded-xl bg-white hover:bg-slate-50 text-slate-800 py-3 text-sm font-black transition-colors border border-slate-200 flex items-center justify-center gap-2"
                >
                  <span className="w-5 h-5 rounded-full bg-red-500 text-white text-xs font-black flex items-center justify-center">G</span>
                  Tiep tuc voi Google
                </button>
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  Ban frontend nay mo phong Google sign-in. De dung Google OAuth that can backend va Google Client ID.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* FOOTER */}
      <footer className="bg-slate-900 text-slate-400 py-10 mt-16 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="flex justify-center items-center gap-2 text-white">
            <span className="font-extrabold tracking-widest text-amber-500">ไทย</span>
            <span className="font-black text-sm">THÁI DỄ HỌC</span>
          </div>
          <p className="text-xs max-w-md mx-auto leading-relaxed text-slate-500">
            Ứng dụng số hóa học tiếng Thái giao tiếp trực tuyến trực quan hàng đầu bám sát theo giáo trình sách gốc.
          </p>
          <div className="h-px bg-slate-800 w-24 mx-auto"></div>
          <p className="text-[10px] text-slate-500">© 2026 Thái Dễ Học Project. Đồng hành cùng bạn trên mọi nẻo đường học thuật.</p>
        </div>
      </footer>

    </div>
  );
}
