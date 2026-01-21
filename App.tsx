
import React, { useState, useCallback, useMemo, useRef } from 'react';
import { Printer, FileDown, BookOpen, RefreshCw, CheckCircle2 } from 'lucide-react';
import { Difficulty, QuestionType, Question, ExamConfig } from './types';
import { QUESTION_BANK } from './constants';

// --- Helper Components ---

const ExamContent: React.FC<{ exam: Question[] }> = ({ exam }) => {
  return (
    <div className="space-y-6 text-justify">
      {exam.map((q, idx) => (
        <div key={q.id} className="question-container">
          <p>
            <span className="font-bold uppercase text-[13pt]">CÂU {idx + 1} </span>
            <span className="italic">({q.points.toString().replace('.', ',')} điểm)</span>: {q.content}
          </p>

          {/* Nhiều lựa chọn */}
          {q.type === QuestionType.MULTIPLE_CHOICE && q.subQuestions && (
            <div className="mt-2 space-y-4">
              {q.subQuestions.map((sub, sIdx) => (
                <div key={sIdx} className="ml-4">
                  <p>{String.fromCharCode(97 + sIdx)}) {sub.questionText}</p>
                  <div className="grid grid-cols-3 gap-2 mt-1" style={{ paddingLeft: '1cm' }}>
                    {sub.options.map((opt) => (
                      <p key={opt.label}>{opt.label}. {opt.text}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Đúng sai */}
          {q.type === QuestionType.TRUE_FALSE && q.statements && (
            <table className="w-full border-collapse border border-black mt-3">
              <tbody>
                {q.statements.map((st, sIdx) => (
                  <tr key={sIdx}>
                    <td className="border border-black p-2 w-[85%]">{st}</td>
                    <td className="border border-black p-2 w-[15%] text-center"></td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}

          {/* Nối cột */}
          {q.type === QuestionType.MATCHING && q.pairs && (
            <table className="w-full border-collapse border border-black mt-3">
              <thead>
                <tr>
                  <th className="border border-black p-2 text-center w-[45%] font-bold">Cột A</th>
                  <th className="border border-black p-2 text-center w-[45%] font-bold">Cột B</th>
                </tr>
              </thead>
              <tbody>
                {q.pairs.map((pair, pIdx) => {
                  // Xáo trộn cột B ngẫu nhiên cho học sinh nối
                  const shuffledB = [...q.pairs!].sort(() => Math.random() - 0.5);
                  return (
                    <tr key={pIdx}>
                      <td className="border border-black p-2">{pIdx + 1}. {pair.colA}</td>
                      <td className="border border-black p-2">{String.fromCharCode(97 + pIdx)}. {shuffledB[pIdx].colB}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          )}

          {/* Điền khuyết */}
          {q.type === QuestionType.FILL_BLANKS && q.wordChoices && (
            <div className="mt-2 italic ml-4">
              (Các từ lựa chọn: {q.wordChoices.join(', ')})
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default function App() {
  const [config, setConfig] = useState<ExamConfig>({
    schoolName: "Trường Tiểu học Chu Văn An",
    examTitle: "ĐỀ KIỂM TRA ĐỊNH KÌ CUỐI HỌC KÌ I",
    subject: "Tin học",
    grade: 3,
    timeLimit: "40 phút",
    academicYear: "2023 - 2024"
  });

  const [generatedExam, setGeneratedExam] = useState<Question[]>([]);
  const previewRef = useRef<HTMLDivElement>(null);

  const generateExam = useCallback(() => {
    const bank = QUESTION_BANK.filter(q => q.grade === config.grade);
    
    // 1. TN Nhiều lựa chọn (3 Biết, 1 Hiểu) - Mỗi câu 2 ý, mỗi ý 0.5đ -> Tổng 4 điểm
    const mcKnow = bank.filter(q => q.type === QuestionType.MULTIPLE_CHOICE && q.level === Difficulty.KNOW).slice(0, 3);
    const mcUnderstand = bank.filter(q => q.type === QuestionType.MULTIPLE_CHOICE && q.level === Difficulty.UNDERSTAND).slice(0, 1);
    
    // 2. TN Đúng sai (2 câu, mỗi câu 4 ý, mỗi ý 0.25đ -> 2 điểm)
    const tfQuestions = bank.filter(q => q.type === QuestionType.TRUE_FALSE).slice(0, 2);
    
    // 3. TN Nối cột (1 câu mức Hiểu, 4 ý nối, mỗi ý 0.25đ -> 1 điểm)
    const matchUnderstand = bank.filter(q => q.type === QuestionType.MATCHING && q.level === Difficulty.UNDERSTAND).slice(0, 1);
    
    // 4. TN Điền khuyết (1 Biết, 1 Hiểu, mỗi câu 2 vị trí, mỗi ý 0.25đ -> 1 điểm)
    const fillKnow = bank.filter(q => q.type === QuestionType.FILL_BLANKS && q.level === Difficulty.KNOW).slice(0, 1);
    const fillUnderstand = bank.filter(q => q.type === QuestionType.FILL_BLANKS && q.level === Difficulty.UNDERSTAND).slice(0, 1);
    
    // 5. Tự luận (1 Biết, 1 Hiểu, 2 Vận dụng -> Tổng 3 điểm: 1đ thực hành, 2đ lý thuyết)
    const essayKnow = bank.filter(q => q.type === QuestionType.ESSAY && q.level === Difficulty.KNOW).slice(0, 1);
    const essayUnderstand = bank.filter(q => q.type === QuestionType.ESSAY && q.level === Difficulty.UNDERSTAND).slice(0, 1);
    const essayApply = bank.filter(q => q.type === QuestionType.ESSAY && q.level === Difficulty.APPLY).slice(0, 2);

    const fullExam = [
      ...mcKnow, ...mcUnderstand,
      ...tfQuestions,
      ...matchUnderstand,
      ...fillKnow, ...fillUnderstand,
      ...essayKnow, ...essayUnderstand, ...essayApply
    ];

    setGeneratedExam(fullExam);
  }, [config.grade]);

  const downloadHtml = () => {
    if (!previewRef.current) return;
    const content = previewRef.current.innerHTML;
    const fullHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="UTF-8">
        <title>De Thi Tin Hoc</title>
        <style>
          body { font-family: "Times New Roman", serif; font-size: 13pt; line-height: 1.5; padding: 2cm; }
          .font-bold { font-weight: bold; }
          .italic { font-style: italic; }
          .uppercase { text-transform: uppercase; }
          table { width: 100%; border-collapse: collapse; margin-top: 10px; }
          td, th { border: 1px solid black; padding: 8px; }
          .text-center { text-align: center; }
          .flex { display: flex; justify-content: space-between; margin-bottom: 20px; }
          .grid { display: grid; grid-template-columns: 1fr 1fr 1fr; gap: 10px; }
          .header-section { margin-bottom: 30px; }
        </style>
      </head>
      <body>
        ${content}
      </body>
      </html>
    `;
    const blob = new Blob([fullHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `De_Thi_Tin_Hoc_Lop_${config.grade}.html`;
    a.click();
  };

  return (
    <div className="flex flex-col md:flex-row h-screen bg-slate-50 overflow-hidden">
      {/* Sidebar Controls */}
      <aside className="no-print w-full md:w-80 bg-white border-r border-slate-200 overflow-y-auto p-6 space-y-6 shadow-sm z-10">
        <div className="flex items-center gap-2">
          <BookOpen className="text-indigo-600" />
          <h2 className="text-lg font-bold text-slate-800">Cấu hình Đề thi</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Trường học</label>
            <input type="text" value={config.schoolName} onChange={(e) => setConfig({...config, schoolName: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Kỳ thi</label>
            <input type="text" value={config.examTitle} onChange={(e) => setConfig({...config, examTitle: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm focus:ring-2 focus:ring-indigo-500 outline-none" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Khối</label>
              <select value={config.grade} onChange={(e) => setConfig({...config, grade: parseInt(e.target.value)})} className="w-full border border-slate-300 rounded-md p-2 text-sm bg-white">
                <option value={3}>Lớp 3</option>
                <option value={4}>Lớp 4</option>
                <option value={5}>Lớp 5</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Thời gian</label>
              <input type="text" value={config.timeLimit} onChange={(e) => setConfig({...config, timeLimit: e.target.value})} className="w-full border border-slate-300 rounded-md p-2 text-sm" />
            </div>
          </div>
        </div>

        <button onClick={generateExam} className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-3 rounded-lg shadow-md transition-all">
          <RefreshCw size={18} /> RA ĐỀ MỚI
        </button>

        {generatedExam.length > 0 && (
          <div className="pt-6 border-t border-slate-100 space-y-3">
            <button onClick={() => window.print()} className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white py-2 px-4 rounded-md shadow-sm transition-all">
              <Printer size={18} /> In đề thi (PDF)
            </button>
            <button onClick={downloadHtml} className="w-full flex items-center justify-center gap-2 border border-slate-200 hover:bg-slate-50 text-slate-700 py-2 px-4 rounded-md shadow-sm transition-all">
              <FileDown size={18} /> Tải file HTML
            </button>
          </div>
        )}
      </aside>

      {/* Main Preview */}
      <main className="flex-1 overflow-y-auto p-4 md:p-10 print:p-0">
        {generatedExam.length > 0 ? (
          <div ref={previewRef} className="paper bg-white p-[2cm] shadow-xl mx-auto w-[210mm] min-h-[297mm] exam-font text-[13pt] leading-normal text-black border border-slate-200 print:border-none print:shadow-none">
            {/* Header section */}
            <div className="header-section">
              <div className="flex justify-between items-start mb-6">
                <div className="text-center w-[45%]">
                  <p className="uppercase font-bold text-[11pt]">{config.schoolName}</p>
                  <p className="font-bold border-b border-black inline-block px-4"> TRƯỜNG PTDTBT TIỂU HỌC CHÍ CÀ</p>
                </div>
                <div className="text-center w-[50%]">
                </div>
              </div>

              <div className="text-center mb-6">
                <h1 className="uppercase font-bold text-xl">{config.examTitle}</h1>
                <p className="font-bold">MÔN: {config.subject.toUpperCase()} - LỚP {config.grade}</p>
                <p className="italic">Năm học: {config.academicYear}</p>
                <p className="italic mt-1">Thời gian làm bài: {config.timeLimit} (Không kể thời gian giao đề)</p>
              </div>

              <div className="mb-6 grid grid-cols-2 gap-4 border border-black p-4">
                <p>Họ và tên: .....................................................</p>
                <p>Lớp: .........................</p>
              
              </div>
            </div>

            {/* Questions list */}
            <ExamContent exam={generatedExam} />

            <div className="mt-12 text-center italic">
              <p>--- HẾT ---</p>
              <p className="mt-2 font-normal text-sm">(Giáo viên coi thi không giải thích gì thêm)</p>
            </div>
          </div>
        ) : (
          <div className="h-full flex flex-col items-center justify-center text-slate-400">
            <div className="bg-white p-12 rounded-2xl shadow-sm border border-slate-100 text-center">
              <CheckCircle2 size={64} className="mx-auto mb-4 text-slate-200" />
              <h2 className="text-xl font-bold text-slate-600 mb-2">Hệ thống sẵn sàng</h2>
              <p className="max-w-xs">Thiết lập thông tin ở bên trái và nhấn nút "Ra đề mới" để tạo đề thi theo ma trận chuẩn.</p>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
