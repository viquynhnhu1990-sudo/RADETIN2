
import { Difficulty, QuestionType, Question } from './types';

export const QUESTION_BANK: Question[] = [
  // --- LỚP 3 ---
  {
    id: '3-mc-k1', type: QuestionType.MULTIPLE_CHOICE, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Em hãy chọn phương án đúng cho các câu hỏi sau',
    subQuestions: [
      { questionText: 'Bộ phận nào của máy tính dùng để nhập chữ và số?', options: [{ label: 'A', text: 'Màn hình' }, { label: 'B', text: 'Bàn phím' }, { label: 'C', text: 'Chuột' }] },
      { questionText: 'Đâu là dạng thông tin âm thanh?', options: [{ label: 'A', text: 'Tiếng chim hót' }, { label: 'B', text: 'Bức tranh vẽ' }, { label: 'C', text: 'Dòng chữ trên bảng' }] }
    ]
  },
  {
    id: '3-mc-k2', type: QuestionType.MULTIPLE_CHOICE, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Xác định các thành phần của máy tính',
    subQuestions: [
      { questionText: 'Thân máy tính chứa bộ phận nào quan trọng nhất?', options: [{ label: 'A', text: 'Bộ xử lý (CPU)' }, { label: 'B', text: 'Loa' }, { label: 'C', text: 'Màn hình' }] },
      { questionText: 'Khi cầm chuột bằng tay phải, ngón trỏ đặt lên nút nào?', options: [{ label: 'A', text: 'Nút phải' }, { label: 'B', text: 'Nút trái' }, { label: 'C', text: 'Nút cuộn' }] }
    ]
  },
  {
    id: '3-mc-k3', type: QuestionType.MULTIPLE_CHOICE, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Về tư thế làm việc với máy tính',
    subQuestions: [
      { questionText: 'Khoảng cách từ mắt đến màn hình nên là bao nhiêu?', options: [{ label: 'A', text: '10 - 20 cm' }, { label: 'B', text: '50 - 80 cm' }, { label: 'C', text: '100 - 150 cm' }] },
      { questionText: 'Ngồi sai tư thế khi dùng máy tính có thể dẫn đến bệnh gì?', options: [{ label: 'A', text: 'Đau bụng' }, { label: 'B', text: 'Vẹo cột sống' }, { label: 'C', text: 'Đau tai' }] }
    ]
  },
  {
    id: '3-mc-u1', type: QuestionType.MULTIPLE_CHOICE, level: Difficulty.UNDERSTAND, grade: 3, points: 1,
    content: 'Sử dụng thông tin trong cuộc sống',
    subQuestions: [
      { questionText: 'Biển báo "Ao sâu nguy hiểm" cung cấp cho em thông tin gì?', options: [{ label: 'A', text: 'Cho biết nơi đó có nước' }, { label: 'B', text: 'Cảnh báo không nên đến gần' }, { label: 'C', text: 'Khuyến khích đi bơi' }] },
      { questionText: 'Sắp xếp thư mục trong máy tính giúp em điều gì?', options: [{ label: 'A', text: 'Tiết kiệm điện' }, { label: 'B', text: 'Tìm kiếm tệp nhanh hơn' }, { label: 'C', text: 'Máy tính chạy nhanh hơn' }] }
    ]
  },
  {
    id: '3-tf-k1', type: QuestionType.TRUE_FALSE, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Em hãy đánh dấu X vào cột tương ứng để xác định các phát biểu sau là Đúng hay Sai',
    statements: ['Máy tính có thể giúp em học tập và giải trí.', 'Bàn phím là thiết bị đưa thông tin ra.', 'Thư mục có thể chứa các thư mục con.', 'Cần tắt máy tính bằng cách rút điện trực tiếp.']
  },
  {
    id: '3-tf-k2', type: QuestionType.TRUE_FALSE, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Xác định các hành vi an toàn khi sử dụng máy tính',
    statements: ['Dùng khăn ướt lau máy tính khi đang bật.', 'Hỏi ý kiến người lớn trước khi sử dụng.', 'Không chạm tay vào các dây điện phía sau thân máy.', 'Vừa ăn uống vừa sử dụng máy tính.']
  },
  {
    id: '3-m-u1', type: QuestionType.MATCHING, level: Difficulty.UNDERSTAND, grade: 3, points: 1,
    content: 'Em hãy nối các bộ phận máy tính ở cột A với chức năng tương ứng ở cột B',
    pairs: [
      { colA: 'Màn hình', colB: 'Hiển thị kết quả làm việc' },
      { colA: 'Bàn phím', colB: 'Gửi tín hiệu chữ vào máy' },
      { colA: 'Chuột', colB: 'Điều khiển con trỏ' },
      { colA: 'Loa', colB: 'Phát âm thanh' }
    ]
  },
  {
    id: '3-f-k1', type: QuestionType.FILL_BLANKS, level: Difficulty.KNOW, grade: 3, points: 0.5,
    content: 'Chọn từ thích hợp điền vào chỗ trống: ... là nơi hiển thị kết quả. Khi gõ phím, em đã gửi ... vào máy tính.',
    wordChoices: ['Màn hình', 'Tín hiệu', 'Thân máy']
  },
  {
    id: '3-f-u1', type: QuestionType.FILL_BLANKS, level: Difficulty.UNDERSTAND, grade: 3, points: 0.5,
    content: 'Chọn từ thích hợp điền vào chỗ trống: Thông tin được lưu trữ trong máy tính gọi là ... Một ... có thể chứa nhiều tệp.',
    wordChoices: ['Dữ liệu', 'Thư mục', 'Trang web']
  },
  {
    id: '3-e-k1', type: QuestionType.ESSAY, level: Difficulty.KNOW, grade: 3, points: 1,
    content: 'Em hãy kể tên 4 bộ phận cơ bản của một chiếc máy tính để bàn.'
  },
  {
    id: '3-e-u1', type: QuestionType.ESSAY, level: Difficulty.UNDERSTAND, grade: 3, points: 1,
    content: 'Vì sao chúng ta nên sắp xếp các tệp vào từng thư mục riêng biệt thay vì để tất cả ngoài màn hình nền?'
  },
  {
    id: '3-e-a1', type: QuestionType.ESSAY, level: Difficulty.APPLY, grade: 3, points: 1,
    content: 'Em hãy mô tả các bước để tạo một thư mục mới có tên "HOC TAP" trên màn hình nền.'
  },
  {
    id: '3-e-a2', type: QuestionType.ESSAY, level: Difficulty.APPLY, grade: 3, points: 1,
    content: 'Phần thực hành: Em hãy thực hiện thao tác đổi tên thư mục từ "HOC TAP" thành "BAI TAP TIN HOC".'
  },

  // --- LỚP 4 ---
  {
    id: '4-mc-k1', type: QuestionType.MULTIPLE_CHOICE, level: Difficulty.KNOW, grade: 4, points: 1,
    content: 'Tìm hiểu về phần mềm soạn thảo văn bản',
    subQuestions: [
      { questionText: 'Phần mềm nào dùng để soạn thảo văn bản?', options: [{ label: 'A', text: 'MS Word' }, { label: 'B', text: 'MS Paint' }, { label: 'C', text: 'MS PowerPoint' }] },
      { questionText: 'Phím nào dùng để xuống dòng khi soạn thảo?', options: [{ label: 'A', text: 'Shift' }, { label: 'B', text: 'Enter' }, { label: 'C', text: 'Space' }] }
    ]
  },
  {
    id: '4-e-a1', type: QuestionType.ESSAY, level: Difficulty.APPLY, grade: 4, points: 1,
    content: 'Thực hành: Em hãy gõ dòng chữ "Em yêu trường em" bằng kiểu gõ Telex và căn giữa dòng chữ đó.'
  }
];
