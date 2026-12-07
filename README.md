# Pass TOEIC – UI design

Bộ màn hình thiết kế cho app (iOS, Android) và website **Pass TOEIC**, luyện thi TOEIC Listening & Reading, dựng trên design system **Pass JLPT**.

Bản gốc, xem và chỉnh trực tiếp: [Pass TOEIC — Màn hình](https://claude.ai/artifact/3dC3VRc9GzcupjMcvu37Vh) (Design canvas trên Claude). Repo này là bản sao để tham chiếu khi code.

## Cấu trúc

```
design/
  canvas.json              Bố cục canvas: trang, vị trí và tên từng artboard
  *.dc.html                Mỗi file là một màn hình (artboard), 134 màn
  AudioBar.dc.html         Component trình phát âm thanh (luyện tập, thi, gọn)
  toeic.css                Style dùng chung của các màn
  palette.css              Ghi đè màu nền sáng: xám trung tính, không dùng vàng nhạt
  say.css                  Nút nghe phát âm UK / US
  lock.css                 Khung màn hình khoá iOS và Android
  data/                    Dữ liệu mẫu cho lộ trình học (3 hồ sơ người học)
  ds/passjlpt/             Bản sao design system Pass JLPT
    tokens.css             Biến màu, khoảng cách, bo góc, font (sáng/tối)
    tokens.json            Token gốc
    components/bundle.css  Style của component
    components/bundle.js   Component React (window.PassJlpt)
```

Các file `.dc.html` là định dạng Design Component của Claude Design: HTML có thêm `<x-dc>`, `<sc-if>`, `<sc-for>`, `<x-import>`, `<dc-import>` và một lớp `Component extends DCLogic`. Chúng cần runtime của canvas (`support.js`) để chạy, nên mở trực tiếp trên trình duyệt sẽ không hiển thị đúng. Dùng làm tài liệu tham chiếu khi code bản Android (Jetpack Compose), iOS (SwiftUI) và web (Next.js).

Mỗi file `…Desktop.dc.html` là bản web/desktop của màn mobile cùng tên. Các file ngắn như `…Dark.dc.html` hay `PracticePart4.dc.html` chỉ gắn một màn khác với tham số khác (giao diện tối, Part khác, nền tảng khác).

## Danh sách màn hình

### 0a · Onboarding lần đầu (12)
| File | Màn |
| --- | --- |
| `OnboardWelcome.dc.html` | Chào mừng · Sáng |
| `OnboardGoal.dc.html` | Mục tiêu · Sáng |
| `OnboardLevel.dc.html` | Trình độ hiện tại · Sáng |
| `OnboardDate.dc.html` | Ngày thi dự định · Sáng |
| `OnboardReady.dc.html` | Lộ trình đã sẵn sàng · Sáng |
| `OnboardWelcomeDark.dc.html` | Chào mừng · Tối |
| `OnboardGoalDark.dc.html` | Mục tiêu · Tối |
| `OnboardLevelDark.dc.html` | Trình độ hiện tại · Tối |
| `OnboardDateDark.dc.html` | Ngày thi dự định · Tối |
| `OnboardReadyDark.dc.html` | Lộ trình đã sẵn sàng · Tối |
| `OnboardReminder.dc.html` | Bật nhắc học (sau khi xác thực email) · Sáng |
| `OnboardReminderDark.dc.html` | Bật nhắc học · Tối |

### 0 · Đăng nhập & đăng ký (10)
| File | Màn |
| --- | --- |
| `Welcome.dc.html` | Chào mừng · giới thiệu · Mobile |
| `SignUp.dc.html` | Đăng ký · Mobile |
| `SignIn.dc.html` | Đăng nhập · Mobile |
| `VerifyEmail.dc.html` | Xác minh email OTP · Mobile |
| `ForgotPassword.dc.html` | Quên mật khẩu · Mobile |
| `ResetPassword.dc.html` | Đặt mật khẩu mới · Mobile |
| `SessionExpired.dc.html` | Hết phiên đăng nhập · Mobile |
| `AuthDesktop.dc.html` | Đăng nhập & đăng ký · Desktop |
| `GoalSetup.dc.html` | Thiết lập mục tiêu · Mobile |
| `GoalSetupDesktop.dc.html` | Thiết lập mục tiêu · Desktop |

### 1 · Trang chủ & luyện tập (12)
| File | Màn |
| --- | --- |
| `Main.dc.html` | Trang chủ · Mobile |
| `PracticeHub.dc.html` | Luyện theo Part · Mobile |
| `PracticePart5.dc.html` | Luyện Part 5 · có giải thích · Mobile |
| `Dictation.dc.html` | Nghe chép chính tả · Mobile |
| `HomeDesktop.dc.html` | Trang chủ · Desktop |
| `PracticeHubDesktop.dc.html` | Luyện theo Part · Desktop |
| `PracticePart5Desktop.dc.html` | Luyện Part 5 · Desktop |
| `DictationDesktop.dc.html` | Nghe chép chính tả · Desktop |
| `Notifications.dc.html` | Thông báo · Mobile |
| `NotificationsDesktop.dc.html` | Thông báo · Desktop |
| `LessonComplete.dc.html` | Hoàn thành bài học · Mobile |
| `LessonCompleteDesktop.dc.html` | Hoàn thành bài học · Desktop |

### 2 · Thi thử TOEIC (18)
| File | Màn |
| --- | --- |
| `ExamList.dc.html` | Danh sách đề · Mobile |
| `ExamIntro.dc.html` | Trước khi thi · cấu trúc đề · Mobile |
| `ExamPart1.dc.html` | Part 1 · Photographs · Mobile |
| `ExamPart2.dc.html` | Part 2 · Question-Response · Mobile |
| `ExamPart3.dc.html` | Part 3–4 · Conversations & Talks · Mobile |
| `ExamPart5.dc.html` | Part 5 · Incomplete Sentences · Mobile |
| `ExamPart6.dc.html` | Part 6 · Text Completion · Mobile |
| `ExamPart7.dc.html` | Part 7 · Multiple Passages · Mobile |
| `ExamResult.dc.html` | Kết quả · 10–990 · Mobile |
| `AnswerReview.dc.html` | Xem lại câu sai · transcript · Mobile |
| `ExamPart7Desktop.dc.html` | Part 7 · chia đôi màn · Desktop |
| `ExamListDesktop.dc.html` | Danh sách đề · Desktop |
| `ExamIntroDesktop.dc.html` | Trước khi thi · Desktop |
| `ExamListeningDesktop.dc.html` | Listening Part 1–4 · Desktop |
| `ExamReadingDesktop.dc.html` | Reading Part 5–6 · Desktop |
| `ExamResultDesktop.dc.html` | Kết quả · Desktop |
| `AnswerReviewDesktop.dc.html` | Xem lại câu sai · Desktop |
| `ReportQuestion.dc.html` | Báo lỗi câu hỏi · Mobile |

### 3 · Từ vựng (16)
| File | Màn |
| --- | --- |
| `VocabReview.dc.html` | Ôn từ vựng TOEIC · Mobile |
| `Vocab.dc.html` | Từ vựng · Mobile |
| `VocabLearn.dc.html` | Học từ mới · Mobile |
| `WordDetail.dc.html` | Chi tiết từ · Mobile |
| `Notebook.dc.html` | Sổ từ của tôi · Mobile |
| `MatchPairs.dc.html` | Ghép cặp nhanh · Mobile |
| `VocabDesktop.dc.html` | Từ vựng · Desktop |
| `VocabLearnDesktop.dc.html` | Học từ mới · Desktop |
| `VocabReviewDesktop.dc.html` | Ôn từ vựng · Desktop |
| `WordDetailDesktop.dc.html` | Chi tiết từ · Desktop |
| `NotebookDesktop.dc.html` | Sổ từ của tôi · Desktop |
| `MatchPairsDesktop.dc.html` | Ghép cặp nhanh · Desktop |
| `VocabSearch.dc.html` | Tìm từ vựng · Mobile |
| `Dictionary.dc.html` | Từ điển · Mobile |
| `VocabSearchDesktop.dc.html` | Tìm từ vựng · Desktop |
| `DictionaryDesktop.dc.html` | Từ điển · Desktop |

### 4 · Tài khoản & tiến độ (14)
| File | Màn |
| --- | --- |
| `Account.dc.html` | Tài khoản · Mobile |
| `Settings.dc.html` | Cài đặt · Mobile |
| `Stats.dc.html` | Thống kê · Mobile |
| `Paywall.dc.html` | Gói Plus · Mobile |
| `AccountDesktop.dc.html` | Tài khoản & cài đặt · Desktop |
| `StatsDesktop.dc.html` | Thống kê · Desktop |
| `PaywallDesktop.dc.html` | Gói Plus · Desktop |
| `Achievements.dc.html` | Chuỗi ngày & huy hiệu · Mobile |
| `Downloads.dc.html` | Học ngoại tuyến · Mobile |
| `Subscription.dc.html` | Gói của tôi · Mobile |
| `DeleteAccount.dc.html` | Xoá tài khoản · Mobile |
| `AchievementsDesktop.dc.html` | Chuỗi ngày & huy hiệu · Desktop |
| `SubscriptionDesktop.dc.html` | Gói của tôi · Desktop |
| `DeleteAccountDesktop.dc.html` | Xoá tài khoản · Desktop |

### 5 · Website (12)
| File | Màn |
| --- | --- |
| `Landing.dc.html` | Trang chủ website |
| `Pricing.dc.html` | Bảng giá |
| `Download.dc.html` | Tải app |
| `Blog.dc.html` | Blog |
| `BlogPost.dc.html` | Bài viết · Cấu trúc đề TOEIC |
| `Help.dc.html` | Trung tâm trợ giúp |
| `Legal.dc.html` | Điều khoản & quyền riêng tư |
| `ErrorPage.dc.html` | Trang lỗi · 404 / 500 / bảo trì |
| `LandingMobile.dc.html` | Trang chủ website · Mobile |
| `PricingMobile.dc.html` | Bảng giá · Mobile |
| `WebNav.dc.html` | Thành phần · Thanh điều hướng |
| `WebFooter.dc.html` | Thành phần · Chân trang |

### 6 · Ngữ pháp (4)
| File | Màn |
| --- | --- |
| `Grammar.dc.html` | Ngữ pháp · danh sách · Mobile |
| `GrammarDetail.dc.html` | Ngữ pháp · Although / Despite · Mobile |
| `GrammarDesktop.dc.html` | Ngữ pháp · danh sách · Desktop |
| `GrammarDetailDesktop.dc.html` | Ngữ pháp · Although / Despite · Desktop |

### 7 · Lộ trình học (9)
| File | Màn |
| --- | --- |
| `Roadmap.dc.html` | Lộ trình · Minh Anh (500 → 750) · Sáng |
| `RoadmapDark.dc.html` | Lộ trình · Minh Anh · Tối |
| `RoadmapLanHuong.dc.html` | Lộ trình · Lan Hương (mới bắt đầu, chưa chốt ngày) · Tối |
| `RoadmapQuocBao.dc.html` | Lộ trình · Quốc Bảo (785 → 900) · Sáng |
| `RoadmapDesktop.dc.html` | Lộ trình học · Desktop |
| `PlacementTest.dc.html` | Bài kiểm tra đầu vào · Mobile |
| `PlacementResult.dc.html` | Kết quả kiểm tra đầu vào · Mobile |
| `PlacementTestDesktop.dc.html` | Bài kiểm tra đầu vào · Desktop |
| `PlacementResultDesktop.dc.html` | Kết quả kiểm tra đầu vào · Desktop |

### 8 · Từ vựng màn hình khoá (9)
| File | Màn |
| --- | --- |
| `LockIOSWidgets.dc.html` | iOS · Widget trên màn hình khoá |
| `LockIOSLive.dc.html` | iOS · Live Activity ôn nhanh (bấm được trên màn hình khoá) |
| `LockIOSNotif.dc.html` | iOS · Thông báo từ mới, giữ để mở rộng |
| `LockAndroidNotif.dc.html` | Android · Thông báo từ vựng có nút trên màn hình khoá |
| `LockAndroidWidgets.dc.html` | Android · Trang widget màn hình khoá (Android 16 QPR2, máy hỗ trợ) |
| `LockScreenSetup.dc.html` | Cài đặt học trên màn hình khoá · iOS · Sáng |
| `LockScreenSetupAndroid.dc.html` | Cài đặt học trên màn hình khoá · Android · Tối |
| `LockScreenGuide.dc.html` | Hướng dẫn thêm widget · iOS |
| `LockScreenGuideAndroid.dc.html` | Hướng dẫn thêm widget · Android |

### 9 · Luyện theo Part & ôn tập (18)
| File | Màn |
| --- | --- |
| `PracticePart1.dc.html` | Luyện Part 1 · đã chữa |
| `PracticePart2.dc.html` | Luyện Part 2 · đang làm |
| `PracticeListening.dc.html` | Luyện Part 3 · lời thoại, giọng đọc, chữa |
| `PracticePart4.dc.html` | Luyện Part 4 · có biểu đồ · tối |
| `MistakeBank.dc.html` | Ôn câu sai & câu đã lưu |
| `PracticeListeningDesktop.dc.html` | Luyện nghe · Desktop |
| `MistakeBankDesktop.dc.html` | Ôn câu sai · Desktop |
| `PracticePart6.dc.html` | Luyện Part 6 · điền đoạn, đã chữa |
| `PracticeReading.dc.html` | Luyện Part 7 · hai văn bản, tô bằng chứng |
| `PracticeReadingDesktop.dc.html` | Luyện đọc · Desktop hai cột |
| `SectionTest.dc.html` | Thi theo phần |
| `PartTips.dc.html` | Mẹo từng Part (đổi Part ở trên) |
| `Paraphrase.dc.html` | Luyện bẫy đồng nghĩa |
| `AskQuestion.dc.html` | Hỏi thêm về câu này |
| `SectionTestDesktop.dc.html` | Thi theo phần · Desktop |
| `PartTipsDesktop.dc.html` | Mẹo từng Part · Desktop |
| `AudioShowcase.dc.html` | Trình phát âm thanh · các kiểu |
| `AudioBar.dc.html` | AudioBar · component |

## Quy ước thiết kế

- Nền sáng dùng xám trung tính (`palette.css`), không dùng nền vàng nhạt. Giao diện tối theo token của Pass JLPT.
- Mỗi màn chỉ có một nút chính.
- Phát âm từ vựng có hai nút nghe: UK và US. Bài luyện nghe dùng 4 giọng như đề thật: Mỹ, Anh, Canada, Úc.
- Trình phát âm thanh: luyện tập có tua, lùi/tới 5 giây, tốc độ 0,75× / 1× / 1,25×, lặp lại; thi thử chỉ phát một lần, không tua.

## Ghi chú

- Cấu trúc đề theo TOEIC Listening & Reading: 200 câu, Listening khoảng 45 phút (Part 1–4: 6, 25, 39, 30 câu), Reading 75 phút (Part 5–7: 30, 16, 54 câu). Điểm mỗi phần 5–495, tổng 10–990.
- Số liệu, đề và điểm trong màn hình là dữ liệu mẫu. Điểm quy đổi là ước tính, không phải điểm chính thức.
- Chỗ còn để trống cần điền: ảnh đề Part 1, logo Google/Apple chính thức, thời hạn mã xác minh (`[X] phút`).
