# Dữ liệu mẫu · Lộ trình học Pass TOEIC

File `roadmap-sample.json` chứa dữ liệu mẫu cho onboarding và màn Lộ trình. Dùng để dựng UI, viết test và seed database khi phát triển. Mọi `id` là UUID v4 ngẫu nhiên; `id` nằm trong `contentRef` là tham chiếu tới `catalog`, không phải id mới. Chữ hiển thị có dạng `{ "vi": ..., "en": ... }` để thêm ngôn ngữ sau.

## 3 người học mẫu

| Người học | Onboarding | Lộ trình | Thời điểm dữ liệu (`asOf`) |
|---|---|---|---|
| Minh Anh | Tự đánh giá Trung cấp (~500) → 750, thi 14/3/2027, 40 phút/ngày | 14 tuần, chặng 4/6/4 | 31/1/2027 · tuần 9, còn 42 ngày, đã thi thử 4 lần |
| Lan Hương | Mới bắt đầu (~250) → 550, chưa chốt ngày (4–6 tháng), có bài kiểm tra đầu vào | 20 tuần, chặng 6/9/5 | 7/12/2026 · ngày đầu, chưa có điểm |
| Quốc Bảo | Đã có điểm 785 (L 420, R 365) → 900, thi 24/1/2027, 60 phút/ngày | 9 tuần, chặng 2/4/3 | 7/12/2026 · tuần 3, còn 48 ngày |

Minh Anh khớp với số liệu đang vẽ trên Trang chủ và màn Lộ trình.

## Cấu trúc

```
schemaVersion, generatedAt, description
enums                 các giá trị hợp lệ của từng trường trạng thái/loại
levelBands[]          4 mức tự đánh giá: key, title, min, max, estimate
catalog
  vocabDecks[]        id, slug, title, wordCount
  grammarTopics[]     id, slug, title, parts
  mockTests[]         id, slug, title, kind (full|mini|placement), questionCount, minutes
learners[]
  id, displayName, locale, asOf
  onboarding          completedAt, targetScore, reasons[], level, examDate | examWindow, placementTest, theme
    level             mode "self": band, estimatedScore
                      mode "score": band, total, listening, reading, takenOn
  plan                id, version, status, createdAt, startDate, endDate, examDate,
                      totalWeeks, currentWeek, dailyMinutes, baselineScore, targetScore
    phases[]          id, order, key, title, color, focus, weekFrom, weekTo, status,
                      exitCriteria { type, minScore, atWeek }
    weeks[]           id, number, phaseId, startDate, endDate, title, status, lessonsDone, lessonsTotal
      lessons[]       id, order, type, mode, title, description, part, estMinutes, itemCount,
                      status, stars, result, completedOn, contentRef { kind, id }
  progress
    streakDays
    predictedScore    total, listening, reading, updatedAt (null khi chưa có dữ liệu)
    mockTestResults[] id, mockTestId, mockTestTitle, kind, weekNumber, takenOn, listening, reading, total
    projection[]      weekNumber, score (điểm dự kiến để vẽ biểu đồ)
    today             date, plannedMinutes, tasks[] { id, type, title, estMinutes, status, detail, contentRef, completedAt }
```

`lesson.result` tuỳ loại bài: `{correct, total}` cho bài làm câu hỏi, `{learned, total}` cho từ vựng, `{mockTestResultId, total, listening, reading}` cho đề thi thử. `stars` (1–3) chỉ có ở bài đã xong, trừ đề thi thử và rương.

## Quy tắc sinh lộ trình dùng trong mẫu

- **Số tuần:** có ngày thi thì tính từ ngày bắt đầu đến ngày thi. Chưa có ngày thì lấy theo khoảng đã chọn: `1m` = 4, `2-3m` = 12, `4-6m` = 20 tuần.
- **Chia chặng** theo tỉ lệ khoảng 30% / 45% / 25%: Xây nền, Tăng tốc, Về đích (màu tím, cam san hô, xanh bạc hà như trên UI).
- **Điều kiện qua chặng:** điểm gốc + 25% khoảng cách tới mục tiêu ở chặng 1, + 80% ở chặng 2, làm tròn xuống bội số 25. Chặng 3 cần đạt mục tiêu ở 2 đề liên tiếp.
- **Tuần chuẩn:** 3–5 bài theo chặng, sau đó là "Ôn câu sai trong tuần" và "Rương cuối tuần". Tuần có đề thi thử thì chèn bài `exam` trước phần ôn.
- **Trạng thái:** tuần trước tuần hiện tại `done`, sau đó `upcoming`; bài trong tuần hiện tại `done` → `current` → `locked`.
- **Điểm TOEIC L&R:** mỗi phần 5–495, tổng 10–990, luôn là bội số của 5.

Đây là quy tắc để có dữ liệu mẫu hợp lý, chưa phải thuật toán chính thức.

## Gợi ý bảng Supabase

`vocab_decks`, `grammar_topics`, `mock_tests` (catalog) · `onboarding_answers` · `study_plans` · `plan_phases` · `plan_weeks` · `plan_lessons` · `mock_test_results` · `daily_tasks`. Phần chữ nhiều ngôn ngữ để dạng `jsonb` `{vi, en}` hoặc bảng dịch riêng.

`build.py` là script sinh lại file JSON này.
