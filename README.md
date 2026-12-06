# Pass TOEIC – UI design

Bộ màn hình thiết kế cho app và website **Pass TOEIC** (luyện thi TOEIC Listening & Reading), dựng trên design system **Pass JLPT**.

Bản gốc, xem và chỉnh trực tiếp: [Pass TOEIC — Màn hình](https://claude.ai/artifact/3dC3VRc9GzcupjMcvu37Vh) (Design canvas trên Claude).

## Cấu trúc

```
design/
  canvas.json              Bố cục canvas: trang, vị trí và tên từng artboard
  *.dc.html                Mỗi file là một màn hình (artboard)
  ds/passjlpt/             Bản sao design system Pass JLPT dùng cho các màn
    tokens.css             Biến màu, khoảng cách, bo góc, font (sáng/tối)
    tokens.json            Token gốc
    components/bundle.css  Style của component
    components/bundle.js   Component React (window.PassJlpt)
```

Các file `.dc.html` là định dạng Design Component của Claude Design: HTML có thêm `<x-dc>`, `<sc-if>`, `<sc-for>`, `<x-import>` và một lớp `Component extends DCLogic`. Chúng cần runtime của canvas (`support.js`) để chạy, nên mở trực tiếp trên trình duyệt sẽ không hiển thị đúng. Dùng làm tài liệu tham chiếu khi code bản Android (Jetpack Compose), iOS (SwiftUI) và web (Next.js).

## Danh sách màn hình

### 0 · Đăng nhập & đăng ký
| File | Màn |
| --- | --- |
| `Welcome.dc.html` | Chào mừng, 3 trang giới thiệu |
| `SignUp.dc.html` | Đăng ký (email, mật khẩu, Google, Apple) |
| `SignIn.dc.html` | Đăng nhập, sai mật khẩu, khoá tạm sau 5 lần |
| `VerifyEmail.dc.html` | Xác minh email bằng mã 6 số |
| `ForgotPassword.dc.html` | Quên mật khẩu, đã gửi email |
| `ResetPassword.dc.html` | Đặt mật khẩu mới, độ mạnh mật khẩu |
| `SessionExpired.dc.html` | Hết phiên đăng nhập |
| `AuthDesktop.dc.html` | Đăng nhập & đăng ký · Desktop |

### 1 · Trang chủ & luyện tập
| File | Màn |
| --- | --- |
| `Main.dc.html` | Trang chủ: mục tiêu, điểm dự đoán, tỉ lệ đúng theo Part |
| `PracticeHub.dc.html` | Luyện theo Part 1–7, dạng câu hay sai |
| `PracticePart5.dc.html` | Luyện Part 5 có kiểm tra và giải thích |
| `Dictation.dc.html` | Nghe chép chính tả |
| `VocabReview.dc.html` | Ôn từ vựng TOEIC (flashcard, lặp lại ngắt quãng) |

### 2 · Thi thử TOEIC
| File | Màn |
| --- | --- |
| `ExamList.dc.html` | Danh sách đề: Full test, Mini test, Listening, Reading |
| `ExamIntro.dc.html` | Trước khi thi: cấu trúc đề, chế độ thi thật |
| `ExamPart1.dc.html` | Part 1 · Photographs |
| `ExamPart2.dc.html` | Part 2 · Question-Response (3 lựa chọn) |
| `ExamPart3.dc.html` | Part 3–4 · Conversations & Talks (có câu hỏi kèm hình) |
| `ExamPart5.dc.html` | Part 5 · Incomplete Sentences |
| `ExamPart6.dc.html` | Part 6 · Text Completion |
| `ExamPart7.dc.html` | Part 7 · Đoạn ba |
| `ExamResult.dc.html` | Kết quả: điểm ước tính 10–990, theo Part, thời gian |
| `AnswerReview.dc.html` | Xem lại câu sai: transcript, bản dịch, giải thích |
| `ExamPart7Desktop.dc.html` | Part 7 chia đôi màn · Desktop |

## Ghi chú

- Cấu trúc đề theo TOEIC Listening & Reading: 200 câu, Listening khoảng 45 phút (Part 1–4: 6, 25, 39, 30 câu), Reading 75 phút (Part 5–7: 30, 16, 54 câu).
- Số liệu, đề và điểm trong màn hình là dữ liệu mẫu. Điểm quy đổi là ước tính, không phải điểm chính thức.
- Chỗ còn để trống cần điền: ảnh đề Part 1, logo Google/Apple chính thức, thời hạn mã xác minh (`[X] phút`).
