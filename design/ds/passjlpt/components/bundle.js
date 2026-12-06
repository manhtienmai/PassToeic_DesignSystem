/* @ds-bundle: {"format":4,"namespace":"PassJlpt","components":[{"name":"Icon"},{"name":"Sticker"},{"name":"Button"},{"name":"FilterChip"},{"name":"LevelBadge"},{"name":"Furigana"},{"name":"ProgressBar"},{"name":"ExamTimer"},{"name":"AnswerOption"},{"name":"QuestionCard"},{"name":"QuestionNavigator"},{"name":"VocabCard"},{"name":"ReviewRating"},{"name":"RewardBurst"},{"name":"Skeleton"},{"name":"Mascot"},{"name":"MascotLoader"},{"name":"AchievementBadge"},{"name":"BadgeUnlock"},{"name":"RankChange"},{"name":"AudioPlayer"},{"name":"ScoreBreakdown"},{"name":"Logo"},{"name":"Hero"},{"name":"PricingCard"},{"name":"PricingToggle"},{"name":"PlanPicker"},{"name":"Faq"},{"name":"SiteFooter"},{"name":"CookieBanner"},{"name":"Companion"},{"name":"DataTable"},{"name":"VideoPlayer"},{"name":"Stepper"},{"name":"ListRow"},{"name":"List"},{"name":"Card"},{"name":"Avatar"},{"name":"AvatarGroup"},{"name":"StatTile"},{"name":"BarChart"},{"name":"LineChart"},{"name":"Accordion"},{"name":"StreakCalendar"},{"name":"QuestCard"},{"name":"ChestReveal"},{"name":"StreakProtect"},{"name":"LeaderboardRow"},{"name":"WordBank"},{"name":"MatchTiles"},{"name":"KanaInput"},{"name":"Banner"},{"name":"EmptyState"},{"name":"ErrorState"},{"name":"CountBadge"},{"name":"LeagueBadge"},{"name":"Medal"},{"name":"StreakChip"},{"name":"XpChip"},{"name":"Countdown"},{"name":"TextField"},{"name":"OtpInput"},{"name":"SearchField"},{"name":"Switch"},{"name":"Checkbox"},{"name":"RadioGroup"},{"name":"SegmentedControl"},{"name":"Select"},{"name":"SpeechBubble"},{"name":"Coachmark"},{"name":"Popover"},{"name":"ProgressRing"},{"name":"MiniBars"},{"name":"Spotlight"},{"name":"SectionHeader"},{"name":"WordChip"},{"name":"Slider"},{"name":"DatePicker"},{"name":"DictionaryCard"},{"name":"KanjiStroke"},{"name":"LessonHeader"},{"name":"CheckBar"},{"name":"SessionSummary"},{"name":"TabBar"},{"name":"Sidebar"},{"name":"TopBar"},{"name":"Tabs"},{"name":"Breadcrumb"},{"name":"Pagination"},{"name":"BottomSheet"},{"name":"Dialog"},{"name":"Toast"},{"name":"Menu"},{"name":"Tooltip"},{"name":"PathNode"},{"name":"UnitBanner"},{"name":"LearningPath"},{"name":"Sfx"},{"name":"ListenButtons"},{"name":"SpeakButton"},{"name":"WritingPad"},{"name":"HomeWidget"}]} */
(function () {
  'use strict';
  var React = window.React;
  var h = React.createElement;

  function cx() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ');
  }
  function omit(obj, keys) {
    var out = {};
    for (var k in obj) if (Object.prototype.hasOwnProperty.call(obj, k) && keys.indexOf(k) < 0) out[k] = obj[k];
    return out;
  }





  /* ---------- Icons: "Bo" set — 24px grid, round 2.25 stroke, soft corners; class f = duo fill ---------- */
  var ICON_SVG = {"home": "<path class=\"f\" d=\"M4 11.2 L12 4.5 L20 11.2 V18.8 A1.7 1.7 0 0 1 18.3 20.5 H5.7 A1.7 1.7 0 0 1 4 18.8 Z\"></path><path d=\"M10 20.5 V16 A2 2 0 0 1 14 16 V20.5\"></path>", "exam": "<rect class=\"f\" x=\"5\" y=\"3\" width=\"14\" height=\"18\" rx=\"3\"></rect><path d=\"M8.5 7.5 H15.5\"></path><path d=\"M8.5 11 H13\"></path><path d=\"M9 15.6 L10.9 17.4 L15 13.6\"></path>", "bank": "<path class=\"f\" d=\"M6.5 4 H17.5 A2.5 2.5 0 0 1 20 6.5 V14 A2.5 2.5 0 0 1 17.5 16.5 H12 L7.5 20 V16.5 H6.5 A2.5 2.5 0 0 1 4 14 V6.5 A2.5 2.5 0 0 1 6.5 4 Z\"></path><path d=\"M10 8.6 A2.1 2.1 0 1 1 13 10.5 C12.3 10.9 12 11.3 12 12\"></path><circle cx=\"12\" cy=\"14.2\" r=\"1.05\" fill=\"currentColor\" stroke=\"none\"></circle>", "vocab": "<rect class=\"f\" x=\"8.5\" y=\"3\" width=\"11.5\" height=\"15\" rx=\"2.5\" transform=\"rotate(9 14 10.5)\"></rect><rect class=\"f\" x=\"4\" y=\"6\" width=\"11.5\" height=\"15\" rx=\"2.5\"></rect><path d=\"M7.2 11 H12.3\"></path><path d=\"M7.2 14.5 H10.5\"></path>", "grammar": "<path class=\"f\" d=\"M3 6 C6 4.6 9 4.8 12 6.6 V19.6 C9 17.8 6 17.6 3 19 Z\"></path><path class=\"f\" d=\"M21 6 C18 4.6 15 4.8 12 6.6 V19.6 C15 17.8 18 17.6 21 19 Z\"></path>", "user": "<circle class=\"f\" cx=\"12\" cy=\"8.3\" r=\"3.8\"></circle><path class=\"f\" d=\"M4.8 20.2 C4.8 16.3 8 13.8 12 13.8 S19.2 16.3 19.2 20.2 Z\"></path>", "games": "<path class=\"f\" d=\"M7.2 7.5 H16.8 A4.6 4.6 0 0 1 21.2 13.4 L20.2 16.8 A2.3 2.3 0 0 1 16.3 17.7 L14.6 15.8 H9.4 L7.7 17.7 A2.3 2.3 0 0 1 3.8 16.8 L2.8 13.4 A4.6 4.6 0 0 1 7.2 7.5 Z\"></path><path d=\"M7.6 10.4 V13.4\"></path><path d=\"M6.1 11.9 H9.1\"></path><circle cx=\"15.6\" cy=\"10.9\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"17.6\" cy=\"12.9\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"></circle>", "trophy": "<path class=\"f\" d=\"M7 4 H17 V8.5 A5 5 0 0 1 7 8.5 Z\"></path><path d=\"M7 5.5 H4.6 C4.6 8 5.8 9.6 7.6 10\"></path><path d=\"M17 5.5 H19.4 C19.4 8 18.2 9.6 16.4 10\"></path><path d=\"M12 13.5 V16.5\"></path><path class=\"f\" d=\"M8.5 20.5 H15.5 A1 1 0 0 0 14.6 17 H9.4 A1 1 0 0 0 8.5 20.5 Z\"></path>", "chart": "<rect class=\"f\" x=\"4\" y=\"12\" width=\"4.2\" height=\"8.5\" rx=\"1.6\"></rect><rect class=\"f\" x=\"9.9\" y=\"6.5\" width=\"4.2\" height=\"14\" rx=\"1.6\"></rect><rect class=\"f\" x=\"15.8\" y=\"9.5\" width=\"4.2\" height=\"11\" rx=\"1.6\"></rect>", "bell": "<path class=\"f\" d=\"M6 16.5 V11 A6 6 0 0 1 18 11 V16.5 L19.5 18.5 H4.5 Z\"></path><path d=\"M10 20.5 A2 2 0 0 0 14 20.5\"></path><path d=\"M12 3.5 V5\"></path>", "search": "<circle class=\"f\" cx=\"10.8\" cy=\"10.8\" r=\"6.3\"></circle><path d=\"M15.6 15.6 L20 20\"></path><path d=\"M8.2 8.7 A3 3 0 0 1 10.6 7.4\"></path>", "settings": "<path class=\"f\" d=\"M12.00 3.40 L14.53 5.90 L18.08 5.92 L18.10 9.47 L20.60 12.00 L18.10 14.53 L18.08 18.08 L14.53 18.10 L12.00 20.60 L9.47 18.10 L5.92 18.08 L5.90 14.53 L3.40 12.00 L5.90 9.47 L5.92 5.92 L9.47 5.90Z\"></path><circle cx=\"12\" cy=\"12\" r=\"2.6\"></circle>", "menu": "<path d=\"M4 7 H20\"></path><path d=\"M4 12 H20\"></path><path d=\"M4 17 H13\"></path>", "leaderboard": "<rect class=\"f\" x=\"3.5\" y=\"11\" width=\"5.5\" height=\"9.5\" rx=\"1.6\"></rect><rect class=\"f\" x=\"9.25\" y=\"6.5\" width=\"5.5\" height=\"14\" rx=\"1.6\"></rect><rect class=\"f\" x=\"15\" y=\"13.5\" width=\"5.5\" height=\"7\" rx=\"1.6\"></rect><path class=\"f\" d=\"M12.00 1.10 L12.56 2.43 L14.00 2.55 L12.90 3.49 L13.23 4.90 L12.00 4.15 L10.77 4.90 L11.10 3.49 L10.00 2.55 L11.44 2.43Z\"></path>", "back": "<path d=\"M14.5 5.5 L8 12 L14.5 18.5\"></path>", "forward": "<path d=\"M9.5 5.5 L16 12 L9.5 18.5\"></path>", "chevron-down": "<path d=\"M5.5 9 L12 15.5 L18.5 9\"></path>", "chevron-up": "<path d=\"M5.5 15 L12 8.5 L18.5 15\"></path>", "arrow-left": "<path d=\"M19 12 H5\"></path><path d=\"M10.5 6.5 L5 12 L10.5 17.5\"></path>", "arrow-right": "<path d=\"M5 12 H19\"></path><path d=\"M13.5 6.5 L19 12 L13.5 17.5\"></path>", "external": "<path d=\"M13 4.5 H19.5 V11\"></path><path d=\"M19.5 4.5 L11.5 12.5\"></path><path d=\"M17 14.5 V18 A2 2 0 0 1 15 20 H6 A2 2 0 0 1 4 18 V9 A2 2 0 0 1 6 7 H9.5\"></path>", "arrow-up": "<path d=\"M12 19 V5\"></path><path d=\"M6.5 10.5 L12 5 L17.5 10.5\"></path>", "arrow-down": "<path d=\"M12 5 V19\"></path><path d=\"M6.5 13.5 L12 19 L17.5 13.5\"></path>", "more-vertical": "<circle cx=\"12\" cy=\"6\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"12\" cy=\"18\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle>", "tag": "<path class=\"f\" d=\"M3.5 4.8 V11.3 A1.6 1.6 0 0 0 4 12.4 L11.6 20 A1.6 1.6 0 0 0 13.9 20 L20 13.9 A1.6 1.6 0 0 0 20 11.6 L12.4 4 A1.6 1.6 0 0 0 11.3 3.5 H4.8 A1.3 1.3 0 0 0 3.5 4.8 Z\"></path><circle cx=\"8\" cy=\"8\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"></circle>", "folder": "<path class=\"f\" d=\"M3.5 7 A2 2 0 0 1 5.5 5 H9.6 L11.6 7.2 H18.5 A2 2 0 0 1 20.5 9.2 V17.5 A2 2 0 0 1 18.5 19.5 H5.5 A2 2 0 0 1 3.5 17.5 Z\"></path>", "camera": "<path class=\"f\" d=\"M4.5 8 H7.8 L9.4 5.5 H14.6 L16.2 8 H19.5 A1.5 1.5 0 0 1 21 9.5 V18 A1.5 1.5 0 0 1 19.5 19.5 H4.5 A1.5 1.5 0 0 1 3 18 V9.5 A1.5 1.5 0 0 1 4.5 8 Z\"></path><circle cx=\"12\" cy=\"13.5\" r=\"3.4\"></circle>", "close": "<path d=\"M6.5 6.5 L17.5 17.5\"></path><path d=\"M17.5 6.5 L6.5 17.5\"></path>", "check": "<path d=\"M5 12.5 L9.5 17 L19 7.5\"></path>", "plus": "<path d=\"M12 5 V19\"></path><path d=\"M5 12 H19\"></path>", "minus": "<path d=\"M5 12 H19\"></path>", "more": "<circle cx=\"6\" cy=\"12\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"18\" cy=\"12\" r=\"1.7\" fill=\"currentColor\" stroke=\"none\"></circle>", "edit": "<path class=\"f\" d=\"M15 4.5 L19.5 9 L9 19.5 H4.5 V15 Z\"></path><path d=\"M12.8 6.7 L17.3 11.2\"></path>", "trash": "<path d=\"M4.5 6.5 H19.5\"></path><path d=\"M9.5 6.5 V5 A1.5 1.5 0 0 1 11 3.5 H13 A1.5 1.5 0 0 1 14.5 5 V6.5\"></path><path class=\"f\" d=\"M6 6.5 L7 19 A1.8 1.8 0 0 0 8.8 20.5 H15.2 A1.8 1.8 0 0 0 17 19 L18 6.5 Z\"></path><path d=\"M10 10.5 V16.5\"></path><path d=\"M14 10.5 V16.5\"></path>", "share": "<circle class=\"f\" cx=\"17.5\" cy=\"5.8\" r=\"2.6\"></circle><circle class=\"f\" cx=\"6.5\" cy=\"12\" r=\"2.6\"></circle><circle class=\"f\" cx=\"17.5\" cy=\"18.2\" r=\"2.6\"></circle><path d=\"M8.8 10.7 L15.2 7.1\"></path><path d=\"M8.8 13.3 L15.2 16.9\"></path>", "copy": "<rect class=\"f\" x=\"8.5\" y=\"8.5\" width=\"11.5\" height=\"11.5\" rx=\"2.6\"></rect><path d=\"M15.5 8.5 V6 A2 2 0 0 0 13.5 4 H6 A2 2 0 0 0 4 6 V13.5 A2 2 0 0 0 6 15.5 H8.5\"></path>", "link": "<path d=\"M10.2 13.8 A4 4 0 0 1 10.2 8.1 L12.3 6 A4 4 0 0 1 18 11.7 L16.6 13.1\"></path><path d=\"M13.8 10.2 A4 4 0 0 1 13.8 15.9 L11.7 18 A4 4 0 0 1 6 12.3 L7.4 10.9\"></path>", "download": "<path d=\"M12 4 V14.5\"></path><path d=\"M7.5 10.5 L12 15 L16.5 10.5\"></path><path d=\"M4.5 16.5 V18 A2 2 0 0 0 6.5 20 H17.5 A2 2 0 0 0 19.5 18 V16.5\"></path>", "upload": "<path d=\"M12 15 V4.5\"></path><path d=\"M7.5 9 L12 4.5 L16.5 9\"></path><path d=\"M4.5 16.5 V18 A2 2 0 0 0 6.5 20 H17.5 A2 2 0 0 0 19.5 18 V16.5\"></path>", "refresh": "<path d=\"M19.5 12 A7.5 7.5 0 1 1 17.3 6.7\"></path><path d=\"M19.5 4.5 V8.5 H15.5\"></path>", "filter": "<path class=\"f\" d=\"M4 5 H20 L14 12.5 V18 L10 20 V12.5 Z\"></path>", "sort": "<path d=\"M7.5 5 V19\"></path><path d=\"M4.5 16 L7.5 19 L10.5 16\"></path><path d=\"M16.5 19 V5\"></path><path d=\"M13.5 8 L16.5 5 L19.5 8\"></path>", "sliders": "<path d=\"M4 7 H11\"></path><path d=\"M17 7 H20\"></path><circle class=\"f\" cx=\"14\" cy=\"7\" r=\"2.6\"></circle><path d=\"M4 17 H7\"></path><path d=\"M13 17 H20\"></path><circle class=\"f\" cx=\"10\" cy=\"17\" r=\"2.6\"></circle>", "logout": "<path d=\"M10 4 H6.5 A2 2 0 0 0 4.5 6 V18 A2 2 0 0 0 6.5 20 H10\"></path><path d=\"M10 12 H20\"></path><path d=\"M16.5 8.5 L20 12 L16.5 15.5\"></path>", "eye": "<path class=\"f\" d=\"M2.5 12 C5 7.6 8.3 5.5 12 5.5 S19 7.6 21.5 12 C19 16.4 15.7 18.5 12 18.5 S5 16.4 2.5 12 Z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle>", "eye-off": "<path class=\"f\" d=\"M2.5 12 C5 7.6 8.3 5.5 12 5.5 S19 7.6 21.5 12 C19 16.4 15.7 18.5 12 18.5 S5 16.4 2.5 12 Z\"></path><circle cx=\"12\" cy=\"12\" r=\"3\"></circle><path d=\"M4 4 L20 20\"></path>", "lock": "<rect class=\"f\" x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"3\"></rect><path d=\"M8 10.5 V8 A4 4 0 0 1 16 8 V10.5\"></path><path d=\"M12 14.3 V16.7\"></path>", "unlock": "<rect class=\"f\" x=\"5\" y=\"10.5\" width=\"14\" height=\"10\" rx=\"3\"></rect><path d=\"M8 10.5 V8 A4 4 0 0 1 15.7 6.4\"></path><path d=\"M12 14.3 V16.7\"></path>", "info": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.8\"></circle><path d=\"M12 11 V16.3\"></path><circle cx=\"12\" cy=\"7.9\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"></circle>", "help": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.8\"></circle><path d=\"M9.7 9.6 A2.4 2.4 0 1 1 13.1 11.8 C12.4 12.2 12 12.7 12 13.5\"></path><circle cx=\"12\" cy=\"16.6\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"></circle>", "alert": "<path class=\"f\" d=\"M10.3 4.6 A2 2 0 0 1 13.7 4.6 L20.8 16.9 A2 2 0 0 1 19.1 19.9 H4.9 A2 2 0 0 1 3.2 16.9 Z\"></path><path d=\"M12 9.5 V13.5\"></path><circle cx=\"12\" cy=\"16.6\" r=\"1.15\" fill=\"currentColor\" stroke=\"none\"></circle>", "check-circle": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.8\"></circle><path d=\"M8 12.3 L10.8 15 L16 9.6\"></path>", "x-circle": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.8\"></circle><path d=\"M9 9 L15 15\"></path><path d=\"M15 9 L9 15\"></path>", "clock": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.6\"></circle><path d=\"M12 7.5 V12 L15 14\"></path>", "timer": "<circle class=\"f\" cx=\"12\" cy=\"13.5\" r=\"7.2\"></circle><path d=\"M12 10 V13.5 L14 15\"></path><path d=\"M10 3.5 H14\"></path><path d=\"M12 3.5 V6.3\"></path><path d=\"M18.2 7.2 L19.6 5.8\"></path>", "calendar": "<rect class=\"f\" x=\"4\" y=\"5.5\" width=\"16\" height=\"15\" rx=\"3\"></rect><path d=\"M4 10 H20\"></path><path d=\"M8.5 3.5 V7.5\"></path><path d=\"M15.5 3.5 V7.5\"></path><circle cx=\"12\" cy=\"15\" r=\"1.3\" fill=\"currentColor\" stroke=\"none\"></circle>", "wifi-off": "<path d=\"M2.5 9 A14 14 0 0 1 21.5 9\"></path><path d=\"M6 12.5 A9 9 0 0 1 18 12.5\"></path><path d=\"M9.5 16 A4 4 0 0 1 14.5 16\"></path><circle cx=\"12\" cy=\"19.5\" r=\"1.2\" fill=\"currentColor\" stroke=\"none\"></circle><path d=\"M4 4 L20 20\"></path>", "cloud-download": "<path class=\"f\" d=\"M7 18.5 A4 4 0 0 1 6.6 10.5 A5.5 5.5 0 0 1 17.2 8.9 A4.3 4.3 0 0 1 17.5 18.5 Z\"></path><path d=\"M12 10.8 V16.2\"></path><path d=\"M9.6 14 L12 16.4 L14.4 14\"></path>", "sun": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"4.2\"></circle><path d=\"M18.80 12.00 L21.00 12.00\"></path><path d=\"M16.81 16.81 L18.36 18.36\"></path><path d=\"M12.00 18.80 L12.00 21.00\"></path><path d=\"M7.19 16.81 L5.64 18.36\"></path><path d=\"M5.20 12.00 L3.00 12.00\"></path><path d=\"M7.19 7.19 L5.64 5.64\"></path><path d=\"M12.00 5.20 L12.00 3.00\"></path><path d=\"M16.81 7.19 L18.36 5.64\"></path>", "moon": "<path class=\"f\" d=\"M20 14.5 A8.5 8.5 0 1 1 9.5 4 A7 7 0 0 0 20 14.5 Z\"></path>", "shield": "<path class=\"f\" d=\"M12 3 L19.5 6 V11.5 C19.5 16.1 16.4 19.5 12 21 C7.6 19.5 4.5 16.1 4.5 11.5 V6 Z\"></path><path d=\"M9 12 L11 14 L15 10\"></path>", "book": "<path class=\"f\" d=\"M5.5 18.5 V5.5 A2 2 0 0 1 7.5 3.5 H19 V17 H7.5 A2 2 0 0 0 5.5 19 A1.8 1.8 0 0 0 7.5 20.5 H19\"></path><path d=\"M9.5 8 H15\"></path>", "notebook": "<rect class=\"f\" x=\"5.5\" y=\"3.5\" width=\"13.5\" height=\"17\" rx=\"2.6\"></rect><path d=\"M5.5 7.5 H3.5\"></path><path d=\"M5.5 12 H3.5\"></path><path d=\"M5.5 16.5 H3.5\"></path><path d=\"M9.5 8 H15\"></path><path d=\"M9.5 11.5 H13.5\"></path>", "layers": "<path class=\"f\" d=\"M12 4 L20.5 8.5 L12 13 L3.5 8.5 Z\"></path><path d=\"M3.5 12.5 L12 17 L20.5 12.5\"></path><path d=\"M3.5 16.5 L12 21 L20.5 16.5\"></path>", "headphones": "<path d=\"M4 15 V12 A8 8 0 0 1 20 12 V15\"></path><rect class=\"f\" x=\"3\" y=\"13.5\" width=\"4.6\" height=\"7\" rx=\"2\"></rect><rect class=\"f\" x=\"16.4\" y=\"13.5\" width=\"4.6\" height=\"7\" rx=\"2\"></rect>", "mic": "<rect class=\"f\" x=\"9\" y=\"3.5\" width=\"6\" height=\"11\" rx=\"3\"></rect><path d=\"M5.5 11 A6.5 6.5 0 0 0 18.5 11\"></path><path d=\"M12 17.5 V20.5\"></path>", "brush": "<path class=\"f\" d=\"M13.8 4.2 A2 2 0 0 1 16.6 4.2 L19.8 7.4 A2 2 0 0 1 19.8 10.2 L12.4 17.6 L6.4 11.6 Z\"></path><path d=\"M6.4 11.6 L4.9 15.6 C4.4 17.2 3.4 18.6 2.5 19.4 C4.8 19.6 8 18.6 9.6 16.8 L12.4 17.6\"></path>", "keyboard": "<rect class=\"f\" x=\"2.5\" y=\"6\" width=\"19\" height=\"12\" rx=\"3\"></rect><path d=\"M6.2 10 H6.3\"></path><path d=\"M9.7 10 H9.8\"></path><path d=\"M13.2 10 H13.3\"></path><path d=\"M16.7 10 H16.8\"></path><path d=\"M8 14.2 H16\"></path>", "text-size": "<path d=\"M3.5 19 L8.5 6 L13.5 19\"></path><path d=\"M5.3 15 H11.7\"></path><circle class=\"f\" cx=\"17.9\" cy=\"16.2\" r=\"2.7\"></circle><path d=\"M20.6 13 V19\"></path>", "translate": "<rect class=\"f\" x=\"2.8\" y=\"3.8\" width=\"11\" height=\"11\" rx=\"2.6\"></rect><path d=\"M5.8 12.3 L8.3 6.6 L10.8 12.3\"></path><path d=\"M6.8 10.4 H9.8\"></path><rect class=\"f\" x=\"10.2\" y=\"9.2\" width=\"11\" height=\"11\" rx=\"2.6\"></rect><path d=\"M13.3 13 H18.3\"></path><path d=\"M15.8 11.8 V13\"></path><path d=\"M14 18.1 C16 17.5 17.4 16 17.9 13.6\"></path><path d=\"M15 15.4 C15.8 16.8 17 17.6 18.6 18\"></path>", "furigana": "<path d=\"M8 4.5 H8.1\"></path><path d=\"M12 4.5 H12.1\"></path><path d=\"M16 4.5 H16.1\"></path><rect class=\"f\" x=\"5\" y=\"8\" width=\"14\" height=\"12.5\" rx=\"2.8\"></rect><path d=\"M8.8 12 H15.2\"></path><path d=\"M12 10.5 V17.6\"></path><path d=\"M8.8 16.8 H15.2\"></path>", "play": "<path class=\"f\" d=\"M8 5.6 V18.4 A1.1 1.1 0 0 0 9.7 19.3 L19.6 12.9 A1.1 1.1 0 0 0 19.6 11.1 L9.7 4.7 A1.1 1.1 0 0 0 8 5.6 Z\"></path>", "pause": "<rect class=\"f\" x=\"6.3\" y=\"5\" width=\"4.2\" height=\"14\" rx=\"1.6\"></rect><rect class=\"f\" x=\"13.5\" y=\"5\" width=\"4.2\" height=\"14\" rx=\"1.6\"></rect>", "replay": "<path d=\"M4.5 12 A7.5 7.5 0 1 0 6.7 6.7\"></path><path d=\"M4.5 4.5 V8.5 H8.5\"></path>", "rewind": "<path d=\"M11.5 6 L6 12 L11.5 18\"></path><path d=\"M18 6 L12.5 12 L18 18\"></path>", "skip": "<path d=\"M12.5 6 L18 12 L12.5 18\"></path><path d=\"M6 6 L11.5 12 L6 18\"></path>", "volume": "<path class=\"f\" d=\"M4.5 9 H8 L12.5 5 V19 L8 15 H4.5 A1 1 0 0 1 3.5 14 V10 A1 1 0 0 1 4.5 9 Z\"></path><path d=\"M16 9 A4 4 0 0 1 16 15\"></path><path d=\"M18.6 6.4 A7.6 7.6 0 0 1 18.6 17.6\"></path>", "volume-off": "<path class=\"f\" d=\"M4.5 9 H8 L12.5 5 V19 L8 15 H4.5 A1 1 0 0 1 3.5 14 V10 A1 1 0 0 1 4.5 9 Z\"></path><path d=\"M16 9.5 L21 14.5\"></path><path d=\"M21 9.5 L16 14.5\"></path>", "speed": "<path d=\"M4 17.5 A8.5 8.5 0 1 1 20 17.5\"></path><path d=\"M12 13.5 L15.6 9.6\"></path><circle cx=\"12\" cy=\"13.6\" r=\"1.5\" fill=\"currentColor\" stroke=\"none\"></circle>", "shuffle": "<path d=\"M4 7 H6.8 C11.8 7 11.8 17 16.8 17 H20\"></path><path d=\"M4 17 H6.8 C8.4 17 9.4 16 10.3 14.6\"></path><path d=\"M13.5 9.4 C14.4 8 15.4 7 17 7 H20\"></path><path d=\"M17.5 4.5 L20 7 L17.5 9.5\"></path><path d=\"M17.5 14.5 L20 17 L17.5 19.5\"></path>", "lightbulb": "<path class=\"f\" d=\"M9 17 H15 V15.8 C15 14.8 15.6 13.9 16.4 13.2 A6 6 0 1 0 7.6 13.2 C8.4 13.9 9 14.8 9 15.8 Z\"></path><path d=\"M9.6 20.5 H14.4\"></path>", "target": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.6\"></circle><circle cx=\"12\" cy=\"12\" r=\"5\"></circle><circle cx=\"12\" cy=\"12\" r=\"1.6\" fill=\"currentColor\" stroke=\"none\"></circle>", "map": "<circle class=\"f\" cx=\"5\" cy=\"19\" r=\"2\"></circle><path d=\"M7 18.4 C10 17.6 9.6 13.6 12.6 13.4 S16.6 9.6 18.6 9.2\"></path><path d=\"M18.6 9.5 V3.5 H22 L21 5 L22 6.5 H18.6\"></path>", "list": "<path d=\"M9 7 H20\"></path><path d=\"M9 12 H20\"></path><path d=\"M9 17 H20\"></path><circle cx=\"5\" cy=\"7\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"5\" cy=\"12\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"5\" cy=\"17\" r=\"1.4\" fill=\"currentColor\" stroke=\"none\"></circle>", "grid": "<rect class=\"f\" x=\"4\" y=\"4\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect class=\"f\" x=\"13.2\" y=\"4\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect class=\"f\" x=\"4\" y=\"13.2\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect><rect class=\"f\" x=\"13.2\" y=\"13.2\" width=\"6.8\" height=\"6.8\" rx=\"2\"></rect>", "fire": "<path class=\"f\" d=\"M12 21 C8.1 21 5.5 18.4 5.5 14.8 C5.5 11.4 7.9 9.6 9.1 7 C9.7 8.4 10.5 9.3 11.5 9.7 C11.2 7 12.4 4.6 14 3 C14.2 6.2 18.5 8.6 18.5 14.4 C18.5 18.2 15.9 21 12 21 Z\"></path><path d=\"M12 21 C10.3 21 9.2 19.8 9.2 18.2 C9.2 16.6 10.6 15.6 11.4 14.2 C12.8 15.4 14.8 16.6 14.8 18.5 C14.8 19.9 13.7 21 12 21 Z\"></path>", "bolt": "<path class=\"f\" d=\"M13.5 2.5 L5.5 13.5 H11 L10 21.5 L18.5 10.5 H13 Z\"></path>", "star": "<path class=\"f\" d=\"M12.00 3.40 L14.59 9.04 L20.75 9.76 L16.18 13.96 L17.41 20.04 L12.00 17.00 L6.59 20.04 L7.82 13.96 L3.25 9.76 L9.41 9.04Z\"></path>", "heart": "<path class=\"f\" d=\"M12 20 C6 16 3 12.6 3 9 A4.5 4.5 0 0 1 12 7.8 A4.5 4.5 0 0 1 21 9 C21 12.6 18 16 12 20 Z\"></path>", "gift": "<rect class=\"f\" x=\"4\" y=\"9\" width=\"16\" height=\"4.2\" rx=\"1.6\"></rect><path d=\"M5.5 13.2 V19 A1.5 1.5 0 0 0 7 20.5 H17 A1.5 1.5 0 0 0 18.5 19 V13.2\"></path><path d=\"M12 9 V20.5\"></path><path d=\"M12 9 C11 6 7 4.5 6.5 7 C6.1 8.8 9.5 9 12 9 Z\"></path><path d=\"M12 9 C13 6 17 4.5 17.5 7 C17.9 8.8 14.5 9 12 9 Z\"></path>", "crown": "<path class=\"f\" d=\"M4.2 17.5 L3 7.5 L8 11.5 L12 5 L16 11.5 L21 7.5 L19.8 17.5 Z\"></path><path d=\"M4.5 20.5 H19.5\"></path>", "medal": "<path d=\"M8.5 3.5 L11 9.2\"></path><path d=\"M15.5 3.5 L13 9.2\"></path><circle class=\"f\" cx=\"12\" cy=\"15\" r=\"5.6\"></circle><path d=\"M12.00 12.50 L12.73 14.19 L14.57 14.37 L13.19 15.59 L13.59 17.38 L12.00 16.45 L10.41 17.38 L10.81 15.59 L9.43 14.37 L11.27 14.19Z\"></path>", "sparkle": "<path class=\"f\" d=\"M11 3 C11.8 7.3 13.7 9.2 18 10 C13.7 10.8 11.8 12.7 11 17 C10.2 12.7 8.3 10.8 4 10 C8.3 9.2 10.2 7.3 11 3 Z\"></path><path d=\"M18.5 15 C18.8 16.6 19.5 17.2 21 17.5 C19.5 17.8 18.8 18.5 18.5 20 C18.2 18.5 17.5 17.8 16 17.5 C17.5 17.2 18.2 16.6 18.5 15 Z\"></path>", "bookmark": "<path class=\"f\" d=\"M7 3.5 H17 A1.5 1.5 0 0 1 18.5 5 V20.5 L12 16.5 L5.5 20.5 V5 A1.5 1.5 0 0 1 7 3.5 Z\"></path>", "flag": "<path d=\"M5.5 20.5 V4\"></path><path class=\"f\" d=\"M5.5 4.5 H16.5 L14 8.5 L16.5 12.5 H5.5 Z\"></path>", "users": "<circle class=\"f\" cx=\"9\" cy=\"8.5\" r=\"3.3\"></circle><path class=\"f\" d=\"M3 19.5 C3 16.2 5.7 14 9 14 S15 16.2 15 19.5 Z\"></path><circle cx=\"16.6\" cy=\"9\" r=\"2.6\"></circle><path d=\"M16 14.1 C19 13.8 21 15.9 21 19\"></path>", "user-plus": "<circle class=\"f\" cx=\"10\" cy=\"8.5\" r=\"3.5\"></circle><path class=\"f\" d=\"M3.5 20 C3.5 16.4 6.4 14 10 14 S16.5 16.4 16.5 20 Z\"></path><path d=\"M19 7 V13\"></path><path d=\"M16 10 H22\"></path>", "chat": "<path class=\"f\" d=\"M6.5 4 H17.5 A2.5 2.5 0 0 1 20 6.5 V13.5 A2.5 2.5 0 0 1 17.5 16 H11 L6.5 20 V16 A2.5 2.5 0 0 1 4 13.5 V6.5 A2.5 2.5 0 0 1 6.5 4 Z\"></path><path d=\"M8.5 10 H8.6\"></path><path d=\"M12 10 H12.1\"></path><path d=\"M15.5 10 H15.6\"></path>", "megaphone": "<path class=\"f\" d=\"M4 10 V14 A1 1 0 0 0 5 15 H7 L16 19.5 V4.5 L7 9 H5 A1 1 0 0 0 4 10 Z\"></path><path d=\"M8 15 L9 19.5\"></path><path d=\"M19 9.5 A3 3 0 0 1 19 14.5\"></path>", "mail": "<rect class=\"f\" x=\"3\" y=\"5.5\" width=\"18\" height=\"13\" rx=\"3\"></rect><path d=\"M4.2 7.6 L12 13.2 L19.8 7.6\"></path>", "globe": "<circle class=\"f\" cx=\"12\" cy=\"12\" r=\"8.6\"></circle><ellipse cx=\"12\" cy=\"12\" rx=\"3.8\" ry=\"8.6\"></ellipse><path d=\"M3.5 12 H20.5\"></path>", "card": "<rect class=\"f\" x=\"2.5\" y=\"5.5\" width=\"19\" height=\"13\" rx=\"3\"></rect><path d=\"M2.5 10 H21.5\"></path><path d=\"M6 14.8 H10\"></path>", "receipt": "<path class=\"f\" d=\"M6 3.5 H18 V20.5 L16 19.2 L14 20.5 L12 19.2 L10 20.5 L8 19.2 L6 20.5 Z\"></path><path d=\"M9 8 H15\"></path><path d=\"M9 11.5 H15\"></path><path d=\"M9 15 H12\"></path>", "image": "<rect class=\"f\" x=\"3\" y=\"4.5\" width=\"18\" height=\"15\" rx=\"3\"></rect><circle cx=\"9\" cy=\"10\" r=\"1.8\"></circle><path d=\"M3.6 17.4 L8.5 12.5 L12.5 16.5 L15 14 L20.4 19\"></path>", "music": "<path d=\"M9 17.5 V5.5 L19 3.5 V15.5\"></path><circle class=\"f\" cx=\"6.6\" cy=\"17.5\" r=\"2.5\"></circle><circle class=\"f\" cx=\"16.6\" cy=\"15.5\" r=\"2.5\"></circle>", "kumo": "<path class=\"f\" d=\"M7 18.5 A4 4 0 0 1 6.6 10.5 A5.5 5.5 0 0 1 17.2 8.9 A4.3 4.3 0 0 1 17.5 18.5 Z\"></path><circle cx=\"10\" cy=\"14.3\" r=\"1.05\" fill=\"currentColor\" stroke=\"none\"></circle><circle cx=\"14.4\" cy=\"14.3\" r=\"1.05\" fill=\"currentColor\" stroke=\"none\"></circle>", "leaf": "<path class=\"f\" d=\"M5 19 C5 10 10 5 19.5 4.5 C19 14 14 19 5 19 Z\"></path><path d=\"M5 19 L13 11\"></path>", "flower": "<ellipse class=\"f\" cx=\"12.0\" cy=\"7.4\" rx=\"3.4\" ry=\"3.4\"></ellipse><ellipse class=\"f\" cx=\"16.374859974957705\" cy=\"10.578521825875242\" rx=\"3.4\" ry=\"3.4\"></ellipse><ellipse class=\"f\" cx=\"14.703812160545375\" cy=\"15.721478174124758\" rx=\"3.4\" ry=\"3.4\"></ellipse><ellipse class=\"f\" cx=\"9.296187839454625\" cy=\"15.721478174124758\" rx=\"3.4\" ry=\"3.4\"></ellipse><ellipse class=\"f\" cx=\"7.625140025042294\" cy=\"10.578521825875242\" rx=\"3.4\" ry=\"3.4\"></ellipse><circle cx=\"12\" cy=\"12\" r=\"2.4\"></circle>", "mountain": "<path class=\"f\" d=\"M2.5 19.5 L9.6 7.3 A1.4 1.4 0 0 1 10.8 6.6 H13.2 A1.4 1.4 0 0 1 14.4 7.3 L21.5 19.5 Z\"></path><path d=\"M7.9 10.2 L9.6 11.3 L11 10.2 L12.4 11.3 L13.8 10.2 L16.1 11.3\"></path>", "moon-star": "<path class=\"f\" d=\"M16 15.5 A7.5 7.5 0 1 1 8.5 5 A6 6 0 0 0 16 15.5 Z\"></path><path d=\"M18.50 3.40 L19.18 5.07 L20.97 5.20 L19.59 6.36 L20.03 8.10 L18.50 7.15 L16.97 8.10 L17.41 6.36 L16.03 5.20 L17.82 5.07Z\"></path>", "torii": "<path d=\"M3 5.5 C8 6.5 16 6.5 21 5.5\"></path><path d=\"M5 9 H19\"></path><path d=\"M7 6.4 V20.5\"></path><path d=\"M17 6.4 V20.5\"></path><path d=\"M12 6.6 V9\"></path>"};
  var ICON_CATS = {"home": "Điều hướng", "exam": "Điều hướng", "bank": "Điều hướng", "vocab": "Điều hướng", "grammar": "Điều hướng", "user": "Điều hướng", "games": "Điều hướng", "trophy": "Điều hướng", "chart": "Điều hướng", "bell": "Điều hướng", "search": "Điều hướng", "settings": "Điều hướng", "menu": "Điều hướng", "leaderboard": "Điều hướng", "back": "Hành động", "forward": "Hành động", "chevron-down": "Hành động", "chevron-up": "Hành động", "arrow-left": "Hành động", "arrow-right": "Hành động", "external": "Hành động", "arrow-up": "Hành động", "arrow-down": "Hành động", "more-vertical": "Hành động", "tag": "Hành động", "folder": "Hành động", "camera": "Cộng đồng", "close": "Hành động", "check": "Hành động", "plus": "Hành động", "minus": "Hành động", "more": "Hành động", "edit": "Hành động", "trash": "Hành động", "share": "Hành động", "copy": "Hành động", "link": "Hành động", "download": "Hành động", "upload": "Hành động", "refresh": "Hành động", "filter": "Hành động", "sort": "Hành động", "sliders": "Hành động", "logout": "Hành động", "eye": "Hành động", "eye-off": "Hành động", "lock": "Hành động", "unlock": "Hành động", "info": "Trạng thái", "help": "Trạng thái", "alert": "Trạng thái", "check-circle": "Trạng thái", "x-circle": "Trạng thái", "clock": "Trạng thái", "timer": "Trạng thái", "calendar": "Trạng thái", "wifi-off": "Trạng thái", "cloud-download": "Trạng thái", "sun": "Trạng thái", "moon": "Trạng thái", "shield": "Trạng thái", "book": "Học tập", "notebook": "Học tập", "layers": "Học tập", "headphones": "Học tập", "mic": "Học tập", "brush": "Học tập", "keyboard": "Học tập", "text-size": "Học tập", "translate": "Học tập", "furigana": "Học tập", "play": "Học tập", "pause": "Học tập", "replay": "Học tập", "rewind": "Học tập", "skip": "Học tập", "volume": "Học tập", "volume-off": "Học tập", "speed": "Học tập", "shuffle": "Học tập", "lightbulb": "Học tập", "target": "Học tập", "map": "Học tập", "list": "Học tập", "grid": "Học tập", "fire": "Phần thưởng", "bolt": "Phần thưởng", "star": "Phần thưởng", "heart": "Phần thưởng", "gift": "Phần thưởng", "crown": "Phần thưởng", "medal": "Phần thưởng", "sparkle": "Phần thưởng", "bookmark": "Phần thưởng", "flag": "Phần thưởng", "users": "Cộng đồng", "user-plus": "Cộng đồng", "chat": "Cộng đồng", "megaphone": "Cộng đồng", "mail": "Cộng đồng", "globe": "Cộng đồng", "card": "Cộng đồng", "receipt": "Cộng đồng", "image": "Cộng đồng", "music": "Cộng đồng", "kumo": "Biểu tượng", "leaf": "Biểu tượng", "flower": "Biểu tượng", "mountain": "Biểu tượng", "moon-star": "Biểu tượng", "torii": "Biểu tượng"};
  function Icon(p) {
    var name = ICON_SVG[p.name] ? p.name : 'help';
    var size = p.size || 20;
    var a11y = p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': true, focusable: 'false' };
    return h('svg', Object.assign({
      className: cx('jp-icon', p.variant === 'duo' && 'jp-icon-duo', p.animate && 'jp-ic-' + p.animate, p.className),
      viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
      strokeWidth: p.weight === 'bold' ? 2.75 : 2.25, strokeLinecap: 'round', strokeLinejoin: 'round',
      style: p.style, dangerouslySetInnerHTML: { __html: ICON_SVG[name] }
    }, a11y));
  }
  Icon.names = Object.keys(ICON_SVG);
  Icon.categories = ICON_CATS;
  ICON_SVG.cross = ICON_SVG.close; /* legacy alias */

  /* ---------- Stickers: colourful spot icons in the Kumo art style (ink outline, flat fills, some with faces) ---------- */
  var STICKER_SVG = {"exam": "<rect x=\"10\" y=\"6\" width=\"26\" height=\"34\" rx=\"5\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><circle cx=\"17\" cy=\"16\" r=\"2.3\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"23\" cy=\"16\" r=\"2.3\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"29\" cy=\"16\" r=\"2.3\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"17\" cy=\"24\" r=\"2.3\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"23\" cy=\"24\" r=\"2.3\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"29\" cy=\"24\" r=\"2.3\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M15 32 H27\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><g transform=\"rotate(35 36 30)\"><rect x=\"33\" y=\"16\" width=\"6\" height=\"22\" rx=\"1.5\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M33 38 L36 43 L39 38 Z\" fill=\"#f6d7a7\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"33\" y=\"13\" width=\"6\" height=\"4\" rx=\"1.5\" fill=\"#ffb3c7\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect></g>", "vocab": "<rect x=\"15\" y=\"7\" width=\"24\" height=\"31\" rx=\"5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" transform=\"rotate(10 27 22)\"></rect><rect x=\"9\" y=\"11\" width=\"24\" height=\"31\" rx=\"5\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><text x=\"21\" y=\"33\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">あ</text><path d=\"M14 37.5 H28\" stroke=\"#4db3ff\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path>", "grammar": "<path d=\"M5 13 C11 10 18 10.5 24 14 V39 C18 35.5 11 35 5 38 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M43 13 C37 10 30 10.5 24 14 V39 C30 35.5 37 35 43 38 Z\" fill=\"#ddf0ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M10 20 C13 19 16 19 19 20 M10 26 C13 25 16 25 19 26 M29 20 C32 19 35 19 38 20\" stroke=\"#4db3ff\" stroke-width=\"2.4\" stroke-linecap=\"round\" fill=\"none\"></path>", "listening": "<path d=\"M9 28 V23 A15 15 0 0 1 39 23 V28\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"7\" stroke-linecap=\"round\"></path><path d=\"M9 28 V23 A15 15 0 0 1 39 23 V28\" fill=\"none\" stroke=\"#2253d6\" stroke-width=\"3.2\" stroke-linecap=\"round\"></path><rect x=\"5\" y=\"25\" width=\"10\" height=\"15\" rx=\"4.5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"33\" y=\"25\" width=\"10\" height=\"15\" rx=\"4.5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M20 29 V35 M24 26 V38 M28 30 V34\" stroke=\"#ff8a73\" stroke-width=\"2.8\" stroke-linecap=\"round\"></path>", "reading": "<path d=\"M9 37 V10 A3 3 0 0 1 12 7 H39 V33 H12 A3 3 0 0 0 9 36 A3 3 0 0 0 12 39 H39\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M12 39 A3 3 0 0 1 9 36 A3 3 0 0 1 12 33 H39 V39 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"24\" y=\"26\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">読</text>", "kanji": "<rect x=\"7\" y=\"9\" width=\"30\" height=\"30\" rx=\"6\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><text x=\"22\" y=\"32\" text-anchor=\"middle\" font-size=\"19\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">漢</text><g transform=\"rotate(40 36 20)\"><rect x=\"33\" y=\"4\" width=\"6\" height=\"22\" rx=\"2.5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M33 26 Q36 34 39 26 Z\" fill=\"#1d1b26\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path></g>", "games": "<path d=\"M14 15 H34 A9 9 0 0 1 42.6 26.8 L40.6 33.6 A4.6 4.6 0 0 1 32.8 35.4 L29.4 31.6 H18.6 L15.2 35.4 A4.6 4.6 0 0 1 7.4 33.6 L5.4 26.8 A9 9 0 0 1 14 15 Z\" fill=\"#b9a7ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M15 20.5 V27.5 M11.5 24 H18.5\" stroke=\"#1d1b26\" stroke-width=\"2.8\" stroke-linecap=\"round\"></path><circle cx=\"31\" cy=\"21.5\" r=\"2.2\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"35.5\" cy=\"26\" r=\"2.2\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "streak": "<path d=\"M24 44 C15.5 44 10 38.5 10 30.8 C10 23.6 15 19.6 17.6 14 C18.8 17 20.6 19 22.6 19.8 C22 14 24.6 9 28 5.5 C28.4 12.4 38 17.6 38 30 C38 38.2 32.5 44 24 44 Z\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 44 C19.8 44 17.4 41 17.4 37.4 C17.4 33.6 20.6 31.4 22.4 28.2 C25.6 31 30.6 33.6 30.6 38 C30.6 41.4 28 44 24 44 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.8\" cy=\"34.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.2\" cy=\"34.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.56\" cy=\"36.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.44\" cy=\"36.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.72 36.26 Q24 37.54 25.28 36.26\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.1199999999999999\" stroke-linecap=\"round\"></path>", "xp": "<path d=\"M27.5 4 L10 27 H22 L19.5 44 L38.5 20 H26.5 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"21.3\" cy=\"24.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.7\" cy=\"24.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"19.06\" cy=\"26.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.94\" cy=\"26.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M23.22 26.26 Q24.5 27.54 25.78 26.26\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.1199999999999999\" stroke-linecap=\"round\"></path>", "trophy": "<path d=\"M14 7 H34 V17 A10 10 0 0 1 14 17 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M14 10 H8.5 C8.5 16 11 19.5 15.4 20.4\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M34 10 H39.5 C39.5 16 37 19.5 32.6 20.4\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 27 V33\" stroke=\"#1d1b26\" stroke-width=\"2.6\"></path><path d=\"M16.5 41 H31.5 A2 2 0 0 0 29.6 34 H18.4 A2 2 0 0 0 16.5 41 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 11 L25.4 14 L28.6 14.4 L26.2 16.6 L26.9 19.8 L24 18.2 L21.1 19.8 L21.8 16.6 L19.4 14.4 L22.6 14 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"></path>", "medal": "<path d=\"M15 4 L21 18 L26 16 L20 4 Z\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M33 4 L27 18 L22 16 L28 4 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"24\" cy=\"30\" r=\"12\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"30\" r=\"7.5\" fill=\"#ffe28a\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><text x=\"24\" y=\"34.5\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">1</text>", "target": "<circle cx=\"24\" cy=\"24\" r=\"18\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"24\" r=\"12\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"24\" r=\"6\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"24\" r=\"2.2\" fill=\"#1d1b26\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M24 24 L40 8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><path d=\"M36 6 L42 6 L42 12 L38 12 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "calendar": "<rect x=\"6\" y=\"9\" width=\"36\" height=\"33\" rx=\"6\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M6 15 A6 6 0 0 1 12 9 H36 A6 6 0 0 1 42 15 V19 H6 Z\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M15 5 V12 M33 5 V12\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><text x=\"24\" y=\"36\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">12</text>", "alarm": "<path d=\"M12 39 L9 43 M36 39 L39 43\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><circle cx=\"12\" cy=\"10\" r=\"5\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"36\" cy=\"10\" r=\"5\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"26\" r=\"15\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"24\" cy=\"26\" r=\"11\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><ellipse cx=\"21.0\" cy=\"27\" rx=\"0.9750000000000001\" ry=\"1.275\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.0\" cy=\"27\" rx=\"0.9750000000000001\" ry=\"1.275\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.9\" cy=\"28.95\" rx=\"1.35\" ry=\"0.8250000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.1\" cy=\"28.95\" rx=\"1.35\" ry=\"0.8250000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.8 28.65 Q24 29.85 25.2 28.65\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.0499999999999998\" stroke-linecap=\"round\"></path><path d=\"M24 17.5 V21\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linecap=\"round\"></path>", "gift": "<rect x=\"7\" y=\"18\" width=\"34\" height=\"9\" rx=\"3\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M9.5 27 V39 A3 3 0 0 0 12.5 42 H35.5 A3 3 0 0 0 38.5 39 V27\" fill=\"#ffb4a4\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 18 V42\" stroke=\"#1d1b26\" stroke-width=\"2.6\"></path><rect x=\"21\" y=\"18\" width=\"6\" height=\"24\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\"></rect><path d=\"M24 18 C22 12 14 9 13 14 C12.4 17.4 19 18 24 18 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 18 C26 12 34 9 35 14 C35.6 17.4 29 18 24 18 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "crown": "<path d=\"M8 36 L6 15 L16 23 L24 10 L32 23 L42 15 L40 36 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"8\" y=\"36\" width=\"32\" height=\"6\" rx=\"2\" fill=\"#ffe28a\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><circle cx=\"24\" cy=\"28\" r=\"3\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"15\" cy=\"30\" r=\"2.2\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"33\" cy=\"30\" r=\"2.2\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "star": "<path d=\"M24.00 6.50 L29.41 18.06 L42.07 19.63 L32.75 28.34 L35.17 40.87 L24.00 34.70 L12.83 40.87 L15.25 28.34 L5.93 19.63 L18.59 18.06Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.6\" cy=\"25.5\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.4\" cy=\"25.5\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.22\" cy=\"27.71\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.78\" cy=\"27.71\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.64 27.37 Q24 28.73 25.36 27.37\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.19\" stroke-linecap=\"round\"></path>", "heart": "<path d=\"M24 41 C12 33 6 26.2 6 19 A9 9 0 0 1 24 16.6 A9 9 0 0 1 42 19 C42 26.2 36 33 24 41 Z\" fill=\"#ff8fa8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.6\" cy=\"24\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.4\" cy=\"24\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.22\" cy=\"26.21\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.78\" cy=\"26.21\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.64 25.87 Q24 27.23 25.36 25.87\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.19\" stroke-linecap=\"round\"></path>", "lightbulb": "<path d=\"M17.5 34 H30.5 V31.4 C30.5 29.4 31.8 27.6 33.4 26.2 A12 12 0 1 0 14.6 26.2 C16.2 27.6 17.5 29.4 17.5 31.4 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"18\" y=\"34\" width=\"12\" height=\"7\" rx=\"3\" fill=\"#c9d4e0\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><ellipse cx=\"20.8\" cy=\"19.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.2\" cy=\"19.5\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.56\" cy=\"21.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.44\" cy=\"21.58\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.72 21.26 Q24 22.54 25.28 21.26\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.1199999999999999\" stroke-linecap=\"round\"></path><path d=\"M6 10 L9 12 M42 10 L39 12 M24 1.5 V4.5\" stroke=\"#ffc933\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path>", "plan": "<path d=\"M5 41 C12 40 12 31 20 30 S28 21 36 19\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\" stroke-dasharray=\"0.1 5.5\"></path><circle cx=\"7\" cy=\"40\" r=\"3.6\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M36 21 V5\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path><path d=\"M36 6 H45 L42.5 10 L45 14 H36 Z\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "fuji": "<path d=\"M3 40 L18 13 A2.5 2.5 0 0 1 20.2 11.7 H27.8 A2.5 2.5 0 0 1 30 13 L45 40 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M15.4 17.8 L18 13 A2.5 2.5 0 0 1 20.2 11.7 H27.8 A2.5 2.5 0 0 1 30 13 L32.6 17.8 L29.6 20.4 L26.6 18 L24 20.6 L21.4 18 L18.4 20.4 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"38\" cy=\"9\" r=\"4.5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "bell": "<path d=\"M12 32 V22 A12 12 0 0 1 36 22 V32 L39.5 36.5 H8.5 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M19.5 40 A4.5 4.5 0 0 0 28.5 40\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.8\" cy=\"25\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.2\" cy=\"25\" rx=\"1.04\" ry=\"1.36\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.56\" cy=\"27.08\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.44\" cy=\"27.08\" rx=\"1.4400000000000002\" ry=\"0.8800000000000001\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.72 26.76 Q24 28.04 25.28 26.76\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.1199999999999999\" stroke-linecap=\"round\"></path><path d=\"M24 6 V9.5\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\"></path>", "chat": "<path d=\"M11 7 H37 A5 5 0 0 1 42 12 V27 A5 5 0 0 1 37 32 H22 L13 40 V32 H11 A5 5 0 0 1 6 27 V12 A5 5 0 0 1 11 7 Z\" fill=\"#ddf0ff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.6\" cy=\"18.5\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.4\" cy=\"18.5\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.22\" cy=\"20.71\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.78\" cy=\"20.71\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.64 20.37 Q24 21.73 25.36 20.37\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.19\" stroke-linecap=\"round\"></path>", "mail": "<rect x=\"5\" y=\"11\" width=\"38\" height=\"27\" rx=\"6\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M7.5 14.5 L24 27 L40.5 14.5\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"38\" cy=\"12\" r=\"5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><text x=\"38\" y=\"15.5\" text-anchor=\"middle\" font-size=\"7.5\" font-weight=\"800\" fill=\"#ffffff\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">1</text>", "shield": "<path d=\"M24 4 L40 10.5 V22 C40 32 33.5 39.5 24 43 C14.5 39.5 8 32 8 22 V10.5 Z\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M17 23.5 L22 28.5 L31.5 18.5\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path>", "offline": "<path d=\"M14 37 A8 8 0 0 1 13.2 21 A11 11 0 0 1 34.4 17.8 A8.6 8.6 0 0 1 35 37 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20\" cy=\"29\" rx=\"1.4\" ry=\"1.8\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"28.6\" cy=\"29\" rx=\"1.4\" ry=\"1.8\" fill=\"#1d1b26\"></ellipse><path d=\"M21.5 33.5 Q24.3 31.6 27 33.5\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.6\" stroke-linecap=\"round\"></path><path d=\"M38 40 C37.2 42 36.8 43.4 38 44.4 C39.2 43.4 38.8 42 38 40 Z M30 42 C29.2 44 28.8 45.4 30 46.4\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"1.6\"></path>", "new": "<path d=\"M24.00 6.00 L30.01 17.99 L42.00 24.00 L30.01 30.01 L24.00 42.00 L17.99 30.01 L6.00 24.00 L17.99 17.99Z\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"20.6\" cy=\"24\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"27.4\" cy=\"24\" rx=\"1.105\" ry=\"1.4449999999999998\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"18.22\" cy=\"26.21\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><ellipse cx=\"29.78\" cy=\"26.21\" rx=\"1.53\" ry=\"0.935\" fill=\"#ff8fa8\" opacity=\"0.7\"></ellipse><path d=\"M22.64 25.87 Q24 27.23 25.36 25.87\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"1.19\" stroke-linecap=\"round\"></path>"};
  function Sticker(p) {
    var name = STICKER_SVG[p.name] ? p.name : 'star';
    var size = p.size || 56;
    var a11y = p.label ? { role: 'img', 'aria-label': p.label } : { 'aria-hidden': true, focusable: 'false' };
    return h('svg', Object.assign({
      className: cx('jp-sticker', p.animate && 'jp-st-' + p.animate, p.className),
      viewBox: '-2 -2 52 52', width: size, height: size, style: p.style,
      dangerouslySetInnerHTML: { __html: STICKER_SVG[name] }
    }, a11y));
  }
  Sticker.names = Object.keys(STICKER_SVG);

  function Button(p) {
    var variant = p.variant || 'primary';
    var rest = omit(p, ['variant', 'size', 'block', 'icon', 'className', 'children', 'loading', 'loadingText']);
    if (p.loading) {
      return h('button', Object.assign({ type: 'button' }, rest, {
        disabled: true, 'aria-busy': true,
        className: cx('jp-btn', 'jp-btn-' + variant, p.size === 'lg' && 'jp-btn-lg', p.block && 'jp-btn-block', 'jp-btn-loading', p.className)
      }), h(Dots), p.loadingText || p.children);
    }
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('jp-btn', 'jp-btn-' + variant, p.size === 'lg' && 'jp-btn-lg', p.block && 'jp-btn-block', p.className)
    }), p.icon ? h(Icon, { name: p.icon, size: 18 }) : null, p.children);
  }

  function FilterChip(p) {
    var rest = omit(p, ['selected', 'count', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      'aria-pressed': !!p.selected, className: cx('jp-chip', p.className)
    }),
    p.selected ? h(Icon, { name: 'check', size: 14 }) : null,
    p.children,
    p.count != null ? h('span', { className: 'jp-chip-count' }, p.count) : null);
  }

  function LevelBadge(p) {
    var lv = String(p.level || 'N5').toUpperCase();
    return h('span', {
      className: cx('jp-level', 'jp-level-' + lv.toLowerCase(), p.size === 'md' && 'jp-level-md', p.className),
      title: 'JLPT ' + lv
    }, lv);
  }

  function Furigana(p) {
    return h('ruby', { className: cx('jp-ruby', p.className), lang: 'ja' },
      p.children, h('rp', null, '('), h('rt', null, p.reading), h('rp', null, ')'));
  }

  function ProgressBar(p) {
    var max = p.max || 100;
    var v = Math.max(0, Math.min(p.value || 0, max));
    var pct = Math.round((v / max) * 100);
    var showValue = p.showValue !== false;
    var valueText = p.valueText != null ? p.valueText : v + '/' + max;
    return h('div', { className: cx('jp-progress', 'jp-progress-' + (p.tone || 'ai'), p.className) },
      (p.label || showValue) ? h('div', { className: 'jp-progress-head' },
        h('span', null, p.label || ''), showValue ? h('span', null, valueText) : null) : null,
      h('div', {
        className: 'jp-progress-track', role: 'progressbar',
        'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': v, 'aria-label': p.label || undefined
      }, h('div', { className: 'jp-progress-fill', style: { width: pct + '%' } })));
  }

  function formatClock(total) {
    var s = Math.max(0, Math.floor(total || 0));
    var hh = Math.floor(s / 3600), mm = Math.floor((s % 3600) / 60), ss = s % 60;
    function z(n) { return (n < 10 ? '0' : '') + n; }
    return (hh ? hh + ':' + z(mm) : z(mm)) + ':' + z(ss);
  }
  function ExamTimer(p) {
    var warnAt = p.warnAt == null ? 300 : p.warnAt;
    var warn = (p.seconds || 0) <= warnAt;
    return h('span', {
      className: cx('jp-timer', warn && 'jp-timer-warn', p.className), role: 'timer',
      'aria-label': (p.label || 'Thời gian còn lại') + ' ' + formatClock(p.seconds)
    },
    h(Icon, { name: 'clock', size: 18 }),
    h('span', { 'aria-hidden': true }, formatClock(p.seconds)),
    warn ? h('span', { className: 'jp-timer-note' }, p.warnLabel || 'Sắp hết giờ') : null);
  }

  var STATUS = { correct: { icon: 'check', label: 'Đúng' }, wrong: { icon: 'cross', label: 'Sai' } };
  function AnswerOption(p) {
    var state = p.state || 'idle';
    var st = STATUS[state];
    var rest = omit(p, ['index', 'state', 'statusLabel', 'className', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cx('jp-opt', 'jp-opt-' + state, p.className),
      'aria-pressed': state === 'selected' ? true : undefined
    }),
    h('span', { className: 'jp-opt-num', 'aria-hidden': true }, p.index),
    h('span', { className: 'jp-opt-text', lang: 'ja' }, p.children),
    st ? h('span', { className: 'jp-opt-status' }, h(Icon, { name: st.icon, size: 16 }), p.statusLabel || st.label) : null);
  }

  function QuestionCard(p) {
    var opts = p.options || [];
    return h('section', { className: cx('jp-q', p.className), 'aria-label': 'Câu ' + p.number },
      h('div', { className: 'jp-q-head' },
        p.level ? h(LevelBadge, { level: p.level }) : null,
        h('span', { className: 'jp-q-num' }, 'Câu ' + p.number),
        p.section ? h('span', { className: 'jp-q-section', lang: 'ja' }, p.section) : null,
        p.onToggleFlag ? h('button', {
          type: 'button', className: 'jp-q-flag', 'aria-pressed': !!p.flagged, onClick: p.onToggleFlag
        }, h(Icon, { name: 'flag', size: 16 }), p.flagged ? 'Đã đánh dấu' : 'Đánh dấu') : null),
      h('div', { className: 'jp-q-prompt', lang: 'ja' }, p.prompt),
      h('div', { className: 'jp-q-options', role: 'group', 'aria-label': 'Đáp án' }, opts.map(function (o, i) {
        var state = 'idle';
        if (p.revealed) { if (i === p.answer) state = 'correct'; else if (i === p.selected) state = 'wrong'; }
        else if (i === p.selected) state = 'selected';
        return h(AnswerOption, {
          key: i, index: i + 1, state: state, disabled: !!p.revealed,
          onClick: p.onSelect ? function () { p.onSelect(i); } : undefined
        }, o);
      })),
      p.revealed && p.explanation ? h('div', { className: 'jp-q-explain' },
        h('p', { className: 'jp-q-explain-title' }, p.explanationTitle || 'Giải thích'),
        h('div', null, p.explanation)) : null);
  }

  function QuestionNavigator(p) {
    var n = p.count || 0, answered = p.answered || [], flagged = p.flagged || [], cells = [];
    function cell(i) {
      var a = answered.indexOf(i) >= 0, f = flagged.indexOf(i) >= 0, c = i === p.current;
      return h('button', {
        key: i, type: 'button',
        className: cx('jp-nav-cell', a && 'jp-nav-answered', c && 'jp-nav-current', f && 'jp-nav-flagged'),
        'aria-current': c ? 'step' : undefined,
        'aria-label': 'Câu ' + i + (a ? ', đã làm' : ', chưa làm') + (f ? ', đã đánh dấu' : ''),
        onClick: p.onJump ? function () { p.onJump(i); } : undefined
      }, i);
    }
    for (var i = 1; i <= n; i++) cells.push(cell(i));
    return h('nav', { className: cx('jp-navq', p.className), 'aria-label': p.label || 'Danh sách câu hỏi' },
      h('div', { className: 'jp-nav' }, cells),
      p.showLegend === false ? null : h('div', { className: 'jp-nav-legend', 'aria-hidden': true },
        h('span', null, h('i', { className: 'jp-nav-key jp-nav-answered' }), 'Đã làm'),
        h('span', null, h('i', { className: 'jp-nav-key' }), 'Chưa làm'),
        h('span', null, h('i', { className: 'jp-nav-key jp-nav-current' }), 'Đang xem'),
        h('span', null, h('i', { className: 'jp-nav-key jp-nav-flagged' }), 'Đánh dấu')));
  }

  function VocabCard(p) {
    var st = React.useState(false), inner = st[0], setInner = st[1];
    var flipped = p.flipped != null ? p.flipped : inner;
    function flip() {
      if (p.onFlip) p.onFlip(!flipped);
      if (p.flipped == null) setInner(!flipped);
    }
    var face = flipped
      ? [
          p.reading ? h('span', { key: 'r', className: 'jp-vocab-reading', lang: 'ja' }, p.reading) : null,
          h('span', { key: 'w', className: 'jp-vocab-word', lang: 'ja' }, p.word),
          h('span', { key: 'm', className: 'jp-vocab-meaning' }, p.meaning),
          p.example ? h('span', { key: 'e', className: 'jp-vocab-example', lang: 'ja' }, p.example) : null
        ]
      : [h('span', { key: 'w', className: 'jp-vocab-word', lang: 'ja' }, p.word)];
    return h('button', {
      type: 'button', className: cx('jp-vocab', flipped && 'jp-vocab-flipped', p.className),
      onClick: flip, 'aria-pressed': flipped
    },
    p.level ? h('span', { className: 'jp-vocab-level' }, h(LevelBadge, { level: p.level })) : null,
    h('span', { key: flipped ? 'back' : 'front', className: 'jp-vocab-face' }, face),
    h('span', { className: 'jp-vocab-hint' }, flipped ? (p.backHint || 'Chạm để xem mặt trước') : (p.frontHint || 'Chạm để lật')));
  }

  var RATES = [['again', 'Lại'], ['hard', 'Khó'], ['good', 'Ổn'], ['easy', 'Dễ']];
  function ReviewRating(p) {
    var iv = p.intervals || {}, labels = p.labels || {};
    return h('div', { className: cx('jp-rating', p.className), role: 'group', 'aria-label': p.label || 'Bạn nhớ từ này thế nào?' },
      RATES.map(function (r) {
        return h('button', {
          key: r[0], type: 'button', className: 'jp-rate jp-rate-' + r[0], disabled: p.disabled,
          onClick: p.onRate ? function () { p.onRate(r[0]); } : undefined
        }, h('span', null, labels[r[0]] || r[1]), iv[r[0]] ? h('small', null, iv[r[0]]) : null);
      }));
  }

  /* 8 bubbles on a circle, like answer-sheet marks flying out */
  var BURST = [[0, -46], [33, -33], [46, 0], [33, 33], [0, 46], [-33, 33], [-46, 0], [-33, -33]];
  function RewardBurst(p) {
    var amount = p.amount == null ? 10 : p.amount;
    var text = p.children != null ? p.children : '+' + amount + ' ' + (p.unit || 'XP');
    return h('span', { className: cx('jp-burst', p.stay && 'jp-burst-stay', p.className), role: 'status' },
      BURST.map(function (d, i) {
        return h('span', { key: i, className: 'jp-burst-dot', 'aria-hidden': true, style: { '--dx': d[0] + 'px', '--dy': d[1] + 'px', animationDelay: (i % 2) * 40 + 'ms' } });
      }),
      h('span', { className: 'jp-burst-pill' }, text));
  }

  function Skeleton(p) {
    return h('span', {
      className: cx('jp-skeleton', p.className), 'aria-hidden': true,
      style: { width: p.width || '100%', height: p.height || 16, borderRadius: p.radius }
    });
  }


  /* ---------- Mascot: Kumo (雲), the Pass JLPT companion cloud ---------- */
  var KUMO = {"shadow": "<ellipse class=\"k-shadow\" cx=\"104\" cy=\"192\" rx=\"40\" ry=\"5\" fill=\"#1d1b26\" opacity=\"0.13\"></ellipse>", "body": "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M48 146 C70 154 130 156 160 146\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><path d=\"M100 74 C106 68 116 67 122 72\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"6\" stroke-linecap=\"round\"></path><path d=\"M118 62 C113 50 121 41 130 45 C137 49 133 58 126 56\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"9\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M118 62 C113 50 121 41 130 45 C137 49 133 58 126 56\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "bodyNoCurl": "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M48 146 C70 154 130 156 160 146\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><path d=\"M100 74 C106 68 116 67 122 72\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"6\" stroke-linecap=\"round\"></path>", "bodyBare": "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "simple": "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"78\" cy=\"120\" rx=\"9\" ry=\"11\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"130\" cy=\"120\" rx=\"9\" ry=\"11\" fill=\"#1d1b26\"></ellipse><path d=\"M94 136 Q104 146 114 136\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"6\" stroke-linecap=\"round\"></path>", "silhouette": "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"currentColor\"></path>", "armL": "<ellipse cx=\"30\" cy=\"142\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 30 142)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "armR": "<ellipse cx=\"180\" cy=\"143\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 180 143)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "faceOpen": "<g transform=\"translate(104 120) scale(1.12)\">", "faces": {"happy": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-7 13 Q0 20 7 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path>", "laugh": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 3 Q-22 -9 -14 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path>", "wink": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M-8 11 Q0 22 8 11 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\"></path><path d=\"M1 15 Q6 15 6 21 Q3 25 0 20 Z\" fill=\"#ff7a90\" stroke=\"#1d1b26\" stroke-width=\"2\"></path>", "love": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-22 8.049999999999999 C-34.65 -1.15 -31.2 -13.799999999999999 -22 -6.8999999999999995 C-12.8 -13.799999999999999 -9.350000000000001 -1.15 -22 8.049999999999999 Z\" fill=\"#ff6b8a\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M22 8.049999999999999 C9.350000000000001 -1.15 12.8 -13.799999999999999 22 -6.8999999999999995 C31.2 -13.799999999999999 34.65 -1.15 22 8.049999999999999 Z\" fill=\"#ff6b8a\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path>", "cheer": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 3 Q-22 -9 -14 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path><g class=\"k-spark\"><path d=\"M-62 -53 Q-58.58 -47.42 -53 -44 Q-58.58 -40.58 -62 -35 Q-65.42 -40.58 -71 -44 Q-65.42 -47.42 -62 -53 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M64 -61 Q68.18 -54.18 75 -50 Q68.18 -45.82 64 -39 Q59.82 -45.82 53 -50 Q59.82 -54.18 64 -61 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M70 11 Q72.66 15.34 77 18 Q72.66 20.66 70 25 Q67.34 20.66 63 18 Q67.34 15.34 70 11 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M-68 8 Q-65.72 11.719999999999999 -62 14 Q-65.72 16.28 -68 20 Q-70.28 16.28 -74 14 Q-70.28 11.719999999999999 -68 8 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path></g>", "cool": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-36 -8 H-8 V2 C-8 9 -13 12 -20 12 H-24 C-31 12 -36 8 -36 1 Z\" fill=\"#1d1b26\"></path><path d=\"M8 -8 H36 V1 C36 8 31 12 24 12 H20 C13 12 8 9 8 2 Z\" fill=\"#1d1b26\"></path><path d=\"M-8 -5 H8\" stroke=\"#1d1b26\" stroke-width=\"3.5\"></path><path d=\"M-36 -6 L-44 -9 M36 -6 L44 -9\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M-30 -4 L-24 -4 M14 -4 L20 -4\" stroke=\"#ffffff\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M-5 17 Q4 21 11 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path>", "think": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-6.4\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-6.4\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M14 -18 Q22 -23 30 -18\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><circle cx=\"2\" cy=\"16\" r=\"4\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></circle><g class=\"k-dots\"><circle cx=\"46\" cy=\"-34\" r=\"3.5\" fill=\"#1d1b26\"></circle><circle cx=\"58\" cy=\"-46\" r=\"4.5\" fill=\"#1d1b26\"></circle><circle cx=\"72\" cy=\"-60\" r=\"5.5\" fill=\"#1d1b26\"></circle></g>", "surprised": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"7.5\" ry=\"10\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.15\" cy=\"-4.0\" r=\"3\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"0\" rx=\"7.5\" ry=\"10\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.85\" cy=\"-4.0\" r=\"3\" fill=\"#ffffff\"></circle></g><path d=\"M-30 -20 Q-22 -26 -14 -20\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M14 -20 Q22 -26 30 -20\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><ellipse cx=\"0\" cy=\"18\" rx=\"5\" ry=\"6.5\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3\"></ellipse>", "confused": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"1\" rx=\"5\" ry=\"6.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"23.9\" cy=\"-1.6\" r=\"2\" fill=\"#ffffff\"></circle></g><path d=\"M-30 -16 L-14 -14\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M-10 16 Q-6 11 -2 16 Q2 21 6 16 Q10 11 13 15\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path class=\"k-sweat\" d=\"M42 -24 C38 -17 37 -12 42 -9 C47 -12 46 -17 42 -24 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2.2\"></path>", "determined": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"1\" rx=\"6.5\" ry=\"7.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-2.0\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"1\" rx=\"6.5\" ry=\"7.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-2.0\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-33 -17 L-13 -11\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M13 -11 L33 -17\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M-8 14 Q0 18 8 14\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path>", "sad": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"2\" rx=\"5.5\" ry=\"7\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.91\" cy=\"-0.8000000000000003\" r=\"2.2\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"2\" rx=\"5.5\" ry=\"7\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.09\" cy=\"-0.8000000000000003\" r=\"2.2\" fill=\"#ffffff\"></circle></g><path d=\"M-31 -11 L-15 -17\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M15 -17 L31 -11\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M-7 18 Q0 12 7 18\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path class=\"k-tear\" d=\"M-29 10 C-32 15 -33 18 -29 20 C-25 18 -26 15 -29 10 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2\"></path>", "sleepy": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 0 Q-22 7 -14 0\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M14 0 Q22 7 30 0\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><ellipse cx=\"0\" cy=\"16\" rx=\"3.5\" ry=\"4\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"2.5\"></ellipse><g class=\"k-zzz\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M40 -26 h9 l-9 10 h9\"></path><path d=\"M56 -46 h12 l-12 13 h12\"></path></g>"}, "behind": {"sun": "<g class=\"k-sun\"><path d=\"M184 50 L191 50\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 33.032 L181.917 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M160 26 L160 19\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M143.032 33.032 L138.083 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 66.968 L181.917 71.917\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><circle cx=\"160\" cy=\"50\" r=\"17\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\"></circle></g>", "rainbow": "<g class=\"k-rainbow\"><path d=\"M4 132 A100 100 0 0 1 204 132\" fill=\"none\" stroke=\"#ff8a73\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M13 132 A91 91 0 0 1 195 132\" fill=\"none\" stroke=\"#ffc933\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M22 132 A82 82 0 0 1 186 132\" fill=\"none\" stroke=\"#5fd3b8\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M31 132 A73 73 0 0 1 177 132\" fill=\"none\" stroke=\"#4db3ff\" stroke-width=\"9\" stroke-linecap=\"round\"></path></g>", "bolt": "<path class=\"k-bolt\" d=\"M172 22 L156 50 L168 50 L158 74 L184 42 L171 42 L180 22 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\"></path>", "night": "<g class=\"k-night\"><path d=\"M40 30 C26 34 22 54 34 64 C44 72 58 68 62 60 C50 62 38 52 40 30 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\"></path><path d=\"M170 29 Q172.66 33.34 177 36 Q172.66 38.66 170 43 Q167.34 38.66 163 36 Q167.34 33.34 170 29 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linejoin=\"round\"></path><path d=\"M186 57 Q187.9 60.1 191 62 Q187.9 63.9 186 67 Q184.1 63.9 181 62 Q184.1 60.1 186 57 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\"></path></g>"}, "front": {"rain": "<g class=\"k-rain\"><path d=\"M66 168 C62 175 61 179 66 181 C71 179 70 175 66 168 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2.2\"></path><path d=\"M96 176 C92 183 91 187 96 189 C101 187 100 183 96 176 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2.2\"></path><path d=\"M126 168 C122 175 121 179 126 181 C131 179 130 175 126 168 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2.2\"></path><path d=\"M152 178 C148 185 147 189 152 191 C157 189 156 185 152 178 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2.2\"></path></g>"}, "pose": {"wave": "<g class=\"k-wave\"><ellipse cx=\"186\" cy=\"100\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(-30 186 100)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse></g><path d=\"M198 78 Q206 86 204 98 M206 70 Q216 82 214 98\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.5\"></path>", "pencil": "<g transform=\"rotate(-38 186 116)\"><rect x=\"180\" y=\"84\" width=\"13\" height=\"44\" rx=\"2\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"180\" y=\"78\" width=\"13\" height=\"8\" rx=\"2\" fill=\"#ff9fb2\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M180 128 L186.5 142 L193 128 Z\" fill=\"#f6d7a7\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M184.5 137 L186.5 142 L188.5 137 Z\" fill=\"#1d1b26\"></path></g><ellipse cx=\"180\" cy=\"143\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 180 143)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "book": "<path d=\"M56 152 L102 160 L102 192 L56 184 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M150 152 L104 160 L104 192 L150 184 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M60 152 L102 158 L102 188 L60 181 Z\" fill=\"#fffaf0\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M146 152 L104 158 L104 188 L146 181 Z\" fill=\"#fffaf0\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"82\" y=\"178\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\" transform=\"rotate(8 82 174)\">あ</text><text x=\"125\" y=\"178\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\" transform=\"rotate(-8 125 174)\">漢</text><ellipse cx=\"56\" cy=\"168\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 168)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"152\" cy=\"168\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 152 168)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "headphones": "<path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#2253d6\" stroke-width=\"8\" stroke-linecap=\"round\"></path><rect x=\"16\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"166\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M24 116 V136 M184 116 V136\" stroke=\"#ffc933\" stroke-width=\"4\" stroke-linecap=\"round\"></path><g class=\"k-notes\" fill=\"#1d1b26\"><path d=\"M196 70 v-16 l10 -3 v14\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\"></path><circle cx=\"193\" cy=\"70\" r=\"4\"></circle><circle cx=\"203\" cy=\"66\" r=\"4\"></circle></g>", "trophy": "<g transform=\"translate(186 60)\"><path d=\"M-16 -22 H16 V-8 C16 4 8 10 0 10 C-8 10 -16 4 -16 -8 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-16 -16 C-26 -16 -26 -2 -14 0 M16 -16 C26 -16 26 -2 14 0\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-4 10 H4 V18 H-4 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"-11\" y=\"18\" width=\"22\" height=\"7\" rx=\"2\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M0 -13 Q1.9 -9.9 5 -8 Q1.9 -6.1 0 -3 Q-1.9 -6.1 -5 -8 Q-1.9 -9.9 0 -13 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\"></path></g><ellipse cx=\"184\" cy=\"92\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(-60 184 92)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "flag": "<path d=\"M24 160 L24 54\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 56 C40 50 56 62 76 56 L76 90 C56 96 40 84 24 90 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"50\" y=\"80\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP',sans-serif\">合格</text><ellipse cx=\"24\" cy=\"128\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 24 128)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "point": "<ellipse cx=\"192\" cy=\"120\" rx=\"18\" ry=\"9\" transform=\"rotate(-8 192 120)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M206 104 l8 -6 M210 120 h10 M206 136 l8 6\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.5\"></path>", "clock": "<g transform=\"translate(168 152)\"><path d=\"M-14 -18 L-20 -24 M14 -18 L20 -24\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"-13\" cy=\"-19\" r=\"6\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"13\" cy=\"-19\" r=\"6\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"0\" cy=\"0\" r=\"20\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"0\" cy=\"0\" r=\"14\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M0 -8 V0 L6 4\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"></path><path d=\"M-8 22 L-12 28 M8 22 L12 28\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-30 -12 l-6 -4 M-32 2 h-7 M30 -12 l6 -4 M32 2 h7\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linecap=\"round\" opacity=\"0.55\"></path></g><ellipse cx=\"146\" cy=\"156\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 146 156)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "flashcard": "<g transform=\"rotate(-4 104 172)\"><rect x=\"56\" y=\"146\" width=\"96\" height=\"52\" rx=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"56\" y=\"146\" width=\"96\" height=\"10\" rx=\"5\" fill=\"#4db3ff\"></rect><text x=\"88\" y=\"186\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\">雲</text><text x=\"126\" y=\"184\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\">くも</text></g><ellipse cx=\"56\" cy=\"170\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 170)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"152\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 152 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "magnify": "<g class=\"k-mag\"><path d=\"M184 142 L198 162\" stroke=\"#1d1b26\" stroke-width=\"12\" stroke-linecap=\"round\"></path><path d=\"M184 142 L198 162\" stroke=\"#ffc933\" stroke-width=\"5.5\" stroke-linecap=\"round\"></path><circle cx=\"172\" cy=\"122\" r=\"21\" fill=\"#dff1ff\" fill-opacity=\"0.75\" stroke=\"#1d1b26\" stroke-width=\"4.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M160 113 C163 107 169 104 175 105\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"4\" stroke-linecap=\"round\"></path><ellipse cx=\"188\" cy=\"148\" rx=\"12\" ry=\"10\" transform=\"rotate(-30 188 148)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse></g>", "download": "<g transform=\"translate(104 168)\"><rect x=\"-30\" y=\"-22\" width=\"60\" height=\"44\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><g class=\"k-arrow\"><path d=\"M0 -12 V8 M-9 0 L0 9 L9 0\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linecap=\"round\" stroke-linejoin=\"round\"></path></g><path d=\"M-14 15 H14\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linecap=\"round\"></path></g><ellipse cx=\"74\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 74 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"134\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 134 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "stack": "<g class=\"k-stack\"><rect x=\"76\" y=\"52\" width=\"56\" height=\"16\" rx=\"5\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"86\" y=\"38\" width=\"56\" height=\"16\" rx=\"5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"80\" y=\"24\" width=\"56\" height=\"16\" rx=\"5\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><text x=\"108\" y=\"36.5\" text-anchor=\"middle\" font-size=\"10\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\">あ</text></g><ellipse cx=\"56\" cy=\"110\" rx=\"12\" ry=\"10\" transform=\"rotate(40 56 110)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"158\" cy=\"108\" rx=\"12\" ry=\"10\" transform=\"rotate(-40 158 108)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "hourglass": "<g transform=\"translate(178 148) scale(1.3)\"><g class=\"k-hour\"><rect x=\"-15\" y=\"-26\" width=\"30\" height=\"7\" rx=\"3\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"-15\" y=\"19\" width=\"30\" height=\"7\" rx=\"3\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M-11 -19 C-11 -6 -2 -4 -2 0 C-2 4 -11 6 -11 19 L11 19 C11 6 2 4 2 0 C2 -4 11 -6 11 -19 Z\" fill=\"#eaf6ff\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-6 -13 L6 -13 L0 -3 Z\" fill=\"#ffc933\"></path><path d=\"M-8 17 C-6 10 6 10 8 17 Z\" fill=\"#ffc933\"></path></g></g><ellipse cx=\"150\" cy=\"160\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 150 160)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>"}, "behindPose": {"fly": "<g class=\"k-speed\" stroke=\"#4db3ff\" stroke-width=\"5\" stroke-linecap=\"round\"><path d=\"M-8 104 H18\"></path><path d=\"M-14 128 H12\"></path><path d=\"M-4 152 H22\"></path></g>"}, "top": {"sprout": "<path d=\"M116 62 C116 54 116 50 118 44\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"></path><path d=\"M118 46 C108 34 96 38 94 44 C102 50 112 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M118 46 C124 32 138 32 142 38 C136 46 126 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "cap": "<path d=\"M88 80 C86 50 142 44 148 74 C128 70 108 72 88 80 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M142 72 C158 68 174 72 182 80 C168 86 152 84 138 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"116\" cy=\"54\" r=\"4\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M104 70 C108 60 116 56 124 56\" fill=\"none\" stroke=\"#9fd6ff\" stroke-width=\"4\" stroke-linecap=\"round\"></path>", "hachimaki": "<path d=\"M44 104 C80 88 130 88 170 104 L168 88 C130 74 80 74 46 88 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"106\" y=\"98\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP',sans-serif\">合格</text><path d=\"M170 96 C182 88 194 92 198 102 C188 104 178 100 170 98 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M170 98 C182 104 186 114 184 122 C176 116 172 108 168 100 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "glasses": "<circle cx=\"79.36\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"128.64\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M93.36 118 Q104 112 114.63999999999999 118\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "crown": "<path d=\"M96 66 L92 36 L108 50 L120 30 L132 50 L148 36 L144 66 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"120\" cy=\"56\" r=\"5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"104\" cy=\"58\" r=\"3.5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"136\" cy=\"58\" r=\"3.5\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "nightcap": "<path d=\"M82 84 C86 50 120 34 150 46 C170 54 180 72 184 92 C172 80 162 74 152 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><circle cx=\"185\" cy=\"94\" r=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M122 51.5 Q123.71 54.29 126.5 56 Q123.71 57.71 122 60.5 Q120.29 57.71 117.5 56 Q120.29 54.29 122 51.5 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"></path><path d=\"M146 59 Q147.14 60.86 149 62 Q147.14 63.14 146 65 Q144.86 63.14 143 62 Q144.86 60.86 146 59 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.4\" stroke-linejoin=\"round\"></path>"}};
  var KUMO_ARMS = {"none": "both", "wave": "left", "pencil": "left", "book": "none", "headphones": "none", "trophy": "left", "flag": "right", "point": "left", "sleep": "both", "clock": "left", "flashcard": "none", "magnify": "left", "download": "none", "stack": "none", "hourglass": "left", "fly": "both"};
  var KUMO_LABEL = {"happy": "Vui", "laugh": "Cười lớn", "wink": "Nháy mắt", "love": "Thích quá", "cheer": "Ăn mừng", "cool": "Ngầu", "think": "Suy nghĩ", "surprised": "Ngạc nhiên", "confused": "Bối rối", "determined": "Quyết tâm", "sad": "Tiếc nuối", "sleepy": "Buồn ngủ"};
  var KUMO_MOVE = { cheer: 'jump', laugh: 'jump', love: 'jump', think: 'tilt', confused: 'tilt', sleepy: 'breathe' };
  /* ---------- Kumo seasonal accessories (Seasons.md) ----------
     Slots: head (tet mai, sakura blossom, exam hachimaki), neck (yearend scarf), hand (tet lì xì, trungthu lantern).
     A season wins every slot it uses: it replaces `accessory`, and a `pose` that needs the same slot falls back to 'none'.
     Hand items go in the right hand; with pose="wave" (right hand waving) they move to the left hand; fly keeps its pose.
     Party sparkles (yearend) only with weather none, mood ≠ cheer, pose none/wave/fly. Below 64px: no petals, glow, sparkles, ribs, tassels.
     Fixed hex = identity colours of the object; --season-decor (with yuzu fallback) only for gold accents that read right in every season. */
  var KS_INK = '#1d1b26';
  function ksAttr(fill, sw) { return ' fill="' + fill + '" stroke="' + KS_INK + '" stroke-width="' + sw + '" stroke-linejoin="round" stroke-linecap="round"'; }
  function ksDecor(fb) { return ' style="fill:var(--season-decor,' + fb + ')"'; }
  function ksPt(x, y) { return (Math.round(x * 100) / 100) + ' ' + (Math.round(y * 100) / 100); }
  /* Rounded star: n points, outer R, inner r, k = how far the rounding eats into each edge */
  function ksStar(cx, cy, R, r, n, kOut, kIn, rot) {
    var v = [], i, d = '';
    for (i = 0; i < n * 2; i++) {
      var a = (rot || -90) * Math.PI / 180 + i * Math.PI / n, rr = i % 2 ? r : R;
      v.push([cx + rr * Math.cos(a), cy + rr * Math.sin(a)]);
    }
    for (i = 0; i < v.length; i++) {
      var pv = v[(i + v.length - 1) % v.length], c = v[i], nx = v[(i + 1) % v.length], k = i % 2 ? kIn : kOut;
      var a1 = [c[0] + (pv[0] - c[0]) * k, c[1] + (pv[1] - c[1]) * k], b1 = [c[0] + (nx[0] - c[0]) * k, c[1] + (nx[1] - c[1]) * k];
      d += (i ? ' L' : 'M') + ksPt(a1[0], a1[1]) + ' Q' + ksPt(c[0], c[1]) + ' ' + ksPt(b1[0], b1[1]);
    }
    return d + ' Z';
  }
  /* Union outline: shapes stroked twice as wide underneath, then filled on top */
  function ksUnion(shapes, fill, sw, extra) {
    return '<g fill="' + KS_INK + '" stroke="' + KS_INK + '" stroke-width="' + (sw * 2) + '" stroke-linejoin="round">' + shapes + '</g>' +
      '<g fill="' + fill + '"' + (extra || '') + '>' + shapes + '</g>';
  }
  function ksSparkle(x, y, r, cls) {
    var q = r * 0.24;
    return '<path class="' + (cls || '') + '" d="M' + ksPt(x, y - r) + ' Q' + ksPt(x + q, y - q) + ' ' + ksPt(x + r, y) + ' Q' + ksPt(x + q, y + q) + ' ' + ksPt(x, y + r) +
      ' Q' + ksPt(x - q, y + q) + ' ' + ksPt(x - r, y) + ' Q' + ksPt(x - q, y - q) + ' ' + ksPt(x, y - r) + ' Z"' + ksAttr('#ffc933', 2) + ksDecor('#ffc933') + '></path>';
  }
  /* Mai (yellow apricot blossom): 5 round petals */
  function ksMai(x, y, s, full) {
    var petals = '', i;
    for (i = 0; i < 5; i++) {
      var a = (-90 + i * 72) * Math.PI / 180;
      petals += '<circle cx="' + (x + Math.cos(a) * 6.2 * s).toFixed(2) + '" cy="' + (y + Math.sin(a) * 6.2 * s).toFixed(2) + '" r="' + (5.4 * s).toFixed(2) + '"></circle>';
    }
    return ksUnion(petals, '#ffc933', 3) +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (3.4 * s).toFixed(2) + '" fill="#ff8a3d"></circle>' +
      (full ? [0, 72, 144, 216, 288].map(function (d) {
        var a = (-54 + d) * Math.PI / 180;
        return '<circle cx="' + (x + Math.cos(a) * 5.2 * s).toFixed(2) + '" cy="' + (y + Math.sin(a) * 5.2 * s).toFixed(2) + '" r="' + (1.1 * s).toFixed(2) + '" fill="#c25a00"></circle>';
      }).join('') : '');
  }
  /* Sakura blossom: 5 notched petals */
  function ksSakura(x, y, s, full) {
    var petals = '', i;
    for (i = 0; i < 5; i++) {
      petals += '<path transform="translate(' + x + ' ' + y + ') rotate(' + (i * 72) + ') scale(' + s + ')" d="M0 0 C-6.5 -2.5 -8 -9.5 -3.6 -12.6 Q-1.6 -13.6 0 -10.6 Q1.6 -13.6 3.6 -12.6 C8 -9.5 6.5 -2.5 0 0 Z"></path>';
    }
    return ksUnion(petals, '#ffb8cc', 3) +
      '<circle cx="' + x + '" cy="' + y + '" r="' + (3.4 * s).toFixed(2) + '" fill="#ff6f96"></circle>' +
      (full ? [0, 72, 144, 216, 288].map(function (d) {
        var a = (-90 + d) * Math.PI / 180;
        return '<path d="M' + ksPt(x + Math.cos(a) * 3 * s, y + Math.sin(a) * 3 * s) + ' L' + ksPt(x + Math.cos(a) * 6.4 * s, y + Math.sin(a) * 6.4 * s) + '" stroke="#ff6f96" stroke-width="1.6" stroke-linecap="round"></path>';
      }).join('') : '');
  }
  function ksPetal(x, y, rot, s, i) {
    return '<g class="k-petal k-petal-' + i + '"><path transform="translate(' + x + ' ' + y + ') rotate(' + rot + ') scale(' + s + ')" d="M0 7 C-6 4 -6 -4 -2.6 -7 L0 -4.6 L2.6 -7 C6 -4 6 4 0 7 Z"' + ksAttr('#ffb8cc', 2.2 / s) + '></path></g>';
  }
  function ksHand(x, y, rot) {
    return '<ellipse cx="' + x + '" cy="' + y + '" rx="12.5" ry="10.5" transform="rotate(' + rot + ' ' + x + ' ' + y + ')"' + ksAttr('#ffffff', 4.5) + '></ellipse>';
  }
  /* Lì xì: red envelope with a gold flower seal, held up in the right hand */
  function ksLixi(full) {
    return '<g transform="translate(187 112) rotate(12)">' +
      '<rect x="-14" y="-19" width="28" height="38" rx="6"' + ksAttr('#d8304f', 4) + '></rect>' +
      (full ? '<path d="M-9 -14 L-9 -6" stroke="#ff8d9f" stroke-width="2.6" stroke-linecap="round"></path>' : '') +
      '<path d="M-14 -9 Q0 1 14 -9" fill="none" stroke="' + KS_INK + '" stroke-width="' + (full ? 2.5 : 3.2) + '" stroke-linecap="round" stroke-linejoin="round"></path>' +
      ksMai(0, 6, full ? 0.72 : 0.8, false) + '</g>' +
      ksHand(180, 136, -35);
  }
  /* Đèn ông sao: five-point star lantern on a stick, soft glow */
  var KS_STAR = ksStar(178, 58, 21, 11, 5, 0.2, 0.12);
  var KS_STAR_IN = ksStar(178, 59.5, 9.5, 5, 5, 0.22, 0.12);
  function ksLantern(full) {
    var stick = 'M180 138 L178.5 79';
    return '<g class="k-lantern">' +
      (full ? '<g class="k-glow"><circle cx="178" cy="58" r="32" opacity="0.2"' + ksDecor('#ffc933') + '></circle><circle cx="178" cy="58" r="25" opacity="0.3"' + ksDecor('#ffc933') + '></circle></g>' : '') +
      '<path d="' + stick + '" stroke="' + KS_INK + '" stroke-width="' + (full ? 7.5 : 6) + '" stroke-linecap="round"></path>' +
      (full ? '<path d="' + stick + '" stroke="#ffc933" stroke-width="3" stroke-linecap="round"></path>' : '') +
      (full ? '<path d="M166 73 Q163 80 165 87 M190 73 Q193 80 191 87" fill="none" stroke="' + KS_INK + '" stroke-width="6.5" stroke-linecap="round"></path><path d="M166 73 Q163 80 165 87 M190 73 Q193 80 191 87" fill="none" stroke="#ff8a73" stroke-width="3" stroke-linecap="round"></path>' : '') +
      '<path d="' + KS_STAR + '"' + ksAttr('#e5573f', 4) + '></path>' +
      '<path d="' + KS_STAR_IN + '"' + ksAttr('#ffc933', full ? 2.5 : 3) + '></path>' +
      (full ? '<path d="M168 48 Q170 44 174 43" fill="none" stroke="#ff9d86" stroke-width="2.6" stroke-linecap="round"></path>' : '') +
      '</g>' + ksHand(180, 140, -70);
  }
  /* Knitted scarf (Chàm + Sora stripe) wrapped low, knot and two tails on the right */
  function ksScarf(full) {
    var band = 'M46 141 C76 153 132 153 162 141 C169 145 169 157 162 161 C132 173 76 173 46 161 C39 157 39 145 46 141 Z';
    var ribs = '';
    if (full) for (var x = 58; x <= 120; x += 9) {
      var yy = 150 + 4.5 * Math.sin((x - 46) / 116 * Math.PI);
      ribs += '<path d="M' + ksPt(x - 3, yy - 3) + ' L' + ksPt(x, yy) + ' L' + ksPt(x + 3, yy - 3) + '" fill="none" stroke="#7cc8ff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path>';
    }
    function tail(tx, ty, rot) {
      return '<g transform="translate(' + tx + ' ' + ty + ') rotate(' + rot + ')">' +
        (full ? '<path d="M-5 25 L-5.5 31 M0 25 L0 32 M5 25 L5.5 31" stroke="' + KS_INK + '" stroke-width="5.6" stroke-linecap="round"></path><path d="M-5 25 L-5.5 31 M0 25 L0 32 M5 25 L5.5 31" stroke="#4db3ff" stroke-width="2.4" stroke-linecap="round"></path>' : '') +
        '<rect x="-9" y="-2" width="18" height="28" rx="6"' + ksAttr('#2253d6', 4) + '></rect>' +
        '<rect x="-7" y="13" width="14" height="5" fill="#4db3ff"></rect></g>';
    }
    return tail(150, 160, -16) + tail(136, 162, 8) +
      '<path d="' + band + '"' + ksAttr('#2253d6', 4.5) + '></path>' +
      '<path d="M48 152 C78 163.5 130 163.5 160 152" fill="none" stroke="#4db3ff" stroke-width="5" stroke-linecap="round"></path>' + ribs +
      '<rect x="134" y="148" width="20" height="20" rx="8" transform="rotate(-8 144 158)"' + ksAttr('#2253d6', 4) + '></rect>' +
      (full ? '<path d="M139 155 Q144 152 149 155" fill="none" stroke="#7cc8ff" stroke-width="2.2" stroke-linecap="round"></path>' : '');
  }
  var KUMO_SEASON = {
    tet: { slots: ['head', 'hand'], head: function (f, c) { return f ? ksMai(141, 59, 1, true) + ksMai(152, 70, 0.55, false) : ksMai(126, 64, 1.15, false); }, hand: ksLixi },
    sakura: { slots: ['head'], head: function (f, c) { return f ? ksSakura(142, 59, 1, true) : ksSakura(126, 64, 1.1, false); },
      extra: function (f) { return f ? '<g class="k-petals">' + ksPetal(26, 74, -25, 1, 1) + ksPetal(190, 74, 30, 0.9, 2) + ksPetal(194, 112, 70, 0.8, 3) + '</g>' : ''; } },
    trungthu: { slots: ['hand'], hand: ksLantern },
    yearend: { slots: ['neck'], neck: ksScarf,
      extra: function (f, weather, pose, mood) { return f && weather === 'none' && mood !== 'cheer' && (pose === 'none' || pose === 'wave' || pose === 'fly') ? '<g class="k-ssp">' + ksSparkle(30, 70, 10) + ksSparkle(186, 54, 8) + ksSparkle(50, 42, 5.5) + '</g>' : ''; } },
    exam: { slots: ['head'], head: function () { return KUMO.top.hachimaki; } }
  };
  var KUMO_SEASON_LABEL = { tet: 'Tết', trungthu: 'Trung thu', sakura: 'mùa sakura', yearend: 'cuối năm', exam: 'mùa thi' };
  /* Which slots each pose occupies (hand = holds/uses the right hand or both; head = sits on the head) */
  var KUMO_POSE_HEAD = { sleep: 1, headphones: 1, stack: 1 };
  function Mascot(p) {
    var size = p.size || 120;
    var mood = KUMO.faces[p.mood] ? p.mood : 'happy';
    var pose = KUMO_ARMS[p.pose] ? p.pose : 'none';
    var season = p.season && KUMO_SEASON[p.season] ? p.season : null;
    var SEA = season ? KUMO_SEASON[season] : null;
    var hand = null; /* side of the seasonal hand item */
    if (SEA) {
      if (SEA.head && KUMO_POSE_HEAD[pose]) pose = 'none';
      if (SEA.hand) {
        if (pose === 'wave') hand = 'left';
        else if (pose === 'none' || pose === 'fly') hand = 'right';
        else { pose = 'none'; hand = 'right'; }
      }
    }
    var weather = p.weather || (pose === 'sleep' ? 'night' : 'none');
    var acc = !SEA && KUMO.top[p.accessory] ? p.accessory : null;
    var variant = p.variant || (size < 40 ? 'simple' : size < 64 ? 'compact' : 'full');
    var inner;
    if (variant === 'silhouette') {
      inner = KUMO.silhouette;
    } else if (variant === 'simple') {
      inner = KUMO.simple;
    } else {
      var arms = KUMO_ARMS[pose], full = variant === 'full';
      var showL = (arms === 'both' || arms === 'left') && hand !== 'left';
      var showR = (arms === 'both' || arms === 'right') && hand !== 'right';
      var bodyStr = (acc === 'cap') ? KUMO.bodyNoCurl : variant === 'compact' ? KUMO.bodyBare : KUMO.body;
      var handStr = SEA && SEA.hand ? SEA.hand(full) : '';
      if (hand === 'left') handStr = '<g transform="translate(208 0) scale(-1 1)">' + handStr + '</g>';
      inner = (p.shadow === false ? '' : KUMO.shadow) + (KUMO.behind[weather] || '') + (KUMO.behindPose[pose] || '') +
        '<g class="jp-k-move">' + bodyStr +
        (showL ? KUMO.armL : '') + (showR ? KUMO.armR : '') +
        KUMO.faceOpen + KUMO.faces[mood] + '</g>' +
        (pose === 'sleep' ? KUMO.top.nightcap : '') + (acc ? KUMO.top[acc] : '') +
        (SEA && SEA.neck ? SEA.neck(full) : '') + (SEA && SEA.head ? SEA.head(full) : '') +
        (KUMO.pose[pose] || '') + handStr + '</g>' + (KUMO.front[weather] || '') +
        (SEA && SEA.extra ? SEA.extra(full, weather, pose, mood) : '');
    }
    var anim = p.animate === false || p.animate === 'none' ? 'none' : (p.animate && p.animate !== true && p.animate !== 'auto' ? p.animate : (pose === 'fly' ? 'fly' : (KUMO_MOVE[mood] || 'idle')));
    var label = p.label || ('Kumo — ' + (KUMO_LABEL[mood] || '').toLowerCase() + (season ? ', ' + KUMO_SEASON_LABEL[season] : ''));
    var a11y = p.decorative ? { 'aria-hidden': true, focusable: 'false' } : { role: 'img', 'aria-label': label };
    return h('svg', Object.assign({
      className: cx('jp-mascot', 'jp-k-' + anim, pose === 'wave' && 'jp-k-waving', variant === 'silhouette' && 'jp-k-sil', season && 'jp-k-s-' + season, p.className),
      viewBox: '-10 -10 220 220', width: size, height: size, style: p.style,
      dangerouslySetInnerHTML: { __html: inner }
    }, a11y));
  }

  function Dots() { return h('span', { className: 'jp-dots', 'aria-hidden': true }, h('i'), h('i'), h('i')); }

  /* Kumo-led loading state: block / inline / overlay, optional progress, rotating tips, slow-network notice */
  function MascotLoader(p) {
    var variant = p.variant || 'block';
    var tips = p.tips || [];
    var ts = React.useState(0), ti = ts[0], setTi = ts[1];
    var ss = React.useState(false), slow = ss[0], setSlow = ss[1];
    React.useEffect(function () {
      if (tips.length < 2) return undefined;
      var id = setInterval(function () { setTi(function (i) { return (i + 1) % tips.length; }); }, p.tipInterval || 4000);
      return function () { clearInterval(id); };
    }, [tips.length]);
    React.useEffect(function () {
      if (p.slowAfter === 0 || p.slowAfter === false) return undefined;
      var id = setTimeout(function () { setSlow(true); }, p.slowAfter || 3000);
      return function () { clearTimeout(id); };
    }, []);
    var hasProg = typeof p.progress === 'number';
    var pct = hasProg ? Math.max(0, Math.min(100, Math.round(p.progress))) : 0;
    var isSlow = (slow || p.slow) && !hasProg;
    var size = p.size || (variant === 'inline' ? 44 : 112);
    var label = p.label || 'Đang tải';
    var mascot = h(Mascot, { mood: isSlow ? 'think' : (p.mood || 'happy'), pose: p.pose, weather: p.weather, size: size, decorative: true, animate: p.animate, shadow: variant !== 'inline' });
    var text = h('div', { className: 'jp-loader-text' },
      h('p', { className: 'jp-loader-label' }, label, hasProg ? null : h(Dots)),
      hasProg ? h('div', { className: 'jp-loader-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': 100, 'aria-valuenow': pct, 'aria-label': label },
        h('div', { className: 'jp-loader-fill', style: { width: pct + '%' } })) : null,
      hasProg ? h('p', { className: 'jp-loader-pct' }, pct + '%' + (p.progressText ? ' · ' + p.progressText : '')) : null,
      (isSlow || p.sub) ? h('p', { className: 'jp-loader-sub' }, isSlow ? (p.slowText || 'Mạng hơi chậm, Kumo vẫn đang cố đây.') : p.sub) : null,
      tips.length ? h('p', { key: 'tip' + ti, className: 'jp-loader-tip' }, h('strong', null, (p.tipTitle || 'Mẹo nhỏ') + ': '), tips[ti]) : null,
      p.onCancel ? h(Button, { variant: 'ghost', onClick: p.onCancel }, p.cancelLabel || 'Huỷ') : null);
    var box = h('div', { className: cx('jp-loader', 'jp-loader-' + variant, p.className), role: 'status', 'aria-live': 'polite', 'aria-busy': true }, mascot, text);
    return variant === 'overlay' ? h('div', { className: 'jp-loader-scrim' }, box) : box;
  }

  /* ===== badges.js ===== */
  /* ---------- badges: achievement badges, unlock celebration, rank change ---------- */
  /* exports: AchievementBadge, BadgeUnlock, RankChange */

  var AB_INK = '#1d1b26';
  var abSeq = 0;
  function abUid() { abSeq += 1; return 'jpab' + abSeq; }

  var AB_TIERS = {
    bronze: { id: 'bronze', vi: 'Đồng', n: 1, fill: '#eba878', ledge: '#b4703f', star: '#eba878', spark: '#ffd2ad', sparks: 2 },
    silver: { id: 'silver', vi: 'Bạc', n: 2, fill: '#d6dfea', ledge: '#8d9bb0', star: '#c3cfdd', spark: '#ffffff', sparks: 3 },
    gold: { id: 'gold', vi: 'Vàng', n: 3, fill: '#ffcd3c', ledge: '#cf8d00', star: '#ffcd3c', spark: '#ffe27a', sparks: 4 },
    diamond: { id: 'diamond', vi: 'Kim cương', n: 4, fill: '#a5e9ff', ledge: '#3aa3d6', star: '#6fd6ff', spark: '#d4f8ff', sparks: 6 },
    special: { id: 'special', vi: 'Đặc biệt', n: 0, fill: '#4db3ff', ledge: '#2a7fc9', star: '#4db3ff', spark: '#bfe3ff', sparks: 4 }
  };
  var AB_LOCK = { fill: '#dcdae3', ledge: '#b3b0bd', inner: '#f1f0f5' };

  var AB_FAMILIES = {
    streak: { name: 'Lửa bền bỉ', shape: 'circle', inner: '#ffe7d1', emblem: 'flame', unit: 'ngày học liên tiếp', goals: [7, 30, 100, 365] },
    vocab: { name: 'Kho từ vựng', shape: 'hex', inner: '#dcefff', emblem: 'cards', unit: 'từ đã thuộc', goals: [100, 500, 1000, 3000] },
    kanji: { name: 'Bút lông kanji', shape: 'hex', inner: '#fff1db', emblem: 'brush', unit: 'chữ kanji đã thuộc', goals: [50, 200, 500, 1000] },
    grammar: { name: 'Thợ ngữ pháp', shape: 'hex', inner: '#ebe5ff', emblem: 'puzzle', unit: 'câu ngữ pháp', goals: [100, 500, 1000, 3000] },
    listening: { name: 'Tai thính', shape: 'hex', inner: '#dbf6ef', emblem: 'headphones', unit: 'bài nghe', goals: [10, 50, 100, 300] },
    reading: { name: 'Mọt sách', shape: 'hex', inner: '#ffe6ee', emblem: 'book', unit: 'bài đọc', goals: [10, 50, 100, 300] },
    exam: { name: 'Chiến binh đề thi', shape: 'shield', inner: '#e2e9ff', emblem: 'exam', unit: 'đề thi thử hoàn thành', goals: [1, 5, 10, 30] },
    perfect: { name: 'Điểm tuyệt đối', shape: 'shield', inner: '#ffe3da', emblem: 'target', unit: 'bài đúng 100%', goals: [1, 10, 50, 100] },
    early: { name: 'Chim sớm', shape: 'circle', inner: '#fff4c4', emblem: 'sunrise', unit: 'buổi học trước 7 giờ', goals: [5, 20, 50, 100] },
    night: { name: 'Cú đêm', shape: 'circle', inner: '#e4e0ff', emblem: 'moon', unit: 'buổi học sau 22 giờ', goals: [5, 20, 50, 100] },
    champion: { name: 'Nhà vô địch', shape: 'flower', inner: '#fff0c2', emblem: 'trophy', unit: 'lần vào top 3 giải đấu tuần', goals: [1, 5, 10, 25] },
    friends: { name: 'Bạn đồng hành', shape: 'flower', inner: '#ffe6ee', emblem: 'hearts', unit: 'bạn được mời', goals: [1, 3, 5, 10] },
    firstday: { name: 'Ngày đầu tiên', shape: 'flower', inner: '#e3f8d6', emblem: 'sprout', special: true, desc: 'Hoàn thành buổi học đầu tiên' },
    firstpass: { name: 'Đỗ đề thử đầu tiên', shape: 'shield', inner: '#e2e9ff', emblem: 'fuji', special: true, desc: 'Đạt mức đỗ ở một đề thi thử' },
    comeback: { name: 'Trở lại mạnh mẽ', shape: 'circle', inner: '#ffffff', emblem: 'rainbow', special: true, desc: 'Quay lại sau 7 ngày nghỉ và học 3 ngày liền' }
  };

  function abNum(n) { return String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }

  /* shapes in a 64×64 box */
  var abFlowerPath = (function () {
    var lobes = 10, R = 25.5, out = '';
    for (var i = 0; i <= lobes; i++) {
      var a = (i / lobes) * Math.PI * 2 - Math.PI / 2;
      var x = 32 + R * Math.cos(a), y = 32 + R * Math.sin(a);
      if (i === 0) out += 'M' + x.toFixed(2) + ' ' + y.toFixed(2);
      else out += ' A5.6 5.6 0 0 1 ' + x.toFixed(2) + ' ' + y.toFixed(2);
    }
    return out + ' Z';
  })();
  var AB_SHAPES = {
    circle: 'M32 3 A29 29 0 1 1 31.99 3 Z',
    hex: 'M32 3 L57 17.5 V46.5 L32 61 L7 46.5 V17.5 Z',
    shield: 'M32 3.5 L55.5 10.5 V29 C55.5 44 46 54.5 32 60.5 C18 54.5 8.5 44 8.5 29 V10.5 Z',
    flower: abFlowerPath
  };

  function abStar4(cx, cy, r, fill, sw) {
    var k = r * 0.28;
    return '<path d="M' + cx + ' ' + (cy - r) + ' C' + (cx + k * 0.4) + ' ' + (cy - k) + ' ' + (cx + k) + ' ' + (cy - k * 0.4) + ' ' + (cx + r) + ' ' + cy +
      ' C' + (cx + k) + ' ' + (cy + k * 0.4) + ' ' + (cx + k * 0.4) + ' ' + (cy + k) + ' ' + cx + ' ' + (cy + r) +
      ' C' + (cx - k * 0.4) + ' ' + (cy + k) + ' ' + (cx - k) + ' ' + (cy + k * 0.4) + ' ' + (cx - r) + ' ' + cy +
      ' C' + (cx - k) + ' ' + (cy - k * 0.4) + ' ' + (cx - k * 0.4) + ' ' + (cy - k) + ' ' + cx + ' ' + (cy - r) + ' Z" fill="' + fill +
      '" stroke="' + AB_INK + '" stroke-width="' + (sw || 1.4) + '" stroke-linejoin="round"/>';
  }
  function abStar5(cx, cy, r, fill, sw) {
    var pts = [];
    for (var i = 0; i < 10; i++) {
      var a = (i / 10) * Math.PI * 2 - Math.PI / 2, rr = i % 2 ? r * 0.48 : r;
      pts.push((cx + rr * Math.cos(a)).toFixed(2) + ' ' + (cy + rr * Math.sin(a)).toFixed(2));
    }
    return '<path d="M' + pts.join(' L') + ' Z" fill="' + fill + '" stroke="' + AB_INK + '" stroke-width="' + (sw || 1.4) + '" stroke-linejoin="round"/>';
  }

  /* emblems drawn in a 32×32 box; F() maps colours (grey when locked) */
  var AB_S = ' stroke="' + AB_INK + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"';
  var AB_EMBLEMS = {
    flame: function (F) {
      return '<path d="M16 2.5 C19.5 8 27 11.5 27 20 C27 26.6 22.1 30 16 30 C9.9 30 5 26.6 5 20 C5 14.5 8.5 11.5 10.5 7.5 C11.6 10.4 13 11.8 14.8 12.4 C14.5 8.6 15 5.2 16 2.5 Z" fill="' + F('#ff8a4c') + '"' + AB_S + '/>' +
        '<path d="M16 16 C18.2 18.8 21 20.2 21 23.4 C21 26.1 18.8 27.6 16 27.6 C13.2 27.6 11 26.1 11 23.4 C11 21 12.8 19.9 13.9 18 C14.6 19.1 15.3 19.5 16 19.6 C15.8 18.4 15.8 17.2 16 16 Z" fill="' + F('#ffd84a') + '"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<path d="M8.6 19.5 C8.6 16.6 10 14.6 11.6 13.2" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>';
    },
    cards: function (F) {
      return '<rect x="5.5" y="5.5" width="15" height="20" rx="3" transform="rotate(-12 13 15.5)" fill="' + F('#8fd0ff') + '"' + AB_S + '/>' +
        '<rect x="11" y="7" width="15.5" height="20.5" rx="3" fill="#ffffff"' + AB_S + '/>' +
        '<text x="18.75" y="21.6" text-anchor="middle" font-size="11.5" font-weight="800" fill="' + AB_INK + '" font-family="\'Zen Maru Gothic\', \'Noto Sans JP\', sans-serif">あ</text>' +
        '<path d="M14 10.5 H17" stroke="' + F('#4db3ff') + '" stroke-width="1.8" stroke-linecap="round"/>';
    },
    brush: function (F) {
      return '<rect x="4" y="6.5" width="17.5" height="19.5" rx="3" fill="#ffffff"' + AB_S + '/>' +
        '<text x="12.75" y="21" text-anchor="middle" font-size="11" font-weight="800" fill="' + AB_INK + '" font-family="\'Zen Maru Gothic\', \'Noto Sans JP\', sans-serif">漢</text>' +
        '<path d="M18.6 20.4 L25.6 4.8 A2 2 0 0 1 29.1 6.4 L22.1 22 Z" fill="' + F('#d39554') + '"' + AB_S + '/>' +
        '<path d="M18.4 20.2 L22.3 22 C21.3 25.4 18.6 27.6 15.4 28 C16.2 25.5 16.8 22.8 18.4 20.2 Z" fill="' + AB_INK + '"' + AB_S.replace('="2"', '="1.4"') + '/>';
    },
    puzzle: function (F) {
      return '<path d="M5.5 11 H11.3 A3.3 3.3 0 1 1 17.5 11 H24 V17 A3.3 3.3 0 1 0 24 23.2 V28.5 H5.5 V23.2 A3.3 3.3 0 1 1 5.5 17 Z" fill="' + F('#b9a7ff') + '"' + AB_S + '/>' +
        '<path d="M8.5 14.5 V19" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>' +
        '<text x="15" y="24.6" text-anchor="middle" font-size="7.5" font-weight="800" fill="' + AB_INK + '" font-family="\'Zen Maru Gothic\', \'Noto Sans JP\', sans-serif">文</text>';
    },
    headphones: function (F) {
      return '<path d="M6.5 19.5 V15.5 A9.5 9.5 0 0 1 25.5 15.5 V19.5" fill="none" stroke="' + AB_INK + '" stroke-width="2.6" stroke-linecap="round"/>' +
        '<rect x="4" y="16.5" width="7" height="11" rx="3.4" fill="' + F('#45d0b6') + '"' + AB_S + '/>' +
        '<rect x="21" y="16.5" width="7" height="11" rx="3.4" fill="' + F('#45d0b6') + '"' + AB_S + '/>' +
        '<path d="M14 23 V17 L19 16 V21.5" fill="none"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<circle cx="13" cy="23" r="1.8" fill="' + AB_INK + '"/><circle cx="18" cy="21.6" r="1.8" fill="' + AB_INK + '"/>';
    },
    book: function (F) {
      return '<path d="M16 9.5 C12.5 7 8.5 6.6 4.5 7.4 V25.4 C8.5 24.6 12.5 25 16 27.5 Z" fill="#ffffff"' + AB_S + '/>' +
        '<path d="M16 9.5 C19.5 7 23.5 6.6 27.5 7.4 V25.4 C23.5 24.6 19.5 25 16 27.5 Z" fill="#ffffff"' + AB_S + '/>' +
        '<path d="M7.5 12.2 C9.8 11.8 11.8 12.1 13.4 12.9 M7.5 16.2 C9.8 15.8 11.8 16.1 13.4 16.9 M7.5 20.2 C9.8 19.8 11.8 20.1 13.4 20.9" fill="none" stroke="' + F('#ff8fb3') + '" stroke-width="1.5" stroke-linecap="round"/>' +
        '<path d="M21.6 7.2 V14.6 L23.4 13.2 L25.2 14.6 V7" fill="' + F('#ff7fa0') + '"' + AB_S.replace('="2"', '="1.5"') + '/>';
    },
    exam: function (F) {
      return '<rect x="5.5" y="3.5" width="17.5" height="23.5" rx="3" fill="#ffffff"' + AB_S + '/>' +
        '<path d="M9.5 9 H19 M9.5 13 H19 M9.5 17 H14.5" stroke="' + F('#8fa6f0') + '" stroke-width="1.7" stroke-linecap="round"/>' +
        '<circle cx="22.5" cy="23" r="6.8" fill="' + F('#3ccf8e') + '"' + AB_S + '/>' +
        '<path d="M19.3 23.2 L21.6 25.4 L25.8 20.8" fill="none" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    target: function (F) {
      return '<circle cx="15" cy="17.5" r="12" fill="#ffffff"' + AB_S + '/>' +
        '<circle cx="15" cy="17.5" r="8.4" fill="' + F('#ff8a6c') + '"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<circle cx="15" cy="17.5" r="4.6" fill="#ffffff"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<circle cx="15" cy="17.5" r="1.8" fill="' + AB_INK + '"/>' +
        '<path d="M15 17.5 L26.5 6" stroke="' + AB_INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M24.6 3.2 L29.2 2.8 L28.8 7.4 L26.6 7.2 L24.8 5.4 Z" fill="' + F('#4db3ff') + '"' + AB_S.replace('="2"', '="1.5"') + '/>';
    },
    sunrise: function (F) {
      return '<path d="M16 6 V9 M7.2 9.6 L9.3 11.7 M24.8 9.6 L22.7 11.7 M3.5 16.5 H6.5 M25.5 16.5 H28.5" stroke="' + AB_INK + '" stroke-width="2" stroke-linecap="round"/>' +
        '<path d="M7 21.5 A9 9 0 0 1 25 21.5 Z" fill="' + F('#ffc933') + '"' + AB_S + '/>' +
        '<path d="M2.5 28 C6.5 23 10.5 23 15 26 C19 22.5 24.5 22.5 29.5 28 Z" fill="' + F('#9be37a') + '"' + AB_S + '/>';
    },
    moon: function (F) {
      return '<path d="M18.5 4.5 A12 12 0 1 0 28 21.5 A9.6 9.6 0 1 1 18.5 4.5 Z" fill="' + F('#ffe27a') + '"' + AB_S + '/>' +
        abStar4(24.5, 8.5, 3.6, F('#ffffff'), 1.3) + '<circle cx="27.6" cy="14.6" r="1.4" fill="' + AB_INK + '"/>' +
        '<path d="M8.6 14 C9 11.6 10.4 9.8 12.2 8.8" fill="none" stroke="#fff" stroke-width="1.8" stroke-linecap="round" opacity="0.85"/>';
    },
    trophy: function (F) {
      return '<path d="M9.5 8 H5.5 C5.5 12.6 7.2 14.8 10.2 15.2 M22.5 8 H26.5 C26.5 12.6 24.8 14.8 21.8 15.2" fill="none" stroke="' + AB_INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M9 5 H23 V12 C23 17 20 20.5 16 20.5 C12 20.5 9 17 9 12 Z" fill="' + F('#ffc933') + '"' + AB_S + '/>' +
        '<rect x="14" y="20.3" width="4" height="4" fill="' + F('#ffc933') + '"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<rect x="9.5" y="24.3" width="13" height="4.6" rx="1.6" fill="' + F('#b98500') + '"' + AB_S + '/>' +
        abStar5(16, 11.8, 4.2, '#ffffff', 1.3);
    },
    hearts: function (F) {
      var H = 'M16 27 C10 23 4.5 18.5 4.5 13 C4.5 9.5 7 7 10.2 7 C12.6 7 14.6 8.4 16 10.5 C17.4 8.4 19.4 7 21.8 7 C25 7 27.5 9.5 27.5 13 C27.5 18.5 22 23 16 27 Z';
      return '<path d="' + H + '" transform="translate(9.5 -1) scale(0.66)" fill="' + F('#ffb3c7') + '"' + AB_S.replace('="2"', '="3"') + '/>' +
        '<path d="' + H + '" transform="translate(-1 6) scale(0.78)" fill="' + F('#ff7fa0') + '"' + AB_S.replace('="2"', '="2.6"') + '/>' +
        '<path d="M5.4 17.2 C5.4 15.6 6.2 14.4 7.4 13.8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity="0.9"/>';
    },
    sprout: function (F) {
      return '<path d="M4.5 28 C8 23.6 24 23.6 27.5 28 Z" fill="' + F('#c98a4b') + '"' + AB_S + '/>' +
        '<path d="M16 25 V14" stroke="' + AB_INK + '" stroke-width="2.2" stroke-linecap="round"/>' +
        '<path d="M16 16.5 C11 17 6.8 14 6.3 8.8 C11.4 8.3 15.5 11.4 16 16.5 Z" fill="' + F('#9be37a') + '"' + AB_S + '/>' +
        '<path d="M16 14 C17 8.8 21.2 5.6 26.3 6 C25.8 11.2 21.6 14.4 16 14 Z" fill="' + F('#5fd38a') + '"' + AB_S + '/>';
    },
    fuji: function (F) {
      return '<circle cx="24.6" cy="7.6" r="3.6" fill="' + F('#ff8a6c') + '"' + AB_S.replace('="2"', '="1.6"') + '/>' +
        '<path d="M3 27.5 L12.5 10 H19.5 L29 27.5 Z" fill="' + F('#4f7af0') + '"' + AB_S + '/>' +
        '<path d="M12.5 10 H19.5 L22.2 15 L19.4 14 L17.6 16 L16 14.2 L14.2 16 L12.4 14 L9.8 15 Z" fill="#ffffff"' + AB_S.replace('="2"', '="1.6"') + '/>';
    },
    rainbow: function (F) {
      function band(r, c) { return '<path d="M' + (16 - r) + ' 23 A' + r + ' ' + r + ' 0 0 1 ' + (16 + r) + ' 23 Z" fill="' + F(c) + '"/>'; }
      return band(12.5, '#ff8a6c') + band(9.5, '#ffc933') + band(6.5, '#45d0b6') + band(3.5, '#ffffff') +
        '<path d="M3.5 23 A12.5 12.5 0 0 1 28.5 23" fill="none"' + AB_S + '/>' +
        '<g fill="#ffffff"' + AB_S.replace('="2"', '="1.6"') + '><path d="M1.8 25.5 a3 3 0 0 1 3.2 -3.6 a3.4 3.4 0 0 1 6 1.2 a2.4 2.4 0 0 1 0 4.8 H4 a2.2 2.2 0 0 1 -2.2 -2.4 Z"/>' +
        '<path d="M21 25.5 a3 3 0 0 1 3.2 -3.6 a3.4 3.4 0 0 1 6 1.2 a2.4 2.4 0 0 1 0 4.8 H23.2 a2.2 2.2 0 0 1 -2.2 -2.4 Z"/></g>';
    }
  };

  var AB_SPARK_POS = [
    { x: 4, y: 10, s: 0.2, d: 0 }, { x: 84, y: 4, s: 0.15, d: 0.7 }, { x: 92, y: 58, s: 0.12, d: 1.4 },
    { x: -2, y: 64, s: 0.13, d: 1.0 }, { x: 72, y: 86, s: 0.11, d: 1.9 }, { x: 40, y: -10, s: 0.1, d: 0.4 }
  ];
  /* sparkles: shared with LeagueBadge / Medal */
  function abSparkles(count, color, size, pos) {
    var out = [], P = pos || AB_SPARK_POS;
    for (var i = 0; i < Math.min(count, P.length); i++) {
      var q = P[i], w = Math.max(8, Math.round(size * q.s));
      out.push(h('span', {
        key: 'sp' + i, className: 'jp-ab-spark', 'aria-hidden': true,
        style: { left: q.x + '%', top: q.y + '%', width: w, height: w, animationDelay: q.d + 's' },
        dangerouslySetInnerHTML: { __html: '<svg viewBox="0 0 24 24" width="100%" height="100%">' + abStar4(12, 12, 11, color, 2) + '</svg>' }
      }));
    }
    return out;
  }
  function abBurst(color, key) {
    var rays = [], conf = [];
    for (var i = 0; i < 10; i++) rays.push(h('i', { key: 'r' + i, className: 'jp-ab-ray', style: { transform: 'rotate(' + (i * 36) + 'deg)' } }));
    var C = ['#ffc933', '#4db3ff', '#ff8fb3', '#45d0b6', '#b9a7ff', '#ff8a6c', '#ffc933', '#4db3ff'];
    for (var j = 0; j < 8; j++) {
      var a = (j / 8) * Math.PI * 2 + 0.3, r = 62 + (j % 3) * 10;
      conf.push(h('i', {
        key: 'c' + j, className: 'jp-ab-conf' + (j % 2 ? ' jp-ab-conf-sq' : ''),
        style: { background: C[j], '--dx': Math.round(Math.cos(a) * r) + '%', '--dy': Math.round(Math.sin(a) * r) + '%', animationDelay: (0.22 + j * 0.02) + 's' }
      }));
    }
    return h('span', { key: key, className: 'jp-ab-burst', 'aria-hidden': true, style: { '--ab-burst': color } },
      h('i', { className: 'jp-ab-ring' }), h('i', { className: 'jp-ab-ring jp-ab-ring-2' }), rays, conf);
  }

  /* @kb-art-start — generated by bproto/gen_kb.py from the Kumo art (kumo/kart.py); do not edit by hand */
  var KB_BODY_CURL = "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M48 146 C70 154 130 156 160 146\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><path d=\"M100 74 C106 68 116 67 122 72\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"6\" stroke-linecap=\"round\"></path><path d=\"M118 62 C113 50 121 41 130 45 C137 49 133 58 126 56\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"9\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M118 62 C113 50 121 41 130 45 C137 49 133 58 126 56\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>";
  var KB_BODY = "<path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M48 146 C70 154 130 156 160 146\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><path d=\"M100 74 C106 68 116 67 122 72\" fill=\"none\" stroke=\"#bfe3ff\" stroke-width=\"6\" stroke-linecap=\"round\"></path>";
  var KB_ARML = "<ellipse cx=\"30\" cy=\"142\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 30 142)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>";
  var KB_ARMR = "<ellipse cx=\"180\" cy=\"143\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 180 143)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>";
  var KB_FACES = {"cheer": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 3 Q-22 -9 -14 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path><g class=\"k-spark\"><path d=\"M-62 -53 Q-58.58 -47.42 -53 -44 Q-58.58 -40.58 -62 -35 Q-65.42 -40.58 -71 -44 Q-65.42 -47.42 -62 -53 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M64 -61 Q68.18 -54.18 75 -50 Q68.18 -45.82 64 -39 Q59.82 -45.82 53 -50 Q59.82 -54.18 64 -61 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M70 11 Q72.66 15.34 77 18 Q72.66 20.66 70 25 Q67.34 20.66 63 18 Q67.34 15.34 70 11 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M-68 8 Q-65.72 11.719999999999999 -62 14 Q-65.72 16.28 -68 20 Q-70.28 16.28 -74 14 Q-70.28 11.719999999999999 -68 8 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path></g></g>", "cool": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-36 -8 H-8 V2 C-8 9 -13 12 -20 12 H-24 C-31 12 -36 8 -36 1 Z\" fill=\"#1d1b26\"></path><path d=\"M8 -8 H36 V1 C36 8 31 12 24 12 H20 C13 12 8 9 8 2 Z\" fill=\"#1d1b26\"></path><path d=\"M-8 -5 H8\" stroke=\"#1d1b26\" stroke-width=\"3.5\"></path><path d=\"M-36 -6 L-44 -9 M36 -6 L44 -9\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M-30 -4 L-24 -4 M14 -4 L20 -4\" stroke=\"#ffffff\" stroke-width=\"2.5\" stroke-linecap=\"round\"></path><path d=\"M-5 17 Q4 21 11 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path></g>", "determined": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"1\" rx=\"6.5\" ry=\"7.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-2.0\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"1\" rx=\"6.5\" ry=\"7.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-2.0\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-33 -17 L-13 -11\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M13 -11 L33 -17\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M-8 14 Q0 18 8 14\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path></g>", "happy": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-7 13 Q0 20 7 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path></g>", "laugh": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 3 Q-22 -9 -14 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4.2\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path></g>", "love": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-22 8.049999999999999 C-34.65 -1.15 -31.2 -13.799999999999999 -22 -6.8999999999999995 C-12.8 -13.799999999999999 -9.350000000000001 -1.15 -22 8.049999999999999 Z\" fill=\"#ff6b8a\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M22 8.049999999999999 C9.350000000000001 -1.15 12.8 -13.799999999999999 22 -6.8999999999999995 C31.2 -13.799999999999999 34.65 -1.15 22 8.049999999999999 Z\" fill=\"#ff6b8a\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path></g>", "sleepy": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 0 Q-22 7 -14 0\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><path d=\"M14 0 Q22 7 30 0\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\" stroke-width=\"4\"></path><ellipse cx=\"0\" cy=\"16\" rx=\"3.5\" ry=\"4\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"2.5\"></ellipse><g class=\"k-zzz\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M40 -26 h9 l-9 10 h9\"></path><path d=\"M56 -46 h12 l-12 13 h12\"></path></g></g>", "think": "<g transform=\"translate(104 120) scale(1.12 1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-6.4\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-6.4\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M14 -18 Q22 -23 30 -18\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><circle cx=\"2\" cy=\"16\" r=\"4\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></circle><g class=\"k-dots\"><circle cx=\"46\" cy=\"-34\" r=\"3.5\" fill=\"#1d1b26\"></circle><circle cx=\"58\" cy=\"-46\" r=\"4.5\" fill=\"#1d1b26\"></circle><circle cx=\"72\" cy=\"-60\" r=\"5.5\" fill=\"#1d1b26\"></circle></g></g>"};
  var KB_FAMS = {"streak": {"face": "determined", "arms": "both", "curl": false, "behind": "", "top": "<g transform=\"translate(88.0 18.0) scale(2.0)\"><path d=\"M16 2.5 C19.5 8 27 11.5 27 20 C27 26.6 22.1 30 16 30 C9.9 30 5 26.6 5 20 C5 14.5 8.5 11.5 10.5 7.5 C11.6 10.4 13 11.8 14.8 12.4 C14.5 8.6 15 5.2 16 2.5 Z\" fill=\"#ff8a4c\" stroke=\"#1d1b26\" stroke-width=\"2.00\" stroke-linejoin=\"round\"/><path d=\"M16 16 C18.2 18.8 21 20.2 21 23.4 C21 26.1 18.8 27.6 16 27.6 C13.2 27.6 11 26.1 11 23.4 C11 21 12.8 19.9 13.9 18 C14.6 19.1 15.3 19.5 16 19.6 C15.8 18.4 15.8 17.2 16 16 Z\" fill=\"#ffd84a\" stroke=\"#1d1b26\" stroke-width=\"1.60\" stroke-linejoin=\"round\"/></g>", "front": "", "bg": "#ffe3cc", "rib": "#ff8a4c", "unit": "NGÀY", "label": "", "scale": 0.9, "dx": 0, "mtop": "<g transform=\"translate(88.0 18.0) scale(2.0)\"><path d=\"M16 2.5 C19.5 8 27 11.5 27 20 C27 26.6 22.1 30 16 30 C9.9 30 5 26.6 5 20 C5 14.5 8.5 11.5 10.5 7.5 C11.6 10.4 13 11.8 14.8 12.4 C14.5 8.6 15 5.2 16 2.5 Z\" fill=\"#ff8a4c\" stroke=\"#1d1b26\" stroke-width=\"2.00\" stroke-linejoin=\"round\"/><path d=\"M16 16 C18.2 18.8 21 20.2 21 23.4 C21 26.1 18.8 27.6 16 27.6 C13.2 27.6 11 26.1 11 23.4 C11 21 12.8 19.9 13.9 18 C14.6 19.1 15.3 19.5 16 19.6 C15.8 18.4 15.8 17.2 16 16 Z\" fill=\"#ffd84a\" stroke=\"#1d1b26\" stroke-width=\"1.60\" stroke-linejoin=\"round\"/></g>", "chip": "", "stars": false}, "early": {"face": "happy", "arms": "both", "curl": false, "behind": "<g class=\"k-sun\"><path d=\"M184 50 L191 50\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 33.032 L181.917 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M160 26 L160 19\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M143.032 33.032 L138.083 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 66.968 L181.917 71.917\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><circle cx=\"160\" cy=\"50\" r=\"17\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\"></circle></g>", "top": "<g transform=\"translate(122 46)\"><path d=\"M-2 -18 C-6 -26 2 -28 2 -20 C4 -27 11 -24 6 -17\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"17\" ry=\"15\" fill=\"#ffd84a\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6 2 C-2 8 6 8 9 3\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"-6\" cy=\"-4\" r=\"2.6\" fill=\"#1d1b26\"/><circle cx=\"7\" cy=\"-4\" r=\"2.6\" fill=\"#1d1b26\"/><ellipse cx=\"-11\" cy=\"1\" rx=\"3.5\" ry=\"2.4\" fill=\"#ff8fa8\" opacity=\"0.7\"/><ellipse cx=\"12\" cy=\"1\" rx=\"3.5\" ry=\"2.4\" fill=\"#ff8fa8\" opacity=\"0.7\"/><path d=\"M-3 -1 L3 -1 L0 3 Z\" fill=\"#ff8a4c\" stroke=\"#1d1b26\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>", "front": "", "bg": "#fff1c2", "rib": "#f0a400", "unit": "BUỔI SỚM", "label": "", "scale": 0.9, "dx": 0, "mtop": "<g transform=\"translate(122 46)\"><path d=\"M-2 -18 C-6 -26 2 -28 2 -20 C4 -27 11 -24 6 -17\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><ellipse cx=\"0\" cy=\"0\" rx=\"17\" ry=\"15\" fill=\"#ffd84a\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M-6 2 C-2 8 6 8 9 3\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><circle cx=\"-6\" cy=\"-4\" r=\"2.6\" fill=\"#1d1b26\"/><circle cx=\"7\" cy=\"-4\" r=\"2.6\" fill=\"#1d1b26\"/><ellipse cx=\"-11\" cy=\"1\" rx=\"3.5\" ry=\"2.4\" fill=\"#ff8fa8\" opacity=\"0.7\"/><ellipse cx=\"12\" cy=\"1\" rx=\"3.5\" ry=\"2.4\" fill=\"#ff8fa8\" opacity=\"0.7\"/><path d=\"M-3 -1 L3 -1 L0 3 Z\" fill=\"#ff8a4c\" stroke=\"#1d1b26\" stroke-width=\"1.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></g>", "chip": "sunrise", "stars": false}, "night": {"face": "sleepy", "arms": "both", "curl": false, "behind": "", "top": "<path d=\"M82 84 C86 50 120 34 150 46 C170 54 180 72 184 92 C172 80 162 74 152 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><circle cx=\"185\" cy=\"94\" r=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M122 51.5 Q123.71 54.29 126.5 56 Q123.71 57.71 122 60.5 Q120.29 57.71 117.5 56 Q120.29 54.29 122 51.5 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"></path><path d=\"M146 59 Q147.14 60.86 149 62 Q147.14 63.14 146 65 Q144.86 63.14 143 62 Q144.86 60.86 146 59 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.4\" stroke-linejoin=\"round\"></path>", "front": "", "bg": "#3d4189", "rib": "#6b5ce0", "unit": "ĐÊM", "label": "", "scale": 0.9, "dx": 0, "mtop": "<path d=\"M82 84 C86 50 120 34 150 46 C170 54 180 72 184 92 C172 80 162 74 152 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M80 86 C102 76 130 72 154 78\" fill=\"none\" stroke=\"#ffffff\" stroke-width=\"8\" stroke-linecap=\"round\"></path><circle cx=\"185\" cy=\"94\" r=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M122 51.5 Q123.71 54.29 126.5 56 Q123.71 57.71 122 60.5 Q120.29 57.71 117.5 56 Q120.29 54.29 122 51.5 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.6\" stroke-linejoin=\"round\"></path><path d=\"M146 59 Q147.14 60.86 149 62 Q147.14 63.14 146 65 Q144.86 63.14 143 62 Q144.86 60.86 146 59 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"1.4\" stroke-linejoin=\"round\"></path>", "chip": "", "stars": true}, "vocab": {"face": "happy", "arms": "none", "curl": true, "behind": "", "top": "", "front": "<g transform=\"rotate(-4 104 172)\"><rect x=\"56\" y=\"146\" width=\"96\" height=\"52\" rx=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"56\" y=\"146\" width=\"96\" height=\"10\" rx=\"5\" fill=\"#4db3ff\"></rect><text x=\"88\" y=\"186\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\">雲</text><text x=\"126\" y=\"184\" text-anchor=\"middle\" font-size=\"12\" font-weight=\"700\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\">くも</text></g><ellipse cx=\"56\" cy=\"170\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 170)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"152\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 152 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#d9eeff", "rib": "#4db3ff", "unit": "TỪ", "label": "", "scale": 0.9, "dx": 0, "mtop": "", "chip": "cards", "stars": false}, "kanji": {"face": "determined", "arms": "none", "curl": true, "behind": "", "top": "", "front": "<g transform=\"rotate(32 176 112)\"><rect x=\"170\" y=\"58\" width=\"13\" height=\"64\" rx=\"5\" fill=\"#d39554\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><rect x=\"168\" y=\"118\" width=\"17\" height=\"10\" rx=\"2\" fill=\"#c3cfdd\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M168 128 C166 140 170 152 176.5 160 C183 152 187 140 185 128 Z\" fill=\"#1d1b26\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><path d=\"M172 64 V112\" stroke=\"#f0c48e\" stroke-width=\"3\" stroke-linecap=\"round\"/></g><g transform=\"rotate(-6 80 172)\"><rect x=\"40\" y=\"146\" width=\"80\" height=\"52\" rx=\"8\" fill=\"#fffaf0\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"80\" y=\"187\" text-anchor=\"middle\" font-size=\"32\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">漢</text></g><ellipse cx=\"46\" cy=\"168\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 46 168)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"176\" cy=\"138\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(-20 176 138)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#fff1db", "rib": "#c98a4b", "unit": "KANJI", "label": "", "scale": 0.9, "dx": 0, "mtop": "", "chip": "brush", "stars": false}, "grammar": {"face": "think", "arms": "none", "curl": true, "behind": "", "top": "<circle cx=\"79.36\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"128.64\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M93.36 118 Q104 112 114.63999999999999 118\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "front": "<path d=\"M60 148 H88 A11 11 0 1 1 110 148 H140 V168 A11 11 0 1 0 140 190 V200 H60 V190 A11 11 0 1 1 60 168 Z\" fill=\"#b9a7ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"100\" y=\"190\" text-anchor=\"middle\" font-size=\"24\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">文</text><path d=\"M68 156 V168\" stroke=\"#fff\" stroke-width=\"4\" stroke-linecap=\"round\" opacity=\"0.8\"/><ellipse cx=\"56\" cy=\"172\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 172)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"146\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 146 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#ebe5ff", "rib": "#7c5ce0", "unit": "CÂU", "label": "", "scale": 0.9, "dx": 0, "mtop": "<circle cx=\"79.36\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"128.64\" cy=\"120\" r=\"14\" fill=\"#ffffff\" fill-opacity=\"0.25\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M93.36 118 Q104 112 114.63999999999999 118\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "chip": "puzzle", "stars": false}, "listening": {"face": "love", "arms": "none", "curl": true, "behind": "", "top": "", "front": "<path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#2253d6\" stroke-width=\"8\" stroke-linecap=\"round\"></path><rect x=\"16\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"166\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M24 116 V136 M184 116 V136\" stroke=\"#ffc933\" stroke-width=\"4\" stroke-linecap=\"round\"></path><g class=\"k-notes\" fill=\"#1d1b26\"><path d=\"M196 70 v-16 l10 -3 v14\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\"></path><circle cx=\"193\" cy=\"70\" r=\"4\"></circle><circle cx=\"203\" cy=\"66\" r=\"4\"></circle></g>", "bg": "#d6f5ec", "rib": "#2fae92", "unit": "BÀI NGHE", "label": "", "scale": 0.9, "dx": 0, "mtop": "<path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M30 124 C26 30 182 30 178 124\" fill=\"none\" stroke=\"#2253d6\" stroke-width=\"8\" stroke-linecap=\"round\"></path><rect x=\"16\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"166\" y=\"106\" width=\"26\" height=\"40\" rx=\"12\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M24 116 V136 M184 116 V136\" stroke=\"#ffc933\" stroke-width=\"4\" stroke-linecap=\"round\"></path><g class=\"k-notes\" fill=\"#1d1b26\"><path d=\"M196 70 v-16 l10 -3 v14\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\"></path><circle cx=\"193\" cy=\"70\" r=\"4\"></circle><circle cx=\"203\" cy=\"66\" r=\"4\"></circle></g>", "chip": "", "stars": false}, "reading": {"face": "happy", "arms": "none", "curl": true, "behind": "", "top": "", "front": "<path d=\"M56 152 L102 160 L102 192 L56 184 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M150 152 L104 160 L104 192 L150 184 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M60 152 L102 158 L102 188 L60 181 Z\" fill=\"#fffaf0\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M146 152 L104 158 L104 188 L146 181 Z\" fill=\"#fffaf0\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"82\" y=\"178\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\" transform=\"rotate(8 82 174)\">あ</text><text x=\"125\" y=\"178\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP',sans-serif\" transform=\"rotate(-8 125 174)\">漢</text><ellipse cx=\"56\" cy=\"168\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 168)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"152\" cy=\"168\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 152 168)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#ffe6ee", "rib": "#ff7fa0", "unit": "BÀI ĐỌC", "label": "", "scale": 0.9, "dx": 0, "mtop": "", "chip": "book", "stars": false}, "exam": {"face": "determined", "arms": "both", "curl": false, "behind": "", "top": "<path d=\"M44 104 C80 88 130 88 170 104 L168 88 C130 74 80 74 46 88 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"106\" y=\"98\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP',sans-serif\">合格</text><path d=\"M170 96 C182 88 194 92 198 102 C188 104 178 100 170 98 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M170 98 C182 104 186 114 184 122 C176 116 172 108 168 100 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "front": "<g transform=\"rotate(-38 186 116)\"><rect x=\"180\" y=\"84\" width=\"13\" height=\"44\" rx=\"2\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"180\" y=\"78\" width=\"13\" height=\"8\" rx=\"2\" fill=\"#ff9fb2\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M180 128 L186.5 142 L193 128 Z\" fill=\"#f6d7a7\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M184.5 137 L186.5 142 L188.5 137 Z\" fill=\"#1d1b26\"></path></g>", "bg": "#e2e9ff", "rib": "#2253d6", "unit": "ĐỀ THI", "label": "", "scale": 0.84, "dx": 0, "mtop": "<path d=\"M44 104 C80 88 130 88 170 104 L168 88 C130 74 80 74 46 88 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"106\" y=\"98\" text-anchor=\"middle\" font-size=\"14\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP',sans-serif\">合格</text><path d=\"M170 96 C182 88 194 92 198 102 C188 104 178 100 170 98 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M170 98 C182 104 186 114 184 122 C176 116 172 108 168 100 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "chip": "", "stars": false}, "perfect": {"face": "cheer", "arms": "none", "curl": true, "behind": "", "top": "", "front": "<g transform=\"rotate(-5 104 172)\"><rect x=\"54\" y=\"144\" width=\"100\" height=\"56\" rx=\"9\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><text x=\"98\" y=\"184\" text-anchor=\"middle\" font-size=\"30\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Be Vietnam Pro',sans-serif\">100</text><path d=\"M70 190 Q98 196 126 190 M74 195 Q98 200 122 195\" fill=\"none\" stroke=\"#e5484d\" stroke-width=\"2.6\" stroke-linecap=\"round\"/><text x=\"138\" y=\"184\" text-anchor=\"middle\" font-size=\"13\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Zen Maru Gothic','Noto Sans JP',sans-serif\">点</text></g><ellipse cx=\"56\" cy=\"170\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 56 170)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"152\" cy=\"166\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 152 166)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#ffe3da", "rib": "#e5484d", "unit": "BÀI 100%", "label": "", "scale": 0.9, "dx": 0, "mtop": "", "chip": "target", "stars": false}, "champion": {"face": "laugh", "arms": "left", "curl": false, "behind": "", "top": "<path d=\"M96 66 L92 36 L108 50 L120 30 L132 50 L148 36 L144 66 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"120\" cy=\"56\" r=\"5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"104\" cy=\"58\" r=\"3.5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"136\" cy=\"58\" r=\"3.5\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "front": "<g transform=\"translate(186 60)\"><path d=\"M-16 -22 H16 V-8 C16 4 8 10 0 10 C-8 10 -16 4 -16 -8 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-16 -16 C-26 -16 -26 -2 -14 0 M16 -16 C26 -16 26 -2 14 0\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M-4 10 H4 V18 H-4 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><rect x=\"-11\" y=\"18\" width=\"22\" height=\"7\" rx=\"2\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M0 -13 Q1.9 -9.9 5 -8 Q1.9 -6.1 0 -3 Q-1.9 -6.1 -5 -8 Q-1.9 -9.9 0 -13 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\"></path></g><ellipse cx=\"184\" cy=\"92\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(-60 184 92)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#fff0c2", "rib": "#f0a400", "unit": "LẦN TOP 3", "label": "", "scale": 0.82, "dx": 0, "mtop": "<path d=\"M96 66 L92 36 L108 50 L120 30 L132 50 L148 36 L144 66 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.8\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"120\" cy=\"56\" r=\"5\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"104\" cy=\"58\" r=\"3.5\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"136\" cy=\"58\" r=\"3.5\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle>", "chip": "", "stars": false}, "friends": {"face": "love", "arms": "right", "curl": true, "behind": "", "top": "", "front": "<g transform=\"translate(-14 96) scale(0.5)\"><path d=\"M56 160 C30 160 22 130 44 118 C38 90 66 72 88 86 C96 58 136 56 146 86 C170 78 188 104 172 124 C188 136 176 162 152 160 Z\" fill=\"#ffe3ec\" stroke=\"#1d1b26\" stroke-width=\"9\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/><g transform=\"translate(104 120) scale(1.12)\"><ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"k-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.53\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle><ellipse cx=\"22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"24.47\" cy=\"-3.4000000000000004\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-7 13 Q0 20 7 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path></g></g><path d=\"M48 73.7 C35.9 64.9 39.2 52.8 48 59.4 C56.8 52.8 60.1 64.9 48 73.7 Z\" fill=\"#ff6b8a\" stroke=\"#1d1b26\" stroke-width=\"2.6\" stroke-linejoin=\"round\"></path><path d=\"M72 49.25 C63.75 43.25 66.0 35.0 72 39.5 C78.0 35.0 80.25 43.25 72 49.25 Z\" fill=\"#ffb3c7\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linejoin=\"round\"></path>", "bg": "#ffe6ee", "rib": "#ff6b8a", "unit": "BẠN", "label": "", "scale": 0.9, "dx": 10, "mtop": "", "chip": "hearts", "stars": false}, "firstday": {"face": "happy", "arms": "left", "curl": false, "behind": "", "top": "<path d=\"M116 62 C116 54 116 50 118 44\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"></path><path d=\"M118 46 C108 34 96 38 94 44 C102 50 112 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M118 46 C124 32 138 32 142 38 C136 46 126 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "front": "<g class=\"k-wave\"><ellipse cx=\"186\" cy=\"100\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(-30 186 100)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse></g><path d=\"M198 78 Q206 86 204 98 M206 70 Q216 82 214 98\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linecap=\"round\" opacity=\"0.5\"></path>", "bg": "#e3f8d6", "rib": "#5fae4a", "unit": "", "label": "NGÀY ĐẦU", "scale": 0.9, "dx": 0, "mtop": "<path d=\"M116 62 C116 54 116 50 118 44\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\" fill=\"none\"></path><path d=\"M118 46 C108 34 96 38 94 44 C102 50 112 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M118 46 C124 32 138 32 142 38 C136 46 126 50 118 46 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"3\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "chip": "", "stars": false}, "firstpass": {"face": "cheer", "arms": "right", "curl": false, "behind": "<g class=\"k-sun\"><path d=\"M184 50 L191 50\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 33.032 L181.917 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M160 26 L160 19\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M143.032 33.032 L138.083 28.083000000000002\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><path d=\"M176.968 66.968 L181.917 71.917\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linecap=\"round\"></path><circle cx=\"160\" cy=\"50\" r=\"17\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\"></circle></g>", "top": "<path d=\"M88 80 C86 50 142 44 148 74 C128 70 108 72 88 80 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M142 72 C158 68 174 72 182 80 C168 86 152 84 138 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"116\" cy=\"54\" r=\"4\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M104 70 C108 60 116 56 124 56\" fill=\"none\" stroke=\"#9fd6ff\" stroke-width=\"4\" stroke-linecap=\"round\"></path>", "front": "<path d=\"M24 160 L24 54\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M24 56 C40 50 56 62 76 56 L76 90 C56 96 40 84 24 90 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"50\" y=\"80\" text-anchor=\"middle\" font-size=\"15\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP',sans-serif\">合格</text><ellipse cx=\"24\" cy=\"128\" rx=\"12.5\" ry=\"10.5\" transform=\"rotate(0 24 128)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4.5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "bg": "#ffe1e4", "rib": "#e5484d", "unit": "", "label": "ĐỖ ĐỀ ĐẦU", "scale": 0.84, "dx": 0, "mtop": "<path d=\"M88 80 C86 50 142 44 148 74 C128 70 108 72 88 80 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M142 72 C158 68 174 72 182 80 C168 86 152 84 138 78 Z\" fill=\"#2253d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"116\" cy=\"54\" r=\"4\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.2\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><path d=\"M104 70 C108 60 116 56 124 56\" fill=\"none\" stroke=\"#9fd6ff\" stroke-width=\"4\" stroke-linecap=\"round\"></path>", "chip": "fuji", "stars": false}, "comeback": {"face": "cool", "arms": "both", "curl": true, "behind": "<g class=\"k-rainbow\"><path d=\"M4 132 A100 100 0 0 1 204 132\" fill=\"none\" stroke=\"#ff8a73\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M13 132 A91 91 0 0 1 195 132\" fill=\"none\" stroke=\"#ffc933\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M22 132 A82 82 0 0 1 186 132\" fill=\"none\" stroke=\"#5fd3b8\" stroke-width=\"9\" stroke-linecap=\"round\"></path><path d=\"M31 132 A73 73 0 0 1 177 132\" fill=\"none\" stroke=\"#4db3ff\" stroke-width=\"9\" stroke-linecap=\"round\"></path></g>", "top": "", "front": "", "bg": "#ffffff", "rib": "#45b0e6", "unit": "", "label": "TRỞ LẠI", "scale": 0.8, "dx": 0, "mtop": "", "chip": "rainbow", "stars": false}};
  /* @kb-art-end */

  /* Kumo dress-up badge art, 240×240 box */
  function kbStar(x, y, r, fill, sw) {
    var k = r * 0.38;
    return '<path d="M' + x + ' ' + (y - r) + ' Q' + (x + k) + ' ' + (y - k) + ' ' + (x + r) + ' ' + y + ' Q' + (x + k) + ' ' + (y + k) + ' ' + x + ' ' + (y + r) +
      ' Q' + (x - k) + ' ' + (y + k) + ' ' + (x - r) + ' ' + y + ' Q' + (x - k) + ' ' + (y - k) + ' ' + x + ' ' + (y - r) + ' Z" fill="' + fill +
      '" stroke="' + AB_INK + '" stroke-width="' + (sw || 2.4) + '" stroke-linejoin="round"/>';
  }
  function kbKumo(f, mini) {
    var arms = '';
    if (!mini && (f.arms === 'both' || f.arms === 'left')) arms += KB_ARML;
    if (!mini && (f.arms === 'both' || f.arms === 'right')) arms += KB_ARMR;
    var curl = mini ? (f.curl && !f.mtop) : f.curl;
    return (mini ? '' : f.behind) + '<g class="k-body">' + (curl ? KB_BODY_CURL : KB_BODY) + '</g>' + arms + KB_FACES[f.face] + (mini ? f.mtop : f.top) + (mini ? '' : f.front);
  }
  function kbPlace(inner, s, cx, cy) {
    return '<g transform="translate(' + (cx - 105 * s).toFixed(1) + ' ' + (cy - 112 * s).toFixed(1) + ') scale(' + s + ')">' + inner + '</g>';
  }
  function kbFacets(cx, cy, r0, r1) {
    var d = '';
    for (var k = 0; k < 10; k++) {
      var a = (k / 10) * Math.PI * 2 + 0.3;
      d += 'M' + (cx + r0 * Math.cos(a)).toFixed(1) + ' ' + (cy + r0 * Math.sin(a)).toFixed(1) + ' L' + (cx + r1 * Math.cos(a)).toFixed(1) + ' ' + (cy + r1 * Math.sin(a)).toFixed(1) + ' ';
    }
    return '<path d="' + d + '" stroke="#ffffff" stroke-width="3" opacity="0.85"/>';
  }
  function kbShine(clip, cy) {
    return '<g clip-path="url(#' + clip + ')"><g class="jp-ab-shine"><rect x="-110" y="-40" width="44" height="340" fill="#ffffff" opacity="0.55" transform="rotate(24 120 ' + cy + ')"/>' +
      '<rect x="-56" y="-40" width="12" height="340" fill="#ffffff" opacity="0.45" transform="rotate(24 120 ' + cy + ')"/></g></g>';
  }
  function kbNightSky() {
    return kbStar(70, 74, 6, '#ffe27a', 2) + kbStar(178, 92, 4.5, '#ffe27a', 1.8) + '<circle cx="84" cy="154" r="2.5" fill="#fff"/><circle cx="62" cy="116" r="2" fill="#fff"/>';
  }
  function abArt(famId, tier, opts) {
    var f = KB_FAMS[famId], locked = opts.locked, id = opts.id, fill = tier.fill, ledge = tier.ledge;
    if (opts.mini) {
      var m = '<defs><clipPath id="' + id + 'c"><circle cx="120" cy="120" r="88"/></clipPath><clipPath id="' + id + 's"><circle cx="120" cy="120" r="106"/></clipPath></defs>' +
        '<circle cx="120" cy="128" r="106" fill="' + ledge + '" stroke="' + AB_INK + '" stroke-width="8"/>' +
        '<circle cx="120" cy="120" r="106" fill="' + fill + '" stroke="' + AB_INK + '" stroke-width="8"/>' +
        (tier.id === 'diamond' ? kbFacets(120, 120, 90, 104) : '') +
        '<circle cx="120" cy="120" r="88" fill="' + f.bg + '" stroke="' + AB_INK + '" stroke-width="6"/>' +
        (f.stars ? kbNightSky() : '') +
        '<g clip-path="url(#' + id + 'c)">' + kbPlace(kbKumo(f, true), 1.04, 120, 136) + '</g>' +
        (f.mtop ? kbPlace(f.mtop, 1.04, 120, 136) : '') +
        '<path d="M36 72 A92 92 0 0 1 80 32" fill="none" stroke="#fff" stroke-width="9" stroke-linecap="round" opacity="0.7"/>' +
        (locked ? '' : kbShine(id + 's', 120));
      if (f.chip && AB_EMBLEMS[f.chip]) m += '<circle cx="186" cy="186" r="36" fill="#ffffff" stroke="' + AB_INK + '" stroke-width="7"/><g transform="translate(163.5 163.5) scale(1.4)">' + AB_EMBLEMS[f.chip](function (c) { return c; }) + '</g>';
      return m;
    }
    var stars = '';
    for (var i = 0; i < tier.n; i++) {
      var a = (-152 + i * 17) * Math.PI / 180;
      stars += kbStar(+(120 + 93 * Math.cos(a)).toFixed(1), +(118 + 93 * Math.sin(a)).toFixed(1), 8, '#ffffff', 2.4);
    }
    if (tier.id === 'special') stars = kbStar(57.5, 50, 9, '#ffe27a', 2.4);
    return '<defs><path id="' + id + 'p" d="M44 200 Q120 226 196 200"/><clipPath id="' + id + 's"><circle cx="120" cy="118" r="102"/></clipPath></defs>' +
      '<circle cx="120" cy="124" r="102" fill="' + ledge + '" stroke="' + AB_INK + '" stroke-width="6"/>' +
      '<circle cx="120" cy="118" r="102" fill="' + fill + '" stroke="' + AB_INK + '" stroke-width="6"/>' +
      (tier.id === 'diamond' ? kbFacets(120, 118, 86, 100) : '') +
      '<circle cx="120" cy="118" r="84" fill="' + f.bg + '" stroke="' + AB_INK + '" stroke-width="4.5"/>' + (f.stars ? kbNightSky() : '') +
      '<g class="jp-ab-kumo">' + kbPlace(kbKumo(f, false), f.scale, 120 + f.dx, 106) + '</g>' +
      '<path d="M38 66 A88 88 0 0 1 82 30" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round" opacity="0.7"/>' +
      (locked ? '' : kbShine(id + 's', 118)) + stars +
      '<path d="M22 196 L40 188 L44 214 L22 222 L30 208 Z" fill="' + f.rib + '" stroke="' + AB_INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M218 196 L200 188 L196 214 L218 222 L210 208 Z" fill="' + f.rib + '" stroke="' + AB_INK + '" stroke-width="4" stroke-linejoin="round"/>' +
      '<path d="M36 186 Q120 212 204 186 L204 212 Q120 238 36 212 Z" fill="' + f.rib + '" stroke="' + AB_INK + '" stroke-width="4.5" stroke-linejoin="round"/>' +
      '<text font-size="15" font-weight="800" fill="#ffffff" letter-spacing="0.5" font-family="\'Be Vietnam Pro\', sans-serif"><textPath href="#' + id + 'p" startOffset="50%" text-anchor="middle">' + opts.ribbon + '</textPath></text>';
  }

  function AchievementBadge(p) {
    var famId = AB_FAMILIES[p.badge] ? p.badge : 'streak';
    var fam = AB_FAMILIES[famId];
    var tierId = fam.special ? 'special' : (AB_TIERS[p.tier] ? p.tier : 'gold');
    var tier = AB_TIERS[tierId];
    var state = p.state || 'earned';
    var locked = state === 'locked' || state === 'progress';
    var size = p.size || 72;
    var mini = p.variant === 'mini' || (p.variant !== 'full' && size < 56);
    var anim = p.animate || 'auto';
    var idle = !locked && (anim === 'auto' || anim === 'idle' || anim === 'unlock');
    var idRef = React.useRef(null); if (!idRef.current) idRef.current = abUid();
    var runS = React.useState(0), run = runS[0], setRun = runS[1];
    React.useEffect(function () { if (anim === 'unlock') setRun(function (r) { return r + 1; }); }, [p.playKey, anim]);
    var unlocking = anim === 'unlock' && !locked && run > 0;
    var pct = state === 'progress' ? Math.max(0, Math.min(1, p.progress != null ? p.progress : (p.value || 0) / (p.max || 1))) : 0;
    var name = p.name || fam.name;
    var goal = fam.goals ? fam.goals[tier.n - 1] : null;
    var ribbon = p.ribbon || (fam.special ? KB_FAMS[famId].label : abNum(goal) + ' ' + KB_FAMS[famId].unit);
    var stateText = state === 'locked' ? 'chưa mở khoá' : state === 'progress' ? 'đang tiến tới, ' + Math.round(pct * 100) + '%' : state === 'new' ? 'mới mở khoá' : 'đã đạt';
    var aria = p.label || (name + ', ' + (fam.special ? 'huy hiệu đặc biệt' : 'bậc ' + tier.vi + ', ' + abNum(goal) + ' ' + fam.unit) + ', ' + stateText);

    var art = abArt(famId, tier, { locked: locked, id: idRef.current, mini: mini, ribbon: ribbon });
    var ring = '';
    if (state === 'progress') {
      var C = 2 * Math.PI * 114, cy = mini ? 120 : 118;
      ring = '<circle class="jp-ab-track" cx="120" cy="' + cy + '" r="114" fill="none" stroke-width="' + (mini ? 12 : 8) + '"/>' +
        '<circle class="jp-ab-prog" cx="120" cy="' + cy + '" r="114" fill="none" stroke-width="' + (mini ? 12 : 8) + '" stroke-linecap="round" stroke-dasharray="' + C.toFixed(1) + '" stroke-dashoffset="' + (C * (1 - pct)).toFixed(1) + '" transform="rotate(-90 120 ' + cy + ')"/>';
    }
    var vb = mini ? '-10 -10 260 260' : '-4 -4 248 248';
    var svg = h('svg', {
      className: cx('jp-ab-svg', mini && 'jp-ab-mini'), viewBox: vb, width: size, height: size, role: 'img', 'aria-label': aria,
      dangerouslySetInnerHTML: { __html: art }
    });
    var ringSvg = ring ? h('svg', { key: 'ring', className: 'jp-ab-ringsvg', viewBox: vb, width: size, height: size, 'aria-hidden': true, dangerouslySetInnerHTML: { __html: ring } }) : null;
    var lock = locked || unlocking ? h('span', { key: 'lk', className: cx('jp-ab-lock', unlocking && 'jp-ab-lock-drop'), 'aria-hidden': true },
      h(Icon, { name: 'lock', size: Math.max(12, Math.round(size * 0.16)) })) : null;
    var body = h('span', { key: 'body' + run, className: cx('jp-ab-body', idle && 'jp-ab-float', unlocking && 'jp-ab-pop') }, ringSvg, svg, state === 'locked' ? lock : (unlocking ? lock : null));

    var kids = [];
    if (state === 'new') kids.push(h('span', { key: 'halo', className: 'jp-ab-halo', 'aria-hidden': true, style: { background: tier.fill } }));
    kids.push(body);
    if (unlocking) kids.push(abBurst(tier.fill, 'burst' + run));
    if (idle && anim !== 'none' && !mini) kids.push(h('span', { key: 'sps' + run, className: cx('jp-ab-sparks', unlocking && 'jp-ab-sparks-late') }, abSparkles(tier.sparks, tier.spark, size)));
    if (state === 'new') kids.push(h('span', { key: 'new', className: 'jp-ab-newchip', 'aria-hidden': true }, 'Mới'));
    if (state === 'progress' && p.showPercent !== false && !mini) kids.push(h('span', { key: 'pc', className: 'jp-ab-pct', 'aria-hidden': true }, Math.round(pct * 100) + '%'));

    var Tag = p.href ? 'a' : (p.onClick ? 'button' : 'span');
    var stage = h('span', {
      className: 'jp-ab-stage', style: { width: size, height: size, '--ab-size': size + 'px', '--ab-tier': tier.fill, '--ab-ledge': tier.ledge }
    }, kids);
    return h(Tag, {
      className: cx('jp-ab', 'jp-ab-' + state, 'jp-ab-tier-' + tierId, mini && 'jp-ab-is-mini', idle && 'jp-ab-idle', (p.href || p.onClick) && 'jp-ab-interactive', p.className),
      style: p.style, href: p.href, onClick: p.onClick, type: Tag === 'button' ? 'button' : undefined,
      'aria-label': Tag !== 'span' ? aria : undefined
    }, stage,
    p.showName ? h('span', { className: 'jp-ab-caption', 'aria-hidden': true },
      h('span', { className: 'jp-ab-name' }, name),
      h('span', { className: 'jp-ab-sub' }, p.caption || (state === 'progress' && p.max ? abNum(p.value || 0) + '/' + abNum(p.max) : (fam.special ? 'Đặc biệt' : tier.vi + ' · ' + abNum(goal))))) : null);
  }
  AchievementBadge.families = AB_FAMILIES;
  AchievementBadge.tiers = AB_TIERS;
  AchievementBadge.describe = function (badge, tier) {
    var fam = AB_FAMILIES[badge] || AB_FAMILIES.streak, t = AB_TIERS[tier] || AB_TIERS.gold;
    return fam.special ? fam.desc : abNum(fam.goals[t.n - 1]) + ' ' + fam.unit;
  };

  /* BadgeUnlock — celebration overlay for a new badge or a league promotion */
  function BadgeUnlock(p) {
    var open = p.open !== false;
    var league = p.kind === 'league';
    var panel = React.useRef(null);
    React.useEffect(function () {
      if (!open) return undefined;
      var t = setTimeout(function () {
        var b = panel.current && panel.current.querySelector('.jp-bu-actions button');
        if (b) b.focus({ preventScroll: true });
      }, 60);
      return function () { clearTimeout(t); };
    }, [open, p.playKey]);
    if (!open) return null;
    var fam = AB_FAMILIES[p.badge] || AB_FAMILIES.streak;
    var tierId = fam.special ? 'special' : (AB_TIERS[p.tier] ? p.tier : 'gold');
    var tier = AB_TIERS[tierId];
    var L = league ? fbLeague(p.toTier != null ? p.toTier : 'sora') : null;
    var color = league ? L.fill : tier.fill;
    var title = p.name || (league ? 'Hạng ' + L.romaji + ' ' : fam.name);
    var sub = league ? (p.description || 'Bạn đã lọt vùng thăng hạng tuần này. Tuần mới bắt đầu ở hạng ' + L.vi + '.') :
      (p.description || (fam.special ? fam.desc : 'Đạt ' + AchievementBadge.describe(p.badge, tierId) + '.'));
    var id = 'jpbu-' + (p.badge || 'x') + '-' + tierId;
    function onKey(e) {
      if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(); }
      if (e.key === 'Tab' && panel.current) {
        var f = panel.current.querySelectorAll('button, a[href]');
        if (!f.length) return;
        var a = f[0], z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
        else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
      }
    }
    var wedges = '';
    for (var i = 0; i < 12; i++) {
      var a0 = (i / 12) * Math.PI * 2, a1 = a0 + Math.PI / 12;
      wedges += '<path d="M100 100 L' + (100 + 140 * Math.cos(a0)).toFixed(1) + ' ' + (100 + 140 * Math.sin(a0)).toFixed(1) + ' L' + (100 + 140 * Math.cos(a1)).toFixed(1) + ' ' + (100 + 140 * Math.sin(a1)).toFixed(1) + ' Z"/>';
    }
    var visual = league
      ? h(LeagueBadge, { tier: p.toTier != null ? p.toTier : 'sora', promoteFrom: p.fromTier, size: 132, animate: 'sparkle', playKey: p.playKey })
      : h(AchievementBadge, { badge: p.badge, tier: tierId, size: 148, animate: 'unlock', playKey: p.playKey });
    return h('div', { className: cx('jp-bu', p.inline && 'jp-bu-inline', p.className), style: p.style, onKeyDown: onKey },
      h('div', { className: 'jp-bu-scrim', onClick: p.onClose, 'aria-hidden': true }),
      h('div', { ref: panel, className: 'jp-bu-panel', role: 'dialog', 'aria-modal': true, 'aria-labelledby': id + '-t', 'aria-describedby': id + '-d' },
        h('div', { className: 'jp-bu-stage', style: { '--bu-color': color } },
          h('svg', { className: 'jp-bu-rays', viewBox: '0 0 200 200', 'aria-hidden': true, dangerouslySetInnerHTML: { __html: '<g fill="' + color + '">' + wedges + '</g>' } }),
          h('span', { className: 'jp-bu-glow', 'aria-hidden': true, style: { background: color } }),
          h('span', { className: 'jp-bu-visual', key: 'v' + (p.playKey || 0) }, visual)),
        h('p', { className: 'jp-bu-eyebrow' }, p.eyebrow || (league ? 'Lên hạng mới' : 'Mở khoá huy hiệu')),
        h('h2', { id: id + '-t', className: 'jp-bu-title' }, title,
          league ? h('span', { lang: 'ja' }, L.kanji) : h('span', { className: 'jp-bu-tier' }, fam.special ? 'Đặc biệt' : tier.vi)),
        h('p', { id: id + '-d', className: 'jp-bu-desc' }, sub),
        p.xp ? h('span', { className: 'jp-bu-xp' }, h(Icon, { name: 'bolt', size: 18, variant: 'duo' }), '+' + abNum(p.xp) + ' XP') : null,
        h('div', { className: 'jp-bu-actions' },
          h(Button, { variant: 'primary', size: 'lg', block: true, onClick: p.onClose }, p.primaryLabel || 'Tuyệt vời'),
          p.onShare ? h(Button, { variant: 'ghost', block: true, onClick: p.onShare, icon: 'share' }, p.shareLabel || 'Chia sẻ') : null)));
  }

  /* RankChange — ▲3 / ▼2 / — next to a leaderboard rank */
  function RankChange(p) {
    var d = Math.round(p.delta || 0);
    var dir = d > 0 ? 'up' : d < 0 ? 'down' : 'flat';
    var label = p.label || (d > 0 ? 'Lên ' + d + ' hạng' : d < 0 ? 'Xuống ' + (-d) + ' hạng' : 'Giữ nguyên hạng');
    var arrow = dir === 'up' ? 'M5 12 L10 6 L15 12' : dir === 'down' ? 'M5 8 L10 14 L15 8' : 'M5.5 10 H14.5';
    return h('span', {
      className: cx('jp-rc', 'jp-rc-' + dir, p.size === 'sm' && 'jp-rc-sm', p.animate !== false && 'jp-rc-anim', p.className),
      style: p.style, role: 'img', 'aria-label': label
    },
    h('svg', { className: 'jp-rc-arrow', viewBox: '0 0 20 20', 'aria-hidden': true, dangerouslySetInnerHTML: { __html: '<path d="' + arrow + '" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>' } }),
    dir !== 'flat' ? h('span', { className: 'jp-rc-num', 'aria-hidden': true }, Math.abs(d)) : null);
  }


  /* ===== brandweb.js ===== */
  /* ---------- brandweb: AudioPlayer, ScoreBreakdown, Logo, Hero, PricingCard, PricingToggle, PlanPicker, Faq, SiteFooter, CookieBanner ---------- */
  /* exports: AudioPlayer, ScoreBreakdown, Logo, Hero, PricingCard, PricingToggle, PlanPicker, Faq, SiteFooter, CookieBanner */

  /* helpers (prefixed bw* so they never collide with other groups in the shared IIFE scope) */
  function bwUid() {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  /* controlled-or-uncontrolled value: returns [value, set] */
  function bwControl(value, def, onChange) {
    var s = React.useState(def);
    var controlled = value !== undefined;
    var cur = controlled ? value : s[0];
    return [cur, function (v) { if (!controlled) s[1](v); if (onChange) onChange(v); }];
  }
  function bwTime(sec) {
    var s = Math.max(0, Math.floor(sec || 0));
    var m = Math.floor(s / 60), r = s % 60;
    return m + ':' + (r < 10 ? '0' : '') + r;
  }
  /* roving arrow-key navigation for role=radiogroup containers */
  function bwRadioKeys(e, idx, count, pick) {
    var k = e.key, n = idx;
    if (k === 'ArrowRight' || k === 'ArrowDown') n = (idx + 1) % count;
    else if (k === 'ArrowLeft' || k === 'ArrowUp') n = (idx - 1 + count) % count;
    else if (k === 'Home') n = 0;
    else if (k === 'End') n = count - 1;
    else return;
    e.preventDefault();
    pick(n);
    var btns = e.currentTarget.querySelectorAll('[role="radio"]');
    if (btns[n]) btns[n].focus();
  }
  /* button or link styled as Button (website CTAs) */
  function bwAction(a, i, opts) {
    if (!a) return null;
    opts = opts || {};
    var variant = a.variant || (i === 0 ? 'primary' : 'secondary');
    var cls = cx('jp-btn', 'jp-btn-' + variant, opts.size !== 'md' && 'jp-btn-lg', opts.block && 'jp-btn-block', a.href && 'jp-bw-btnlink');
    if (a.href) return h('a', { key: i, href: a.href, className: cls, onClick: a.onClick }, a.icon ? h(Icon, { name: a.icon, size: 18 }) : null, a.label);
    return h('button', { key: i, type: 'button', className: cls, onClick: a.onClick, disabled: a.disabled }, a.icon ? h(Icon, { name: a.icon, size: 18 }) : null, a.label);
  }

  /* ================= AudioPlayer ================= */
  var BW_RATE = { min: 0.5, max: 1.5, step: 0.05, marks: [0.5, 0.75, 1, 1.25, 1.5] };
  function bwNum(s) { return String(Math.round(s * 100) / 100).replace('.', ','); }
  function bwSpeed(s) { return bwNum(s) + '×'; }

  function AudioPlayer(p) {
    var id = bwUid();
    var exam = p.mode === 'exam';
    var loading = !!p.loading;
    var dur = Math.max(1, p.duration || 42);
    var rMin = p.speedMin != null ? p.speedMin : BW_RATE.min;
    var rMax = p.speedMax != null ? p.speedMax : BW_RATE.max;
    var rStep = p.speedStep != null ? p.speedStep : BW_RATE.step;
    var rMarks = p.speedMarks || BW_RATE.marks;
    var playS = React.useState(!!p.defaultPlaying);
    var posS = React.useState(p.defaultPosition || 0);
    var spS = React.useState(p.defaultSpeed || 1);
    var endS = React.useState(false);
    var playing = p.playing !== undefined ? !!p.playing : playS[0];
    var posControlled = p.position !== undefined;
    var pos = Math.max(0, Math.min(dur, posControlled ? (p.position || 0) : posS[0]));
    var speed = p.speed !== undefined ? p.speed : spS[0];
    var atEnd = pos >= dur;
    var heard = endS[0];

    function setPlaying(v) { if (p.playing === undefined) playS[1](v); if (p.onPlayingChange) p.onPlayingChange(v); }
    function seek(t) {
      t = Math.max(0, Math.min(dur, t));
      if (!posControlled) posS[1](t);
      if (p.onSeek) p.onSeek(t);
    }
    function setSpeed(v) {
      v = Math.round(Math.max(rMin, Math.min(rMax, Math.round(v / rStep) * rStep)) * 100) / 100;
      if (p.speed === undefined) spS[1](v); if (p.onSpeedChange) p.onSpeedChange(v);
    }

    /* uncontrolled position: simulate playback */
    var live = React.useRef(); live.current = { speed: speed, dur: dur };
    React.useEffect(function () {
      if (!playing || posControlled || loading) return undefined;
      var iv = setInterval(function () {
        posS[1](function (t) { return Math.min(live.current.dur, t + 0.25 * live.current.speed); });
      }, 250);
      return function () { clearInterval(iv); };
    }, [playing, posControlled, loading]);
    React.useEffect(function () {
      if (playing && atEnd) { setPlaying(false); endS[1](true); if (p.onEnded) p.onEnded(); }
    }, [playing, atEnd]);

    var playDisabled = loading || (exam && (heard || (atEnd && !playing)));
    function togglePlay() {
      if (playing) { setPlaying(false); return; }
      if (atEnd && !exam) seek(0);
      setPlaying(true);
    }
    function replay() { seek(0); setPlaying(true); }

    var status;
    if (loading) status = h('span', { className: 'jp-ap-busy' }, 'Đang tải âm thanh', h(Dots));
    else if (exam && (heard || atEnd)) status = 'Đã nghe xong';
    else if (playing) status = 'Đang phát' + (speed !== 1 ? ' · ' + bwSpeed(speed) : '');
    else if (atEnd) status = 'Đã nghe hết';
    else if (pos > 0) status = 'Đã tạm dừng';
    else status = exam ? 'Nhấn để bắt đầu' : 'Nhấn để nghe';

    var pct = (pos / dur) * 100;
    var nSteps = Math.round((rMax - rMin) / rStep);
    var ratePct = ((Math.max(rMin, Math.min(rMax, speed)) - rMin) / (rMax - rMin)) * 100;
    var ticks = [];
    for (var k = 0; k <= nSteps; k++) {
      var v = Math.round((rMin + k * rStep) * 100) / 100;
      var major = rMarks.some(function (m) { return Math.abs(m - v) < 1e-6; });
      ticks.push(h('span', {
        key: k, className: cx('jp-ap-tick', major && 'jp-ap-tick-major', v <= speed + 1e-6 && 'jp-ap-tick-on'),
        style: { left: (k / nSteps) * 100 + '%' }
      }));
    }
    var tools = !exam ? h('div', { className: 'jp-ap-tools' },
      h('button', { type: 'button', className: 'jp-ap-tool', 'aria-label': 'Lùi 5 giây', disabled: loading || pos <= 0, onClick: function () { seek(pos - 5); } }, h(Icon, { name: 'rewind', size: 20 })),
      h('button', { type: 'button', className: 'jp-ap-tool', 'aria-label': 'Nghe lại từ đầu', disabled: loading, onClick: replay }, h(Icon, { name: 'replay', size: 20 })),
      h('div', { className: 'jp-ap-rate' },
        h('div', { className: 'jp-ap-rate-track' },
          h('div', { className: 'jp-ap-ticks', 'aria-hidden': true }, ticks),
          h('input', {
            type: 'range', className: 'jp-ap-rate-input', min: rMin, max: rMax, step: rStep, value: speed,
            disabled: loading, 'aria-label': 'Tốc độ phát',
            'aria-valuetext': bwNum(speed) + ' lần',
            style: { '--pct': ratePct + '%' },
            onChange: function (e) { setSpeed(+e.target.value); }
          })),
        h('div', { className: 'jp-ap-marks', 'aria-hidden': true }, rMarks.map(function (m) {
          return h('button', {
            key: m, type: 'button', tabIndex: -1, disabled: loading,
            className: cx('jp-ap-mark', Math.abs(m - speed) < 1e-6 && 'jp-ap-mark-on'),
            style: { left: ((m - rMin) / (rMax - rMin)) * 100 + '%' },
            onClick: function () { setSpeed(m); }
          }, m === 1 ? '1×' : bwNum(m));
        }))),
      h('span', { className: cx('jp-ap-rate-val', speed !== 1 && 'jp-ap-rate-val-on'), 'aria-hidden': true }, bwSpeed(speed))
      ) : h('p', { className: 'jp-ap-note' }, p.examNote || 'Như đề thật: không tua, không đổi tốc độ, không nghe lại.');

    return h('section', {
      className: cx('jp-ap', exam && 'jp-ap-exam', loading && 'jp-ap-loading', playing && 'jp-ap-playing', p.className),
      'aria-labelledby': id + '-t', style: p.style
    },
    h('div', { className: 'jp-ap-head' },
      h('span', { id: id + '-t', className: 'jp-ap-title', lang: p.titleLang || 'ja' }, p.title || 'もんだい1 · 課題理解'),
      exam ? h('span', { className: 'jp-ap-badge jp-ap-badge-exam' }, h(Icon, { name: 'info', size: 14 }), 'Chỉ được nghe 1 lần')
        : (p.badge ? h('span', { className: 'jp-ap-badge' }, h(Icon, { name: 'headphones', size: 14 }), p.badge) : null)),
    h('div', { className: 'jp-ap-main' },
      h('button', {
        type: 'button', className: 'jp-ap-play', onClick: togglePlay, disabled: playDisabled, 'aria-busy': loading || undefined,
        'aria-label': playing ? 'Tạm dừng' : (atEnd && !exam ? 'Nghe lại' : 'Phát')
      }, h(Icon, { name: playing ? 'pause' : 'play', size: 26, variant: 'duo' })),
      h('div', { className: 'jp-ap-body' },
        h('input', {
          type: 'range', className: 'jp-ap-seek', min: 0, max: dur, step: 1, value: Math.floor(pos),
          disabled: exam || loading, 'aria-label': 'Vị trí phát',
          'aria-valuetext': bwTime(pos) + ' trên ' + bwTime(dur),
          style: { '--pct': pct + '%' },
          onChange: function (e) { seek(+e.target.value); }
        }),
        h('div', { className: 'jp-ap-times' },
          h('span', { 'aria-hidden': true }, bwTime(pos)),
          h('span', { className: 'jp-ap-status', 'aria-live': 'polite' }, status),
          h('span', { 'aria-hidden': true }, bwTime(dur))))),
    tools);
  }

  /* ================= ScoreBreakdown ================= */
  var BW_SCORE_SAMPLE = [
    { name: '言語知識', label: 'Từ vựng · Ngữ pháp', score: 46 },
    { name: '読解', label: 'Đọc hiểu', score: 44 },
    { name: '聴解', label: 'Nghe hiểu', score: 38 }
  ];
  function ScoreBreakdown(p) {
    var secs = (p.sections || BW_SCORE_SAMPLE).map(function (s) {
      return { name: s.name, label: s.label, score: s.score || 0, max: s.max || 60, min: s.min == null ? 19 : s.min };
    });
    var total = p.total != null ? p.total : secs.reduce(function (a, s) { return a + s.score; }, 0);
    var totalMax = p.totalMax || 180;
    var passMark = p.passMark || 95;
    var failed = secs.filter(function (s) { return s.score < s.min; });
    var pass = total >= passMark && !failed.length;
    var anim = p.animate !== false;
    var ss = React.useState(!anim), shown = ss[0], setShown = ss[1];
    React.useEffect(function () {
      if (!anim) return undefined;
      var r = requestAnimationFrame(function () { setShown(true); });
      return function () { cancelAnimationFrame(r); };
    }, []);
    function w(v, max) { return (shown ? Math.max(0, Math.min(100, (v / max) * 100)) : 0) + '%'; }
    function at(v, max) { return Math.max(0, Math.min(100, (v / max) * 100)) + '%'; }

    var note = null;
    if (total >= passMark && failed.length) {
      note = h('p', { className: 'jp-score-note jp-score-note-fail' }, h(Icon, { name: 'alert', size: 18 }),
        h('span', null, 'Chưa đạt vì phần ', failed.map(function (s, i) {
          return h(React.Fragment, { key: i }, i ? ', ' : null, h('span', { lang: 'ja' }, s.name));
        }), ' dưới ' + (failed.length === 1 ? failed[0].min + ' điểm' : 'điểm sàn') + '.'));
    } else if (total < passMark) {
      note = h('p', { className: 'jp-score-note' }, h(Icon, { name: 'target', size: 18 }),
        h('span', null, 'Cần thêm ' + (passMark - total) + ' điểm để đạt ' + passMark + '/' + totalMax + '.'));
    }

    return h('section', { className: cx('jp-score', p.className), 'aria-label': p.title || 'Kết quả thi thử', style: p.style },
      h('div', { className: 'jp-score-head' },
        h('span', { className: 'jp-score-over' }, p.title || 'Tổng điểm', p.level ? h(LevelBadge, { level: p.level }) : null),
        h('span', { className: cx('jp-score-verdict', pass ? 'jp-score-pass' : 'jp-score-fail') },
          h(Icon, { name: pass ? 'check-circle' : 'x-circle', size: 18 }), pass ? 'Đạt' : 'Chưa đạt')),
      h('div', { className: 'jp-score-total' },
        h('span', { className: 'jp-score-num' }, total),
        h('span', { className: 'jp-score-of' }, '/' + totalMax),
        h('span', { className: 'jp-score-mark' }, 'Điểm đỗ ' + passMark)),
      h('div', { className: 'jp-score-track jp-score-track-total', 'aria-hidden': true },
        h('span', { className: cx('jp-score-fill', pass && 'jp-score-fill-pass'), style: { width: w(total, totalMax) } }),
        h('span', { className: 'jp-score-min', style: { left: at(passMark, totalMax) } })),
      note,
      h('ul', { className: 'jp-score-list' }, secs.map(function (s, i) {
        var ok = s.score >= s.min;
        return h('li', { key: i, className: 'jp-score-sec' },
          h('div', { className: 'jp-score-sec-head' },
            h('span', { className: 'jp-score-sec-name' }, h('span', { lang: 'ja' }, s.name), s.label ? h('small', null, s.label) : null),
            h('span', { className: 'jp-score-sec-val' }, s.score + '/' + s.max),
            h('span', { className: cx('jp-score-sec-st', ok ? 'jp-score-ok' : 'jp-score-low') },
              h(Icon, { name: ok ? 'check' : 'close', size: 14, weight: 'bold' }), ok ? 'Đạt' : 'Dưới ' + s.min)),
          h('div', { className: 'jp-score-track', 'aria-hidden': true },
            h('span', { className: cx('jp-score-fill', !ok && 'jp-score-fill-low'), style: { width: w(s.score, s.max), transitionDelay: (i + 1) * 60 + 'ms' } }),
            h('span', { className: 'jp-score-min', style: { left: at(s.min, s.max) } })));
      })),
      h('p', { className: 'jp-score-legend' }, h('i', { 'aria-hidden': true }),
        'Vạch đậm: điểm sàn ' + (secs[0] ? secs[0].min + '/' + secs[0].max : '') + ' · điểm đỗ ' + passMark + '/' + totalMax));
  }

  /* ================= Logo ================= */
  /* Kumo body+arms box in the 220-unit Mascot viewBox (incl. stroke): x 13..197, y 60..164 */
  function bwKumo(hk, tone, extra) {
    var S = Math.round(hk * 2.115);
    return h('span', { className: 'jp-logo-kumo', style: { width: Math.round(hk * 1.77), height: Math.round(hk) } },
      h(Mascot, Object.assign({
        size: S, shadow: false, animate: 'none', decorative: true,
        variant: tone === 'mono' ? 'silhouette' : (S < 40 ? 'simple' : 'compact'),
        style: { position: 'absolute', left: Math.round(-0.1045 * S), top: Math.round(-0.318 * S) }
      }, extra)));
  }
  function bwTile(H, tone) {
    return h('span', {
      className: cx('jp-logo-tile', 'jp-logo-tile-' + tone),
      style: { width: H, height: H, borderRadius: Math.round(H * 0.28), '--lg': Math.max(2, Math.round(H * 0.07)) + 'px' }
    }, bwKumo(H * 0.42, tone));
  }
  function bwWord(fs) {
    return h('span', { className: 'jp-logo-word', style: { fontSize: fs } }, 'Pass', h('span', { className: 'jp-logo-pill' }, 'JLPT'));
  }
  function Logo(p) {
    var variant = p.variant || 'horizontal';
    var H = p.size || 32;
    var tone = p.tone === 'mono' || p.tone === 'inverse' ? p.tone : 'color';
    var body;
    if (variant === 'mark') body = bwTile(H, tone);
    else if (variant === 'kumo') body = bwKumo(H, tone);
    else if (variant === 'wordmark') body = bwWord(Math.round(H * 0.74));
    else if (variant === 'stacked') body = [h(React.Fragment, { key: 'k' }, bwKumo(H * 0.5, tone)), h(React.Fragment, { key: 'w' }, bwWord(Math.round(H * 0.3)))];
    else body = [h(React.Fragment, { key: 'k' }, bwKumo(H * 0.86, tone)), h(React.Fragment, { key: 'w' }, bwWord(Math.round(H * 0.6)))];
    var cls = cx('jp-logo', 'jp-logo-' + variant, 'jp-logo-' + tone, p.animate && 'jp-logo-hover', p.href && 'jp-logo-link', p.className);
    var style = Object.assign({ height: variant === 'stacked' ? undefined : H, gap: variant === 'stacked' ? Math.round(H * 0.08) : Math.round(H * 0.26) }, p.style);
    var label = p.label || 'Pass JLPT';
    var inner = h('span', { className: 'jp-logo-inner', 'aria-hidden': true }, body);
    if (p.href) return h('a', { href: p.href, className: cls, style: style, 'aria-label': label, onClick: p.onClick }, inner);
    return h('span', { className: cls, style: style, role: 'img', 'aria-label': label }, inner);
  }

  /* ================= Hero ================= */
  function bwHighlight(title, hl) {
    if (!hl || typeof title !== 'string') return title;
    var i = title.indexOf(hl);
    if (i < 0) return title;
    return [title.slice(0, i), h('span', { key: 'hl', className: 'jp-hero-hl' }, hl), title.slice(i + hl.length)];
  }
  var BW_HERO_ACTIONS = [{ label: 'Học thử miễn phí', href: '#' }, { label: 'Xem bảng giá', href: '#', variant: 'secondary' }];
  function Hero(p) {
    var id = bwUid();
    var layout = p.layout === 'center' ? 'center' : 'split';
    var title = p.title != null ? p.title : 'Luyện thi JLPT vui như chơi game';
    var highlight = p.highlight !== undefined ? p.highlight : (p.title == null ? 'vui' : null);
    var actions = p.actions || BW_HERO_ACTIONS;
    var Tag = 'h' + (p.headingLevel || 1);
    var bubble = p.bubble !== undefined ? p.bubble : 'Mỗi ngày một chút, mình cùng đậu nhé!';
    var media = p.media !== undefined ? p.media : h('div', { className: 'jp-hero-kumo' },
      bubble ? h('p', { className: 'jp-hero-bubble' }, bubble) : null,
      h(Mascot, { mood: p.mood || 'happy', pose: 'wave', size: 220, label: p.mascotLabel || 'Kumo, linh vật Pass JLPT, vẫy tay chào bạn' }));
    var trust = p.trust !== undefined ? p.trust : 'Đủ 5 cấp N5–N1 · gói Miễn phí có 3 đề thử mỗi tháng';
    return h('section', { className: cx('jp-hero', 'jp-hero-' + layout, p.className), 'aria-labelledby': id + '-t', style: p.style },
      h('div', { className: 'jp-hero-inner' },
        h('div', { className: 'jp-hero-copy jp-stagger' },
          p.eyebrow !== null ? h('p', { className: 'jp-hero-eyebrow' }, p.eyebrow || 'Luyện thi JLPT N5–N1 cho người Việt') : null,
          h(Tag, { id: id + '-t', className: 'jp-hero-title' }, bwHighlight(title, highlight)),
          p.subtitle !== null ? h('p', { className: 'jp-hero-sub' }, p.subtitle || 'Đề thi thử đúng cấu trúc kỳ thi thật, giải thích bằng tiếng Việt và flashcard nhắc ôn đúng lúc bạn sắp quên. Mỗi ngày 20 phút là đủ.') : null,
          actions.length ? h('div', { className: 'jp-hero-actions' }, actions.map(function (a, i) { return bwAction(a, i); })) : null,
          trust ? h('p', { className: 'jp-hero-trust' }, typeof trust === 'string' ? h(Icon, { name: 'check-circle', size: 18 }) : null, trust) : null),
        media ? h('div', { className: 'jp-hero-media jp-anim-fade-up' }, media) : null));
  }

  /* ================= PricingCard + PricingToggle ================= */
  function PricingCard(p) {
    var id = bwUid();
    var hl = !!p.highlighted;
    var feats = (p.features || []).map(function (f) { return typeof f === 'string' ? { label: f, included: true } : f; });
    var cta = p.cta === undefined ? { label: 'Chọn gói' } : p.cta;
    var Tag = 'h' + (p.headingLevel || 3);
    return h('article', { className: cx('jp-price', hl && 'jp-price-hl', p.badge && 'jp-price-has-badge', p.className), 'aria-labelledby': id, style: p.style },
      p.badge ? h('span', { className: 'jp-price-badge' }, h(Icon, { name: 'star', size: 14, variant: 'duo' }), p.badge) : null,
      h('div', { className: 'jp-price-head' },
        h(Tag, { id: id, className: 'jp-price-name' }, p.name || 'Plus'),
        p.description ? h('p', { className: 'jp-price-desc' }, p.description) : null),
      h('div', { className: 'jp-price-amount', 'aria-live': 'polite' },
        h('div', { key: String(p.price) + p.period, className: 'jp-price-row' },
          h('span', { className: 'jp-price-num' }, p.price != null ? p.price : '[GIÁ]'),
          p.period ? h('span', { className: 'jp-price-per' }, p.period) : null),
        p.priceNote ? h('span', { className: 'jp-price-pnote' }, p.priceNote) : null),
      feats.length ? h('ul', { className: 'jp-price-feats' }, feats.map(function (f, i) {
        var inc = f.included !== false;
        return h('li', { key: i, className: inc ? null : 'jp-price-off' },
          h(Icon, { name: inc ? 'check' : 'minus', size: 20, weight: inc ? 'bold' : undefined }),
          h('span', null, inc ? null : h('span', { className: 'jp-bw-sr' }, 'Không gồm: '), f.label));
      })) : null,
      cta ? h('div', { className: 'jp-price-cta' }, bwAction(cta, hl ? 0 : 1, { block: true })) : null,
      p.note ? h('p', { className: 'jp-price-note' }, p.note) : null);
  }

  function PricingToggle(p) {
    var opts = p.options || [{ value: 'month', label: 'Tháng' }, { value: 'year', label: 'Năm', badge: p.yearBadge }];
    var st = bwControl(p.value, p.defaultValue || opts[0].value, p.onChange);
    var idx = 0;
    opts.forEach(function (o, i) { if (o.value === st[0]) idx = i; });
    return h('div', {
      className: cx('jp-ptog', p.className), role: 'radiogroup', 'aria-label': p.label || 'Chu kỳ thanh toán',
      style: Object.assign({ '--n': opts.length, '--i': idx }, p.style),
      onKeyDown: function (e) { bwRadioKeys(e, idx, opts.length, function (n) { st[1](opts[n].value); }); }
    },
    h('span', { className: 'jp-ptog-thumb', 'aria-hidden': true }),
    opts.map(function (o, i) {
      var on = i === idx;
      return h('button', {
        key: o.value, type: 'button', role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1,
        className: 'jp-ptog-opt', onClick: function () { st[1](o.value); }
      }, o.label, o.badge ? h('span', { className: 'jp-ptog-badge' }, o.badge) : null);
    }));
  }


  /* ================= PlanPicker ================= */
  function PlanPicker(p) {
    var id = bwUid();
    var plans = p.plans || [];
    var st = bwControl(p.value, p.defaultValue !== undefined ? p.defaultValue : (plans[0] && plans[0].value), p.onChange);
    var grid = p.layout === 'grid';
    var idx = 0;
    plans.forEach(function (o, i) { if (o.value === st[0]) idx = i; });
    return h('div', {
      className: cx('jp-plan-picker', grid ? 'jp-plan-grid' : 'jp-plan-list', p.className), role: 'radiogroup',
      'aria-label': p.label || 'Chọn gói', style: p.style,
      onKeyDown: function (e) {
        var root = e.currentTarget;
        bwRadioKeys(e, idx, plans.length, function (n) {
          st[1](plans[n].value);
          var el = root.querySelectorAll('[role="radio"]')[n]; if (el) el.focus();
        });
      }
    },
    plans.map(function (o, i) {
      var on = i === idx, nid = id + '-' + i;
      return h('button', {
        key: String(o.value), type: 'button', role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1,
        'aria-labelledby': nid + '-n', 'aria-describedby': nid + '-d',
        className: cx('jp-plan', on && 'jp-plan-on', o.badge && 'jp-plan-has-badge'),
        onClick: function () { st[1](o.value); }
      },
      o.badge ? h('span', { className: 'jp-plan-badge' }, h(Icon, { name: 'sparkle', size: 14 }), o.badge) : null,
      h('span', { className: 'jp-plan-dot', 'aria-hidden': true }, h(Icon, { name: 'check', size: 14, weight: 'bold' })),
      h('span', { className: 'jp-plan-main' },
        h('span', { className: 'jp-plan-name', id: nid + '-n' }, o.name, o.save ? h('span', { className: 'jp-plan-save' }, o.save) : null),
        o.note ? h('span', { className: 'jp-plan-note' }, o.note) : null),
      h('span', { className: 'jp-plan-price', id: nid + '-d' },
        o.was ? h('s', { className: 'jp-plan-was' }, h('span', { className: 'jp-bw-sr' }, 'Giá gốc '), o.was) : null,
        h('span', { className: 'jp-plan-num' }, o.price != null ? o.price : '[GIÁ]'),
        o.period ? h('span', { className: 'jp-plan-per' }, o.period) : null));
    }));
  }

  /* ================= Faq ================= */
  function bwNorm(s) {
    return String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[đĐ]/g, 'd').toLowerCase();
  }
  function bwText(n) {
    if (n == null || typeof n === 'boolean') return '';
    if (typeof n === 'string' || typeof n === 'number') return String(n);
    if (Array.isArray(n)) return n.map(bwText).join(' ');
    return n.props ? bwText(n.props.children) : '';
  }
  var BW_FAQ = [
    { q: 'Đề thi thử trên Pass JLPT có giống đề thật không?', a: 'Đề theo đúng cấu trúc, số câu, dạng bài và thời gian của từng cấp, chấm theo thang 180 kèm điểm sàn từng phần. Câu hỏi do Pass JLPT tự biên soạn, không sao chép đề đã thi.' },
    { q: 'Gói Miễn phí có giới hạn thời gian không?', a: 'Không. Bạn dùng gói Miễn phí bao lâu tùy thích, với ngân hàng câu hỏi, flashcard SRS và 3 đề thi thử mỗi tháng.' },
    { q: 'Hủy gói Plus thì sao?', a: 'Bạn hủy bất cứ lúc nào trong Tài khoản. Plus vẫn dùng được đến hết kỳ đã thanh toán; tiến độ, thẻ từ vựng và lịch sử đề được giữ nguyên.' },
    { q: 'Tôi dùng Pass JLPT trên thiết bị nào?', a: 'Trên điện thoại qua app và trên máy tính qua trình duyệt. Tiến độ, chuỗi ngày và thẻ đến hạn được đồng bộ giữa các thiết bị.' }
  ];
  function Faq(p) {
    var id = bwUid();
    var items = p.items || BW_FAQ;
    var os = React.useState(p.defaultOpen == null ? [] : [].concat(p.defaultOpen));
    var open = os[0], setOpen = os[1];
    var qs = React.useState(p.defaultQuery || ''), q = qs[0], setQ = qs[1];
    var multi = p.allowMultiple !== false;
    function toggle(i) {
      setOpen(function (o) { return o.indexOf(i) >= 0 ? o.filter(function (x) { return x !== i; }) : (multi ? o.concat(i) : [i]); });
    }
    var nq = bwNorm(q).trim();
    var shown = items.map(function (it, i) { return { it: it, i: i }; }).filter(function (x) {
      return !nq || bwNorm(x.it.q + ' ' + bwText(x.it.a)).indexOf(nq) >= 0;
    });
    var lvl = p.headingLevel || 2;
    return h('section', { className: cx('jp-faq', p.className), 'aria-labelledby': p.heading ? id + '-h' : undefined, 'aria-label': p.heading ? undefined : 'Hỏi đáp', style: p.style },
      p.heading ? h('h' + lvl, { id: id + '-h', className: 'jp-faq-heading' }, p.heading) : null,
      p.search ? h('div', { className: 'jp-faq-search' },
        h('label', { htmlFor: id + '-s', className: 'jp-bw-sr' }, p.searchLabel || 'Tìm trong hỏi đáp'),
        h(Icon, { name: 'search', size: 20 }),
        h('input', {
          id: id + '-s', type: 'search', className: 'jp-faq-input', value: q, autoComplete: 'off',
          placeholder: p.searchPlaceholder || 'Tìm câu hỏi, ví dụ: hủy gói',
          onChange: function (e) { setQ(e.target.value); },
          onKeyDown: function (e) { if (e.key === 'Escape' && q) { e.preventDefault(); setQ(''); } }
        }),
        q ? h('button', { type: 'button', className: 'jp-faq-clear', 'aria-label': 'Xoá từ khoá', onClick: function () { setQ(''); } }, h(Icon, { name: 'close', size: 18 })) : null) : null,
      p.search ? h('p', { className: 'jp-bw-sr', role: 'status' }, nq ? shown.length + ' câu hỏi phù hợp' : '') : null,
      shown.length ? h('div', { className: 'jp-faq-list' }, shown.map(function (x) {
        var isOpen = open.indexOf(x.i) >= 0, qid = id + '-q' + x.i, aid = id + '-a' + x.i;
        return h('div', { key: x.i, className: cx('jp-faq-item', isOpen && 'jp-faq-open') },
          h('h' + (lvl + 1), { className: 'jp-faq-q' },
            h('button', { type: 'button', id: qid, className: 'jp-faq-btn', 'aria-expanded': isOpen, 'aria-controls': aid, onClick: function () { toggle(x.i); } },
              h('span', null, x.it.q),
              h('span', { className: 'jp-faq-icon', 'aria-hidden': true }, h(Icon, { name: 'chevron-down', size: 20 })))),
          h('div', { id: aid, role: 'region', 'aria-labelledby': qid, className: 'jp-faq-panel' },
            h('div', { className: 'jp-faq-clip' },
              h('div', { className: 'jp-faq-a' }, typeof x.it.a === 'string' ? h('p', null, x.it.a) : x.it.a))));
      })) : h('p', { className: 'jp-faq-empty' }, h(Icon, { name: 'search', size: 20 }), p.emptyText || 'Chưa có câu hỏi nào khớp. Bạn thử từ khoá khác nhé.'));
  }

  /* ================= SiteFooter ================= */
  var BW_FOOT_COLS = [
    { title: 'Sản phẩm', links: [{ label: 'Tính năng', href: '#' }, { label: 'Bảng giá', href: '#' }, { label: 'Tải app', href: '#' }] },
    { title: 'Tài nguyên', links: [{ label: 'Blog', href: '#' }, { label: 'Trợ giúp', href: '#' }] },
    { title: 'Công ty', links: [{ label: 'Giới thiệu', href: '#' }, { label: 'Điều khoản', href: '#' }, { label: 'Quyền riêng tư', href: '#' }] }
  ];
  var BW_SOCIAL = [{ label: 'Facebook', href: '#' }, { label: 'TikTok', href: '#' }, { label: 'YouTube', href: '#' }];
  function SiteFooter(p) {
    var id = bwUid();
    var cols = p.columns || BW_FOOT_COLS;
    var social = p.social || BW_SOCIAL;
    var showCookie = p.showCookieSettings !== false;
    return h('footer', { className: cx('jp-foot', p.className), style: p.style },
      h('div', { className: 'jp-foot-inner' },
        h('div', { className: 'jp-foot-top', style: { '--cols': cols.length } },
          h('div', { className: 'jp-foot-brand' },
            h(Logo, { size: 32, href: p.logoHref || '#', label: 'Pass JLPT, trang chủ' }),
            p.tagline !== null ? h('p', { className: 'jp-foot-tag' }, p.tagline || 'Luyện thi JLPT N5–N1 cho người Việt: đề thi thử, ngân hàng câu hỏi, từ vựng SRS.') : null,
            social.length ? h('ul', { className: 'jp-foot-social', 'aria-label': 'Mạng xã hội' }, social.map(function (s, i) {
              return h('li', { key: i }, h('a', { href: s.href || '#', className: 'jp-foot-chip' }, s.label));
            })) : null),
          cols.map(function (c, ci) {
            return h('nav', { key: ci, className: 'jp-foot-col', 'aria-labelledby': id + '-c' + ci },
              h('h2', { id: id + '-c' + ci, className: 'jp-foot-title' }, c.title),
              h('ul', null, (c.links || []).map(function (l, li) {
                return h('li', { key: li }, h('a', { href: l.href || '#', className: 'jp-foot-link', onClick: l.onClick }, l.label));
              })));
          })),
        h('div', { className: 'jp-foot-bottom' },
          h('span', null, p.copyright || '© 2026 Pass JLPT'),
          p.legal !== null ? h('span', { className: 'jp-foot-legal' }, p.legal || 'JLPT do Japan Foundation và JEES tổ chức. Pass JLPT không liên kết với đơn vị tổ chức thi.') : null,
          showCookie ? h('button', { type: 'button', className: 'jp-foot-cookie', onClick: p.onCookieSettings },
            h(Icon, { name: 'settings', size: 16 }), p.cookieLabel || 'Cài đặt cookie') : null)));
  }

  /* ================= CookieBanner ================= */
  var BW_CK = [
    { k: 'necessary', label: 'Cần thiết', sub: 'Giữ phiên đăng nhập, bảo mật và ghi nhớ lựa chọn cookie của bạn.', locked: true },
    { k: 'analytics', label: 'Phân tích', sub: 'Cho chúng tôi biết trang nào hữu ích để cải thiện nội dung.' },
    { k: 'marketing', label: 'Tiếp thị', sub: 'Đo hiệu quả quảng cáo của Pass JLPT trên các nền tảng khác.' }
  ];
  function CookieBanner(p) {
    var id = bwUid();
    var openS = bwControl(p.open, p.defaultOpen !== false, p.onOpenChange);
    var cs = React.useState(!!p.defaultCustomize), custom = cs[0], setCustom = cs[1];
    var ps = React.useState(Object.assign({ necessary: true, analytics: false, marketing: false }, p.defaultPrefs, { necessary: true }));
    var prefs = ps[0], setPrefs = ps[1];
    var ls = React.useState(false), leaving = ls[0], setLeaving = ls[1];
    var custBtn = React.useRef(null), panel = React.useRef(null), timer = React.useRef(null), wasCustom = React.useRef(custom);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    React.useEffect(function () {
      if (custom && !wasCustom.current && panel.current) {
        var first = panel.current.querySelector('[role="switch"]:not(:disabled)');
        if (first) first.focus();
      } else if (!custom && wasCustom.current && custBtn.current) custBtn.current.focus();
      wasCustom.current = custom;
    }, [custom]);
    if (!openS[0]) return null;

    function finish(next, cb) {
      var out = { necessary: true, analytics: !!next.analytics, marketing: !!next.marketing };
      if (cb) cb(out);
      setLeaving(true);
      clearTimeout(timer.current);
      timer.current = setTimeout(function () { setLeaving(false); setCustom(false); wasCustom.current = false; openS[1](false); }, 180);
    }
    var acceptAll = function () { finish({ analytics: true, marketing: true }, p.onAcceptAll); };
    var cats = p.categories || BW_CK;

    var section = h('section', {
      className: cx('jp-ck', p.inline ? 'jp-ck-inline' : 'jp-ck-fixed', leaving && 'jp-ck-leave', p.className),
      role: 'dialog', 'aria-modal': false, 'aria-labelledby': id + '-t', 'aria-describedby': id + '-d',
      style: p.inline ? p.style : undefined,
      onKeyDown: function (e) { if (e.key === 'Escape' && custom) { e.stopPropagation(); setCustom(false); } }
    },
    h('div', { className: 'jp-ck-main' },
      h('div', { className: 'jp-ck-text' },
        h('span', { className: 'jp-ck-icon', 'aria-hidden': true }, h(Icon, { name: 'shield', size: 22, variant: 'duo' })),
        h('div', { className: 'jp-ck-copy' },
          h('h2', { id: id + '-t', className: 'jp-ck-title' }, p.title || 'Pass JLPT dùng cookie'),
          h('p', { id: id + '-d', className: 'jp-ck-desc' },
            p.description || 'Cookie cần thiết giúp website hoạt động và ghi nhớ lựa chọn của bạn. Nếu bạn đồng ý, chúng tôi dùng thêm cookie phân tích và tiếp thị.',
            ' ', h('a', { href: p.policyHref || '#', className: 'jp-ck-link' }, p.policyLabel || 'Chính sách quyền riêng tư')))),
      custom ? null : h('div', { className: 'jp-ck-actions' },
        h(Button, { variant: 'secondary', onClick: acceptAll }, 'Chấp nhận tất cả'),
        h(Button, { variant: 'secondary', onClick: function () { finish({}, p.onNecessaryOnly); } }, 'Chỉ cần thiết'),
        h('button', { type: 'button', ref: custBtn, className: 'jp-btn jp-btn-ghost', 'aria-expanded': false, 'aria-controls': id + '-p', onClick: function () { setCustom(true); } }, 'Tuỳ chỉnh'))),
    custom ? h('div', { id: id + '-p', ref: panel, className: 'jp-ck-panel' },
      h('div', { className: 'jp-ck-list', role: 'group', 'aria-label': 'Chọn loại cookie' }, cats.map(function (c) {
        var on = c.locked ? true : !!prefs[c.k], sw = id + '-' + c.k;
        return h('div', { key: c.k, className: 'jp-ck-row' },
          h('div', { className: 'jp-ck-rowtext' },
            h('label', { htmlFor: sw, className: 'jp-ck-label' }, c.label,
              c.locked ? h('span', { className: 'jp-ck-lock' }, h(Icon, { name: 'lock', size: 12 }), 'Luôn bật') : null),
            h('p', { id: sw + '-d', className: 'jp-ck-sub' }, c.sub)),
          h('button', {
            type: 'button', id: sw, role: 'switch', className: 'jp-ck-sw', 'aria-checked': on, 'aria-describedby': sw + '-d', disabled: !!c.locked,
            onClick: function () { setPrefs(function (o) { var n = Object.assign({}, o); n[c.k] = !o[c.k]; return n; }); }
          }, h('span', { className: 'jp-ck-knob' }, h(Icon, { name: 'check', size: 14, weight: 'bold' }))));
      })),
      h('div', { className: 'jp-ck-actions' },
        h(Button, { variant: 'secondary', onClick: function () { finish(prefs, p.onSave); } }, 'Lưu lựa chọn'),
        h(Button, { variant: 'secondary', onClick: acceptAll }, 'Chấp nhận tất cả'),
        h(Button, { variant: 'ghost', onClick: function () { setCustom(false); } }, 'Quay lại'))) : null);

    return p.inline ? section : h('div', { className: 'jp-ck-wrap', style: p.style }, section);
  }


  /* ===== cast.js ===== */
  /* ---------- cast: Kumo's 11 companion characters (area hosts) ---------- */
  /* exports: Companion */
  /* Drawings are copied verbatim from the canvas board "Mascot · 12 phương án" (Mascots.dc.html):
     body = <g id="pjm-b-<id>"> minus its ground-shadow ellipse, face = <g id="pjm-f-<mood>"> placed with the
     character's faceT. Everything is inlined per instance (no ids, no <use>), so any number can share a page. */
  var CP_CAST = [{"id": "daru", "name": "Daru", "jp": "達磨 · だるま", "role": "Búp bê Daruma", "personality": "Kiên trì, ngã bảy lần đứng dậy tám lần (七転び八起き).", "area": "Đặt mục tiêu (tô một mắt) và màn thi đậu (tô mắt còn lại)", "color": "#4DB3FF", "stage": "var(--yuzu-soft)"}, {"id": "mochi", "name": "Mochi", "jp": "餅 · もち", "role": "Thỏ bánh mochi", "personality": "Mềm mại, hay nhún nhảy, đáng yêu nhất nhóm.", "area": "Sự kiện Trung thu, mời bạn bè, nội dung mạng xã hội", "color": "#FFFFFF", "stage": "var(--surface-sunken)"}, {"id": "kitsu", "name": "Kitsu", "jp": "狐 · きつね", "role": "Cáo nhỏ", "personality": "Lanh lợi, tò mò, mê mẹo nhớ từ nhanh.", "area": "Tab trò chơi, thẻ mẹo nhớ từ", "color": "#FF9A4A", "stage": "var(--brand-soft)"}, {"id": "musubi", "name": "Musubi", "jp": "おむすび", "role": "Cơm nắm", "personality": "Chân chất, ấm áp như hộp cơm trưa ở Nhật.", "area": "Học nhóm, bạn học (結び = kết nối)", "color": "#FFFFFF", "stage": "var(--yuzu-soft)"}, {"id": "enpi", "name": "Enpi", "jp": "鉛筆 · えんぴつ", "role": "Bút chì", "personality": "Chăm chỉ, ngăn nắp, mê tô phiếu trả lời.", "area": "Giới thiệu đề thi thử, hướng dẫn tô phiếu — không trong bài đang làm", "color": "#FFC933", "stage": "var(--brand-soft)"}, {"id": "ganba", "name": "Ganba", "jp": "柴犬 · しばいぬ", "role": "Chó Shiba", "personality": "Hăng hái, trung thành, buộc băng đô 合格 như một sĩ tử Nhật.", "area": "Mùa thi: đếm ngược ngày thi, ôn nước rút", "color": "#F2A95E", "stage": "var(--brand-soft)"}, {"id": "kiku", "name": "Kiku", "jp": "聞く · きく", "role": "Mèo đeo tai nghe", "personality": "Điềm tĩnh, hơi “chill”, lúc nào cũng đeo tai nghe luyện nghe.", "area": "Khu luyện nghe 聴解", "color": "#9AA6CC", "stage": "var(--yuzu-soft)"}, {"id": "tanu", "name": "Tanu", "jp": "狸 · たぬき", "role": "Tanuki", "personality": "Tinh nghịch, lắm chiêu, luôn đội một chiếc lá trên đầu.", "area": "Lộ trình cấp độ, chuyển cấp N5 → N1 (\"biến hoá\")", "color": "#C99360", "stage": "var(--surface-sunken)"}, {"id": "tako", "name": "Tako", "jp": "蛸 · たこ", "role": "Bạch tuộc", "personality": "Đa năng, nhiều tay nên làm được nhiều việc cùng lúc.", "area": "Luyện viết kanji (KanjiStroke)", "color": "#FF8A73", "stage": "var(--brand-soft)"}, {"id": "ryu", "name": "Ryu", "jp": "竜 · りゅう", "role": "Rồng con", "personality": "Mạnh mẽ nhưng mũm mĩm, quyết tâm “vượt vũ môn hoá rồng”.", "area": "Giải đấu tuần, màn lên hạng", "color": "#5FD3B8", "stage": "var(--yuzu-soft)"}, {"id": "momiji", "name": "Momiji", "jp": "紅葉 · もみじ", "role": "Gấu trúc đỏ", "personality": "Hiền lành, hơi ngại ngùng nhưng rất kiên nhẫn.", "area": "Ôn tập lặp lại ngắt quãng, thẻ đến hạn", "color": "#E06A3A", "stage": "var(--brand-soft)"}];
  var CP_ART = {"daru": ["<path d=\"M100 26 C152 26 174 78 174 120 C174 162 142 184 100 184 C58 184 26 162 26 120 C26 78 48 26 100 26 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M44 132 C40 150 50 166 66 172\" fill=\"none\" stroke=\"#ffc933\" stroke-width=\"6\" stroke-linecap=\"round\"></path><path d=\"M156 132 C160 150 150 166 134 172\" fill=\"none\" stroke=\"#ffc933\" stroke-width=\"6\" stroke-linecap=\"round\"></path><ellipse cx=\"100\" cy=\"92\" rx=\"48\" ry=\"40\" fill=\"#fff8ec\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><circle cx=\"100\" cy=\"152\" r=\"19\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><text x=\"100\" y=\"160\" text-anchor=\"middle\" font-size=\"22\" font-weight=\"800\" fill=\"#1d1b26\" font-family=\"'Noto Sans JP','Hiragino Sans',sans-serif\">合</text><path d=\"M72 46 C80 40 90 38 98 38\" fill=\"none\" stroke=\"#9fd6ff\" stroke-width=\"6\" stroke-linecap=\"round\"></path>", "translate(100 96) scale(0.9)"], "mochi": ["<ellipse cx=\"76\" cy=\"70\" rx=\"13\" ry=\"26\" transform=\"rotate(-14 76 70)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"124\" cy=\"70\" rx=\"13\" ry=\"26\" transform=\"rotate(14 124 70)\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"76\" cy=\"72\" rx=\"5\" ry=\"15\" transform=\"rotate(-14 76 72)\" fill=\"#ffc2cf\"></ellipse><ellipse cx=\"124\" cy=\"72\" rx=\"5\" ry=\"15\" transform=\"rotate(14 124 72)\" fill=\"#ffc2cf\"></ellipse><path d=\"M28 162 C28 112 58 84 100 84 C142 84 172 112 172 162 C172 178 150 182 100 182 C50 182 28 178 28 162 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M44 168 C70 176 130 176 156 168\" fill=\"none\" stroke=\"#e8eef5\" stroke-width=\"7\" stroke-linecap=\"round\"></path><path d=\"M100 86 C104 72 116 66 128 68 C124 80 114 88 100 86 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "translate(100 132) scale(1.05)"], "kitsu": ["<path d=\"M138 168 C170 170 188 146 180 118 C176 104 164 98 156 104 C166 122 160 146 134 154 Z\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M180 118 C176 104 164 98 156 104 C160 112 162 120 162 126 C170 126 176 124 180 118 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M62 184 C58 160 72 144 100 144 C128 144 142 160 138 184 Z\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M84 184 C84 168 90 160 100 160 C110 160 116 168 116 184 Z\" fill=\"#ffffff\"></path><path d=\"M50 74 L40 22 L92 50 Z\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M150 74 L160 22 L108 50 Z\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M54 60 L50 36 L74 50 Z\" fill=\"#5a3a2e\"></path><path d=\"M146 60 L150 36 L126 50 Z\" fill=\"#5a3a2e\"></path><ellipse cx=\"100\" cy=\"102\" rx=\"66\" ry=\"54\" fill=\"#ff9a4a\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M38 112 C62 100 84 120 100 120 C116 120 138 100 162 112 C156 140 130 154 100 154 C70 154 44 140 38 112 Z\" fill=\"#ffffff\"></path><ellipse cx=\"100\" cy=\"102\" rx=\"66\" ry=\"54\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "translate(100 100) scale(0.95)"], "musubi": ["<path d=\"M100 30 C113 30 121 38 129 52 L170 122 C185 150 170 176 140 176 L60 176 C30 176 15 150 30 122 L71 52 C79 38 87 30 100 30 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M70 138 L130 138 L130 176 L70 176 Z\" fill=\"#26413a\"></path><path d=\"M78 148 L122 148\" stroke=\"#3d6458\" stroke-width=\"4\" stroke-linecap=\"round\"></path><path d=\"M100 30 C113 30 121 38 129 52 L170 122 C185 150 170 176 140 176 L60 176 C30 176 15 150 30 122 L71 52 C79 38 87 30 100 30 Z\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M92 50 l6 -3 M114 66 l5 3 M50 150 l-3 5 M150 150 l3 5\" stroke=\"#d5dde6\" stroke-width=\"4\" stroke-linecap=\"round\"></path>", "translate(100 108) scale(0.98)"], "enpi": ["<path d=\"M64 148 L136 148 L100 186 Z\" fill=\"#f6d7a7\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M89 174 L111 174 L100 186 Z\" fill=\"#1d1b26\"></path><rect x=\"60\" y=\"58\" width=\"80\" height=\"92\" rx=\"8\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M72 62 L72 146 M128 62 L128 146\" stroke=\"#f0a800\" stroke-width=\"5\"></path><rect x=\"58\" y=\"40\" width=\"84\" height=\"20\" rx=\"4\" fill=\"#c9d4e0\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M58 50 L142 50\" stroke=\"#9aa8b8\" stroke-width=\"3\"></path><path d=\"M62 42 L62 30 C62 20 70 16 80 16 L120 16 C130 16 138 20 138 30 L138 42 Z\" fill=\"#ff9fb2\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M60 96 C48 98 42 108 44 118\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M140 96 C152 98 158 108 156 118\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "translate(100 104) scale(0.86)"], "ganba": ["<circle cx=\"152\" cy=\"150\" r=\"20\" fill=\"#f2a95e\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"152\" cy=\"150\" r=\"8\" fill=\"#fff4e0\" stroke=\"#1d1b26\" stroke-width=\"3\"></circle><path d=\"M62 186 C58 160 74 148 100 148 C126 148 142 160 138 186 Z\" fill=\"#f2a95e\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M84 186 C84 170 90 162 100 162 C110 162 116 170 116 186 Z\" fill=\"#fff4e0\"></path><path d=\"M48 82 C42 66 44 50 52 40 C64 42 80 52 88 64 Z\" fill=\"#f2a95e\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M152 82 C158 66 156 50 148 40 C136 42 120 52 112 64 Z\" fill=\"#f2a95e\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M54 70 C52 62 53 54 56 48 C64 50 72 56 76 62 Z\" fill=\"#fff4e0\"></path><path d=\"M146 70 C148 62 147 54 144 48 C136 50 128 56 124 62 Z\" fill=\"#fff4e0\"></path><ellipse cx=\"100\" cy=\"106\" rx=\"66\" ry=\"54\" fill=\"#f2a95e\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M40 116 C60 104 84 122 100 122 C116 122 140 104 160 116 C156 144 130 160 100 160 C70 160 44 144 40 116 Z\" fill=\"#fff4e0\"></path><ellipse cx=\"100\" cy=\"106\" rx=\"66\" ry=\"54\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"100\" cy=\"104.5\" rx=\"5.5\" ry=\"3.6\" fill=\"#1d1b26\" stroke=\"#1d1b26\" stroke-width=\"2\"></ellipse><path d=\"M42 86 C76 70 124 70 158 86 L154 62 C120 48 80 48 46 62 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><text x=\"100\" y=\"75\" text-anchor=\"middle\" font-size=\"16\" font-weight=\"800\" fill=\"#e5484d\" font-family=\"'Noto Sans JP','Hiragino Sans',sans-serif\">合格</text><path d=\"M156 70 C168 62 180 66 186 76 C176 78 166 76 158 76 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M156 74 C168 78 174 88 172 98 C164 92 158 84 154 76 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path>", "translate(100 100) scale(0.95)"], "kiku": ["<path d=\"M138 178 C170 178 180 150 170 126 C166 118 156 120 158 128 C164 146 158 164 134 166 Z\" fill=\"#9aa6cc\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M62 186 C58 160 74 146 100 146 C126 146 142 160 138 186 Z\" fill=\"#9aa6cc\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M86 186 C86 172 92 164 100 164 C108 164 114 172 114 186 Z\" fill=\"#ffffff\"></path><path d=\"M44 86 L46 32 L92 60 Z\" fill=\"#9aa6cc\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M156 86 L154 32 L108 60 Z\" fill=\"#9aa6cc\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M52 72 L53 46 L76 60 Z\" fill=\"#ffc2cf\"></path><path d=\"M148 72 L147 46 L124 60 Z\" fill=\"#ffc2cf\"></path><ellipse cx=\"100\" cy=\"106\" rx=\"64\" ry=\"52\" fill=\"#9aa6cc\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"100\" cy=\"126\" rx=\"24\" ry=\"15\" fill=\"#e9edf8\"></ellipse><path d=\"M36 106 C36 46 164 46 164 106\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"15\" stroke-linecap=\"round\"></path><path d=\"M36 106 C36 46 164 46 164 106\" fill=\"none\" stroke=\"#2253d6\" stroke-width=\"8\" stroke-linecap=\"round\"></path><ellipse cx=\"100\" cy=\"110.5\" rx=\"5.5\" ry=\"3.6\" fill=\"#ff8fa8\" stroke=\"#1d1b26\" stroke-width=\"2\"></ellipse><rect x=\"22\" y=\"90\" width=\"24\" height=\"42\" rx=\"11\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><rect x=\"154\" y=\"90\" width=\"24\" height=\"42\" rx=\"11\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></rect><path d=\"M30 100 L30 122 M170 100 L170 122\" stroke=\"#ffc933\" stroke-width=\"4\" stroke-linecap=\"round\"></path>", "translate(100 106) scale(0.92)"], "tanu": ["<ellipse cx=\"156\" cy=\"152\" rx=\"18\" ry=\"32\" transform=\"rotate(32 156 152)\" fill=\"#b8804f\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M150 132 L170 140 M144 150 L164 158\" stroke=\"#5e3d2b\" stroke-width=\"6\" stroke-linecap=\"round\"></path><path d=\"M42 186 C34 142 62 114 100 114 C138 114 166 142 158 186 Z\" fill=\"#c99360\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"100\" cy=\"160\" rx=\"34\" ry=\"24\" fill=\"#fbe9cf\"></ellipse><circle cx=\"58\" cy=\"60\" r=\"16\" fill=\"#6b4a3a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><circle cx=\"142\" cy=\"60\" r=\"16\" fill=\"#6b4a3a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></circle><ellipse cx=\"100\" cy=\"96\" rx=\"62\" ry=\"50\" fill=\"#c99360\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M54 100 C54 84 72 80 88 90 C96 96 94 110 82 114 C66 118 54 112 54 100 Z\" fill=\"#8f6142\"></path><path d=\"M146 100 C146 84 128 80 112 90 C104 96 106 110 118 114 C134 118 146 112 146 100 Z\" fill=\"#8f6142\"></path><path d=\"M70 118 C80 108 120 108 130 118 C130 134 116 142 100 142 C84 142 70 134 70 118 Z\" fill=\"#fbe9cf\"></path><ellipse cx=\"100\" cy=\"96\" rx=\"62\" ry=\"50\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"100\" cy=\"102.5\" rx=\"5.5\" ry=\"3.6\" fill=\"#4a3226\" stroke=\"#1d1b26\" stroke-width=\"2\"></ellipse><path d=\"M100 50 C90 36 96 22 112 16 C118 32 112 46 100 50 Z\" fill=\"#7cd17a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M100 50 C103 40 106 32 110 24\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linecap=\"round\" fill=\"none\"></path>", "translate(100 98) scale(0.92)"], "tako": ["<path d=\"M40 148 C34 172 50 184 60 170 C64 188 84 190 88 172 C94 190 108 190 112 172 C116 190 136 188 140 170 C150 184 166 172 160 148 Z\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"56\" cy=\"168\" r=\"3\" fill=\"#ffd2c8\"></circle><circle cx=\"80\" cy=\"176\" r=\"3\" fill=\"#ffd2c8\"></circle><circle cx=\"120\" cy=\"176\" r=\"3\" fill=\"#ffd2c8\"></circle><circle cx=\"144\" cy=\"168\" r=\"3\" fill=\"#ffd2c8\"></circle><path d=\"M154 128 C174 122 182 102 176 86\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"20\" stroke-linecap=\"round\"></path><path d=\"M154 128 C174 122 182 102 176 86\" fill=\"none\" stroke=\"#ff8a73\" stroke-width=\"12\" stroke-linecap=\"round\"></path><path d=\"M166 84 L188 62 L196 70 L174 92 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\"></path><path d=\"M188 62 L194 56 L202 64 L196 70 Z\" fill=\"#ff9fb2\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\"></path><path d=\"M40 152 C30 96 58 50 100 50 C142 50 170 96 160 152 Z\" fill=\"#ff8a73\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><circle cx=\"72\" cy=\"78\" r=\"7\" fill=\"#ffb4a4\"></circle><circle cx=\"126\" cy=\"70\" r=\"5\" fill=\"#ffb4a4\"></circle><circle cx=\"140\" cy=\"96\" r=\"6\" fill=\"#ffb4a4\"></circle>", "translate(100 112) scale(1.02)"], "ryu": ["<path d=\"M138 170 C170 174 186 152 178 128 L192 118 L172 116 C178 140 164 158 134 158 Z\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M50 112 C30 100 18 78 26 62 C38 76 50 80 60 84 Z\" fill=\"#b6f0e0\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M150 112 C170 100 182 78 174 62 C162 76 150 80 140 84 Z\" fill=\"#b6f0e0\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M70 52 C64 40 66 28 74 20 C82 30 84 42 84 50 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M130 52 C136 40 134 28 126 20 C118 30 116 42 116 50 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><ellipse cx=\"76\" cy=\"184\" rx=\"15\" ry=\"9\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><ellipse cx=\"124\" cy=\"184\" rx=\"15\" ry=\"9\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M100 40 C146 40 168 76 166 116 C164 158 138 182 100 182 C62 182 36 158 34 116 C32 76 54 40 100 40 Z\" fill=\"#5fd3b8\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M68 150 C68 132 82 124 100 124 C118 124 132 132 132 150 C132 168 118 176 100 176 C82 176 68 168 68 150 Z\" fill=\"#fff4d6\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M74 140 L126 140 M70 154 L130 154 M76 166 L124 166\" stroke=\"#f0d9a0\" stroke-width=\"3\" stroke-linecap=\"round\"></path><path d=\"M92 42 L100 30 L108 42\" fill=\"#2bb39a\" stroke=\"#1d1b26\" stroke-width=\"3.5\" stroke-linejoin=\"round\"></path>", "translate(100 96) scale(0.95)"], "momiji": ["<path d=\"M138 172 C172 178 190 152 180 122 C176 112 164 114 166 124 C170 146 160 160 134 160 Z\" fill=\"#e06a3a\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M168 128 L182 126 M166 146 L180 148 M156 160 L166 170\" stroke=\"#8a3a1f\" stroke-width=\"6\" stroke-linecap=\"round\"></path><path d=\"M62 186 C58 160 74 146 100 146 C126 146 142 160 138 186 Z\" fill=\"#5a2e22\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M42 84 C36 60 46 40 64 36 C78 44 86 58 86 64 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M158 84 C164 60 154 40 136 36 C122 44 114 58 114 64 Z\" fill=\"#ffffff\" stroke=\"#1d1b26\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></path><path d=\"M52 74 C50 60 56 50 64 48 C72 54 76 60 76 64 Z\" fill=\"#8a3a1f\"></path><path d=\"M148 74 C150 60 144 50 136 48 C128 54 124 60 124 64 Z\" fill=\"#8a3a1f\"></path><ellipse cx=\"100\" cy=\"104\" rx=\"66\" ry=\"54\" fill=\"#e06a3a\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse><path d=\"M44 118 C62 106 84 124 100 124 C116 124 138 106 156 118 C152 144 128 158 100 158 C72 158 48 144 44 118 Z\" fill=\"#ffffff\"></path><ellipse cx=\"100\" cy=\"106.5\" rx=\"5.5\" ry=\"3.6\" fill=\"#1d1b26\" stroke=\"#1d1b26\" stroke-width=\"2\"></ellipse><ellipse cx=\"74\" cy=\"78\" rx=\"11\" ry=\"7\" fill=\"#ffffff\"></ellipse><ellipse cx=\"126\" cy=\"78\" rx=\"11\" ry=\"7\" fill=\"#ffffff\"></ellipse><ellipse cx=\"100\" cy=\"104\" rx=\"66\" ry=\"54\" fill=\"none\" stroke=\"#1d1b26\" stroke-width=\"5\" stroke-linejoin=\"round\" stroke-linecap=\"round\"></ellipse>", "translate(100 102) scale(0.92)"]};
  var CP_FACES = {"happy": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"jp-cp-eyes\"><ellipse cx=\"-22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"22\" cy=\"0\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.5\" cy=\"-3.5\" r=\"2.6\" fill=\"#ffffff\"></circle><circle cx=\"24.5\" cy=\"-3.5\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M-7 13 Q0 20 7 13\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path>", "think": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"jp-cp-eyes\"><ellipse cx=\"-22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"22\" cy=\"-3\" rx=\"6.5\" ry=\"8.5\" fill=\"#1d1b26\"></ellipse><circle cx=\"-19.5\" cy=\"-6.5\" r=\"2.6\" fill=\"#ffffff\"></circle><circle cx=\"24.5\" cy=\"-6.5\" r=\"2.6\" fill=\"#ffffff\"></circle></g><path d=\"M14 -18 Q22 -23 30 -18\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><circle cx=\"2\" cy=\"16\" r=\"4\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></circle><g class=\"jp-cp-dots\"><circle cx=\"46\" cy=\"-34\" r=\"3.5\" fill=\"#1d1b26\"></circle><circle cx=\"58\" cy=\"-46\" r=\"4.5\" fill=\"#1d1b26\"></circle><circle cx=\"72\" cy=\"-60\" r=\"5.5\" fill=\"#1d1b26\"></circle></g>", "sad": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><g class=\"jp-cp-eyes\"><ellipse cx=\"-22\" cy=\"2\" rx=\"5.5\" ry=\"7\" fill=\"#1d1b26\"></ellipse><ellipse cx=\"22\" cy=\"2\" rx=\"5.5\" ry=\"7\" fill=\"#1d1b26\"></ellipse><circle cx=\"-20\" cy=\"-0.5\" r=\"2.2\" fill=\"#ffffff\"></circle><circle cx=\"24\" cy=\"-0.5\" r=\"2.2\" fill=\"#ffffff\"></circle></g><path d=\"M-31 -11 L-15 -17\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M15 -17 L31 -11\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M-7 18 Q0 12 7 18\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path class=\"jp-cp-tear\" d=\"M-29 10 C-32 15 -33 18 -29 20 C-25 18 -26 15 -29 10 Z\" fill=\"#7cc8ff\" stroke=\"#1d1b26\" stroke-width=\"2\"></path>", "cheer": "<ellipse cx=\"-34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><ellipse cx=\"34\" cy=\"11\" rx=\"8\" ry=\"5\" fill=\"#ff8fa8\" opacity=\"0.6\"></ellipse><path d=\"M-30 3 Q-22 -9 -14 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M14 3 Q22 -9 30 3\" stroke=\"#1d1b26\" stroke-width=\"3.6\" stroke-linecap=\"round\" stroke-linejoin=\"round\" fill=\"none\"></path><path d=\"M-11 10 Q0 30 11 10 Z\" fill=\"#7a2638\" stroke=\"#1d1b26\" stroke-width=\"3.4\" stroke-linejoin=\"round\"></path><path d=\"M-5 19 Q0 15 5 19 Q0 24 -5 19 Z\" fill=\"#ff7a90\"></path><g class=\"jp-cp-spark\"><path d=\"M-62 -53 Q-58.58 -47.42 -53 -44 Q-58.58 -40.58 -62 -35 Q-65.42 -40.58 -71 -44 Q-65.42 -47.42 -62 -53 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M64 -61 Q68.18 -54.18 75 -50 Q68.18 -45.82 64 -39 Q59.82 -45.82 53 -50 Q59.82 -54.18 64 -61 Z\" fill=\"#ffc933\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M70 11 Q72.66 15.34 77 18 Q72.66 20.66 70 25 Q67.34 20.66 63 18 Q67.34 15.34 70 11 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path><path d=\"M-68 8 Q-65.72 11.719999999999999 -62 14 Q-65.72 16.28 -68 20 Q-70.28 16.28 -74 14 Q-70.28 11.719999999999999 -68 8 Z\" fill=\"#4db3ff\" stroke=\"#1d1b26\" stroke-width=\"2.5\" stroke-linejoin=\"round\"></path></g>"};
  var CP_SHADOW = "<ellipse class=\"jp-cp-shadow\" cx=\"100\" cy=\"190\" rx=\"48\" ry=\"6\" fill=\"#1d1b26\" opacity=\"0.14\"></ellipse>";
  var CP_LABEL = { happy: 'Vui', think: 'Suy nghĩ', sad: 'Tiếc nuối', cheer: 'Ăn mừng' };
  var CP_MOVE = { cheer: 'jump', think: 'tilt' };
  var cpWarned = {};

  function Companion(p) {
    var name = p.name || 'daru';
    var mood = CP_LABEL[p.mood] ? p.mood : 'happy';
    var size = p.size || 120;
    if (name === 'kumo') {
      return h(Mascot, { mood: mood, size: size, animate: p.animate, shadow: p.shadow, decorative: p.decorative, label: p.label, className: p.className, style: p.style });
    }
    var art = CP_ART[name];
    if (!art) { name = 'daru'; art = CP_ART.daru; }
    if (size < 48 && !cpWarned[name] && typeof console !== 'undefined') {
      cpWarned[name] = true;
      console.warn('[Companion] ' + name + ' size ' + size + 'px < 48px: bạn đồng hành không dùng dưới 48px — thay bằng Sticker, Icon hoặc Mascot (Kumo).');
    }
    var meta = CP_CAST.filter(function (c) { return c.id === name; })[0];
    var anim = p.animate === false || p.animate === 'none' ? 'none' :
      (p.animate && p.animate !== true && p.animate !== 'auto' ? p.animate : (CP_MOVE[mood] || 'idle'));
    var inner = (p.shadow === false ? '' : CP_SHADOW) +
      '<g class="jp-cp-move">' + art[0] + '<g transform="' + art[1] + '">' + CP_FACES[mood] + '</g></g>';
    var label = p.label || (meta.name + ' — ' + CP_LABEL[mood].toLowerCase());
    var a11y = p.decorative ? { 'aria-hidden': true, focusable: 'false' } : { role: 'img', 'aria-label': label };
    return h('svg', Object.assign({
      className: cx('jp-companion', 'jp-cp-' + anim, p.className),
      viewBox: '-10 -10 220 220', width: size, height: size, style: p.style,
      'data-companion': name, 'data-mood': mood,
      dangerouslySetInnerHTML: { __html: inner }
    }, a11y));
  }
  Companion.cast = CP_CAST;
  Companion.moods = ['happy', 'think', 'sad', 'cheer'];


  /* ===== data.js ===== */
  /* ---------- Group "data": DataTable, VideoPlayer, Stepper ---------- */
  /* exports: DataTable, VideoPlayer, Stepper */

  function dgUid(given) {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return given || s[0];
  }
  function dgClamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function dgTime(s) {
    s = Math.max(0, Math.floor(s || 0));
    var hh = Math.floor(s / 3600), m = Math.floor((s % 3600) / 60), sec = s % 60;
    return (hh ? hh + ':' + (m < 10 ? '0' : '') : '') + m + ':' + (sec < 10 ? '0' : '') + sec;
  }
  function dgNum(n) { return String(n).replace('.', ','); }
  function dgVal(ctrl, def, fallback) {
    var s = React.useState(def !== undefined ? def : fallback);
    return [ctrl !== undefined ? ctrl : s[0], function (v) { if (ctrl === undefined) s[1](v); }];
  }

  /* ---------- DataTable ---------- */
  function dgCheck(p) {
    var ref = React.useRef(null);
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = !!p.mixed; });
    return h('label', { className: cx('jp-tbl-check', (p.checked || p.mixed) && 'jp-tbl-check-on') },
      h('input', {
        ref: ref, type: 'checkbox', className: 'jp-tbl-check-input', checked: !!p.checked, disabled: p.disabled,
        'aria-label': p.label, onChange: function (e) { p.onChange(e.target.checked); }
      }),
      h('span', { className: 'jp-tbl-check-box', 'aria-hidden': true },
        (p.checked || p.mixed) ? h(Icon, { key: p.mixed ? 'm' : 'c', name: p.mixed ? 'minus' : 'check', size: 16, weight: 'bold' }) : null));
  }

  function DataTable(p) {
    var id = dgUid(p.id);
    var cols = p.columns || [];
    var rows = p.rows || [];
    var rowKey = p.rowKey || 'id';
    function keyOf(r, i) { return typeof rowKey === 'function' ? rowKey(r, i) : (r[rowKey] != null ? r[rowKey] : i); }
    var sortV = dgVal(p.sort, p.defaultSort, null), sort = sortV[0];
    var selV = dgVal(p.selected, p.defaultSelected, []), sel = selV[0] || [];
    var compact = p.density === 'compact';
    var loading = !!p.loading;

    function cycleSort(col) {
      var next;
      if (!sort || sort.key !== col.key) next = { key: col.key, dir: 'asc' };
      else if (sort.dir === 'asc') next = { key: col.key, dir: 'desc' };
      else next = null;
      sortV[1](next);
      if (p.onSortChange) p.onSortChange(next);
    }
    var view = rows;
    if (sort && !p.manualSort) {
      var sc = cols.filter(function (c) { return c.key === sort.key; })[0];
      if (sc) {
        var get = sc.sortValue || function (r) { return r[sc.key]; };
        view = rows.map(function (r, i) { return { r: r, i: i }; }).sort(function (a, b) {
          var x = get(a.r), y = get(b.r), d;
          if (x == null && y == null) d = 0; else if (x == null) d = 1; else if (y == null) d = -1;
          else if (typeof x === 'number' && typeof y === 'number') d = x - y;
          else d = String(x).localeCompare(String(y), 'vi', { numeric: true, sensitivity: 'base' });
          return (sort.dir === 'desc' ? -d : d) || a.i - b.i;
        }).map(function (o) { return o.r; });
      }
    }

    var keys = view.map(keyOf);
    var nSel = keys.filter(function (k) { return sel.indexOf(k) >= 0; }).length;
    var all = keys.length > 0 && nSel === keys.length;
    var some = nSel > 0 && !all;
    function setSel(next) { selV[1](next); if (p.onSelectedChange) p.onSelectedChange(next); }
    function toggleAll(on) {
      var rest = sel.filter(function (k) { return keys.indexOf(k) < 0; });
      setSel(on ? rest.concat(keys) : rest);
    }
    function toggleRow(k, on) {
      setSel(on ? sel.filter(function (x) { return x !== k; }).concat([k]) : sel.filter(function (x) { return x !== k; }));
    }

    var selectable = !!p.selectable;
    var nCols = cols.length + (selectable ? 1 : 0);
    var minW = p.minWidth || cols.reduce(function (s, c) { return s + (typeof c.width === 'number' ? c.width : 100); }, selectable ? 52 : 0);
    function alignCls(c) { return c.align === 'right' ? 'jp-tbl-right' : c.align === 'center' ? 'jp-tbl-center' : null; }

    var head = h('tr', null,
      selectable ? h('th', { className: 'jp-tbl-sel', scope: 'col' },
        h(dgCheck, { checked: all, mixed: some, disabled: loading || !keys.length, label: 'Chọn tất cả hàng', onChange: toggleAll })) : null,
      cols.map(function (c) {
        var active = sort && sort.key === c.key;
        var ariaSort = c.sortable ? (active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : 'none') : undefined;
        return h('th', {
          key: c.key, scope: 'col', 'aria-sort': ariaSort,
          className: cx(alignCls(c), c.sortable && 'jp-tbl-sortable', active && 'jp-tbl-sorted'),
          style: c.width != null ? { width: c.width } : null
        }, c.sortable ? h('button', { type: 'button', className: 'jp-tbl-sort', onClick: function () { cycleSort(c); } },
          h('span', null, c.label),
          h(Icon, { key: active ? sort.dir : 'n', name: active ? (sort.dir === 'asc' ? 'arrow-up' : 'arrow-down') : 'sort', size: 16, className: 'jp-tbl-sort-ic' }))
          : c.label);
      }));

    var body;
    if (loading) {
      var n = p.loadingRows || 5, sk = [];
      for (var i = 0; i < n; i++) {
        sk.push(h('tr', { key: 'sk' + i, className: 'jp-tbl-skel' },
          selectable ? h('td', { className: 'jp-tbl-sel' }, h(Skeleton, { width: 24, height: 24, radius: 8 })) : null,
          cols.map(function (c, j) {
            return h('td', { key: c.key, className: alignCls(c) },
              h(Skeleton, { width: [72, 56, 84, 64, 48][(i + j) % 5] + '%', height: 14, className: 'jp-tbl-skel-bar' }));
          })));
      }
      body = sk;
    } else if (!view.length) {
      body = h('tr', { className: 'jp-tbl-empty-row' }, h('td', { colSpan: nCols },
        p.empty || h('div', { className: 'jp-tbl-empty' },
          h('span', { className: 'jp-tbl-empty-ic' }, h(Icon, { name: 'folder', size: 28, variant: 'duo' })),
          h('strong', null, 'Chưa có dữ liệu'),
          h('span', null, 'Thử đổi bộ lọc hoặc thêm mục mới.'))));
    } else {
      body = view.map(function (r, i) {
        var k = keys[i], on = sel.indexOf(k) >= 0;
        return h('tr', { key: k, className: cx(on && 'jp-tbl-row-on'), 'aria-selected': selectable ? on : undefined },
          selectable ? h('td', { className: 'jp-tbl-sel' },
            h(dgCheck, { checked: on, label: p.rowLabel ? p.rowLabel(r, i) : 'Chọn hàng ' + (i + 1), onChange: function (v) { toggleRow(k, v); } })) : null,
          cols.map(function (c, j) {
            var content = c.render ? c.render(r, i) : r[c.key];
            var Tag = j === 0 && p.rowHeader !== false ? 'th' : 'td';
            return h(Tag, { key: c.key, scope: Tag === 'th' ? 'row' : undefined, className: cx(alignCls(c), c.wrap && 'jp-tbl-wrap') }, content);
          }));
      });
    }

    var showBar = p.caption || p.actions || (selectable && nSel > 0);
    return h('div', {
      className: cx('jp-tbl', compact ? 'jp-tbl-compact' : 'jp-tbl-comfortable', loading && 'jp-tbl-loading', p.className),
      style: p.style
    },
    showBar ? h('div', { className: 'jp-tbl-bar' },
      p.caption ? h('div', { className: 'jp-tbl-caption', id: id + '-cap' }, p.caption) : h('span', null),
      h('div', { className: 'jp-tbl-bar-end' },
        h('span', { className: 'jp-tbl-count', 'aria-live': 'polite' },
          selectable && nSel > 0 ? h('span', { className: 'jp-tbl-count-pill' }, h(Icon, { name: 'check', size: 14, weight: 'bold' }), 'Đã chọn ' + nSel) : null),
        p.actions || null)) : null,
    h('div', {
      className: 'jp-tbl-scroll', role: 'region', tabIndex: 0,
      'aria-labelledby': p.caption ? id + '-cap' : undefined, 'aria-label': p.caption ? undefined : (p.ariaLabel || 'Bảng dữ liệu'),
      style: p.maxHeight ? { maxHeight: p.maxHeight } : null
    },
    h('table', { className: 'jp-tbl-table', 'aria-busy': loading || undefined, 'aria-rowcount': loading ? undefined : view.length + 1, style: { minWidth: minW } },
      p.caption ? h('caption', { className: 'jp-tbl-sr' }, p.caption) : null,
      h('thead', null, head),
      h('tbody', null, body))),
    p.footer ? h('div', { className: 'jp-tbl-footer' }, p.footer) : null);
  }

  /* ---------- VideoPlayer ---------- */
  var DG_SPEEDS = [0.75, 1, 1.25];
  function dgFsIcon(on) {
    return h('svg', { className: 'jp-icon', viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor', strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' },
      on ? h('path', { d: 'M9 4v3a2 2 0 0 1-2 2H4M15 4v3a2 2 0 0 0 2 2h3M9 20v-3a2 2 0 0 0-2-2H4M15 20v-3a2 2 0 0 1 2-2h3' })
         : h('path', { d: 'M4 9V6a2 2 0 0 1 2-2h3M20 9V6a2 2 0 0 0-2-2h-3M4 15v3a2 2 0 0 0 2 2h3M20 15v3a2 2 0 0 1-2 2h-3' }));
  }

  function VideoPlayer(p) {
    var id = dgUid(p.id);
    var rootRef = React.useRef(null), vidRef = React.useRef(null), hideT = React.useRef(0);
    var hasSrc = !!p.src;
    var durS = React.useState(p.duration || 0);
    var dur = Math.max(1, durS[0] || p.duration || 180);
    var tS = React.useState(p.defaultTime || 0), t = Math.min(dur, tS[0]);
    var bufS = React.useState(0);
    var playS = React.useState(false), playing = playS[0];
    var spS = React.useState(p.defaultSpeed || 1), speed = spS[0];
    var subS = React.useState(p.defaultSubtitles !== undefined ? !!p.defaultSubtitles : !!(p.subtitles && p.subtitles.length));
    var subsOn = subS[0];
    var fsS = React.useState(false), fs = fsS[0];
    var idleS = React.useState(false), idle = idleS[0];
    var started = React.useRef(false);

    /* simulated playback when there is no real source */
    var live = React.useRef(); live.current = { dur: dur, speed: speed };
    React.useEffect(function () {
      if (hasSrc || !playing) return undefined;
      var iv = setInterval(function () {
        tS[1](function (x) {
          var nx = Math.min(live.current.dur, x + 0.25 * live.current.speed);
          if (nx >= live.current.dur) playS[1](false);
          return nx;
        });
      }, 250);
      return function () { clearInterval(iv); };
    }, [playing, hasSrc]);
    var buffered = hasSrc ? bufS[0] : Math.min(dur, Math.max(t + 24, dur * 0.18));

    React.useEffect(function () { if (vidRef.current) vidRef.current.playbackRate = speed; }, [speed, hasSrc]);
    React.useEffect(function () {
      if (vidRef.current && p.defaultTime) { try { vidRef.current.currentTime = p.defaultTime; } catch (e) { /* not ready */ } }
    }, [hasSrc]);
    React.useEffect(function () {
      function onFs() { fsS[1](document.fullscreenElement === rootRef.current); }
      document.addEventListener('fullscreenchange', onFs);
      return function () { document.removeEventListener('fullscreenchange', onFs); clearTimeout(hideT.current); };
    }, []);

    function wake() {
      if (idle) idleS[1](false);
      clearTimeout(hideT.current);
      hideT.current = setTimeout(function () { idleS[1](true); }, 2600);
    }
    function setPlaying(on) {
      if (on && t >= dur) seek(0);
      if (hasSrc && vidRef.current) {
        if (on) { var pr = vidRef.current.play(); if (pr && pr.catch) pr.catch(function () { playS[1](false); }); }
        else vidRef.current.pause();
      }
      playS[1](on);
      if (on) { started.current = true; wake(); if (p.onPlay) p.onPlay(); }
      else { idleS[1](false); clearTimeout(hideT.current); if (p.onPause) p.onPause(); }
    }
    function seek(x) {
      x = dgClamp(x, 0, dur);
      tS[1](x);
      if (hasSrc && vidRef.current) { try { vidRef.current.currentTime = x; } catch (e) { /* ignore */ } }
      if (p.onSeek) p.onSeek(x);
    }
    function cycleSpeed() {
      var i = DG_SPEEDS.indexOf(speed);
      var nx = DG_SPEEDS[(i + 1) % DG_SPEEDS.length];
      spS[1](nx); if (p.onSpeedChange) p.onSpeedChange(nx);
    }
    function toggleFs() {
      var el = rootRef.current; if (!el) return;
      if (document.fullscreenElement) { if (document.exitFullscreen) document.exitFullscreen(); }
      else if (el.requestFullscreen) el.requestFullscreen().catch(function () {});
    }
    function onKey(e) {
      var tag = e.target.tagName, isBtn = tag === 'BUTTON', isRange = tag === 'INPUT';
      if ((e.key === ' ' && !isBtn && !isRange) || e.key === 'k' || e.key === 'K') { e.preventDefault(); setPlaying(!playing); wake(); }
      else if ((e.key === 'ArrowRight' || e.key === 'ArrowLeft') && !isRange) {
        e.preventDefault(); seek(t + (e.key === 'ArrowRight' ? 5 : -5)); wake();
      }
    }

    var subs = p.subtitles || [];
    var cue = null;
    for (var i = 0; i < subs.length; i++) {
      var end = subs[i].end != null ? subs[i].end : (subs[i + 1] ? subs[i + 1].t : subs[i].t + 6);
      if (t >= subs[i].t && t < end) { cue = subs[i]; break; }
    }
    var pct = (t / dur) * 100, bpct = (buffered / dur) * 100;
    var showChrome = !playing || !idle;
    var status = playing ? 'Đang phát' : (t >= dur ? 'Đã xem hết' : (t > 0 ? 'Đã tạm dừng' : ''));

    var video = hasSrc ? h('video', {
      ref: vidRef, className: 'jp-vid-media', src: p.src, poster: p.poster, playsInline: true, preload: 'metadata',
      onLoadedMetadata: function (e) { if (isFinite(e.target.duration)) durS[1](e.target.duration); },
      onTimeUpdate: function (e) { tS[1](e.target.currentTime); },
      onProgress: function (e) { var b = e.target.buffered; if (b && b.length) bufS[1](b.end(b.length - 1)); },
      onEnded: function () { playS[1](false); idleS[1](false); if (p.onEnded) p.onEnded(); }
    }) : null;
    var poster = !hasSrc ? (p.poster ? h('img', { className: 'jp-vid-media', src: p.poster, alt: '' })
      : h('div', { className: 'jp-vid-frame', 'aria-hidden': true },
          h('span', { className: 'jp-vid-sun' }),
          h('span', { className: 'jp-vid-cloud jp-vid-cloud-a' }), h('span', { className: 'jp-vid-cloud jp-vid-cloud-b' }),
          h('span', { className: 'jp-vid-hill' }),
          p.posterText ? h('span', { className: 'jp-vid-frame-jp', lang: 'ja' }, p.posterText) : null)) : null;

    return h('section', {
      ref: rootRef, id: id,
      className: cx('jp-vid', playing && 'jp-vid-playing', !showChrome && 'jp-vid-idle', fs && 'jp-vid-fs', p.className),
      style: p.style, 'aria-label': p.title ? undefined : 'Trình phát video', 'aria-labelledby': p.title ? id + '-t' : undefined,
      onKeyDown: onKey, onPointerMove: playing ? wake : undefined
    },
    h('div', {
      className: 'jp-vid-stage', tabIndex: 0, role: 'button',
      'aria-label': (playing ? 'Tạm dừng' : 'Phát') + ' video. Phím cách hoặc K để phát, mũi tên trái phải để tua 5 giây',
      onClick: function () { if (playing && idle) wake(); else setPlaying(!playing); }
    }, video || poster),
    p.title ? h('div', { className: 'jp-vid-top' },
      h('span', { className: 'jp-vid-title', id: id + '-t', lang: p.titleLang || 'ja' }, p.title),
      p.badge ? h('span', { className: 'jp-vid-badge' }, p.badge) : null) : null,
    !playing ? h('button', {
      type: 'button', className: 'jp-vid-big', 'aria-label': t >= dur ? 'Xem lại' : 'Phát video',
      onClick: function (e) { e.stopPropagation(); setPlaying(true); }
    }, h(Icon, { name: t >= dur ? 'replay' : 'play', size: 34, variant: 'duo' })) : null,
    subsOn && cue ? h('div', { className: 'jp-vid-sub', 'aria-live': 'off' },
      cue.ja ? h('span', { className: 'jp-vid-sub-ja', lang: 'ja' }, cue.ja) : null,
      cue.vi ? h('span', { className: 'jp-vid-sub-vi' }, cue.vi) : null) : null,
    h('div', { className: 'jp-vid-bar', onFocus: wake },
      h('button', { type: 'button', className: 'jp-vid-btn', 'aria-label': playing ? 'Tạm dừng' : 'Phát', onClick: function () { setPlaying(!playing); } },
        h(Icon, { name: playing ? 'pause' : 'play', size: 20, variant: 'duo' })),
      h('input', {
        type: 'range', className: 'jp-vid-seek', min: 0, max: Math.floor(dur), step: 1, value: Math.floor(t),
        'aria-label': 'Vị trí phát', 'aria-valuetext': dgTime(t) + ' trên ' + dgTime(dur),
        style: { '--pct': pct + '%', '--buf': bpct + '%' },
        onChange: function (e) { seek(+e.target.value); }
      }),
      h('span', { className: 'jp-vid-time', 'aria-hidden': true }, dgTime(t), h('span', { className: 'jp-vid-time-total' }, ' / ' + dgTime(dur))),
      h('button', {
        type: 'button', className: cx('jp-vid-btn jp-vid-speed', speed !== 1 && 'jp-vid-on'),
        'aria-label': 'Tốc độ phát ' + dgNum(speed) + ' lần, bấm để đổi', onClick: cycleSpeed
      }, dgNum(speed) + '×'),
      subs.length ? h('button', {
        type: 'button', className: cx('jp-vid-btn', subsOn && 'jp-vid-on'), 'aria-pressed': subsOn, 'aria-label': 'Phụ đề Nhật–Việt',
        onClick: function () { subS[1](!subsOn); }
      }, h(Icon, { name: 'translate', size: 20, variant: subsOn ? 'duo' : undefined })) : null,
      h('button', { type: 'button', className: 'jp-vid-btn', 'aria-label': fs ? 'Thoát toàn màn hình' : 'Toàn màn hình', onClick: toggleFs }, dgFsIcon(fs))),
    h('span', { className: 'jp-tbl-sr', role: 'status' }, status));
  }

  /* ---------- Stepper ---------- */
  function Stepper(p) {
    var id = dgUid(p.id);
    var min = p.min != null ? p.min : 0, max = p.max != null ? p.max : 100, step = p.step || 1;
    var dec = (String(step).split('.')[1] || '').length;
    function snap(v) {
      v = dgClamp(v, min, max);
      v = min + Math.round((v - min) / step) * step;
      return +dgClamp(v, min, max).toFixed(dec);
    }
    var vS = dgVal(p.value, p.defaultValue, min), value = vS[0];
    var dirS = React.useState(0), dir = dirS[0];
    var bumpS = React.useState(0);
    var draftS = React.useState(null), draft = draftS[0];
    var live = React.useRef(); live.current = value;
    var timer = React.useRef({});

    function commit(v, d) {
      v = snap(v);
      if (v === live.current) return false;
      live.current = v;
      vS[1](v);
      dirS[1](d != null ? d : 0); bumpS[1](function (x) { return x + 1; });
      if (p.onChange) p.onChange(v);
      return true;
    }
    function bump(sign, mult) { return commit(live.current + sign * step * (mult || 1), sign); }
    function stop() { clearTimeout(timer.current.t); clearInterval(timer.current.i); timer.current = {}; }
    React.useEffect(function () { return stop; }, []);
    function down(sign, e) {
      if (p.disabled || (e.button != null && e.button !== 0)) return;
      bump(sign);
      if (p.holdRepeat === false) return;
      stop();
      var n = 0;
      timer.current.t = setTimeout(function () {
        timer.current.i = setInterval(function () {
          n++;
          if (!bump(sign, n > 12 ? 2 : 1)) stop();
        }, 90);
      }, 420);
    }
    function onKey(e) {
      var k = e.key, big = Math.max(step, step * (p.pageStep || 5));
      if (k === 'ArrowUp' || k === 'ArrowRight') { e.preventDefault(); bump(1); }
      else if (k === 'ArrowDown' || k === 'ArrowLeft') { e.preventDefault(); bump(-1); }
      else if (k === 'PageUp') { e.preventDefault(); commit(live.current + big, 1); }
      else if (k === 'PageDown') { e.preventDefault(); commit(live.current - big, -1); }
      else if (k === 'Home') { e.preventDefault(); commit(min, -1); }
      else if (k === 'End') { e.preventDefault(); commit(max, 1); }
      else if (k === 'Enter') { e.target.blur(); }
      else if (k === 'Escape') { draftS[1](null); }
    }
    function endDraft() {
      if (draft == null) return;
      var n = parseFloat(String(draft).replace(',', '.'));
      draftS[1](null);
      if (!isNaN(n)) commit(n, n > live.current ? 1 : -1);
    }
    var unitText = p.unit ? ' ' + p.unit : '';
    var atMin = value <= min, atMax = value >= max;
    function btn(sign) {
      var dis = p.disabled || (sign < 0 ? atMin : atMax);
      return h('button', {
        type: 'button', tabIndex: -1, className: 'jp-numstep-btn', disabled: dis, 'aria-controls': id,
        'aria-label': (sign < 0 ? 'Giảm ' : 'Tăng ') + dgNum(step) + unitText,
        onPointerDown: function (e) { if (e.pointerType !== 'mouse' || e.button === 0) e.currentTarget.setPointerCapture && e.currentTarget.setPointerCapture(e.pointerId); down(sign, e); },
        onPointerUp: stop, onPointerCancel: stop, onLostPointerCapture: stop,
        onContextMenu: function (e) { e.preventDefault(); },
        onClick: function (e) { if (e.detail === 0) bump(sign); } /* keyboard / assistive tech activation */
      }, h(Icon, { name: sign < 0 ? 'minus' : 'plus', size: 22, weight: 'bold' }));
    }
    var hintId = p.description ? id + '-d' : undefined;
    return h('div', {
      className: cx('jp-numstep', p.layout === 'inline' && 'jp-numstep-inline', p.disabled && 'jp-numstep-disabled', p.className),
      style: p.style
    },
    (p.label || p.description) ? h('div', { className: 'jp-numstep-text' },
      p.label ? h('label', { className: 'jp-numstep-label', htmlFor: id }, p.label) : null,
      p.description ? h('span', { className: 'jp-numstep-desc', id: hintId }, p.description) : null) : null,
    h('div', { className: 'jp-numstep-group' },
      btn(-1),
      h('div', { className: 'jp-numstep-val' },
        h('input', {
          id: id, className: 'jp-numstep-input', type: 'text', inputMode: dec ? 'decimal' : 'numeric', autoComplete: 'off',
          role: 'spinbutton', 'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': value,
          'aria-valuetext': dgNum(value) + unitText, 'aria-describedby': hintId,
          'aria-label': p.label ? undefined : (p.ariaLabel || 'Giá trị'),
          disabled: p.disabled, value: draft != null ? draft : dgNum(value),
          'data-dir': draft == null && bumpS[0] ? (dir > 0 ? 'up' : 'down') + (bumpS[0] % 2 ? '-a' : '-b') : undefined,
          style: { width: (Math.max(String(dgNum(max)).length, String(dgNum(min)).length) + 0.6) + 'ch' },
          onKeyDown: onKey,
          onChange: function (e) { draftS[1](e.target.value.replace(/[^0-9.,-]/g, '')); },
          onBlur: endDraft,
          onFocus: function (e) { e.target.select(); }
        }),
        p.unit ? h('span', { className: 'jp-numstep-unit', 'aria-hidden': true }, p.unit) : null),
      btn(1)));
  }


  /* ===== display.js ===== */
  /* ---------- display: ListRow, List, Card, Avatar, AvatarGroup, StatTile, BarChart, LineChart, Accordion, StreakCalendar ---------- */
  /* exports: ListRow, List, Card, Avatar, AvatarGroup, StatTile, BarChart, LineChart, Accordion, StreakCalendar */

  function dspUseId() {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  function dspFmt(v) { return typeof v === 'number' ? v.toLocaleString('vi-VN') : v; }
  function dspRange(n) { var a = []; for (var i = 0; i < n; i++) a.push(i); return a; }
  function dspU(unit) { unit = unit ? String(unit).trim() : ''; return !unit ? '' : (/^[%\/°]/.test(unit) ? unit : ' ' + unit); }
  function dspSr(text) { return h('span', { className: 'jp-d-sr' }, text); }

  /* ----- ListRow ----- */
  function ListRow(p) {
    var interactive = !!(p.href || p.onClick);
    var Tag = p.href ? 'a' : (p.onClick ? 'button' : 'div');
    var lsize = p.dense ? 32 : 40;
    var lead = null;
    if (p.leading) lead = p.leading;
    else if (p.avatar) lead = h(Avatar, Object.assign({ size: lsize, decorative: true }, p.avatar));
    else if (p.sticker) lead = h(Sticker, { name: p.sticker, size: lsize });
    else if (p.icon) lead = h('span', { className: cx('jp-lr-icon', 'jp-tint-' + (p.iconTone || (p.tone === 'danger' ? 'wrong' : 'ai'))) }, h(Icon, { name: p.icon, size: 20 }));
    var meta = p.meta != null ? p.meta : p.value;
    var trailing = p.trailing !== undefined ? p.trailing
      : (interactive ? h('span', { className: 'jp-lr-chev' }, h(Icon, { name: 'forward', size: 18 })) : null);
    var rest = omit(p, ['leading', 'avatar', 'sticker', 'icon', 'iconTone', 'title', 'subtitle', 'meta', 'value', 'trailing', 'tone', 'dense', 'disabled', 'className', 'children', 'href', 'onClick']);
    var attrs = {
      className: cx('jp-lr', interactive && 'jp-lr-int', p.tone === 'danger' && 'jp-lr-danger', p.dense && 'jp-lr-dense', p.disabled && 'jp-lr-disabled', p.className)
    };
    if (Tag === 'a') {
      if (p.disabled) { attrs['aria-disabled'] = true; attrs.role = 'link'; }
      else { attrs.href = p.href; attrs.onClick = p.onClick; }
    } else if (Tag === 'button') {
      attrs.type = 'button'; attrs.disabled = !!p.disabled; attrs.onClick = p.onClick;
    } else if (p.disabled) attrs['aria-disabled'] = true;
    return h(Tag, Object.assign(rest, attrs),
      lead ? h('span', { className: 'jp-lr-lead' }, lead) : null,
      h('span', { className: 'jp-lr-body' },
        h('span', { className: 'jp-lr-title' }, p.title),
        p.subtitle ? h('span', { className: 'jp-lr-sub' }, p.subtitle) : null,
        p.children),
      meta != null ? h('span', { className: 'jp-lr-meta' }, dspFmt(meta)) : null,
      trailing != null ? h('span', { className: 'jp-lr-trail' }, trailing) : null);
  }

  /* ----- List ----- */
  function List(p) {
    var id = dspUseId();
    var kids = React.Children.toArray(p.children).filter(Boolean);
    var rest = omit(p, ['heading', 'action', 'ledge', 'className', 'children']);
    return h('div', Object.assign(rest, { className: cx('jp-list', p.className) }),
      (p.heading || p.action) ? h('div', { className: 'jp-list-head' },
        p.heading ? h('h3', { id: id + '-h', className: 'jp-list-heading' }, p.heading) : h('span'),
        p.action || null) : null,
      h('div', { className: cx('jp-list-card', p.ledge && 'jp-list-ledge'), role: 'list', 'aria-labelledby': p.heading ? id + '-h' : undefined },
        kids.map(function (k, i) { return h('div', { key: k.key || i, role: 'listitem', className: 'jp-list-item' }, k); })));
  }

  /* ----- Card ----- */
  function Card(p) {
    var variant = p.variant || 'raised';
    var Tag = p.href ? 'a' : (p.onClick ? 'button' : 'div');
    var interactive = !!(p.href || p.onClick || p.interactive);
    var blk = Tag === 'button' ? 'span' : 'div';
    var ledge = p.ledge != null ? p.ledge : (variant === 'raised' || variant === 'brand' || interactive);
    var rest = omit(p, ['variant', 'padding', 'interactive', 'ledge', 'title', 'subtitle', 'action', 'titleAs', 'className', 'children']);
    var head = (p.title || p.subtitle || p.action) ? h(blk, { className: 'jp-card-head' },
      h(blk, { className: 'jp-card-titles' },
        p.title ? h(Tag === 'button' ? 'span' : (p.titleAs || 'h3'), { className: 'jp-card-title' }, p.title) : null,
        p.subtitle ? h(Tag === 'button' ? 'span' : 'p', { className: 'jp-card-sub' }, p.subtitle) : null),
      p.action ? h(blk, { className: 'jp-card-action' }, p.action) : null) : null;
    return h(Tag, Object.assign(Tag === 'button' ? { type: 'button' } : {}, rest, {
      className: cx('jp-card', 'jp-card-' + variant, 'jp-card-pad-' + (p.padding || 'md'), ledge && 'jp-card-ledge', interactive && 'jp-card-int', p.className)
    }), head, p.children);
  }

  /* ----- Avatar ----- */
  var DSP_TIER_ORDER = ['me', 'ha', 'hana', 'kumo', 'sora', 'hoshi', 'tsuki', 'fuji'];
  var DSP_TIER_FILL = { me: '#9be37a', ha: '#5fd3b8', hana: '#ffb3c7', kumo: '#bfe3ff', sora: '#4db3ff', hoshi: '#ffc933', tsuki: '#b9a7ff', fuji: '#2253d6' };
  var DSP_AV_TINTS = ['brand', 'ai', 'yuzu', 'correct'];
  function dspInitials(name) {
    var w = String(name || '').normalize('NFC').trim().split(/\s+/).filter(Boolean);
    if (!w.length) return '';
    /* tên Việt: họ đứng đầu, tên đứng cuối → lấy hai chữ cuối ("Nguyễn Minh Anh" → "MA") */
    return (w.length === 1 ? w : w.slice(-2)).map(function (x) { return Array.from(x)[0]; }).join('').toLocaleUpperCase('vi');
  }
  function dspTier(t) {
    if (t == null || t === false) return null;
    if (typeof t === 'number') return DSP_TIER_ORDER[Math.max(1, Math.min(8, t)) - 1];
    t = String(t).toLowerCase();
    return DSP_TIER_FILL[t] ? t : null;
  }
  function Avatar(p) {
    var failed = React.useState(false);
    var size = Math.max(24, Math.min(96, p.size || 40));
    var name = p.name || '';
    var hash = 2166136261, nn = name.normalize('NFC');
    for (var i = 0; i < nn.length; i++) { hash ^= nn.charCodeAt(i); hash = Math.imul(hash, 16777619) >>> 0; }
    var tint = p.color || DSP_AV_TINTS[(hash >>> 3) % 4];
    var tier = dspTier(p.tier);
    var ring = tier ? Math.max(2, Math.round(size * 0.07)) : 0;
    var showImg = p.src && !failed[0];
    var label = p.alt || [name, tier ? 'hạng ' + tier.charAt(0).toUpperCase() + tier.slice(1) : '',
      p.status === 'online' ? 'đang trực tuyến' : p.status === 'offline' ? 'ngoại tuyến' : ''].filter(Boolean).join(', ');
    var a11y = p.decorative || !label ? { 'aria-hidden': true } : { role: 'img', 'aria-label': label };
    var dot = Math.max(8, Math.round(size * 0.26));
    return h('span', Object.assign({
      className: cx('jp-av', tier && 'jp-av-tier', p.className),
      style: Object.assign({ width: size, height: size, padding: ring, background: tier ? DSP_TIER_FILL[tier] : undefined }, p.style),
      title: p.title
    }, a11y),
      h('span', { className: cx('jp-av-face', 'jp-tint-' + tint, tier && 'jp-av-gap'), style: { fontSize: Math.round(size * (tier ? 0.36 : 0.4)) } },
        showImg ? h('img', { src: p.src, alt: '', onError: function () { failed[1](true); } }) : dspInitials(name)),
      p.status ? h('span', { className: cx('jp-av-dot', 'jp-av-' + p.status), style: { width: dot, height: dot, right: Math.max(0, Math.round(size * 0.146 - dot / 2)), bottom: Math.max(0, Math.round(size * 0.146 - dot / 2)) } }) : null);
  }
  function AvatarGroup(p) {
    var list = p.avatars || [];
    var max = p.max || 4;
    var size = p.size || 32;
    var shown = list.length > max ? list.slice(0, max - 1) : list;
    var more = list.length - shown.length;
    var names = list.map(function (a) { return a.name; }).filter(Boolean);
    return h('span', {
      className: cx('jp-avg', p.className), role: 'img', style: { paddingLeft: Math.round(size * 0.16) },
      'aria-label': p.label || (names.slice(0, 3).join(', ') + (list.length > 3 ? ' và ' + (list.length - 3) + ' người khác' : ''))
    },
      shown.map(function (a, i) {
        return h(Avatar, Object.assign({ key: a.key || a.name || i, size: size }, a, { decorative: true, className: 'jp-avg-item', style: { marginLeft: -Math.round(size * 0.16) } }));
      }),
      more > 0 ? h('span', { className: 'jp-avg-item jp-avg-more', style: { width: size, height: size, marginLeft: -Math.round(size * 0.16), fontSize: Math.round(size * 0.36) }, 'aria-hidden': true }, '+' + more) : null);
  }

  /* ----- StatTile ----- */
  function dspDelta(d) {
    if (d == null || d === '') return null;
    var num = typeof d === 'number' ? d : parseFloat(String(d).replace('−', '-').replace(',', '.').replace(/[^0-9.+\-]/g, ''));
    var dir = num > 0 ? 'up' : num < 0 ? 'down' : 'flat';
    var text = typeof d === 'number' ? (d > 0 ? '+' : d < 0 ? '−' : '') + Math.abs(d).toLocaleString('vi-VN') + '%' : String(d);
    return { dir: dir, text: text, abs: text.replace(/^[+\-−]\s*/, '') };
  }
  function StatTile(p) {
    var tone = p.tone || 'default';
    var Tag = p.href ? 'a' : (p.onClick ? 'button' : 'div');
    var d = dspDelta(p.delta);
    var good = d && d.dir !== 'flat' && (d.dir === (p.deltaGood || 'up'));
    var lead = p.sticker ? h(Sticker, { name: p.sticker, size: 40 }) : p.icon ? h('span', { className: 'jp-stat-icon' }, h(Icon, { name: p.icon, size: 22, variant: 'duo' })) : null;
    var rest = omit(p, ['label', 'value', 'unit', 'delta', 'deltaLabel', 'deltaGood', 'icon', 'sticker', 'tone', 'loading', 'className', 'children']);
    return h(Tag, Object.assign(Tag === 'button' ? { type: 'button' } : {}, rest, {
      className: cx('jp-stat', 'jp-stat-' + tone, Tag !== 'div' && 'jp-stat-int', p.className), 'aria-busy': p.loading || undefined
    }),
      h('span', { className: 'jp-stat-top' },
        h('span', { className: 'jp-stat-label' }, p.label),
        lead),
      p.loading ? h('span', { className: 'jp-stat-skel' }, h(Skeleton, { width: '60%', height: 32, radius: 10 }), h(Skeleton, { width: '40%', height: 20, radius: 9999 }), dspSr('Đang tải'))
        : h('span', { className: 'jp-stat-main' },
          h('span', { className: 'jp-stat-value' }, dspFmt(p.value), p.unit ? h('span', { className: cx('jp-stat-unit', /^[\/%]/.test(String(p.unit)) && 'jp-stat-unit-tight') }, p.unit) : null),
          d ? h('span', { className: 'jp-stat-deltarow' },
            h('span', { className: cx('jp-stat-delta', d.dir === 'flat' ? 'jp-stat-flat' : good ? 'jp-stat-good' : 'jp-stat-bad'), 'aria-hidden': true },
              h(Icon, { name: d.dir === 'up' ? 'arrow-up' : d.dir === 'down' ? 'arrow-down' : 'minus', size: 14, weight: 'bold' }), d.text),
            p.deltaLabel ? h('span', { className: 'jp-stat-dlabel', 'aria-hidden': true }, p.deltaLabel) : null,
            dspSr((d.dir === 'up' ? 'tăng ' : d.dir === 'down' ? 'giảm ' : 'không đổi ') + (d.dir === 'flat' ? '' : d.abs) + (p.deltaLabel ? ' ' + p.deltaLabel : ''))) : null),
      p.children);
  }

  /* ----- chart helpers ----- */
  var DSP_CHART = ['brand', 'ai', 'yuzu', 'level-n4', 'level-n2', 'level-n1'].map(function (f, i) { return 'var(--chart-' + (i + 1) + ', var(--' + f + '))'; });
  function dspNice(v) {
    if (!(v > 0)) return 1;
    var pw = Math.pow(10, Math.floor(Math.log10(v)));
    var m = [1, 2, 2.5, 5, 10];
    for (var i = 0; i < m.length; i++) if (m[i] * pw >= v) return m[i] * pw;
    return 10 * pw;
  }
  function dspScale(rawMax, max) {
    if (max) {
      var divs = [4, 5, 6, 3];
      for (var i = 0; i < divs.length; i++) {
        var st = max / divs[i], pw = Math.pow(10, Math.floor(Math.log10(st))), m = Math.round(st / pw * 1000) / 1000;
        if ([1, 2, 2.5, 3, 5].indexOf(m) >= 0) return { top: max, step: st };
      }
      return { top: max, step: max / 4 };
    }
    var step = dspNice((rawMax || 1) / 4);
    return { top: step * Math.max(1, Math.ceil((rawMax || 1) / step - 1e-9)), step: step };
  }
  function dspTicks(sc) { var t = []; for (var v = 0; v <= sc.top + 1e-9; v += sc.step) t.push(Math.round(v * 1000) / 1000); return t; }
  function dspData(p) {
    if (p.series) {
      var n = Math.max.apply(null, p.series.map(function (s) { return s.data.length; }).concat([0]));
      return { labels: p.labels || dspRange(n).map(function (i) { return String(i + 1); }), series: p.series };
    }
    var d = p.data || [];
    return { labels: d.map(function (x) { return x.label; }), series: [{ name: p.name || 'Giá trị', data: d.map(function (x) { return x.value; }) }] };
  }
  function dspLegend(series, colors, line) {
    if (series.length < 2) return null;
    return h('div', { className: 'jp-chart-legend', 'aria-hidden': true }, series.map(function (s, i) {
      return h('span', { key: i, className: 'jp-chart-key' }, h('i', { className: line ? 'jp-key-line' : 'jp-key-box', style: { background: s.color || colors[i % colors.length] } }), s.name);
    }));
  }
  function dspTable(caption, labels, series, unit) {
    return h('table', { className: 'jp-d-sr' },
      h('caption', null, caption),
      h('thead', null, h('tr', null, h('th', { scope: 'col' }, 'Mục'), series.map(function (s, i) { return h('th', { key: i, scope: 'col' }, s.name + (unit ? ' (' + String(unit).trim() + ')' : '')); }))),
      h('tbody', null, labels.map(function (l, r) {
        return h('tr', { key: r }, h('th', { scope: 'row' }, l), series.map(function (s, i) { return h('td', { key: i }, s.data[r] == null ? '—' : dspFmt(s.data[r])); }));
      })));
  }
  function dspSummary(kind, title, labels, series, unit) {
    var u = dspU(unit);
    var parts = series.map(function (s) {
      var hi = -1, lo = -1;
      s.data.forEach(function (v, i) { if (v == null) return; if (hi < 0 || v > s.data[hi]) hi = i; if (lo < 0 || v < s.data[lo]) lo = i; });
      if (hi < 0) return s.name + ': chưa có dữ liệu';
      return (series.length > 1 ? s.name + ': ' : '') + 'Cao nhất ' + labels[hi] + ' ' + dspFmt(s.data[hi]) + u + ', thấp nhất ' + labels[lo] + ' ' + dspFmt(s.data[lo]) + u;
    });
    return kind + (title ? ' ' + title : '') + ', ' + labels.length + ' mục. ' + parts.join('. ') + '.';
  }

  /* ----- BarChart ----- */
  function BarChart(p) {
    var D = dspData(p);
    var colors = p.colors || DSP_CHART;
    var hov = React.useState(null);
    var multi = D.series.length > 1;
    var showValues = p.showValues != null ? p.showValues : !multi;
    var all = [];
    D.series.forEach(function (s) { s.data.forEach(function (v) { if (v != null) all.push(v); }); });
    var sc = dspScale(Math.max.apply(null, all.concat([0])), p.max);
    var unit = p.unit || '';
    var fmt = p.formatValue || function (v) { return dspFmt(v) + (p.hideUnit ? '' : dspU(unit)); };
    var pct = function (v) { return Math.max(0, Math.min(100, (v || 0) / sc.top * 100)); };
    var color = function (si) { return D.series[si].color || colors[si % colors.length]; };
    var hl = p.highlight;
    var aria = p.summary || dspSummary(p.horizontal ? 'Biểu đồ thanh' : 'Biểu đồ cột', p.title || p.label, D.labels, D.series, unit);
    var tip = function (i) {
      return h('span', { className: 'jp-chart-tip' }, h('strong', null, D.labels[i]),
        D.series.map(function (s, si) { return h('span', { key: si, className: 'jp-chart-tiprow' }, multi ? h('i', { style: { background: color(si) } }) : null, (multi ? s.name + ': ' : '') + (s.data[i] == null ? '—' : fmt(s.data[i]))); }));
    };
    var plot;
    if (p.horizontal) {
      plot = h('div', { className: 'jp-bch', role: 'img', 'aria-label': aria, onMouseLeave: function () { hov[1](null); } },
        D.labels.map(function (l, i) {
          return h('div', { key: i, className: cx('jp-bch-row', hl != null && hl !== i && 'jp-bc-dim', hl === i && 'jp-bc-hl'), onMouseEnter: function () { hov[1](i); } },
            h('span', { className: 'jp-bch-label', style: { width: p.labelWidth || '28%' } }, l),
            h('span', { className: 'jp-bch-track' }, D.series.map(function (s, si) {
              return h('span', { key: si, className: 'jp-bch-line' },
                h('span', { className: 'jp-bch-bar', style: { width: 'calc((100% - 56px) * ' + (pct(s.data[i]) / 100) + ')', minWidth: s.data[i] ? 4 : 0, height: multi ? 12 : 20, background: color(si), animationDelay: (i * 50) + 'ms' } }),
                showValues ? h('span', { className: 'jp-bch-val' }, s.data[i] == null ? '—' : fmt(s.data[i])) : null);
            })),
            hov[0] === i && (multi || !showValues) ? tip(i) : null);
        }));
    } else {
      var H = p.height || 200;
      plot = h('div', { className: 'jp-bc', role: 'img', 'aria-label': aria, style: { height: H }, onMouseLeave: function () { hov[1](null); } },
        h('div', { className: 'jp-bc-grid' }, dspTicks(sc).map(function (t) {
          return h('span', { key: t, className: 'jp-bc-tick', style: { bottom: (t / sc.top * 100) + '%' } }, h('em', null, dspFmt(t)));
        })),
        h('div', { className: 'jp-bc-plot' }, D.labels.map(function (l, i) {
          return h('div', { key: i, className: cx('jp-bc-col', hov[0] === i && 'jp-bc-hover', hl != null && hl !== i && 'jp-bc-dim', hl === i && 'jp-bc-hl'), onMouseEnter: function () { hov[1](i); } },
            h('div', { className: 'jp-bc-bars' }, D.series.map(function (s, si) {
              var v = s.data[i], pc = pct(v);
              return h('div', { key: si, className: 'jp-bc-slot' },
                h('div', { className: 'jp-bc-bar', style: { height: pc + '%', minHeight: v ? 4 : 0, background: color(si), animationDelay: (i * 40) + 'ms' } }),
                showValues && v != null ? h('span', { className: 'jp-bc-val', style: { bottom: 'calc(' + pc + '% + 4px)' } }, fmt(v)) : null);
            })),
            h('span', { className: 'jp-bc-label' }, l),
            hov[0] === i && (multi || !showValues) ? tip(i) : null);
        })));
    }
    return h('div', { className: cx('jp-chart', p.className) },
      (p.title || multi) ? h('div', { className: 'jp-chart-head' }, p.title ? h('p', { className: 'jp-chart-title' }, p.title) : null, dspLegend(D.series, colors, false)) : null,
      plot,
      dspTable(p.title || p.label || 'Dữ liệu biểu đồ', D.labels, D.series, unit));
  }

  /* ----- LineChart ----- */
  function dspUseWidth(def) {
    var ref = React.useRef(null);
    var s = React.useState(def);
    React.useLayoutEffect(function () {
      var el = ref.current;
      if (!el) return undefined;
      function upd() { var w = el.clientWidth; if (w) s[1](w); }
      upd();
      if (typeof ResizeObserver === 'undefined') return undefined;
      var ro = new ResizeObserver(upd);
      ro.observe(el);
      return function () { ro.disconnect(); };
    }, []);
    return [ref, s[0]];
  }
  function LineChart(p) {
    var wr = dspUseWidth(480), W = wr[1];
    var H = p.height || 200;
    var D = dspData(p);
    var colors = p.colors || DSP_CHART;
    var hov = React.useState(null);
    var n = Math.max(D.labels.length, 1);
    var target = p.target == null ? null : (typeof p.target === 'number' ? { value: p.target } : p.target);
    var all = [];
    D.series.forEach(function (s) { s.data.forEach(function (v) { if (v != null) all.push(v); }); });
    if (target) all.push(target.value);
    var sc = dspScale(Math.max.apply(null, all.concat([0])), p.max);
    var unit = p.unit || '';
    var fmt = p.formatValue || function (v) { return dspFmt(v) + dspU(unit); };
    var pad = { l: 36, r: 14, t: 14, b: 28 };
    var iw = Math.max(10, W - pad.l - pad.r), ih = H - pad.t - pad.b;
    var x = function (i) { return pad.l + (n === 1 ? iw / 2 : i * iw / (n - 1)); };
    var y = function (v) { return pad.t + ih - (v / sc.top) * ih; };
    var showDots = p.dots != null ? p.dots : n <= 16;
    var every = Math.max(1, Math.ceil(n / Math.max(1, Math.floor(iw / 44))));
    var color = function (si) { return D.series[si].color || colors[si % colors.length]; };
    function paths(s) {
      var line = '', segs = [], cur = [];
      s.data.forEach(function (v, i) {
        if (v == null) { if (cur.length) segs.push(cur); cur = []; return; }
        cur.push([x(i), y(v)]);
      });
      if (cur.length) segs.push(cur);
      var area = '';
      segs.forEach(function (sg) {
        line += sg.map(function (pt, k) { return (k ? 'L' : 'M') + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); }).join(' ') + ' ';
        area += 'M' + sg[0][0].toFixed(1) + ' ' + y(0).toFixed(1) + ' ' + sg.map(function (pt) { return 'L' + pt[0].toFixed(1) + ' ' + pt[1].toFixed(1); }).join(' ') + ' L' + sg[sg.length - 1][0].toFixed(1) + ' ' + y(0).toFixed(1) + ' Z ';
      });
      return { line: line, area: area };
    }
    function move(e) {
      var r = e.currentTarget.getBoundingClientRect();
      var i = n === 1 ? 0 : Math.round((e.clientX - r.left - pad.l) / (iw / (n - 1)));
      hov[1](Math.max(0, Math.min(n - 1, i)));
    }
    var aria = p.summary || (dspSummary('Biểu đồ đường', p.title || p.label, D.labels, D.series, unit) +
      (target ? ' ' + (target.label || 'Mức đạt') + ': ' + dspFmt(target.value) + dspU(unit) + '.' : ''));
    var hi = hov[0];
    var tipLeft = hi == null ? 0 : x(hi);
    return h('div', { className: cx('jp-chart', p.className) },
      (p.title || D.series.length > 1) ? h('div', { className: 'jp-chart-head' }, p.title ? h('p', { className: 'jp-chart-title' }, p.title) : null, dspLegend(D.series, colors, true)) : null,
      h('div', { ref: wr[0], className: 'jp-lc', role: 'img', 'aria-label': aria, style: { height: H } },
        h('svg', { width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, onMouseMove: move, onMouseLeave: function () { hov[1](null); }, 'aria-hidden': true, focusable: 'false' },
          dspTicks(sc).map(function (t) {
            return h('g', { key: 'g' + t },
              h('line', { className: 'jp-lc-grid', x1: pad.l, x2: W - pad.r, y1: y(t), y2: y(t) }),
              h('text', { className: 'jp-lc-axis', x: pad.l - 8, y: y(t) + 4, textAnchor: 'end' }, dspFmt(t)));
          }),
          D.labels.map(function (l, i) {
            return (i % every === 0 || i === n - 1) && !(i === n - 1 && i % every !== 0 && (n - 1) % every < every / 2)
              ? h('text', { key: 'x' + i, className: cx('jp-lc-axis', hi === i && 'jp-lc-axis-on'), x: x(i), y: H - 8, textAnchor: n === 1 ? 'middle' : i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle' }, l) : null;
          }),
          target ? h('g', { className: 'jp-lc-target' },
            h('line', { x1: pad.l, x2: W - pad.r, y1: y(target.value), y2: y(target.value) }),
            h('text', { x: target.align === 'end' ? W - pad.r : pad.l + 6, y: y(target.value) - 6, textAnchor: target.align === 'end' ? 'end' : 'start' }, (target.label || 'Mức đạt') + ' ' + dspFmt(target.value))) : null,
          hi != null ? h('line', { className: 'jp-lc-cross', x1: x(hi), x2: x(hi), y1: pad.t, y2: pad.t + ih }) : null,
          D.series.map(function (s, si) {
            var pt = paths(s);
            return h('g', { key: 's' + si, style: { color: color(si) } },
              p.area ? h('path', { className: 'jp-lc-area', d: pt.area }) : null,
              h('path', { className: 'jp-lc-line', d: pt.line, pathLength: 1, style: { animationDelay: (si * 120) + 'ms' } }),
              showDots || hi != null ? s.data.map(function (v, i) {
                if (v == null || (!showDots && i !== hi)) return null;
                return h('circle', { key: i, className: cx('jp-lc-dot', hi === i && 'jp-lc-dot-on'), cx: x(i), cy: y(v), r: hi === i ? 6 : 4, style: { animationDelay: (300 + i * 30) + 'ms' } });
              }) : null);
          })),
        hi != null ? h('span', { className: 'jp-chart-tip jp-lc-tip', style: { left: tipLeft, top: pad.t, transform: tipLeft > W - 140 ? 'translateX(calc(-100% - 10px))' : 'translateX(10px)' } },
          h('strong', null, D.labels[hi]),
          D.series.map(function (s, si) { return h('span', { key: si, className: 'jp-chart-tiprow' }, h('i', { style: { background: color(si) } }), (D.series.length > 1 ? s.name + ': ' : '') + (s.data[hi] == null ? '—' : fmt(s.data[hi]))); })) : null),
      dspTable(p.title || p.label || 'Dữ liệu biểu đồ', D.labels, D.series, unit));
  }

  /* ----- Accordion ----- */
  function Accordion(p) {
    var base = dspUseId();
    var ref = React.useRef(null);
    var ctrl = p.open !== undefined;
    var st = React.useState(function () { return p.defaultOpen == null ? [] : [].concat(p.defaultOpen); });
    var open = ctrl ? [].concat(p.open || []) : st[0];
    var items = p.items || [];
    var Hn = 'h' + (p.headingLevel || 3);
    function toggle(id) {
      var isOpen = open.indexOf(id) >= 0;
      var next = isOpen ? open.filter(function (x) { return x !== id; }) : (p.multiple ? open.concat([id]) : [id]);
      if (!ctrl) st[1](next);
      if (p.onChange) p.onChange(next);
    }
    function onKey(e) {
      var keys = ['ArrowDown', 'ArrowUp', 'Home', 'End'];
      if (keys.indexOf(e.key) < 0 || !ref.current) return;
      var btns = Array.prototype.slice.call(ref.current.querySelectorAll('.jp-acc-btn:not(:disabled)'));
      var i = btns.indexOf(document.activeElement);
      if (i < 0) return;
      e.preventDefault();
      var j = e.key === 'Home' ? 0 : e.key === 'End' ? btns.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + btns.length) % btns.length;
      btns[j].focus();
    }
    return h('div', { ref: ref, className: cx('jp-acc', 'jp-acc-' + (p.variant || 'card'), p.className), onKeyDown: onKey },
      items.map(function (it, idx) {
        var id = it.id != null ? it.id : idx;
        var isOpen = open.indexOf(id) >= 0;
        var hid = base + '-h' + idx, pid = base + '-p' + idx;
        return h('div', { key: id, className: cx('jp-acc-item', isOpen && 'jp-acc-open') },
          h(Hn, { className: 'jp-acc-h' },
            h('button', { type: 'button', id: hid, className: 'jp-acc-btn', 'aria-expanded': isOpen, 'aria-controls': pid, disabled: it.disabled, onClick: function () { toggle(id); } },
              it.icon ? h('span', { className: 'jp-lr-icon jp-tint-ai' }, h(Icon, { name: it.icon, size: 20 })) : null,
              h('span', { className: 'jp-acc-titles' }, h('span', { className: 'jp-acc-title' }, it.title), it.subtitle ? h('span', { className: 'jp-acc-sub' }, it.subtitle) : null),
              h(Icon, { name: 'chevron-down', size: 20, className: 'jp-acc-chev' }))),
          h('div', { id: pid, role: 'region', 'aria-labelledby': hid, className: 'jp-acc-panel', 'aria-hidden': !isOpen },
            h('div', { className: 'jp-acc-clip' }, h('div', { className: 'jp-acc-content' }, it.content))));
      }));
  }

  /* ----- StreakCalendar ----- */
  var DSP_WD = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  var DSP_WD_FULL = ['Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7', 'Chủ nhật'];
  function StreakCalendar(p) {
    var now = new Date();
    var year = p.year != null ? p.year : now.getFullYear();
    var month = p.month != null ? p.month : now.getMonth();
    var days = new Date(year, month + 1, 0).getDate();
    var first = (new Date(year, month, 1).getDay() + 6) % 7;
    var today = p.today !== undefined ? p.today : (now.getFullYear() === year && now.getMonth() === month ? now.getDate() : null);
    var values = p.values || null;
    var set = function (arr) { var o = {}; (arr || []).forEach(function (d) { o[d] = true; }); return o; };
    var studied = set(p.studiedDays), freeze = set(p.freezeDays);
    var th = p.thresholds || [1, 15, 30, 45];
    var heat = !!values;
    function level(d) {
      var m = values ? values[d] : null;
      if (m > 0) { for (var i = th.length - 1; i >= 0; i--) if (m >= th[i]) return i + 1; return 1; }
      return studied[d] ? (heat ? 1 : 3) : 0;
    }
    var monthLabel = p.title || ('Tháng ' + (month + 1) + ', ' + year);
    var cells = dspRange(first).map(function () { return 0; }).concat(dspRange(days).map(function (i) { return i + 1; }));
    while (cells.length % 7) cells.push(0);
    var weeks = dspRange(cells.length / 7).map(function (w) { return cells.slice(w * 7, w * 7 + 7); });
    function cell(d, c) {
      if (!d) return h('td', { key: c });
      var lv = level(d), fz = freeze[d], isToday = d === today;
      var status = fz ? 'dùng khiên giữ chuỗi'
        : lv > 0 ? 'đã học' + (values && values[d] ? ' ' + values[d] + ' phút' : '')
          : (today != null && d > today ? 'chưa tới' : 'chưa học');
      var label = DSP_WD_FULL[c] + ', ' + d + '/' + (month + 1) + ': ' + status + (isToday ? ' (hôm nay)' : '');
      return h('td', { key: c, 'aria-current': isToday ? 'date' : undefined },
        h('span', { className: cx('jp-sc-day', fz ? 'jp-sc-freeze' : (!heat && lv ? 'jp-sc-done' : 'jp-sc-l' + lv), isToday && 'jp-sc-today', today != null && d > today && 'jp-sc-future'), title: label, 'aria-hidden': true },
          fz ? h(Icon, { name: 'shield', size: 18, variant: 'duo' }) : d),
        dspSr(label));
    }
    var nav = function (dir) {
      var fn = dir < 0 ? p.onPrev : p.onNext;
      return fn ? h('button', { type: 'button', className: 'jp-sc-nav', onClick: fn, 'aria-label': dir < 0 ? 'Tháng trước' : 'Tháng sau' }, h(Icon, { name: dir < 0 ? 'back' : 'forward', size: 20 })) : null;
    };
    var anyFreeze = (p.freezeDays || []).length > 0;
    var showLegend = p.legend !== false;
    return h('div', { className: cx('jp-sc', p.className) },
      h('div', { className: 'jp-sc-head' },
        p.streak != null ? h('div', { className: 'jp-sc-streak' },
          h('span', { className: 'jp-sc-fire' }, h(Icon, { name: 'fire', size: 26, variant: 'duo', className: p.celebrate ? 'jp-anim-bounce' : undefined })),
          h('span', null, h('strong', { className: 'jp-sc-count' }, p.streak + ' ngày'), h('span', { className: 'jp-sc-cap' }, p.streakLabel || 'Chuỗi học liên tiếp'))) : null,
        h('div', { className: 'jp-sc-month' }, nav(-1), h('span', { 'aria-live': p.onPrev || p.onNext ? 'polite' : undefined }, monthLabel), nav(1))),
      h('table', { className: 'jp-sc-grid' },
        h('caption', { className: 'jp-d-sr' }, 'Lịch học ' + monthLabel.toLowerCase()),
        h('thead', null, h('tr', null, DSP_WD.map(function (w, i) { return h('th', { key: w, scope: 'col', abbr: DSP_WD_FULL[i] }, w); }))),
        h('tbody', null, weeks.map(function (wk, wi) { return h('tr', { key: wi }, wk.map(cell)); }))),
      showLegend ? h('div', { className: 'jp-sc-legend', 'aria-hidden': true },
        heat ? h('span', { className: 'jp-sc-key' }, 'Ít', [0, 1, 2, 3, 4].map(function (l) { return h('i', { key: l, className: 'jp-sc-sw jp-sc-l' + l }); }), 'Nhiều')
          : h('span', { className: 'jp-sc-key' }, h('i', { className: 'jp-sc-sw jp-sc-done' }), 'Đã học'),
        anyFreeze || p.legendFreeze ? h('span', { className: 'jp-sc-key' }, h('i', { className: 'jp-sc-sw jp-sc-freeze' }, h(Icon, { name: 'shield', size: 12 })), 'Khiên giữ chuỗi') : null) : null);
  }


  /* ===== engage.js ===== */
  /* ---------- engage: QuestCard, ChestReveal, StreakProtect, LeaderboardRow ---------- */
  /* exports: QuestCard, ChestReveal, StreakProtect, LeaderboardRow */

  /* helpers (prefixed eg* so they never collide with other groups in the shared IIFE scope) */
  var EG_INK = '#1d1b26';
  function egNum(n) { return String(Math.round(Number(n) || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function egLeft(t) {
    if (t == null || t === false || t === '') return null;
    if (typeof t !== 'number') return String(t);
    var s = Math.max(0, Math.floor(t));
    if (s >= 86400) return 'còn ' + Math.floor(s / 86400) + ' ngày';
    if (s >= 3600) return 'còn ' + Math.floor(s / 3600) + ' giờ';
    if (s >= 60) return 'còn ' + Math.floor(s / 60) + ' phút';
    return s > 0 ? 'còn dưới 1 phút' : 'Đã hết giờ';
  }
  /* controlled when p[key] is given, otherwise internal state seeded from p[defKey] */
  function egCtl(p, key, defKey, fallback) {
    var st = React.useState(p[defKey] != null ? p[defKey] : fallback);
    var ctrl = p[key] != null;
    return [ctrl ? p[key] : st[0], function (v) { if (!ctrl) st[1](v); }];
  }
  function egSvg(cls, vb, size, html, label) {
    var a11y = label ? { role: 'img', 'aria-label': label } : { 'aria-hidden': true, focusable: 'false' };
    return h('svg', Object.assign({ className: cls, viewBox: vb, width: size, height: size, dangerouslySetInnerHTML: { __html: html } }, a11y));
  }
  var EG_ST = ' stroke="' + EG_INK + '" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"';
  var EG_FACE = function (x1, x2, y, s) {
    s = s || 1;
    return '<ellipse cx="' + x1 + '" cy="' + y + '" rx="' + 1.1 * s + '" ry="' + 1.45 * s + '" fill="' + EG_INK + '"/>' +
      '<ellipse cx="' + x2 + '" cy="' + y + '" rx="' + 1.1 * s + '" ry="' + 1.45 * s + '" fill="' + EG_INK + '"/>' +
      '<ellipse cx="' + (x1 - 2.4 * s) + '" cy="' + (y + 2.2 * s) + '" rx="' + 1.5 * s + '" ry="' + 0.9 * s + '" fill="#ff8fa8" opacity="0.75"/>' +
      '<ellipse cx="' + (x2 + 2.4 * s) + '" cy="' + (y + 2.2 * s) + '" rx="' + 1.5 * s + '" ry="' + 0.9 * s + '" fill="#ff8fa8" opacity="0.75"/>' +
      '<path d="M' + ((x1 + x2) / 2 - 1.4 * s) + ' ' + (y + 1.9 * s) + ' Q' + (x1 + x2) / 2 + ' ' + (y + 3.3 * s) + ' ' + ((x1 + x2) / 2 + 1.4 * s) + ' ' + (y + 1.9 * s) + '" fill="none" stroke="' + EG_INK + '" stroke-width="' + 1.15 * s + '" stroke-linecap="round"/>';
  };
  /* Kumo cloud outline (24-grid path), re-used inside shield + as the box knot */
  var EG_CLOUD = 'M7 18.5 A4 4 0 0 1 6.6 10.5 A5.5 5.5 0 0 1 17.2 8.9 A4.3 4.3 0 0 1 17.5 18.5 Z';
  /* Khiên chuỗi — sky shield holding a little Kumo (48 grid) */
  var EG_SHIELD = '<path d="M24 4 L40 10.5 V22 C40 32 33.5 39.5 24 43 C14.5 39.5 8 32 8 22 V10.5 Z" fill="#4db3ff"' + EG_ST + '/>' +
    '<path d="M13.2 13.4 V20.5" stroke="#ffffff" stroke-width="2.4" stroke-linecap="round" opacity="0.7"/>' +
    '<g transform="translate(9.4 10.6) scale(1.18)"><path d="' + EG_CLOUD + '" fill="#ffffff" stroke="' + EG_INK + '" stroke-width="2.2" stroke-linejoin="round"/></g>' +
    EG_FACE(21.2, 27.2, 26.6, 0.85);
  /* Kintsugi flame — a streak flame mended with a gold seam (48 grid) */
  var EG_MEND = '<path d="M24 44 C15.5 44 10 38.5 10 30.8 C10 23.6 15 19.6 17.6 14 C18.8 17 20.6 19 22.6 19.8 C22 14 24.6 9 28 5.5 C28.4 12.4 38 17.6 38 30 C38 38.2 32.5 44 24 44 Z" fill="#ff9a4a"' + EG_ST + '/>' +
    '<path d="M24 44 C19.8 44 17.4 41 17.4 37.4 C17.4 33.6 20.6 31.4 22.4 28.2 C25.6 31 30.6 33.6 30.6 38 C30.6 41.4 28 44 24 44 Z" fill="#ffc933"' + EG_ST + '/>' +
    '<path class="jp-sp-seam" d="M27.6 7.5 L25 15 L30 19.6 L25.2 24.8 L28.6 29.6" fill="none" stroke="' + EG_INK + '" stroke-width="4.6" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path class="jp-sp-seam" d="M27.6 7.5 L25 15 L30 19.6 L25.2 24.8 L28.6 29.6" fill="none" stroke="#ffd84d" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
    EG_FACE(20.8, 27.2, 34.5, 0.95);
  /* Hộp Kumo — a two-tier jūbako with a cloud knot (120 grid), lid + body animate separately */
  var EG_BOX_BODY = '<ellipse class="jp-chest-shadow" cx="60" cy="112" rx="38" ry="5" fill="' + EG_INK + '" opacity="0.12"/>' +
    '<rect x="20" y="54" width="80" height="54" rx="12" fill="#4db3ff" stroke="' + EG_INK + '" stroke-width="3.5"/>' +
    '<path d="M21.8 83 H98.2 V96 A10.2 10.2 0 0 1 88 106.2 H32 A10.2 10.2 0 0 1 21.8 96 Z" fill="#a8dcff"/>' +
    '<path d="M31 101 A7 7 0 0 1 45 101 M53 101 A7 7 0 0 1 67 101 M75 101 A7 7 0 0 1 89 101 M42 93 A7 7 0 0 1 56 93 M64 93 A7 7 0 0 1 78 93" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round"/>' +
    '<path d="M20 83 H100" stroke="' + EG_INK + '" stroke-width="3.2"/>' +
    '<rect x="20" y="54" width="80" height="54" rx="12" fill="none" stroke="' + EG_INK + '" stroke-width="3.5"/>' +
    '<path d="M29 62 V73" stroke="#ffffff" stroke-width="3.2" stroke-linecap="round" opacity="0.7"/>' +
    EG_FACE(53, 67, 67.5, 2.1);
  var EG_BOX_LID = '<g transform="translate(40.6 12.4) scale(1.62)"><path d="' + EG_CLOUD + '" fill="#ffffff" stroke="' + EG_INK + '" stroke-width="2.15" stroke-linejoin="round"/></g>' +
    '<rect x="14" y="40" width="92" height="18" rx="9" fill="#ffc933" stroke="' + EG_INK + '" stroke-width="3.5"/>' +
    '<path d="M53 41.8 H67 V56.2 H53 Z" fill="#ff9fb4"/>' +
    '<path d="M53 41 V57 M67 41 V57" stroke="' + EG_INK + '" stroke-width="2.6"/>' +
    '<path d="M22 46 H34" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity="0.7"/>';
  var EG_SPARK = 'M0 -6 L1.5 -1.5 L6 0 L1.5 1.5 L0 6 L-1.5 1.5 L-6 0 L-1.5 -1.5 Z';
  /* line icon of the box for chips (24 grid, currentColor, duo) */
  var EG_BOX_ICON = '<path class="f" d="M5 11.5 H19 V18.5 A2 2 0 0 1 17 20.5 H7 A2 2 0 0 1 5 18.5 Z"></path><path d="M5 11.5 V18.5 A2 2 0 0 0 7 20.5 H17 A2 2 0 0 0 19 18.5 V11.5"></path><rect x="3.5" y="7.6" width="17" height="4" rx="2"></rect><path d="M5 16 H19"></path><path d="M9.3 7.6 A1.9 1.9 0 0 1 9.5 4.3 A2.6 2.6 0 0 1 14.4 4 A2 2 0 0 1 14.8 7.6"></path>';
  function egBoxIcon(size) {
    return h('svg', { className: 'jp-icon jp-icon-duo', viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor', strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false', dangerouslySetInnerHTML: { __html: EG_BOX_ICON } });
  }
  var EG_TONES = { ai: 1, brand: 1, yuzu: 1, correct: 1, n5: 1, n4: 1, n3: 1, n2: 1, n1: 1 };

  /* ===================== QuestCard ===================== */
  function QuestCard(p) {
    var max = Math.max(1, p.max || 1);
    var val = Math.max(0, Math.min(p.value || 0, max));
    var derived = val >= max ? 'completed' : 'progress';
    var st = egCtl(p, 'state', 'defaultState', derived);
    var state = st[0];
    var burst = React.useState(0);
    var reward = p.reward || { type: 'xp', amount: 10 };
    var isChest = reward.type === 'chest';
    var rewardText = isChest ? (reward.label || (reward.amount > 1 ? reward.amount + ' hộp quà' : 'Hộp quà')) : '+' + egNum(reward.amount || 0) + ' XP';
    var tile = p.variant === 'tile';
    var tone = EG_TONES[p.tone] ? p.tone : 'ai';
    var done = state === 'completed' || state === 'claimed';
    if (done) val = max;
    var pct = Math.round(val / max * 100);
    var unit = p.unit ? ' ' + p.unit : '';
    var count = egNum(val) + '/' + egNum(max) + unit;
    var left = state === 'expired' ? 'Đã hết hạn' : (done ? null : egLeft(p.timeLeft));
    var title = p.title || 'Nhiệm vụ';
    function claim(e) {
      if (p.onClaim) p.onClaim(e);
      st[1]('claimed');
      burst[1](function (k) { return k + 1; });
    }
    var stateText = { progress: 'đang làm', completed: 'đã xong, chờ nhận thưởng', claimed: 'đã nhận thưởng', expired: 'đã hết hạn' }[state] || '';
    var headId = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); })[0];

    var iconTile = h('span', { className: 'jp-qc-tile', 'aria-hidden': true },
      typeof p.icon === 'string' || p.icon == null ? h(Icon, { name: p.icon || 'target', size: tile ? 28 : 26, variant: 'duo' }) : p.icon,
      done ? h('span', { className: 'jp-qc-ok' }, h(Icon, { name: 'check', size: 13, weight: 'bold' })) : null);
    var chip = h('span', { className: cx('jp-qc-reward', state === 'claimed' && 'jp-qc-reward-got', state === 'expired' && 'jp-qc-reward-off') },
      isChest ? egBoxIcon(14) : h(Icon, { name: 'bolt', size: 13, weight: 'bold' }),
      state === 'claimed' ? (isChest ? 'Đã nhận hộp' : 'Đã nhận') : rewardText);
    var bar = h('div', {
      className: 'jp-qc-bar', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': val,
      'aria-valuetext': count, 'aria-labelledby': headId
    }, h('span', { className: 'jp-qc-fill', style: { width: pct + '%' } }));
    var meta = h('div', { className: 'jp-qc-meta' },
      tile ? null : chip,
      h('span', { className: 'jp-qc-count' }, count),
      left ? h('span', { className: cx('jp-qc-left', state === 'expired' && 'jp-qc-left-off') }, h(Icon, { name: 'clock', size: 13 }), left) : null);
    var titleEl = p.onClick && !done && state !== 'expired'
      ? h('button', { type: 'button', id: headId, className: 'jp-qc-title jp-qc-link', onClick: p.onClick, 'aria-label': typeof title === 'string' ? title + ', ' + count + ', ' + rewardText + '. Làm tiếp' : undefined }, title)
      : h('span', { id: headId, className: 'jp-qc-title' }, title);

    var burstEl = state === 'claimed' && burst[0] ? h('span', { className: 'jp-qc-burst', key: burst[0] }, h(RewardBurst, isChest ? { children: 'Hộp quà' } : { amount: reward.amount || 0 })) : null;
    var action = null;
    if (state === 'completed') {
      action = h('span', { className: 'jp-qc-claimwrap' },
        h('button', { type: 'button', className: 'jp-qc-claim', onClick: claim, 'aria-label': 'Nhận ' + rewardText + (typeof title === 'string' ? ': ' + title : '') },
          isChest ? egBoxIcon(18) : h(Icon, { name: 'gift', size: 18, weight: 'bold' }), 'Nhận'));
    } else if (state === 'claimed' && !tile) {
      action = h('span', { className: 'jp-qc-got', role: 'img', 'aria-label': 'Đã nhận ' + rewardText },
        burstEl,
        h('svg', { width: 22, height: 22, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 3, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true }, h('path', { d: 'M5 12.5 L10 17.5 L19 7.5' })));
    } else if (state === 'expired') {
      action = h('span', { className: 'jp-qc-end', 'aria-hidden': true }, h(Icon, { name: 'timer', size: 20 }));
    } else if (p.onClick && !tile) {
      action = h('span', { className: 'jp-qc-go', 'aria-hidden': true }, h(Icon, { name: 'forward', size: 22 }));
    }

    var cls = cx('jp-qc', tile ? 'jp-qc-tilecard' : 'jp-qc-row', 'jp-qc-tone-' + tone, 'jp-qc-' + state, p.onClick && !done && state !== 'expired' && 'jp-qc-int', p.className);
    var sr = h('span', { className: 'jp-eg-sr' }, ', ' + stateText);
    if (tile) {
      return h('div', { className: cls, style: p.style },
        h('div', { className: 'jp-qc-top' }, iconTile, chip),
        h('div', { className: 'jp-qc-body' }, titleEl, sr, bar, meta),
        state === 'completed' ? h('div', { className: 'jp-qc-act' }, action) : null,
        burstEl);
    }
    return h('div', { className: cls, style: p.style },
      iconTile,
      h('div', { className: 'jp-qc-body' }, titleEl, sr, meta, bar),
      action);
  }

  /* ===================== ChestReveal ===================== */
  var EG_REWARD_ART = { xp: 'xp', badge: 'medal', star: 'star', gift: 'gift', streak: 'streak', crown: 'crown' };
  function egRewardArt(type, size) {
    if (type === 'freeze' || type === 'shield') return egSvg('jp-eg-art', '-2 -2 52 52', size, EG_SHIELD);
    return h(Sticker, { name: EG_REWARD_ART[type] || 'star', size: size });
  }
  function egRewardLabel(r) {
    if (r.label) return r.label;
    if (r.type === 'xp') return '+' + egNum(r.amount || 0) + ' XP';
    if (r.type === 'freeze' || r.type === 'shield') return 'Khiên chuỗi' + (r.amount > 1 ? ' ×' + r.amount : '');
    if (r.type === 'badge') return 'Huy hiệu mới';
    return 'Phần thưởng';
  }
  var EG_CHEST_SAMPLE = [{ type: 'xp', amount: 50 }, { type: 'freeze', amount: 1 }, { type: 'badge', label: 'Huy hiệu Mây' }];
  function ChestReveal(p) {
    var st = egCtl(p, 'state', 'defaultState', 'closed');
    var phase = st[0];
    var rewards = p.rewards || EG_CHEST_SAMPLE;
    var n = rewards.length;
    var titleId = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); })[0];
    var doneRef = React.useRef(null);
    var opened = phase === 'opening' || phase === 'open';
    React.useEffect(function () {
      if (phase !== 'opening' || !doneRef.current) return;
      var t = setTimeout(function () { try { var b = doneRef.current && doneRef.current.querySelector('button'); if (b) b.focus({ preventScroll: true }); } catch (e) { /* ignore */ } }, 1500);
      return function () { clearTimeout(t); };
    }, [phase]);
    function open() {
      if (opened) return;
      if (p.onOpen) p.onOpen();
      st[1]('opening');
    }
    var xp = rewards.filter(function (r) { return r.type === 'xp'; })[0];
    var gap = n > 3 ? 84 : 100;
    var summary = rewards.map(egRewardLabel).join(', ');
    return h('section', { className: cx('jp-chest', 'jp-chest-' + phase, p.className), style: p.style, 'aria-labelledby': titleId },
      h('div', { className: 'jp-chest-head' },
        h('h3', { id: titleId, className: 'jp-chest-title' }, opened ? (p.openTitle || 'Bạn nhận được') : (p.title || 'Hộp thưởng hằng ngày')),
        h('p', { className: 'jp-chest-sub' }, opened ? (p.openSub || n + ' phần thưởng đã vào túi của bạn') : (p.sub || 'Chạm vào hộp để mở'))),
      h('div', { className: 'jp-chest-stage' },
        opened ? h('span', { className: 'jp-chest-rays', 'aria-hidden': true }) : null,
        h('button', {
          type: 'button', className: 'jp-chest-box', onClick: open, disabled: opened,
          'aria-label': opened ? 'Hộp thưởng đã mở' : 'Mở hộp thưởng'
        },
          h('svg', { className: 'jp-chest-art', viewBox: '0 0 120 120', width: 176, height: 176, 'aria-hidden': true, focusable: 'false' },
            h('g', { className: 'jp-chest-bodyg', dangerouslySetInnerHTML: { __html: EG_BOX_BODY } }),
            h('g', { className: 'jp-chest-lid', dangerouslySetInnerHTML: { __html: EG_BOX_LID } })),
          !opened ? h('span', { className: 'jp-chest-sparks', 'aria-hidden': true },
            [[-82, -40, 1.1], [84, -22, 0.85], [-70, 36, 0.7], [72, 52, 0.6]].map(function (s, i) {
              return h('svg', { key: i, viewBox: '-7 -7 14 14', width: 14 * s[2], height: 14 * s[2], style: { left: 'calc(50% + ' + s[0] + 'px)', top: 'calc(50% + ' + s[1] + 'px)', animationDelay: i * 0.5 + 's' } }, h('path', { d: EG_SPARK }));
            })) : null),
        phase === 'opening' ? h('span', { className: 'jp-chest-burst', 'aria-hidden': true }, h(RewardBurst, xp ? { amount: xp.amount } : { children: 'Mở rồi' })) : null,
        opened ? h('ul', { className: 'jp-chest-items', 'aria-label': 'Phần thưởng' }, rewards.map(function (r, i) {
          var x = (i - (n - 1) / 2) * gap;
          return h('li', { key: i, className: 'jp-chest-item', style: { '--tx': x + 'px', animationDelay: (phase === 'opening' ? 640 + i * 110 : 0) + 'ms' } },
            h('span', { className: cx('jp-chest-itile', 'jp-chest-it-' + (r.type === 'xp' ? 'xp' : r.type === 'freeze' || r.type === 'shield' ? 'sky' : 'ai')) }, egRewardArt(r.type, 44)),
            h('span', { className: 'jp-chest-ilabel' }, egRewardLabel(r)));
        })) : null),
      h('div', { className: 'jp-chest-foot' },
        opened
          ? h('span', { ref: doneRef, className: 'jp-chest-done', style: { animationDelay: phase === 'opening' ? (900 + n * 110) + 'ms' : '0ms' } },
              h(Button, { variant: 'primary', size: 'lg', block: true, onClick: function () { if (p.onDone) p.onDone(rewards); } }, p.doneLabel || 'Nhận thưởng'))
          : h(Button, { variant: 'primary', size: 'lg', block: true, onClick: open }, p.openLabel || 'Mở hộp')),
      h('span', { className: 'jp-eg-sr', role: 'status' }, opened ? 'Bạn nhận được: ' + summary : ''));
  }

  /* ===================== StreakProtect ===================== */
  function StreakProtect(p) {
    var variant = p.variant === 'repair' ? 'repair' : 'shield';
    var max = Math.max(1, p.max || 2);
    var ownedS = egCtl(p, 'owned', 'defaultOwned', 1);
    var owned = Math.max(0, Math.min(ownedS[0], max));
    var stS = egCtl(p, 'status', 'defaultStatus', variant === 'repair' ? 'lost' : 'idle');
    var status = stS[0];
    var days = Math.max(0, p.days || 0);
    var titleId = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); })[0];

    if (variant === 'shield') {
      var on = status === 'equipped';
      var used = status === 'used';
      var title = p.title || 'Khiên chuỗi';
      var sub = used ? 'Khiên đã giữ chuỗi ' + egNum(days) + ' ngày khi bạn lỡ hôm qua.'
        : on ? 'Đang bật · tự dùng nếu bạn lỡ một ngày.'
        : owned ? 'Giữ chuỗi khi bạn lỡ một ngày học.'
        : 'Bạn đã dùng hết khiên. Hoàn thành nhiệm vụ để nhận thêm.';
      var act;
      if (on) act = h('span', { className: 'jp-sp-pill jp-sp-pill-on' }, h(Icon, { name: 'check', size: 14, weight: 'bold' }), 'Đang bảo vệ');
      else if (used) act = h('span', { className: 'jp-sp-pill jp-sp-pill-used' }, h(Icon, { name: 'shield', size: 14 }), 'Đã dùng');
      else if (owned > 0) act = h('button', { type: 'button', className: 'jp-sp-btn', onClick: function () { if (p.onUse) p.onUse(); stS[1]('equipped'); }, 'aria-describedby': titleId }, 'Trang bị');
      else if (p.onGet) act = h('button', { type: 'button', className: 'jp-sp-btn jp-sp-btn-soft', onClick: p.onGet }, p.getLabel || 'Lấy thêm');
      var pips = [];
      for (var i = 0; i < max; i++) pips.push(h('span', { key: i, className: cx('jp-sp-pip', i < owned && 'jp-sp-pip-on') }));
      return h('div', { className: cx('jp-sp', 'jp-sp-shield', on && 'jp-sp-on', used && 'jp-sp-used', !owned && !on && !used && 'jp-sp-empty', p.className), style: p.style, role: 'group', 'aria-labelledby': titleId },
        h('span', { className: 'jp-sp-art' }, on ? h('span', { className: 'jp-sp-halo', 'aria-hidden': true }) : null, egSvg('jp-eg-art jp-sp-shieldart', '-2 -2 52 52', 52, EG_SHIELD)),
        h('div', { className: 'jp-sp-body' },
          h('div', { className: 'jp-sp-titlerow' },
            h('span', { id: titleId, className: 'jp-sp-title' }, title),
            h('span', { className: 'jp-sp-count', role: 'img', 'aria-label': 'Có ' + owned + ' trên ' + max + ' khiên' }, h('span', { className: 'jp-sp-pips', 'aria-hidden': true }, pips), h('span', { 'aria-hidden': true }, owned + '/' + max))),
          h('p', { className: 'jp-sp-sub' }, sub)),
        act ? h('div', { className: 'jp-sp-act' }, act) : null);
    }

    /* repair */
    var left = p.timeLeft;
    var expired = status === 'expired' || left === 0;
    var fixed = status === 'repaired';
    var cost = p.cost;
    var title2 = fixed ? 'Đã khôi phục chuỗi ' + egNum(days) + ' ngày' : expired ? 'Chuỗi ' + egNum(days) + ' ngày đã ngắt' : 'Khôi phục chuỗi ' + egNum(days) + ' ngày';
    var sub2 = fixed ? 'Chuỗi lại tiếp tục từ hôm nay. Giữ nhịp nhé.'
      : expired ? 'Hết thời gian khôi phục. Bắt đầu chuỗi mới từ hôm nay.'
      : (p.sub || 'Hôm qua bạn lỡ một ngày. Vá lại chuỗi trước khi hết giờ.');
    var leftEl = null;
    if (!fixed && !expired && left != null) {
      leftEl = typeof left === 'number' && typeof Countdown === 'function'
        ? h(Countdown, { seconds: left, size: 'sm', live: p.live !== false, icon: 'timer', tone: 'default', onEnd: function () { stS[1]('expired'); } })
        : h('span', { className: 'jp-sp-left' }, h(Icon, { name: 'timer', size: 14 }), egLeft(left));
    }
    var note = null;
    if (!fixed && !expired) {
      note = p.plus
        ? h('span', { className: 'jp-sp-note jp-sp-note-plus' }, h(Icon, { name: 'crown', size: 14 }), 'Miễn phí với Plus')
        : cost != null ? h('span', { className: 'jp-sp-note' }, h(Icon, { name: 'bolt', size: 14, weight: 'bold' }), egNum(cost) + ' XP', p.plusNote !== false ? h('span', { className: 'jp-sp-note-sep' }, ' · Plus miễn phí') : null) : null;
    }
    var btn = fixed || expired ? null : h(Button, {
      variant: 'primary', block: true, onClick: function () { if (p.onRepair) p.onRepair(); stS[1]('repaired'); }
    }, p.repairLabel || 'Khôi phục chuỗi');
    return h('div', { className: cx('jp-sp', 'jp-sp-repair', fixed && 'jp-sp-fixed', expired && 'jp-sp-expired', p.className), style: p.style, role: 'group', 'aria-labelledby': titleId },
      h('div', { className: 'jp-sp-rtop' },
        h('span', { className: 'jp-sp-art jp-sp-art-lg' }, egSvg('jp-eg-art jp-sp-mendart', '-2 -2 52 52', 60, EG_MEND)),
        h('div', { className: 'jp-sp-body' },
          h('span', { id: titleId, className: 'jp-sp-title' }, title2),
          h('p', { className: 'jp-sp-sub' }, sub2),
          leftEl || note ? h('div', { className: 'jp-sp-meta' }, leftEl, note) : null)),
      btn ? h('div', { className: 'jp-sp-ract' }, btn) : null,
      h('span', { className: 'jp-eg-sr', role: 'status' }, fixed ? title2 : ''));
  }

  /* ===================== LeaderboardRow ===================== */
  var EG_MEDAL = { 1: 'gold', 2: 'silver', 3: 'bronze' };
  function LeaderboardRow(p) {
    var Tag = p.as || 'div';
    if (p.separator) {
      var zone = p.zone === 'demote' ? 'demote' : 'promote';
      var lab = typeof p.separator === 'string' ? p.separator : (p.label || (zone === 'promote' ? 'Vùng lên hạng' : 'Vùng xuống hạng'));
      return h(Tag, { className: cx('jp-lb-sep', 'jp-lb-sep-' + zone, p.className), style: p.style, role: Tag === 'li' ? undefined : 'separator', 'aria-label': lab },
        h('span', { className: 'jp-lb-sep-line', 'aria-hidden': true }),
        h('span', { className: 'jp-lb-sep-label', 'aria-hidden': true }, h(Icon, { name: zone === 'promote' ? 'arrow-up' : 'arrow-down', size: 14, weight: 'bold' }), lab),
        h('span', { className: 'jp-lb-sep-line', 'aria-hidden': true }));
    }
    var rank = p.rank;
    var me = !!p.me;
    var medal = EG_MEDAL[rank] && p.medal !== false;
    var xpText = egNum(p.xp) + (p.unit === '' ? '' : ' ' + (p.unit || 'XP'));
    var change = p.change;
    var changeText = change > 0 ? ', lên ' + change + ' hạng' : change < 0 ? ', xuống ' + (-change) + ' hạng' : change === 0 ? ', giữ nguyên hạng' : '';
    var zoneText = p.zone === 'promote' ? ', vùng lên hạng' : p.zone === 'demote' ? ', vùng xuống hạng' : '';
    var aria = 'Hạng ' + rank + ', ' + (p.name || '') + (me ? ' (bạn)' : '') + changeText + ', ' + xpText + zoneText;
    var avatar = p.avatar && typeof p.avatar === 'object' && !p.avatar.src && React.isValidElement(p.avatar) ? p.avatar
      : typeof Avatar === 'function'
        ? h(Avatar, Object.assign({ name: p.name, size: p.dense ? 32 : 40, decorative: true }, typeof p.avatar === 'string' ? { src: p.avatar } : (p.avatar || {})))
        : h('span', { className: 'jp-lb-avfb', 'aria-hidden': true }, String(p.name || '?').trim().slice(0, 1).toUpperCase());
    var content = [
      h('span', { key: 'r', className: 'jp-lb-rank', 'aria-hidden': true },
        medal && typeof Medal === 'function' ? h(Medal, { kind: EG_MEDAL[rank], rank: rank, size: p.dense ? 24 : 28, showLabel: false })
          : medal ? h('span', { className: 'jp-lb-medalfb jp-lb-medalfb-' + rank }, rank) : rank),
      h('span', { key: 'a', className: 'jp-lb-av', 'aria-hidden': true }, avatar),
      h('span', { key: 'n', className: 'jp-lb-main', 'aria-hidden': true },
        h('span', { className: 'jp-lb-namerow' },
          h('span', { className: 'jp-lb-name' }, p.name),
          me ? h('span', { className: 'jp-lb-me' }, p.meLabel || 'Bạn') : null,
          change != null && typeof RankChange === 'function' ? h(RankChange, { delta: change, size: 'sm', animate: p.animate }) : null),
        p.sub ? h('span', { className: 'jp-lb-sub' }, p.sub) : null),
      h('span', { key: 'x', className: 'jp-lb-xp', 'aria-hidden': true }, egNum(p.xp), p.unit === '' ? null : h('small', null, ' ' + (p.unit || 'XP')))
    ];
    var cls = cx('jp-lb', me && 'jp-lb-mine', p.zone && 'jp-lb-z-' + p.zone, p.dense && 'jp-lb-dense', p.pinned && 'jp-lb-pinned', p.onClick && 'jp-lb-int', p.className);
    if (p.onClick) {
      var btn = h('button', { type: 'button', className: cls, style: p.style, onClick: p.onClick, 'aria-label': aria, 'aria-current': me ? 'true' : undefined }, content);
      return Tag === 'li' ? h('li', { className: 'jp-lb-li' }, btn) : btn;
    }
    return h(Tag, { className: cls, style: p.style, 'aria-current': me ? 'true' : undefined }, h('span', { className: 'jp-eg-sr' }, aria), content);
  }


  /* ===== exercise.js ===== */
  /* ---------- exercise: WordBank, MatchTiles, KanaInput ---------- */
  /* exports: WordBank, MatchTiles, KanaInput */

  /* helpers (prefixed ex* so they never collide with other groups in the shared IIFE scope) */
  function exUid() {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  /* controlled when value !== undefined, else internal state seeded from def */
  function exControl(value, def, onChange) {
    var s = React.useState(def);
    var ctrl = value !== undefined;
    var cur = ctrl ? value : s[0];
    return [cur, function (v) { if (!ctrl) s[1](v); if (onChange) onChange(v); }];
  }
  function exReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  var exLayout = (typeof document !== 'undefined') ? React.useLayoutEffect : React.useEffect;
  var EX_JA = /[\u3040-\u30ff\u3400-\u9fff\uff66-\uff9f]/;
  var EX_STATUS = { correct: { icon: 'check', label: 'Đúng' }, wrong: { icon: 'close', label: 'Sai' } };
  function exSel(v) { return String(v).replace(/["\\]/g, '\\$&'); }
  /* roving arrow keys inside a group of buttons */
  function exArrows(selector) {
    return function (e) {
      var k = e.key;
      if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].indexOf(k) < 0) return;
      var list = Array.prototype.slice.call(e.currentTarget.querySelectorAll(selector)).filter(function (b) { return !b.disabled; });
      var i = list.indexOf(document.activeElement);
      if (i < 0 || !list.length) return;
      var n = k === 'Home' ? 0 : k === 'End' ? list.length - 1
        : (k === 'ArrowLeft' || k === 'ArrowUp') ? Math.max(0, i - 1) : Math.min(list.length - 1, i + 1);
      e.preventDefault();
      list[n].focus();
    };
  }

  /* ================= WordBank — tap-to-arrange sentence builder ================= */
  function exFace(t, furi) {
    if (furi && t.reading) {
      return h('ruby', { className: 'jp-wb-ruby' }, t.text, h('rp', null, '('), h('rt', null, t.reading), h('rp', null, ')'));
    }
    return t.text;
  }
  function WordBank(p) {
    var tiles = p.tiles || [];
    var byId = {};
    tiles.forEach(function (t) { byId[t.id] = t; });
    var c = exControl(p.value, p.defaultValue || [], p.onChange);
    var value = (c[0] || []).filter(function (id) { return byId[id]; }), setValue = c[1];
    var rootRef = React.useRef(null), snap = React.useRef(null), focusTo = React.useRef(null);
    var status = p.status && p.status !== 'none' ? p.status : null;
    var locked = !!p.disabled || !!status;
    var furi = p.showFurigana !== false && tiles.some(function (t) { return t.reading; });
    var used = {};
    value.forEach(function (id) { used[id] = true; });
    var wrongSet = null;
    if (status === 'wrong' && p.wrongIds) { wrongSet = {}; p.wrongIds.forEach(function (id) { wrongSet[id] = true; }); }

    function snapshot() {
      var root = rootRef.current;
      snap.current = null;
      if (!root || exReduced()) return;
      var m = {};
      Array.prototype.forEach.call(root.querySelectorAll('[data-wb-tile]'), function (el) {
        m[el.getAttribute('data-wb-tile')] = el.getBoundingClientRect();
      });
      snap.current = m;
    }
    function freeNear(id) {
      var i = tiles.findIndex(function (t) { return t.id === id; }), j;
      for (j = i + 1; j < tiles.length; j++) if (!used[tiles[j].id]) return tiles[j].id;
      for (j = i - 1; j >= 0; j--) if (!used[tiles[j].id]) return tiles[j].id;
      return null;
    }
    function add(id) {
      if (locked || used[id]) return;
      snapshot();
      var nb = freeNear(id);
      focusTo.current = nb != null ? { zone: 'bank', id: nb } : { zone: 'answer', id: id };
      setValue(value.concat([id]));
    }
    function remove(id) {
      if (locked) return;
      snapshot();
      var i = value.indexOf(id), nb = value[i + 1] != null ? value[i + 1] : value[i - 1];
      focusTo.current = nb != null ? { zone: 'answer', id: nb } : { zone: 'bank', id: id };
      setValue(value.filter(function (x) { return x !== id; }));
    }

    /* FLIP: every tile that changed place flies from its old rect to the new one */
    exLayout(function () {
      var root = rootRef.current;
      if (!root) return;
      var s = snap.current;
      snap.current = null;
      if (s) {
        Array.prototype.forEach.call(root.querySelectorAll('[data-wb-tile]'), function (el) {
          var r0 = s[el.getAttribute('data-wb-tile')];
          if (!r0) return;
          var r1 = el.getBoundingClientRect(), dx = r0.left - r1.left, dy = r0.top - r1.top;
          if (Math.abs(dx) < 1 && Math.abs(dy) < 1) return;
          var moved = Math.abs(dy) > 8;
          el.style.transition = 'none';
          el.style.transform = 'translate(' + dx + 'px,' + dy + 'px)';
          if (moved) el.classList.add('jp-wb-flying');
          el.getBoundingClientRect();
          el.style.transition = 'transform ' + (moved ? 'var(--dur-slow)' : 'var(--dur-base)') + ' var(--ease-out)';
          el.style.transform = '';
          var done = function () {
            el.style.transition = '';
            el.classList.remove('jp-wb-flying');
            el.removeEventListener('transitionend', done);
          };
          el.addEventListener('transitionend', done);
          setTimeout(done, 520);
        });
      }
      var f = focusTo.current;
      focusTo.current = null;
      if (f) {
        var t = root.querySelector('[data-wb-zone="' + f.zone + '"] [data-wb-tile="' + exSel(f.id) + '"]');
        if (t) t.focus({ preventScroll: true });
      }
    }, [value.join('\u0001')]);

    function tile(t, zone) {
      var inAnswer = zone === 'answer';
      var wrong = inAnswer && status === 'wrong' && (!wrongSet || wrongSet[t.id]);
      var right = inAnswer && (status === 'correct' || (status === 'wrong' && wrongSet && !wrongSet[t.id]));
      return h('button', {
        key: t.id, type: 'button', lang: 'ja', 'data-wb-tile': t.id,
        className: cx('jp-wb-tile', wrong && 'jp-wb-tile-wrong', right && 'jp-wb-tile-correct'),
        disabled: !!p.disabled,
        'aria-disabled': !p.disabled && status ? true : undefined,
        'aria-label': furi && t.reading ? t.text + '（' + t.reading + '）' : undefined,
        onClick: function () { if (inAnswer) remove(t.id); else add(t.id); }
      }, exFace(t, furi));
    }

    var st = status ? EX_STATUS[status] : null;
    var sentence = value.map(function (id) { return byId[id].text; }).join('');
    var arrows = exArrows('.jp-wb-tile');
    return h('div', {
      ref: rootRef, style: p.style,
      className: cx('jp-wb', status && 'jp-wb-' + status, furi && 'jp-wb-furi', p.disabled && 'jp-wb-disabled', p.className)
    },
    h('div', { className: 'jp-wb-answer' },
      h('div', {
        className: 'jp-wb-lines', role: 'group', 'data-wb-zone': 'answer', onKeyDown: arrows,
        'aria-label': p.answerLabel || 'Câu của bạn — chạm một thẻ để bỏ ra'
      },
      value.length ? value.map(function (id) { return tile(byId[id], 'answer'); })
        : h('span', { className: 'jp-wb-empty' }, p.placeholder || 'Chạm thẻ từ bên dưới để ghép câu')),
      st ? h('div', { className: 'jp-wb-status' },
        h(Icon, { name: st.icon, size: 18, weight: 'bold' }), h('span', null, p.statusLabel || st.label)) : null),
    h('div', {
      className: 'jp-wb-bank', role: 'group', 'data-wb-zone': 'bank', onKeyDown: arrows,
      'aria-label': p.bankLabel || 'Thẻ từ — chạm để thêm vào câu'
    }, tiles.map(function (t) {
      if (!used[t.id]) return tile(t, 'bank');
      return h('span', { key: t.id, className: 'jp-wb-tile jp-wb-ghost', 'aria-hidden': true, lang: 'ja' },
        h('span', { className: 'jp-wb-ghost-in' }, exFace(t, furi)));
    })),
    h('div', { className: 'jp-ex-sr', 'aria-live': 'polite' },
      value.length ? ['Câu của bạn: ', h('span', { key: 's', lang: 'ja' }, sentence)] : 'Chưa ghép từ nào',
      st ? ['. ', h('span', { key: 'st' }, p.statusLabel || st.label)] : null));
  }

  /* ================= MatchTiles — match-pairs grid ================= */
  function exLang(item) { return item.lang || (EX_JA.test(String(item.text)) ? 'ja' : 'vi'); }
  function MatchTiles(p) {
    var left = p.left || [], right = p.right || [], pairs = p.pairs || {};
    var ms = React.useState(p.defaultMatched || []), matched = ms[0], setMatched = ms[1];
    var ds = p.defaultSelected || {};
    var ss = React.useState({ l: ds.left != null ? ds.left : null, r: ds.right != null ? ds.right : null }), sel = ss[0], setSel = ss[1];
    var fs = React.useState(null), flash = fs[0], setFlash = fs[1];
    var ls = React.useState(''), live = ls[0], setLive = ls[1];
    var timers = React.useRef([]);
    React.useEffect(function () { return function () { timers.current.forEach(clearTimeout); }; }, []);
    function later(fn, ms) { timers.current.push(setTimeout(fn, ms)); }
    var doneL = {}, doneR = {};
    matched.forEach(function (l) { doneL[l] = true; doneR[pairs[l]] = true; });
    function textOf(list, id) { var it = list.find(function (x) { return x.id === id; }); return it ? String(it.text) : ''; }
    var total = left.filter(function (l) { return pairs[l.id] != null; }).length;
    var complete = total > 0 && matched.length >= total;

    function pick(side, id) {
      if (flash && !flash.ok) return; /* short wrong flash: wait */
      var next = { l: sel.l, r: sel.r };
      next[side] = next[side] === id ? null : id;
      if (next.l == null || next.r == null) { setSel(next); return; }
      var ok = pairs[next.l] === next.r, stamp = Date.now();
      setSel({ l: null, r: null });
      setFlash({ l: next.l, r: next.r, ok: ok, t: stamp });
      if (p.onMatch) p.onMatch(ok, next.l, next.r);
      if (ok) {
        var m = matched.concat([next.l]);
        setMatched(m);
        var all = m.length >= total;
        setLive('Đúng: ' + textOf(left, next.l) + ' — ' + textOf(right, next.r) + (all ? '. ' + (p.completeLabel || 'Đã ghép xong') : ''));
        later(function () { setFlash(function (f) { return f && f.t === stamp ? null : f; }); }, 700);
        if (all && p.onComplete) later(p.onComplete, 760);
      } else {
        setLive('Chưa đúng: ' + textOf(left, next.l) + ' — ' + textOf(right, next.r) + '. Thử cặp khác');
        later(function () { setFlash(function (f) { return f && f.t === stamp ? null : f; }); }, 460);
      }
    }
    function stateOf(side, id) {
      var key = side === 'l' ? 'l' : 'r';
      if (flash && flash[key] === id) return flash.ok ? 'correct' : 'wrong';
      if ((side === 'l' ? doneL : doneR)[id]) return 'done';
      if (sel[key] === id) return 'selected';
      return 'idle';
    }
    function col(side, list, label) {
      return h('div', { className: 'jp-mt-col', role: 'group', 'aria-label': label, onKeyDown: exArrows('.jp-mt-tile') },
        list.map(function (it) {
          var s = stateOf(side, it.id), lang = exLang(it);
          var icon = s === 'correct' || s === 'done' ? 'check' : s === 'wrong' ? 'close' : null;
          return h('button', {
            key: it.id, type: 'button', lang: lang,
            className: cx('jp-mt-tile', 'jp-mt-' + s),
            'aria-pressed': s === 'selected',
            disabled: s === 'done' || !!p.disabled,
            'aria-label': s === 'done' ? it.text + ' — đã ghép' : undefined,
            onClick: function () { pick(side, it.id); }
          },
          h('span', { className: 'jp-mt-text' }, it.text),
          icon ? h('span', { className: 'jp-mt-ic' }, h(Icon, { name: icon, size: 16, weight: 'bold' })) : null);
        }));
    }
    return h('div', { className: cx('jp-mt', complete && 'jp-mt-complete', p.className), style: p.style },
      (p.leftLabel || p.rightLabel) ? h('div', { className: 'jp-mt-head', 'aria-hidden': true }, h('span', null, p.leftLabel), h('span', null, p.rightLabel)) : null,
      h('div', { className: 'jp-mt-grid' },
        col('l', left, p.leftLabel || 'Cột trái'),
        col('r', right, p.rightLabel || 'Cột phải')),
      complete && p.showComplete !== false ? h('div', { className: 'jp-mt-done-row' },
        h(Icon, { name: 'check-circle', size: 20 }),
        h('span', null, (p.completeLabel || 'Đã ghép xong') + ' · ' + total + '/' + total + ' cặp')) : null,
      h('div', { className: 'jp-ex-sr', 'aria-live': 'polite' }, live));
  }

  /* ================= KanaInput — romaji → kana live ================= */
  var EX_KANA = (function () {
    var t = {}, v = 'aiueo', sm = { a: 'ゃ', u: 'ゅ', o: 'ょ' };
    var rows = { '': 'あいうえお', k: 'かきくけこ', s: 'さしすせそ', t: 'たちつてと', n: 'なにぬねの', h: 'はひふへほ', m: 'まみむめも',
      r: 'らりるれろ', g: 'がぎぐげご', z: 'ざじずぜぞ', d: 'だぢづでど', b: 'ばびぶべぼ', p: 'ぱぴぷぺぽ', x: 'ぁぃぅぇぉ', l: 'ぁぃぅぇぉ' };
    var c, i, k;
    for (c in rows) for (i = 0; i < 5; i++) t[c + v[i]] = rows[c][i];
    t.ya = 'や'; t.yu = 'ゆ'; t.yo = 'よ'; t.wa = 'わ'; t.wo = 'を'; t.wi = 'うぃ'; t.we = 'うぇ';
    t.shi = 'し'; t.chi = 'ち'; t.tsu = 'つ'; t.fu = 'ふ'; t.ji = 'じ';
    t.fa = 'ふぁ'; t.fi = 'ふぃ'; t.fe = 'ふぇ'; t.fo = 'ふぉ'; t.she = 'しぇ'; t.che = 'ちぇ'; t.je = 'じぇ';
    t.thi = 'てぃ'; t.dhi = 'でぃ'; t.tsa = 'つぁ'; t.va = 'ゔぁ'; t.vi = 'ゔぃ'; t.vu = 'ゔ'; t.ve = 'ゔぇ'; t.vo = 'ゔぉ';
    var yo = { k: 'き', g: 'ぎ', s: 'し', z: 'じ', j: 'じ', t: 'ち', c: 'ち', d: 'ぢ', n: 'に', h: 'ひ', b: 'び', p: 'ぴ', m: 'み', r: 'り' };
    for (c in yo) for (k in sm) t[c + 'y' + k] = yo[c] + sm[k];
    for (k in sm) { t['sh' + k] = 'し' + sm[k]; t['ch' + k] = 'ち' + sm[k]; t['j' + k] = 'じ' + sm[k]; t['xy' + k] = t['ly' + k] = sm[k]; }
    t.xtu = t.ltu = t.xtsu = t.ltsu = 'っ'; t.xwa = t.lwa = 'ゎ';
    t.nn = 'ん'; t["n'"] = 'ん'; t.xn = 'ん';
    t['-'] = 'ー'; t[','] = '、'; t['.'] = '。';
    return t;
  })();
  var EX_PREFIX = (function () {
    var s = {};
    Object.keys(EX_KANA).forEach(function (k) { for (var i = 1; i <= k.length; i++) s[k.slice(0, i)] = true; });
    return s;
  })();
  /* final=false (live): an unfinished tail like "ky" or "n" stays latin; final=true: trailing n → ん */
  function exToKana(str, final) {
    var out = '', i = 0, s = String(str || '');
    while (i < s.length) {
      var ch = s[i], lo = ch.toLowerCase();
      if (!/[a-z'\-.,]/.test(lo)) { out += ch; i++; continue; }
      var nx = (s[i + 1] || '').toLowerCase();
      if (/[bcdfghjkmpqrstvwz]/.test(lo) && nx === lo) { out += 'っ'; i++; continue; }
      if (lo === 't' && nx === 'c') { out += 'っ'; i++; continue; }
      if (lo === 'n' && nx && (/[bcdfghjkmpqrstvwz]/.test(nx) || !/[a-z']/.test(nx))) { out += 'ん'; i++; continue; }
      /* "nn" + vowel = ん + な行 (konnichiha → こんにちは); otherwise "nn" = ん */
      if (lo === 'n' && nx === 'n' && /[aiueo]/.test((s[i + 2] || '').toLowerCase())) { out += 'ん'; i++; continue; }
      var hit = null;
      for (var L = 4; L >= 1; L--) {
        var seg = s.substr(i, L).toLowerCase();
        if (seg.length === L && EX_KANA[seg]) { hit = seg; break; }
      }
      if (hit) { out += EX_KANA[hit]; i += hit.length; continue; }
      var rest = s.slice(i).toLowerCase();
      if (!final && /^[a-z']+$/.test(rest) && EX_PREFIX[rest]) { out += s.slice(i); break; }
      if (lo === 'n') { out += final || nx ? 'ん' : ch; i++; continue; }
      out += ch; i++;
    }
    return out;
  }
  function exShift(str, from, to, d) {
    return String(str).replace(new RegExp('[' + from + '-' + to + ']', 'g'), function (c) { return String.fromCharCode(c.charCodeAt(0) + d); });
  }
  function exKata(s) { return exShift(s, '\u3041', '\u3096', 0x60); }
  function exHira(s) { return exShift(s, '\u30a1', '\u30f6', -0x60); }
  var EX_MARKS = {
    dakuten: ['かきくけこさしすせそたちつてとはひふへほう', 'がぎぐげござじずぜぞだぢづでどばびぶべぼゔ'],
    handakuten: ['はひふへほ', 'ぱぴぷぺぽ'],
    small: ['あいうえおつやゆよわ', 'ぁぃぅぇぉっゃゅょゎ']
  };
  function exMark(ch, kind) {
    var kata = /[\u30a1-\u30f6]/.test(ch), b = exHira(ch), m = EX_MARKS[kind], i, out = b;
    if (kind === 'handakuten' && (i = 'ばびぶべぼ'.indexOf(b)) >= 0) out = 'ぱぴぷぺぽ'[i];
    else if (kind === 'dakuten' && (i = 'ぱぴぷぺぽ'.indexOf(b)) >= 0) out = 'ばびぶべぼ'[i];
    else if ((i = m[0].indexOf(b)) >= 0) out = m[1][i];
    else if ((i = m[1].indexOf(b)) >= 0) out = m[0][i];
    return kata ? exKata(out) : out;
  }
  /* key glyphs drawn in the "Bo" icon style so they never depend on a font: dotted base + ゛ / ゜ */
  function exMarkIcon(kind) {
    return h('svg', { className: 'jp-icon', viewBox: '0 0 24 24', width: 24, height: 24, fill: 'none', stroke: 'currentColor',
      strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' },
    h('circle', { cx: 10, cy: 14, r: 6, strokeDasharray: '2.4 3', strokeWidth: 1.8, opacity: 0.7 }),
    kind === 'dakuten'
      ? h('path', { d: 'M16.5 3.5 L18 7.5 M20.5 2.5 L22 6.5' })
      : h('circle', { cx: 19.5, cy: 5, r: 2.4 }));
  }
  function exBackspaceIcon() {
    return h('svg', { className: 'jp-icon', viewBox: '0 0 24 24', width: 20, height: 20, fill: 'none', stroke: 'currentColor',
      strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false' },
    h('path', { d: 'M9 5 H19 A2 2 0 0 1 21 7 V17 A2 2 0 0 1 19 19 H9 L3 12 Z' }),
    h('path', { d: 'M11.5 9.5 L16.5 14.5 M16.5 9.5 L11.5 14.5' }));
  }
  var EX_KI_KEYS = ['label', 'value', 'defaultValue', 'onChange', 'mode', 'defaultMode', 'onModeChange', 'showToggle', 'placeholder',
    'status', 'statusText', 'hint', 'keyboard', 'disabled', 'className', 'style', 'id', 'size', 'onBlur', 'onCompositionStart', 'onCompositionEnd'];
  function KanaInput(p) {
    var id = p.id || exUid();
    var c = exControl(p.value, p.defaultValue != null ? p.defaultValue : '', p.onChange);
    var value = c[0] == null ? '' : String(c[0]), setValue = c[1];
    var mc = exControl(p.mode, p.defaultMode || 'hiragana', p.onModeChange), mode = mc[0], setMode = mc[1];
    var inputRef = React.useRef(null), caret = React.useRef(null), composing = React.useRef(false), lastNN = React.useRef(null);
    var status = p.status && p.status !== 'none' ? p.status : null;
    var st = status ? EX_STATUS[status] : null;
    function script(s) { return mode === 'katakana' ? exKata(s) : mode === 'hiragana' ? exHira(s) : s; }
    function conv(s, final) { return mode === 'raw' ? s : script(exToKana(s, final)); }
    function commit(v, pos) {
      caret.current = pos;
      if (v !== value) setValue(v);
      else if (pos != null && inputRef.current) { try { inputRef.current.setSelectionRange(pos, pos); } catch (e) { /* noop */ } caret.current = null; }
    }
    exLayout(function () {
      var el = inputRef.current;
      if (el && caret.current != null && document.activeElement === el) { try { el.setSelectionRange(caret.current, caret.current); } catch (e) { /* noop */ } }
      caret.current = null;
    });
    function change(e) {
      var v = e.target.value, at = e.target.selectionStart == null ? v.length : e.target.selectionStart;
      if (composing.current || mode === 'raw') { commit(v, null); return; }
      var raw = v.slice(0, at), nn = lastNN.current;
      lastNN.current = null;
      /* live typing: "konn" already showed こん; a vowel right after means the second n starts な行 */
      if (nn && raw.length === nn.length + 1 && raw.slice(0, -1) === nn && /[aiueo]/i.test(raw.slice(-1))) raw = nn + 'n' + raw.slice(-1);
      var a = conv(raw, false), b = conv(v.slice(at), false);
      if (/nn$/i.test(raw)) lastNN.current = a;
      commit(a + b, a.length);
    }
    function blur(e) {
      if (mode !== 'raw') { var f = conv(value, true); if (f !== value) setValue(f); }
      if (p.onBlur) p.onBlur(e);
    }
    function toggle() {
      var nm = mode === 'katakana' ? 'hiragana' : 'katakana';
      setMode(nm);
      var nv = nm === 'katakana' ? exKata(value) : exHira(value);
      if (nv !== value) setValue(nv);
    }
    function key(kind) {
      var el = inputRef.current, v = value;
      var s = el && el.selectionStart != null ? el.selectionStart : v.length, e2 = el && el.selectionEnd != null ? el.selectionEnd : s;
      if (el && document.activeElement !== el) { s = e2 = v.length; }
      if (kind === 'bs') {
        if (s !== e2) commit(v.slice(0, s) + v.slice(e2), s);
        else if (s > 0) commit(v.slice(0, s - 1) + v.slice(s), s - 1);
      } else if (EX_MARKS[kind]) {
        if (s > 0) { var nc = exMark(v[s - 1], kind); commit(v.slice(0, s - 1) + nc + v.slice(s), s); }
      } else {
        var ins = mode === 'raw' ? kind : script(kind);
        commit(v.slice(0, s) + ins + v.slice(e2), s + ins.length);
      }
      if (el) el.focus();
    }
    var msgId = (st || p.statusText || p.hint) ? id + '-msg' : null;
    var keys = p.keyboard ? (Array.isArray(p.keyboard) ? p.keyboard : []) : null;
    var helpers = [
      ['dakuten', null, 'Thêm dấu ゛ (dakuten)'], ['handakuten', null, 'Thêm dấu ゜ (handakuten)'],
      ['small', '小', 'Đổi chữ nhỏ hoặc lớn'], ['ー', 'ー', 'Trường âm ー'], ['bs', null, 'Xoá một chữ']
    ];
    function keyBtn(k, label, aria, extra) {
      return h('button', {
        key: k, type: 'button', className: cx('jp-kana-key', extra), disabled: !!p.disabled, 'aria-label': aria,
        lang: label ? 'ja' : undefined,
        onMouseDown: function (e) { e.preventDefault(); },
        onClick: function () { key(k); }
      }, label || (k === 'bs' ? exBackspaceIcon() : exMarkIcon(k)));
    }
    var showToggle = p.showToggle !== false && mode !== 'raw';
    var attrs = Object.assign(omit(p, EX_KI_KEYS), {
      ref: inputRef, id: id, className: 'jp-kana-input', type: 'text', lang: 'ja', value: value,
      placeholder: p.placeholder, disabled: p.disabled,
      autoComplete: 'off', autoCapitalize: 'off', autoCorrect: 'off', spellCheck: false,
      'aria-invalid': status === 'wrong' || undefined,
      'aria-describedby': msgId || undefined,
      onChange: change, onBlur: blur,
      onCompositionStart: function () { composing.current = true; },
      onCompositionEnd: function () { composing.current = false; }
    });
    return h('div', {
      className: cx('jp-kana', status && 'jp-kana-' + status, p.size === 'md' && 'jp-kana-md', p.disabled && 'jp-kana-disabled', p.className),
      style: p.style
    },
    p.label ? h('label', { className: 'jp-kana-label', htmlFor: id }, p.label) : null,
    h('div', { className: 'jp-kana-box' },
      h('input', attrs),
      st ? h('span', { className: 'jp-kana-state', 'aria-hidden': true }, h(Icon, { name: st.icon, size: 20, weight: 'bold' })) : null,
      showToggle ? h('button', {
        type: 'button', className: 'jp-kana-mode', disabled: !!p.disabled, lang: 'ja',
        'aria-label': mode === 'katakana' ? 'Đang gõ katakana — chuyển sang hiragana' : 'Đang gõ hiragana — chuyển sang katakana',
        title: mode === 'katakana' ? 'Chuyển sang hiragana' : 'Chuyển sang katakana',
        onMouseDown: function (e) { e.preventDefault(); },
        onClick: toggle
      }, mode === 'katakana' ? 'ア' : 'あ') : null),
    keys ? h('div', { className: 'jp-kana-keys', role: 'group', 'aria-label': 'Bàn phím kana', onKeyDown: exArrows('.jp-kana-key') },
      keys.map(function (k) { return keyBtn(k, script(k), 'Gõ ' + script(k), 'jp-kana-key-char'); }),
      keys.length ? h('span', { className: 'jp-kana-sep', 'aria-hidden': true }) : null,
      helpers.map(function (x) { return keyBtn(x[0], x[1], x[2], x[0] === 'bs' && 'jp-kana-key-bs'); })) : null,
    msgId ? h('p', {
      id: msgId, className: cx('jp-kana-msg', status === 'correct' && 'jp-kana-msg-ok', status === 'wrong' && 'jp-kana-msg-err'),
      role: st ? 'status' : undefined
    },
    st ? h(Icon, { name: st.icon, size: 16, weight: 'bold' }) : null,
    h('span', null, st ? (p.statusText || st.label) : p.hint)) : null);
  }
  KanaInput.toKana = function (s, opts) {
    var k = exToKana(s, !opts || opts.final !== false);
    return opts && opts.katakana ? exKata(k) : k;
  };


  /* ===== feedback.js ===== */
  /* ---------- feedback: status banners, empty/error states, badges, chips, countdown ---------- */
  /* exports: Banner, EmptyState, ErrorState, CountBadge, LeagueBadge, Medal, StreakChip, XpChip, Countdown */

  var FB_INK = '#1d1b26';
  function fbNum(n) {
    var v = Math.round(Number(n) || 0), neg = v < 0;
    return (neg ? '-' : '') + String(Math.abs(v)).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }
  function fbButton(a, variant, key) {
    if (!a) return null;
    if (React.isValidElement(a) || typeof a !== 'object') return h(React.Fragment, { key: key }, a);
    return h(Button, Object.assign({ variant: variant }, omit(a, ['label', 'children']), { key: key }), a.label || a.children);
  }

  /* Banner — inline or sticky status message */
  var FB_BANNER_ICON = { info: 'info', success: 'check-circle', warning: 'alert', offline: 'wifi-off', error: 'x-circle' };
  function Banner(p) {
    var tone = FB_BANNER_ICON[p.tone] ? p.tone : 'info';
    var st = React.useState(p.defaultOpen === false ? 'closed' : 'open'), state = st[0], setState = st[1];
    var timer = React.useRef(null);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    React.useEffect(function () { if (p.open) setState('open'); }, [p.open]);
    var controlled = p.open != null;
    if (controlled ? (!p.open) : state === 'closed') return null;
    function dismiss(e) {
      setState('leaving');
      clearTimeout(timer.current);
      timer.current = setTimeout(function () { setState('closed'); if (p.onDismiss) p.onDismiss(e); }, 160);
    }
    var a = p.action, action = null;
    if (a) {
      action = React.isValidElement(a) ? a : h(a.href ? 'a' : 'button', Object.assign(
        a.href ? { href: a.href } : { type: 'button' },
        { className: 'jp-banner-action', onClick: a.onClick }), a.label);
    }
    var text = p.children != null ? p.children : p.text;
    var alert = tone === 'error' || tone === 'offline';
    return h('div', {
      className: cx('jp-banner', 'jp-banner-' + tone, 'jp-banner-' + (p.variant === 'sticky' ? 'sticky' : 'inline'),
        p.compact && 'jp-banner-compact', state === 'leaving' && 'jp-banner-leaving', p.className),
      role: alert ? 'alert' : 'status', style: p.style
    },
    h('span', { className: 'jp-banner-icon' }, h(Icon, { name: p.icon || FB_BANNER_ICON[tone], size: 20, variant: 'duo' })),
    h('div', { className: 'jp-banner-body' },
      p.title ? h('strong', { className: 'jp-banner-title' }, p.title) : null,
      text != null ? h('span', { className: 'jp-banner-text' }, text) : null,
      action && !p.compact ? h('div', { className: 'jp-banner-actions' }, action) : null),
    action && p.compact ? action : null,
    p.dismissible || p.onDismiss ? h('button', {
      type: 'button', className: 'jp-banner-close', 'aria-label': p.closeLabel || 'Đóng', onClick: dismiss
    }, h(Icon, { name: 'close', size: 18 })) : null);
  }

  /* EmptyState — illustration + title + text + actions */
  var FB_EMPTY_SIZE = { sm: 72, md: 112, lg: 160 };
  function EmptyState(p) {
    var size = FB_EMPTY_SIZE[p.size] ? p.size : 'md';
    var px = p.illustrationSize || FB_EMPTY_SIZE[size];
    var art = null;
    if (p.illustration) art = p.illustration;
    else if (p.mascot) art = h(Mascot, Object.assign({ size: px }, p.mascot === true ? {} : p.mascot, { decorative: true }));
    else if (p.sticker) art = h(Sticker, { name: p.sticker, size: Math.round(px * 0.72), animate: p.animate === false ? undefined : 'float' });
    var Title = p.titleAs || 'h3';
    var actions = [fbButton(p.action, 'primary', 'a'), fbButton(p.secondaryAction, 'ghost', 's')].filter(Boolean);
    return h('div', {
      className: cx('jp-empty', 'jp-empty-' + size, p.align === 'start' && 'jp-empty-start', p.className),
      role: p.role, style: p.style
    },
    art ? h('div', { className: 'jp-empty-art' }, art) : null,
    p.title ? h(Title, { className: 'jp-empty-title' }, p.title) : null,
    p.text ? h('p', { className: 'jp-empty-text' }, p.text) : null,
    actions.length ? h('div', { className: 'jp-empty-actions' }, actions) : null,
    p.children);
  }

  /* ErrorState — EmptyState preset: confused Kumo in the rain + retry */
  function ErrorState(p) {
    var rs = React.useState(false), busyInt = rs[0], setBusy = rs[1];
    var alive = React.useRef(true);
    React.useEffect(function () { alive.current = true; return function () { alive.current = false; }; }, []);
    var busy = p.retrying != null ? !!p.retrying : busyInt;
    function retry(e) {
      var r = p.onRetry && p.onRetry(e);
      if (r && typeof r.then === 'function' && p.retrying == null) {
        setBusy(true);
        var done = function () { if (alive.current) setBusy(false); };
        r.then(done, done);
      }
    }
    var action = p.onRetry ? h(Button, {
      variant: p.retryVariant || 'primary', icon: 'refresh', loading: busy,
      loadingText: p.retryingText || 'Đang thử lại', onClick: retry
    }, p.retryLabel || 'Thử lại') : p.action;
    return h(EmptyState, Object.assign(omit(p, ['onRetry', 'retrying', 'retryLabel', 'retryingText', 'retryVariant', 'code', 'children']), {
      className: cx('jp-error-state', p.className), role: p.role || 'alert',
      mascot: p.sticker || p.illustration ? undefined : Object.assign({ mood: 'confused', weather: 'rain' }, p.mascot || {}),
      title: p.title || 'Không tải được',
      text: p.text != null ? p.text : 'Kiểm tra kết nối rồi thử lại nhé.',
      action: action
    }), p.children, p.code != null ? h('p', { className: 'jp-empty-code' }, 'Mã lỗi: ', h('code', null, p.code)) : null);
  }

  /* CountBadge — number/dot badge, standalone or attached top-right of a child */
  function CountBadge(p) {
    var n = Math.max(0, Math.floor(Number(p.count) || 0));
    var max = p.max || 9;
    var tone = { ai: 1, wrong: 1, yuzu: 1 }[p.tone] ? p.tone : 'ai';
    var show = p.dot || n > 0 || p.showZero;
    var text = n > max ? max + '+' : String(n);
    var badge = show ? h('span', {
      key: p.dot ? 'dot' : text,
      className: cx('jp-cbadge', 'jp-cbadge-' + tone, p.dot && 'jp-cbadge-dot', !p.children && p.className),
      role: 'img', 'aria-label': p.label || (p.dot ? 'Có mục mới' : n + ' mục mới')
    }, p.dot ? null : h('span', { 'aria-hidden': true }, text)) : null;
    if (p.children == null) return badge;
    return h('span', { className: cx('jp-cbadge-wrap', p.dot && 'jp-cbadge-wrap-dot', p.className), style: p.style }, p.children, badge);
  }

  /* LeagueBadge — hexagon tier badge (8 leagues) */
  var FB_LEAGUES = [
    { id: 'me', kanji: '芽', romaji: 'Me', vi: 'Mầm', fill: '#9be37a', inner: '#e6f9dc' },
    { id: 'ha', kanji: '葉', romaji: 'Ha', vi: 'Lá', fill: '#5fd3b8', inner: '#dff7f1' },
    { id: 'hana', kanji: '花', romaji: 'Hana', vi: 'Hoa', fill: '#ffb3c7', inner: '#ffe9ef' },
    { id: 'kumo', kanji: '雲', romaji: 'Kumo', vi: 'Mây', fill: '#bfe3ff', inner: '#ffffff' },
    { id: 'sora', kanji: '空', romaji: 'Sora', vi: 'Trời', fill: '#4db3ff', inner: '#ddf0ff' },
    { id: 'hoshi', kanji: '星', romaji: 'Hoshi', vi: 'Sao', fill: '#ffc933', inner: '#fff0c2' },
    { id: 'tsuki', kanji: '月', romaji: 'Tsuki', vi: 'Trăng', fill: '#b9a7ff', inner: '#ece6ff' },
    { id: 'fuji', kanji: '富士', romaji: 'Fuji', vi: 'Phú Sĩ', fill: '#2253d6', inner: '#e4ebff' }
  ];
  function fbLeague(t) {
    if (typeof t === 'number' || /^\d+$/.test(String(t))) return FB_LEAGUES[Math.max(1, Math.min(8, +t)) - 1];
    for (var i = 0; i < FB_LEAGUES.length; i++) if (FB_LEAGUES[i].id === String(t || '').toLowerCase()) return FB_LEAGUES[i];
    return FB_LEAGUES[0];
  }
  var FB_HEX = 'M24 3 L42 13 V35 L24 45 L6 35 V13 Z';
  var FB_LEAGUE_SPARK = ['#e6f9dc', '#dff7f1', '#ffe9ef', '#ffffff', '#ddf0ff', '#ffe27a', '#e6deff', '#bfe3ff'];
  var fbSeq = 0;
  function fbLeagueArt(L, locked, clipId, shine) {
    var fill = locked ? '#d5d3dc' : L.fill, inner = locked ? '#f0eff4' : L.inner;
    var art = '<defs><clipPath id="' + clipId + '"><path d="' + FB_HEX + '"/></clipPath></defs>' +
      '<path d="' + FB_HEX + '" fill="' + fill + '" stroke="' + FB_INK + '" stroke-width="3" stroke-linejoin="round"/>' +
      '<path d="M24 9.5 L36.5 16.5 V31.5 L24 38.5 L11.5 31.5 V16.5 Z" fill="' + inner + '"/>' +
      '<path d="M11 15.6 L18.5 11.3" stroke="#ffffff" stroke-width="2.2" stroke-linecap="round" opacity="' + (locked ? 0.4 : 0.7) + '"/>' +
      '<text x="24" y="30" text-anchor="middle" font-size="' + (L.kanji.length > 1 ? 12 : 16) + '" font-weight="800" fill="' + FB_INK + '"' +
      (locked ? ' opacity="0.4"' : '') + ' font-family="\'Zen Maru Gothic\', sans-serif">' + L.kanji + '</text>';
    if (shine && !locked) art += '<g clip-path="url(#' + clipId + ')"><g class="jp-ab-shine jp-ab-shine-sm"><rect x="-34" y="-10" width="10" height="70" fill="#ffffff" opacity="0.6" transform="rotate(24 24 24)"/>' +
      '<rect x="-21" y="-10" width="3" height="70" fill="#ffffff" opacity="0.5" transform="rotate(24 24 24)"/></g></g>';
    if (locked) art += '<g transform="translate(31 31)"><circle cx="7" cy="7" r="7.5" fill="#ffffff" stroke="' + FB_INK + '" stroke-width="2.5"/>' +
        '<path d="M4.6 6.6 V5.2 A2.4 2.4 0 0 1 9.4 5.2 V6.6" fill="none" stroke="' + FB_INK + '" stroke-width="1.8" stroke-linecap="round"/>' +
        '<rect x="3.6" y="6.4" width="6.8" height="4.8" rx="1.2" fill="' + FB_INK + '"/></g>';
    return art;
  }
  function LeagueBadge(p) {
    var L = fbLeague(p.tier != null ? p.tier : p.name);
    var idx = FB_LEAGUES.indexOf(L);
    var size = p.size || 40;
    var locked = !!p.locked;
    var idRef = React.useRef(null); if (!idRef.current) { fbSeq += 1; idRef.current = 'jplg' + fbSeq; }
    var anim = p.animate || (size >= 56 && !locked ? 'auto' : 'none');
    var shine = !locked && anim !== 'none';
    var sparkle = !locked && (anim === 'sparkle' || (anim === 'auto' && idx >= 5));
    var runS = React.useState(0), run = runS[0], setRun = runS[1];
    React.useEffect(function () { if (p.promoteFrom != null) setRun(function (r) { return r + 1; }); }, [p.playKey, p.promoteFrom]);
    var promoting = p.promoteFrom != null && run > 0 && !locked;
    var label = p.label || ('Hạng ' + L.romaji + (locked ? ' (chưa mở khoá)' : ''));
    var kids = [];
    if (promoting) {
      var O = fbLeague(p.promoteFrom);
      kids.push(h('svg', { key: 'old' + run, className: 'jp-league-art jp-league-out', viewBox: '0 0 48 48', width: size, height: size, 'aria-hidden': true,
        dangerouslySetInnerHTML: { __html: fbLeagueArt(O, false, idRef.current + 'o', false) } }));
    }
    kids.push(h('svg', {
      key: 'art' + run, className: cx('jp-league-art', promoting && 'jp-league-in', anim !== 'none' && !locked && 'jp-league-float'),
      viewBox: '0 0 48 48', width: size, height: size, role: 'img', 'aria-label': label,
      dangerouslySetInnerHTML: { __html: fbLeagueArt(L, locked, idRef.current, shine) }
    }));
    if (promoting) kids.push(abBurst(L.fill, 'b' + run));
    if (sparkle) kids.push(h('span', { key: 'sp' + run, className: cx('jp-ab-sparks', promoting && 'jp-ab-sparks-late') },
      abSparkles(idx >= 7 ? 6 : idx >= 6 ? 5 : 4, FB_LEAGUE_SPARK[idx], size)));
    return h('span', { className: cx('jp-league', locked && 'jp-league-locked', shine && 'jp-league-anim', p.className), style: p.style, title: 'Hạng ' + L.vi },
      h('span', { className: 'jp-league-stage', style: { width: size, height: size } }, kids),
      p.showName ? h('span', { className: 'jp-league-name', 'aria-hidden': true },
        'Hạng ' + L.romaji + ' ', h('span', { lang: 'ja' }, L.kanji)) : null);
  }
  LeagueBadge.tiers = FB_LEAGUES;

  /* Medal — ribbon + disc, Kumo ink-outline style */
  var FB_MEDALS = {
    gold: { disc: '#ffc933', inner: '#ffe48a', mark: '#fff8de', ribL: '#4db3ff', ribR: '#2253d6', vi: 'Huy chương vàng' },
    silver: { disc: '#c9d4e0', inner: '#e8eef5', mark: '#ffffff', ribL: '#b9a7ff', ribR: '#8d78f0', vi: 'Huy chương bạc' },
    bronze: { disc: '#e0a070', inner: '#f3c9a0', mark: '#fff1e2', ribL: '#5fd3b8', ribR: '#2fae92', vi: 'Huy chương đồng' },
    fuji: { disc: '#2253d6', inner: '#4f7af0', mark: '#ffffff', ribL: '#ffb3c7', ribR: '#ff7fa0', vi: 'Huy chương Phú Sĩ' }
  };
  function Medal(p) {
    var kind = FB_MEDALS[p.kind] ? p.kind : 'gold', M = FB_MEDALS[kind];
    var size = p.size || 48;
    var anim = p.animate || 'none';
    var idRef = React.useRef(null); if (!idRef.current) { fbSeq += 1; idRef.current = 'jpmd' + fbSeq; }
    var stroke = ' stroke="' + FB_INK + '" stroke-width="2.6" stroke-linejoin="round"';
    var mark;
    if (p.rank != null) {
      mark = '<text x="24" y="41" text-anchor="middle" font-size="' + (String(p.rank).length > 1 ? 11 : 13) + '" font-weight="800" fill="' +
        (kind === 'fuji' ? '#ffffff' : FB_INK) + '" font-family="\'Be Vietnam Pro\', sans-serif">' + String(p.rank) + '</text>';
    } else if (kind === 'fuji') {
      mark = '<path d="M13.6 42.6 L20.4 30.4 H27.6 L34.4 42.6 Z" fill="#bfe3ff" stroke="' + FB_INK + '" stroke-width="1.9" stroke-linejoin="round"/>' +
        '<path d="M20.4 30.4 H27.6 L30 34.8 L27.2 33.8 L25.4 35.6 L23.6 33.8 L21 35.4 L18 34.8 Z" fill="#ffffff" stroke="' + FB_INK + '" stroke-width="1.6" stroke-linejoin="round"/>';
    } else {
      mark = '<path d="M24 28.6 L26.4 33.4 L31.6 34.1 L27.8 37.7 L28.8 42.9 L24 40.4 L19.2 42.9 L20.2 37.7 L16.4 34.1 L21.6 33.4 Z" fill="' + M.mark + '" stroke="' + FB_INK + '" stroke-width="1.9" stroke-linejoin="round"/>';
    }
    var art = '<path d="M27 2.5 H36.5 L30.5 23 H21 Z" fill="' + M.ribR + '"' + stroke + '/>' +
      '<path d="M11.5 2.5 H21 L27 23 H17.5 Z" fill="' + M.ribL + '"' + stroke + '/>' +
      '<circle cx="24" cy="36.5" r="15" fill="' + M.disc + '"' + stroke.replace('2.6', '3') + '/>' +
      '<circle cx="24" cy="36.5" r="10.6" fill="' + M.inner + '"/>' +
      '<path d="M15.5 30.5 A10 10 0 0 1 21 27" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" opacity="0.7"/>' + mark
    if (anim !== 'none') art = '<defs><clipPath id="' + idRef.current + '"><circle cx="24" cy="36.5" r="15"/></clipPath></defs>' + art +
      '<g clip-path="url(#' + idRef.current + ')"><g class="jp-ab-shine jp-ab-shine-sm"><rect x="-30" y="10" width="9" height="60" fill="#ffffff" opacity="0.6" transform="rotate(24 24 36)"/></g></g>';
    var name = p.label || (M.vi + (p.rank != null ? ', hạng ' + p.rank : ''));
    var nSp = anim === 'none' ? 0 : kind === 'fuji' ? 4 : kind === 'gold' ? 3 : kind === 'silver' ? 2 : 1;
    var MED_SPARK = [{ x: -6, y: 40, s: 0.2, d: 0.2 }, { x: 84, y: 52, s: 0.16, d: 1.1 }, { x: 78, y: 92, s: 0.13, d: 1.7 }, { x: 4, y: 90, s: 0.12, d: 0.7 }];
    return h('span', { className: cx('jp-medal', anim !== 'none' && 'jp-medal-anim', anim === 'swing' || anim === 'auto' ? 'jp-medal-swing' : null, p.className), style: p.style },
      h('span', { className: 'jp-medal-stage', style: { width: size, height: Math.round(size * 54 / 48) } },
        h('svg', {
          className: 'jp-medal-art', viewBox: '0 0 48 54', width: size, height: Math.round(size * 54 / 48),
          role: 'img', 'aria-label': name, dangerouslySetInnerHTML: { __html: art }
        }),
        nSp ? h('span', { className: 'jp-ab-sparks' }, abSparkles(nSp, kind === 'fuji' ? '#bfe3ff' : kind === 'silver' ? '#ffffff' : '#ffe27a', size, MED_SPARK)) : null),
      p.label && p.showLabel !== false ? h('span', { className: 'jp-medal-label', 'aria-hidden': true }, p.label) : null);
  }

  /* StreakChip — daily streak */
  function StreakChip(p) {
    var days = Math.max(0, Math.floor(p.days || 0));
    var active = p.active !== false;
    var sm = p.size === 'sm';
    var hint = active ? null : (p.hint || 'Học để giữ chuỗi');
    var Tag = p.onClick ? 'button' : 'span';
    return h(Tag, Object.assign({ type: p.onClick ? 'button' : undefined, onClick: p.onClick }, {
      className: cx('jp-streak', sm && 'jp-fb-sm', active ? 'jp-streak-on' : 'jp-streak-risk', p.className),
      'aria-label': 'Chuỗi ' + days + ' ngày' + (hint ? ', ' + hint.toLowerCase() : ''),
      title: sm && hint ? hint : undefined, style: p.style, role: p.onClick ? undefined : 'img'
    }),
    h('span', { key: 'f' + days, className: cx('jp-streak-fire', active && p.animate !== false && 'jp-streak-bump') },
      h(Icon, { name: 'fire', size: sm ? 16 : 20, variant: active ? 'duo' : 'line', animate: active && p.animate !== false ? 'flicker' : undefined })),
    h('span', { className: 'jp-streak-num', 'aria-hidden': true }, fbNum(days), sm ? null : h('span', { className: 'jp-streak-unit' }, ' ngày')),
    hint && !sm ? h('span', { className: 'jp-streak-hint', 'aria-hidden': true }, hint) : null);
  }

  /* XpChip — XP total with +delta pop */
  function XpChip(p) {
    var sm = p.size === 'sm';
    var unit = p.label || 'XP';
    var Tag = p.onClick ? 'button' : 'span';
    var delta = p.delta;
    return h(Tag, {
      type: p.onClick ? 'button' : undefined, onClick: p.onClick,
      className: cx('jp-xp', sm && 'jp-fb-sm', p.className), style: p.style,
      'aria-label': fbNum(p.amount) + ' ' + unit, role: p.onClick ? undefined : 'img'
    },
    h(Icon, { name: 'bolt', size: sm ? 16 : 20, variant: 'duo', key: 'b' + (delta ? p.deltaKey || p.amount : ''), animate: delta ? 'pop' : undefined }),
    h('span', { key: 'n' + p.amount, className: cx('jp-xp-num', delta && 'jp-xp-bump'), 'aria-hidden': true }, fbNum(p.amount),
      h('span', { className: 'jp-xp-unit' }, ' ' + unit)),
    delta ? h('span', { key: 'd' + (p.deltaKey != null ? p.deltaKey : p.amount), className: cx('jp-xp-delta', p.deltaStay && 'jp-xp-delta-stay'), 'aria-hidden': true },
      (delta > 0 ? '+' : '') + fbNum(delta)) : null);
  }

  /* Countdown — live countdown to a date or for N seconds */
  function fbParts(rem) {
    return { d: Math.floor(rem / 86400), h: Math.floor((rem % 86400) / 3600), m: Math.floor((rem % 3600) / 60), s: rem % 60 };
  }
  function fbZ(n) { return (n < 10 ? '0' : '') + n; }
  function fbCdText(rem, fmt) {
    var t = fbParts(rem);
    if (fmt === 'clock' || (fmt !== 'days' && rem < 3600)) {
      var hh = t.d * 24 + t.h;
      return { show: (hh ? hh + ':' + fbZ(t.m) : fbZ(t.m)) + ':' + fbZ(t.s),
        say: (hh ? hh + ' giờ ' : '') + (t.m ? t.m + ' phút ' : '') + t.s + ' giây' };
    }
    var s;
    if (fmt === 'days' || t.d >= 3) s = (fmt === 'days' ? Math.ceil(rem / 86400) : t.d) + ' ngày';
    else if (t.d >= 1) s = t.d + ' ngày' + (t.h ? ' ' + t.h + ' giờ' : '');
    else s = t.h + ' giờ' + (t.m ? ' ' + t.m + ' phút' : '');
    return { show: s, say: s };
  }
  function Countdown(p) {
    var base = React.useRef(null);
    if (!base.current || base.current.s !== p.seconds) base.current = { s: p.seconds, t: Date.now() };
    var tk = React.useState(0), setTick = tk[1];
    var fired = React.useRef(false);
    var ms;
    if (p.to != null) {
      var target = typeof p.to === 'number' ? p.to : Date.parse(p.to);
      ms = isNaN(target) ? 0 : target - Date.now();
    } else {
      ms = (p.seconds || 0) * 1000 - (Date.now() - base.current.t);
    }
    ms = Math.max(0, ms);
    var rem = Math.ceil(ms / 1000);
    var block = p.variant === 'block';
    var live = p.live !== false;
    var fast = block || rem < 3600 || p.format === 'clock';
    React.useEffect(function () {
      if (!live || rem <= 0) return undefined;
      var unit = fast ? 1000 : 60000;
      var id = setTimeout(function () { setTick(function (n) { return n + 1; }); }, Math.max(50, (ms % unit) + 20));
      return function () { clearTimeout(id); };
    });
    React.useEffect(function () {
      if (rem <= 0 && !fired.current) { fired.current = true; if (p.onEnd) p.onEnd(); }
      if (rem > 0) fired.current = false;
    }, [rem <= 0]);
    var warnBelow = p.warnBelow == null ? 3600 : p.warnBelow;
    var warn = p.tone === 'warning' || (p.tone !== 'default' && rem > 0 && rem <= warnBelow);
    var done = rem <= 0;
    var txt = fbCdText(rem, p.format);
    var prefix = p.prefix != null ? p.prefix : 'còn';
    var endText = p.endText || 'Đã đến giờ';
    var t = fbParts(rem);
    var say = (p.label ? p.label + ' ' : '') + (done ? endText.toLowerCase() : prefix + ' ' + (block ? t.d + ' ngày ' + t.h + ' giờ ' + t.m + ' phút ' + t.s + ' giây' : txt.say));
    var common = { role: 'timer', 'aria-live': 'off', 'aria-label': say.charAt(0).toUpperCase() + say.slice(1), style: p.style };
    if (block) {
      var cells = [[t.d, 'ngày'], [t.h, 'giờ'], [t.m, 'phút'], [t.s, 'giây']];
      return h('div', Object.assign(common, { className: cx('jp-cd-block', warn && 'jp-cd-warn', done && 'jp-cd-done', p.className) }),
        p.label ? h('div', { className: 'jp-cd-blabel', 'aria-hidden': true }, p.label) : null,
        h('div', { className: 'jp-cd-cells', 'aria-hidden': true }, cells.map(function (c, i) {
          return h('div', { key: i, className: 'jp-cd-cell' },
            h('span', { className: 'jp-cd-big' }, i ? fbZ(c[0]) : c[0]),
            h('span', { className: 'jp-cd-unit' }, c[1]));
        })));
    }
    var icon = p.icon === false ? null : (p.icon || (rem >= 86400 ? 'calendar' : 'timer'));
    return h('span', Object.assign(common, { className: cx('jp-cd', p.size === 'sm' && 'jp-fb-sm', warn && 'jp-cd-warn', done && 'jp-cd-done', p.className) }),
      icon ? h(Icon, { name: done ? 'check-circle' : icon, size: p.size === 'sm' ? 16 : 18 }) : null,
      p.label ? h('span', { className: 'jp-cd-label', 'aria-hidden': true }, p.label) : null,
      h('span', { className: 'jp-cd-value', 'aria-hidden': true }, done ? endText : prefix + ' ' + txt.show));
  }
  Countdown.format = function (seconds, fmt) { return fbCdText(Math.max(0, Math.ceil(seconds)), fmt).show; };


  /* ===== forms.js ===== */
  /* ---------- Forms: TextField, OtpInput, SearchField, Switch, Checkbox, RadioGroup, SegmentedControl, Select ---------- */
  /* exports: TextField, OtpInput, SearchField, Switch, Checkbox, RadioGroup, SegmentedControl, Select */

  function fmUseId(given) {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return given || s[0];
  }
  /* controlled when `value` !== undefined, otherwise internal state seeded from default */
  function fmUseValue(value, defaultValue, fallback) {
    var s = React.useState(defaultValue !== undefined && defaultValue !== null ? defaultValue : fallback);
    var ctrl = value !== undefined;
    return [ctrl ? value : s[0], function (v) { if (!ctrl) s[1](v); }];
  }
  function fmIds() {
    return Array.prototype.filter.call(arguments, Boolean).join(' ') || undefined;
  }
  /* error/success may be a string (shown) or `true` (state only) */
  function fmHasMsg(p) {
    return !!((p.error && p.error !== true) || (!p.error && p.success && p.success !== true) || p.hint);
  }
  function fmMsg(id, p) {
    if (p.error && p.error !== true) {
      return h('p', { id: id, className: 'jp-field-msg jp-field-msg-error', role: 'alert' },
        h(Icon, { name: 'alert', size: 16 }), h('span', null, p.error));
    }
    if (!p.error && p.success && p.success !== true) {
      return h('p', { id: id, className: 'jp-field-msg jp-field-msg-ok', role: 'status' },
        h(Icon, { name: 'check-circle', size: 16 }), h('span', null, p.success));
    }
    if (p.hint) return h('p', { id: id, className: 'jp-field-msg' }, h('span', null, p.hint));
    return null;
  }
  function fmLabel(id, p) {
    if (!p.label) return null;
    return h('label', { className: cx('jp-field-label', p.hideLabel && 'jp-fm-sr'), htmlFor: id, id: id + '-label' },
      p.label, p.required ? h('span', { className: 'jp-field-req', 'aria-hidden': true }, '*') : null);
  }
  function fmOptions(list) {
    return (list || []).map(function (o) { return (o !== null && typeof o === 'object') ? o : { value: o, label: String(o) }; });
  }

  /* ---------- TextField ---------- */
  var FM_TF_KEYS = ['label', 'hint', 'error', 'success', 'type', 'value', 'defaultValue', 'onChange', 'leadingIcon', 'trailing',
    'maxLength', 'multiline', 'rows', 'required', 'disabled', 'readOnly', 'size', 'className', 'style', 'id', 'hideLabel',
    'revealLabel', 'aria-describedby'];
  function TextField(p) {
    var id = fmUseId(p.id);
    var v = fmUseValue(p.value, p.defaultValue, ''), value = v[0] == null ? '' : String(v[0]), setValue = v[1];
    var rv = React.useState(false), reveal = rv[0], setReveal = rv[1];
    var isPw = p.type === 'password';
    var err = !!p.error, ok = !err && !!p.success;
    var max = p.maxLength, len = value.length;
    var msgId = fmHasMsg(p) ? id + '-msg' : null;
    var countId = max ? id + '-count' : null;
    function change(e) { setValue(e.target.value); if (p.onChange) p.onChange(e.target.value, e); }
    var attrs = Object.assign(omit(p, FM_TF_KEYS), {
      id: id, className: 'jp-field-input', value: value, onChange: change,
      maxLength: max, required: p.required, disabled: p.disabled, readOnly: p.readOnly,
      'aria-invalid': err || undefined,
      'aria-describedby': fmIds(msgId, countId, p['aria-describedby'])
    });
    var control = p.multiline
      ? h('textarea', Object.assign(attrs, { rows: p.rows || 3 }))
      : h('input', Object.assign(attrs, { type: isPw ? (reveal ? 'text' : 'password') : (p.type || 'text') }));
    var full = max && len >= max, near = max && !full && len >= max * 0.9;
    return h('div', {
      className: cx('jp-field', p.size === 'lg' && 'jp-field-lg', err && 'jp-field-invalid', ok && 'jp-field-ok',
        p.disabled && 'jp-field-disabled', p.readOnly && 'jp-field-readonly', p.multiline && 'jp-field-multi', p.className),
      style: p.style
    },
    fmLabel(id, p),
    h('div', { className: 'jp-field-box' },
      p.leadingIcon ? h('span', { className: 'jp-field-lead' }, h(Icon, { name: p.leadingIcon, size: 20 })) : null,
      control,
      ok && !p.multiline ? h('span', { className: 'jp-field-state' }, h(Icon, { name: 'check-circle', size: 20 })) : null,
      isPw ? h('button', {
        type: 'button', className: 'jp-field-action', disabled: p.disabled,
        'aria-pressed': reveal, 'aria-controls': id, 'aria-label': p.revealLabel || 'Hiện mật khẩu',
        onClick: function () { setReveal(!reveal); }
      }, h(Icon, { name: reveal ? 'eye-off' : 'eye', size: 20 })) : null,
      p.trailing ? h('span', { className: 'jp-field-trail' }, p.trailing) : null),
    (msgId || countId) ? h('div', { className: 'jp-field-foot' },
      fmMsg(msgId, p),
      countId ? h('span', {
        id: countId, className: cx('jp-field-count', near && 'jp-field-count-near', full && 'jp-field-count-full'),
        'aria-live': full ? 'polite' : undefined
      }, len + '/' + max) : null) : null);
  }

  /* ---------- OtpInput ---------- */
  function OtpInput(p) {
    var n = p.length || 6;
    var id = fmUseId(p.id);
    var v = fmUseValue(p.value, p.defaultValue, '');
    var code = String(v[0] == null ? '' : v[0]).replace(/\D/g, '').slice(0, n), setCode = v[1];
    var refs = React.useRef([]);
    var rowRef = React.useRef(null);
    var codeRef = React.useRef(code);
    codeRef.current = code; /* focus handlers run before re-render: read the latest code from here */
    var err = !!p.error, ok = !err && !!p.success;
    var msgId = fmHasMsg(p) ? id + '-msg' : null;

    React.useEffect(function () {
      var el = rowRef.current;
      if (!p.error || !el) return;
      el.classList.remove('jp-otp-shake'); void el.offsetWidth; el.classList.add('jp-otp-shake');
    }, [p.error]);

    function focusAt(i) {
      var el = refs.current[Math.max(0, Math.min(n - 1, i))];
      if (el) { el.focus(); if (el.select) el.select(); }
    }
    function commit(next) {
      var code = codeRef.current;
      next = next.slice(0, n);
      if (next === code) return;
      codeRef.current = next;
      setCode(next);
      if (p.onChange) p.onChange(next);
      if (next.length === n && p.onComplete) p.onComplete(next);
    }
    function onChange(i, e) {
      var code = codeRef.current;
      var rawAll = e.target.value;
      if (rawAll === '') { commit(code.slice(0, i) + code.slice(i + 1)); return; }
      var raw = rawAll.replace(/\D/g, '');
      if (!raw) return;
      var old = code[i] || '';
      var pos = Math.min(i, code.length);
      if (raw.length > 1 && !(raw.length === 2 && old && raw.indexOf(old) >= 0)) {
        var filled = (code.slice(0, pos) + raw).slice(0, n); /* autofill / multi-char input */
        commit(filled); focusAt(filled.length);
        return;
      }
      var ch = raw.length === 2 ? (raw[0] === old ? raw[1] : raw[0]) : raw;
      commit(code.slice(0, pos) + ch + code.slice(pos + 1));
      focusAt(pos + 1);
    }
    function onKeyDown(i, e) {
      var code = codeRef.current;
      if (e.key === 'Backspace') {
        e.preventDefault();
        if (code[i]) commit(code.slice(0, i) + code.slice(i + 1));
        else if (i > 0) { commit(code.slice(0, i - 1) + code.slice(i)); focusAt(i - 1); }
      } else if (e.key === 'Delete') {
        e.preventDefault(); commit(code.slice(0, i) + code.slice(i + 1));
      } else if (e.key === 'ArrowLeft') { e.preventDefault(); focusAt(i - 1); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); focusAt(Math.min(i + 1, code.length)); }
      else if (e.key === 'Home') { e.preventDefault(); focusAt(0); }
      else if (e.key === 'End') { e.preventDefault(); focusAt(code.length); }
    }
    function onPaste(i, e) {
      var code = codeRef.current;
      var data = ((e.clipboardData || window.clipboardData).getData('text') || '').replace(/\D/g, '');
      e.preventDefault();
      if (!data) return;
      var next = (code.slice(0, Math.min(i, code.length)) + data).slice(0, n);
      commit(next); focusAt(next.length);
    }
    function onFocus(i, e) {
      var len = codeRef.current.length;
      if (i > len) { focusAt(len); return; }
      e.target.select();
    }

    var cells = [];
    for (var i = 0; i < n; i++) {
      cells.push(h('input', {
        key: i, ref: (function (k) { return function (el) { refs.current[k] = el; }; })(i),
        id: i === 0 ? id : undefined,
        className: cx('jp-otp-cell', code[i] && 'jp-otp-filled'),
        type: 'text', inputMode: 'numeric', pattern: '[0-9]*',
        autoComplete: i === 0 ? 'one-time-code' : 'off',
        value: code[i] || '', disabled: p.disabled,
        'aria-label': 'Chữ số ' + (i + 1) + ' trên ' + n,
        'aria-invalid': err || undefined,
        onChange: onChange.bind(null, i), onKeyDown: onKeyDown.bind(null, i),
        onPaste: onPaste.bind(null, i), onFocus: onFocus.bind(null, i)
      }));
    }
    return h('div', {
      className: cx('jp-otp', err && 'jp-otp-invalid', ok && 'jp-otp-ok', p.disabled && 'jp-otp-disabled', p.className),
      style: p.style
    },
    p.label ? h('span', { className: 'jp-field-label', id: id + '-label' }, p.label) : null,
    h('div', {
      ref: rowRef, className: 'jp-otp-row', role: 'group',
      'aria-labelledby': p.label ? id + '-label' : undefined, 'aria-label': p.label ? undefined : 'Mã xác nhận',
      'aria-describedby': msgId || undefined
    }, cells),
    p.name ? h('input', { type: 'hidden', name: p.name, value: code }) : null,
    msgId ? fmMsg(msgId, p) : null);
  }

  /* ---------- SearchField ---------- */
  var FM_SF_KEYS = ['label', 'value', 'defaultValue', 'onChange', 'onSubmit', 'onClear', 'loading', 'loadingLabel', 'clearLabel',
    'size', 'className', 'style', 'id', 'placeholder', 'onKeyDown'];
  function SearchField(p) {
    var id = fmUseId(p.id);
    var v = fmUseValue(p.value, p.defaultValue, ''), value = v[0] == null ? '' : String(v[0]), setValue = v[1];
    var ref = React.useRef(null);
    function set(val, e) { setValue(val); if (p.onChange) p.onChange(val, e); }
    function clear() { set(''); if (p.onClear) p.onClear(); if (ref.current) ref.current.focus(); }
    function key(e) {
      if (e.key === 'Enter') { e.preventDefault(); if (p.onSubmit) p.onSubmit(value); }
      else if (e.key === 'Escape' && value) { e.preventDefault(); clear(); }
      if (p.onKeyDown) p.onKeyDown(e);
    }
    return h('div', {
      role: 'search', style: p.style,
      className: cx('jp-search', p.size === 'lg' && 'jp-search-lg', p.disabled && 'jp-search-disabled', p.className)
    },
    h('label', { htmlFor: id, className: 'jp-fm-sr' }, p.label || 'Tìm kiếm'),
    h('span', { className: 'jp-search-icon' }, h(Icon, { name: 'search', size: p.size === 'lg' ? 22 : 20 })),
    h('input', Object.assign(omit(p, FM_SF_KEYS), {
      ref: ref, id: id, type: 'search', className: 'jp-search-input', value: value,
      placeholder: p.placeholder != null ? p.placeholder : 'Tìm từ vựng, ngữ pháp',
      onChange: function (e) { set(e.target.value, e); }, onKeyDown: key,
      enterKeyHint: 'search', autoComplete: 'off', spellCheck: false,
      'aria-busy': p.loading || undefined
    })),
    p.loading
      ? h('span', { className: 'jp-search-loading', role: 'status' }, h(Dots), h('span', { className: 'jp-fm-sr' }, p.loadingLabel || 'Đang tìm'))
      : (value && !p.disabled ? h('button', {
          type: 'button', className: 'jp-search-clear', onClick: clear, 'aria-label': p.clearLabel || 'Xoá nội dung tìm'
        }, h('span', { className: 'jp-search-clear-dot' }, h(Icon, { name: 'close', size: 14, weight: 'bold' }))) : null));
  }

  /* ---------- Switch ---------- */
  function Switch(p) {
    var id = fmUseId(p.id);
    var v = fmUseValue(p.checked, p.defaultChecked, false), on = !!v[0], set = v[1];
    function toggle(e) { if (p.disabled) return; set(!on); if (p.onChange) p.onChange(!on, e); }
    var rest = omit(p, ['label', 'description', 'checked', 'defaultChecked', 'onChange', 'disabled', 'size', 'className', 'style', 'id']);
    var sm = p.size === 'sm';
    return h('div', {
      className: cx('jp-switch-row', sm && 'jp-switch-sm', on && 'jp-switch-on', p.disabled && 'jp-switch-disabled', p.className),
      style: p.style
    },
    (p.label || p.description) ? h('div', { className: 'jp-switch-text' },
      p.label ? h('label', { className: 'jp-switch-label', htmlFor: id, id: id + '-label' }, p.label) : null,
      p.description ? h('p', { className: 'jp-switch-desc', id: id + '-desc' }, p.description) : null) : null,
    h('button', Object.assign(rest, {
      type: 'button', id: id, role: 'switch', 'aria-checked': on, disabled: p.disabled, className: 'jp-switch',
      'aria-labelledby': p.label ? id + '-label' : rest['aria-labelledby'],
      'aria-describedby': p.description ? id + '-desc' : rest['aria-describedby'],
      onClick: toggle
    }),
    h('span', { className: 'jp-switch-track' },
      h('span', { className: 'jp-switch-knob' }, h(Icon, { name: 'check', size: sm ? 12 : 16, weight: 'bold' })))));
  }

  /* ---------- Checkbox ---------- */
  function Checkbox(p) {
    var id = fmUseId(p.id);
    var v = fmUseValue(p.checked, p.defaultChecked, false), on = !!v[0], set = v[1];
    var ref = React.useRef(null);
    var tc = React.useState(false), touched = tc[0], setTouched = tc[1];
    var mixed = !!p.indeterminate;
    React.useEffect(function () { if (ref.current) ref.current.indeterminate = mixed; });
    var descId = p.description ? id + '-desc' : null;
    var errId = p.error && p.error !== true ? id + '-err' : null;
    function change(e) { setTouched(true); set(e.target.checked); if (p.onChange) p.onChange(e.target.checked, e); }
    var rest = omit(p, ['label', 'description', 'checked', 'defaultChecked', 'onChange', 'indeterminate', 'disabled', 'error', 'className', 'style', 'id']);
    return h('div', {
      className: cx('jp-check', (on || mixed) && 'jp-check-on', touched && 'jp-check-anim', p.error && 'jp-check-invalid',
        p.disabled && 'jp-check-disabled', p.className),
      style: p.style
    },
    h('label', { className: 'jp-check-row', htmlFor: id },
      h('input', Object.assign(rest, {
        ref: ref, id: id, type: 'checkbox', className: 'jp-check-input', checked: on, onChange: change, disabled: p.disabled,
        'aria-invalid': p.error ? true : undefined, 'aria-describedby': fmIds(descId, errId, rest['aria-describedby'])
      })),
      h('span', { className: 'jp-check-box', 'aria-hidden': true },
        (on || mixed) ? h(Icon, { key: mixed ? 'm' : 'c', name: mixed ? 'minus' : 'check', size: 16, weight: 'bold' }) : null),
      (p.label || p.description) ? h('span', { className: 'jp-check-text' },
        p.label ? h('span', { className: 'jp-check-label' }, p.label) : null,
        p.description ? h('span', { className: 'jp-check-desc', id: descId }, p.description) : null) : null),
    errId ? fmMsg(errId, { error: p.error }) : null);
  }

  /* ---------- RadioGroup ---------- */
  function RadioGroup(p) {
    var id = fmUseId(p.id);
    var name = p.name || id;
    var v = fmUseValue(p.value, p.defaultValue, null), val = v[0], set = v[1];
    var opts = fmOptions(p.options);
    var cards = p.layout === 'cards';
    var msgId = fmHasMsg(p) ? id + '-msg' : null;
    var cols = cards && p.columns > 1 ? { gridTemplateColumns: 'repeat(' + p.columns + ', minmax(0, 1fr))' } : null;
    return h('fieldset', {
      className: cx('jp-radio-group', cards ? 'jp-radio-cards' : 'jp-radio-list', p.error && 'jp-radio-invalid', p.className),
      style: p.style, role: 'radiogroup', disabled: p.disabled,
      'aria-labelledby': p.label ? id + '-legend' : undefined, 'aria-label': p.label ? undefined : p['aria-label'],
      'aria-describedby': msgId || undefined, 'aria-invalid': p.error ? true : undefined, 'aria-required': p.required || undefined
    },
    p.label ? h('legend', { className: cx('jp-field-label jp-radio-legend', p.hideLabel && 'jp-fm-sr'), id: id + '-legend' },
      p.label, p.required ? h('span', { className: 'jp-field-req', 'aria-hidden': true }, '*') : null) : null,
    h('div', { className: 'jp-radio-options', style: cols },
      opts.map(function (o, i) {
        var oid = id + '-' + i, checked = val !== null && val !== undefined && val === o.value, dis = !!(p.disabled || o.disabled);
        return h('label', { key: String(o.value), htmlFor: oid, className: cx('jp-radio', checked && 'jp-radio-checked', dis && 'jp-radio-disabled') },
          h('input', {
            id: oid, type: 'radio', className: 'jp-radio-input', name: name, value: String(o.value), checked: checked,
            disabled: dis, required: p.required && i === 0,
            'aria-describedby': o.description ? oid + '-d' : undefined,
            onChange: function (e) { set(o.value); if (p.onChange) p.onChange(o.value, e); }
          }),
          h('span', { className: 'jp-radio-dot', 'aria-hidden': true }),
          cards && o.icon ? h('span', { className: 'jp-radio-icon' }, h(Icon, { name: o.icon, size: 24, variant: checked ? 'duo' : 'line' })) : null,
          h('span', { className: 'jp-radio-text' },
            h('span', { className: 'jp-radio-label', lang: o.lang }, o.label),
            o.description ? h('span', { className: 'jp-radio-desc', id: oid + '-d' }, o.description) : null),
          cards && o.meta != null ? h('span', { className: 'jp-radio-meta' }, o.meta) : null);
      })),
    msgId ? fmMsg(msgId, p) : null);
  }

  /* ---------- SegmentedControl ---------- */
  function SegmentedControl(p) {
    var opts = fmOptions(p.options), n = opts.length || 1;
    var first = opts.filter(function (o) { return !o.disabled; })[0];
    var v = fmUseValue(p.value, p.defaultValue, first ? first.value : null), val = v[0], set = v[1];
    var idx = 0;
    opts.forEach(function (o, i) { if (o.value === val) idx = i; });
    var refs = React.useRef([]);
    function pick(i, e, focus) {
      var o = opts[i];
      if (!o || o.disabled || p.disabled) return;
      set(o.value);
      if (p.onChange && o.value !== val) p.onChange(o.value, e);
      if (focus && refs.current[i]) refs.current[i].focus();
    }
    function step(from, d) {
      var i = from;
      for (var k = 0; k < n; k++) { i = (i + d + n) % n; if (!opts[i].disabled) return i; }
      return from;
    }
    function key(e) {
      var i;
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') i = step(idx, 1);
      else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') i = step(idx, -1);
      else if (e.key === 'Home') i = step(n - 1, 1);
      else if (e.key === 'End') i = step(0, -1);
      else return;
      e.preventDefault(); pick(i, e, true);
    }
    return h('div', {
      role: 'radiogroup', 'aria-label': p.label || p['aria-label'], 'aria-labelledby': p['aria-labelledby'],
      'aria-disabled': p.disabled || undefined, onKeyDown: key,
      className: cx('jp-seg', p.size === 'sm' && 'jp-seg-sm', p.fullWidth && 'jp-seg-block', p.disabled && 'jp-seg-disabled', p.className),
      style: Object.assign({ gridTemplateColumns: 'repeat(' + n + ', minmax(0, 1fr))' }, p.style)
    },
    h('span', {
      className: 'jp-seg-thumb', 'aria-hidden': true,
      style: { width: 'calc((100% - 8px) / ' + n + ')', transform: 'translateX(' + (idx * 100) + '%)' }
    }),
    opts.map(function (o, i) {
      var on = i === idx;
      return h('button', {
        key: String(o.value), ref: function (el) { refs.current[i] = el; },
        type: 'button', role: 'radio', 'aria-checked': on, tabIndex: on ? 0 : -1,
        disabled: !!(p.disabled || o.disabled), className: cx('jp-seg-opt', on && 'jp-seg-on'),
        onClick: function (e) { pick(i, e); }
      },
      o.icon ? h(Icon, { name: o.icon, size: p.size === 'sm' ? 16 : 18, variant: on ? 'duo' : 'line' }) : null,
      h('span', { className: 'jp-seg-text', lang: o.lang }, o.label));
    }));
  }

  /* ---------- Select (native, styled) ---------- */
  var FM_SEL_KEYS = ['label', 'hint', 'error', 'options', 'value', 'defaultValue', 'onChange', 'placeholder', 'required', 'disabled',
    'size', 'className', 'style', 'id', 'hideLabel', 'leadingIcon', 'aria-describedby'];
  function Select(p) {
    var id = fmUseId(p.id);
    var opts = fmOptions(p.options);
    var hasPh = p.placeholder != null;
    var v = fmUseValue(p.value, p.defaultValue, hasPh || !opts[0] ? '' : opts[0].value);
    var val = v[0] == null ? '' : String(v[0]), set = v[1];
    var err = !!p.error;
    var msgId = fmHasMsg(p) ? id + '-msg' : null;
    function change(e) {
      var raw = e.target.value, out = raw;
      opts.forEach(function (o) { if (String(o.value) === raw) out = o.value; });
      set(out); if (p.onChange) p.onChange(out, e);
    }
    return h('div', {
      className: cx('jp-field', 'jp-select', p.size === 'lg' && 'jp-field-lg', err && 'jp-field-invalid', p.disabled && 'jp-field-disabled',
        val === '' && 'jp-select-empty', p.leadingIcon && 'jp-select-lead', p.className),
      style: p.style
    },
    fmLabel(id, p),
    h('div', { className: 'jp-field-box' },
      p.leadingIcon ? h('span', { className: 'jp-field-lead' }, h(Icon, { name: p.leadingIcon, size: 20 })) : null,
      h('select', Object.assign(omit(p, FM_SEL_KEYS), {
        id: id, className: 'jp-field-input jp-select-input', value: val, onChange: change, disabled: p.disabled, required: p.required,
        'aria-invalid': err || undefined, 'aria-describedby': fmIds(msgId, p['aria-describedby'])
      }),
      hasPh ? h('option', { value: '', disabled: true }, p.placeholder) : null,
      opts.map(function (o) { return h('option', { key: String(o.value), value: String(o.value), disabled: o.disabled }, o.label); })),
      h('span', { className: 'jp-select-chevron' }, h(Icon, { name: 'chevron-down', size: 20 }))),
    msgId ? h('div', { className: 'jp-field-foot' }, fmMsg(msgId, p)) : null);
  }


  /* ===== guide.js ===== */
  /* ---------- Guide (Nhân vật & hướng dẫn): SpeechBubble, Coachmark, Popover ---------- */
  /* exports: SpeechBubble, Coachmark, Popover */

  var GD_FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';
  function gdFocusables(root) {
    if (!root) return [];
    return Array.prototype.filter.call(root.querySelectorAll(GD_FOCUSABLE), function (el) { return el.getClientRects().length > 0; });
  }
  function gdFocus(el) {
    if (!el || !el.focus) return;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }
  function gdReduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function gdUseId() {
    return React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); })[0];
  }
  function gdClamp(v, lo, hi) { return hi < lo ? lo : Math.max(lo, Math.min(hi, v)); }
  /* controlled `open` or uncontrolled `defaultOpen` */
  function gdUseOpen(p, dflt) {
    var s = React.useState(p.defaultOpen !== undefined ? !!p.defaultOpen : dflt);
    var controlled = p.open !== undefined && p.open !== null;
    var open = controlled ? !!p.open : s[0];
    function set(v) { if (!controlled) s[1](v); if (p.onOpenChange) p.onOpenChange(v); }
    return [open, set, controlled];
  }

  /* "漢字[かんじ]を 読[よ]む" → [{t:'漢字',r:'かんじ'},{t:'を '},{t:'読',r:'よ'},{t:'む'}] */
  var GD_RUBY = /([々〆ヵヶ一-鿿豈-﫿]+)\[([^\]]+)\]/g;
  function gdSegments(ja, reading) {
    if (!ja) return [];
    if (reading) return [{ t: ja.replace(/\[[^\]]*\]/g, ''), r: reading }];
    var out = [], last = 0, m;
    GD_RUBY.lastIndex = 0;
    while ((m = GD_RUBY.exec(ja))) {
      if (m.index > last) out.push({ t: ja.slice(last, m.index) });
      out.push({ t: m[1], r: m[2] });
      last = m.index + m[0].length;
    }
    if (last < ja.length) out.push({ t: ja.slice(last) });
    return out;
  }
  function gdSegLen(segs) { var n = 0; for (var i = 0; i < segs.length; i++) n += segs[i].t.length; return n; }
  /* render segments, only the first `n` base characters (ruby text appears once its word is complete) */
  function gdRenderSegs(segs, n, furigana) {
    var out = [], left = n === undefined ? Infinity : n;
    for (var i = 0; i < segs.length && left > 0; i++) {
      var s = segs[i], part = s.t.slice(0, left);
      left -= s.t.length;
      if (s.r && furigana && part.length === s.t.length) out.push(h('ruby', { key: i }, s.t, h('rp', null, '('), h('rt', null, s.r), h('rp', null, ')')));
      else out.push(part);
    }
    return out;
  }

  /* ---------- SpeechBubble ---------- */
  function SpeechBubble(p) {
    var side = p.side === 'right' || p.side === 'top' ? p.side : 'left';
    var tone = p.tone === 'tip' || p.tone === 'warn' ? p.tone : 'default';
    var transId = gdUseId();
    var body = p.children !== undefined && p.children !== null ? p.children : p.text;
    var bodyIsText = typeof body === 'string' || typeof body === 'number';
    var bodySegs = bodyIsText ? [{ t: String(body) }] : [];
    var jaSegs = gdSegments(p.ja, p.reading);
    var hasRuby = jaSegs.some(function (s) { return !!s.r; });
    var bodyLen = gdSegLen(bodySegs), jaLen = gdSegLen(jaSegs), total = bodyLen + jaLen;

    var trS = React.useState(!!p.defaultShowTranslation);
    var showTr = p.showTranslation !== undefined ? !!p.showTranslation : trS[0];
    function toggleTr() { if (p.showTranslation === undefined) trS[1](!showTr); if (p.onTranslationChange) p.onTranslationChange(!showTr); }
    var fgS = React.useState(p.defaultShowFurigana !== false);
    var showFg = p.showFurigana !== undefined ? !!p.showFurigana : fgS[0];
    function toggleFg() { if (p.showFurigana === undefined) fgS[1](!showFg); if (p.onFuriganaChange) p.onFuriganaChange(!showFg); }

    /* typing reveal: ~22ms per character, whole line capped near 1.6s */
    var typing = !!p.typing && total > 0;
    var nS = React.useState(typing && !gdReduced() ? 0 : total), n = nS[0], setN = nS[1];
    var key = (bodyIsText ? String(body) : '') + '|' + (p.ja || '') + '|' + typing;
    var endRef = React.useRef(p.onTypingEnd); endRef.current = p.onTypingEnd;
    React.useEffect(function () {
      if (!typing || gdReduced()) { setN(total); return undefined; }
      var i = 0, step = Math.max(1, Math.ceil(total / 72));
      setN(0);
      var id = setInterval(function () {
        i = Math.min(total, i + step); setN(i);
        if (i >= total) { clearInterval(id); if (endRef.current) endRef.current(); }
      }, 22);
      return function () { clearInterval(id); };
    }, [key]);
    var done = n >= total;
    function skip() { if (!done) { setN(total); if (endRef.current) endRef.current(); } }

    var label = p.label !== undefined ? p.label : (tone === 'tip' ? 'Mẹo nhỏ' : tone === 'warn' ? 'Lưu ý' : null);
    var bodyNode = bodyIsText ? null : body;

    /* a block whose layout is reserved by a transparent copy while the typed copy draws on top */
    function typed(segs, offset, cls, lang) {
      if (!segs.length) return null;
      var full = gdRenderSegs(segs, undefined, showFg);
      if (done) return h('p', { className: cls, lang: lang }, full);
      var shown = Math.max(0, n - offset), len = gdSegLen(segs);
      return h('p', { className: cx(cls, 'jp-sb-typing'), lang: lang },
        h('span', { className: 'jp-sb-ghost' }, full),
        h('span', { className: 'jp-sb-typed', 'aria-hidden': true }, gdRenderSegs(segs, shown, showFg),
          shown > 0 && shown < len || (shown === 0 && offset === 0) ? h('span', { className: 'jp-sb-caret' }) : null));
    }

    var tools = [];
    if (hasRuby) tools.push(h('button', { key: 'fg', type: 'button', className: 'jp-sb-tool', 'aria-pressed': showFg, onClick: toggleFg },
      h(Icon, { name: 'furigana', size: 16 }), 'Furigana'));
    if (p.translation) tools.push(h('button', { key: 'tr', type: 'button', className: 'jp-sb-tool', 'aria-expanded': showTr, 'aria-controls': transId, onClick: toggleTr },
      h(Icon, { name: 'translate', size: 16 }), showTr ? 'Ẩn nghĩa' : 'Xem nghĩa'));

    var jaBlock = jaSegs.length ? h('div', { className: cx('jp-sb-ja', !done && n <= bodyLen && 'jp-sb-pending') },
      p.onPlay ? h('button', { type: 'button', className: cx('jp-sb-play', p.playing && 'jp-sb-play-on'), 'aria-label': p.playLabel || 'Nghe câu', 'aria-pressed': p.playing === undefined ? undefined : !!p.playing, onClick: p.onPlay },
        h(Icon, { name: p.playing ? 'pause' : 'volume', size: 20 })) : null,
      typed(jaSegs, bodyLen, 'jp-sb-jaline', 'ja')) : null;

    var bubble = h('div', {
      className: cx('jp-sb-bubble', 'jp-sb-tone-' + tone),
      onClick: done ? undefined : skip
    },
      label || p.name ? h('div', { className: 'jp-sb-head' },
        tone !== 'default' ? h(Icon, { name: tone === 'tip' ? 'lightbulb' : 'alert', size: 16, variant: 'duo' }) : null,
        h('span', null, p.name || label)) : null,
      typed(bodySegs, 0, 'jp-sb-text'),
      bodyNode ? h('div', { className: 'jp-sb-text' }, bodyNode) : null,
      jaBlock,
      p.translation && showTr ? h('p', { id: transId, className: 'jp-sb-trans' }, p.translation) : (p.translation ? h('span', { id: transId, hidden: true }) : null),
      tools.length ? h('div', { className: cx('jp-sb-tools', !done && 'jp-sb-pending') }, tools) : null);

    return h('div', Object.assign({}, omit(p, ['children', 'text', 'ja', 'reading', 'translation', 'side', 'tone', 'speaker', 'typing', 'onPlay', 'playing', 'playLabel', 'name', 'label', 'className', 'showTranslation', 'defaultShowTranslation', 'onTranslationChange', 'showFurigana', 'defaultShowFurigana', 'onFuriganaChange', 'onTypingEnd']), {
      className: cx('jp-sb', 'jp-sb-' + side, !p.speaker && 'jp-sb-nospeaker', p.className)
    }),
      p.speaker ? h('div', { className: 'jp-sb-speaker' }, p.speaker) : null,
      bubble);
  }

  /* ---------- Coachmark ---------- */
  function Coachmark(p) {
    var inline = !!p.inline;
    var o = gdUseOpen(p, true), open = o[0], setOpen = o[1];
    var stS = React.useState(p.defaultStep || 1);
    var step = p.step !== undefined && p.step !== null ? p.step : stS[0];
    var total = Math.max(1, p.total || 1);
    var titleId = gdUseId(), textId = gdUseId();
    var layerRef = React.useRef(null), bubbleRef = React.useRef(null);
    var sizeS = React.useState({ w: inline ? 600 : (window.innerWidth || 640), h: inline ? (p.height || 320) : (window.innerHeight || 480), bh: 180 });
    var size = sizeS[0];
    var tickS = React.useState(0);

    React.useLayoutEffect(function () {
      var w, hh;
      if (inline && layerRef.current) { w = layerRef.current.clientWidth; hh = layerRef.current.clientHeight; }
      else { w = window.innerWidth; hh = window.innerHeight; }
      var bh = bubbleRef.current ? bubbleRef.current.offsetHeight : size.bh;
      if (w !== size.w || hh !== size.h || bh !== size.bh) sizeS[1]({ w: w, h: hh, bh: bh });
    });
    React.useEffect(function () {
      if (!open) return undefined;
      function re() { tickS[1](function (t) { return t + 1; }); }
      window.addEventListener('resize', re);
      if (!inline) window.addEventListener('scroll', re, true);
      return function () { window.removeEventListener('resize', re); window.removeEventListener('scroll', re, true); };
    }, [open, inline]);

    function close() { setOpen(false); }
    function next() {
      if (p.onNext) p.onNext(step);
      if (p.step === undefined || p.step === null) { if (step < total) stS[1](step + 1); else if (!p.onNext) close(); }
      else if (step >= total && (p.open === undefined || p.open === null)) close();
    }
    function back() { if (p.onBack) p.onBack(step); if ((p.step === undefined || p.step === null) && step > 1) stS[1](step - 1); }
    function skip() { if (p.onSkip) p.onSkip(step); if (p.open === undefined || p.open === null) close(); }

    /* focus in, trap Tab, Esc = skip, restore focus on close (overlay mode only) */
    var skipRef = React.useRef(skip); skipRef.current = skip;
    React.useEffect(function () {
      if (!open || inline) return undefined;
      var prev = document.activeElement, b = bubbleRef.current;
      if (b) gdFocus(b.querySelector('[data-autofocus]') || b);
      return function () { if (prev && document.contains(prev)) gdFocus(prev); };
    }, [open, inline]);
    React.useEffect(function () {
      if (!open || inline) return undefined;
      function onKey(e) {
        if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); skipRef.current(); return; }
        if (e.key !== 'Tab') return;
        var bub = bubbleRef.current, list = gdFocusables(bub);
        if (!list.length) { e.preventDefault(); return; }
        var first = list[0], last = list[list.length - 1], cur = document.activeElement;
        if (!bub.contains(cur)) { e.preventDefault(); gdFocus(e.shiftKey ? last : first); }
        else if (e.shiftKey && (cur === first || cur === bub)) { e.preventDefault(); gdFocus(last); }
        else if (!e.shiftKey && cur === last) { e.preventDefault(); gdFocus(first); }
      }
      document.addEventListener('keydown', onKey, true);
      return function () { document.removeEventListener('keydown', onKey, true); };
    }, [open, inline]);

    if (!open) return null;

    /* target rect in layer coordinates */
    var W = size.w, H = size.h, r;
    var el = p.targetRef && p.targetRef.current;
    if (el && el.getBoundingClientRect) {
      var b = el.getBoundingClientRect();
      r = { x: b.left, y: b.top, w: b.width, h: b.height };
      if (inline && layerRef.current) { var lb = layerRef.current.getBoundingClientRect(); r.x -= lb.left; r.y -= lb.top; }
    } else if (p.target) r = { x: p.target.x || 0, y: p.target.y || 0, w: p.target.w || 0, h: p.target.h || 0 };
    else r = { x: Math.round(W / 2 - 84), y: 36, w: 168, h: 56 };
    var pad = p.padding !== undefined ? p.padding : 6;
    var hole = { x: r.x - pad, y: r.y - pad, w: r.w + pad * 2, h: r.h + pad * 2 };
    var cxm = hole.x + hole.w / 2, cym = hole.y + hole.h / 2;

    var BW = Math.min(p.width || 312, W - 24), BH = size.bh, GAP = 14, M = 12;
    var pl = p.placement || 'auto';
    if (pl === 'auto') pl = H - (hole.y + hole.h) >= BH + GAP + M ? 'bottom' : (hole.y >= BH + GAP + M ? 'top' : 'bottom');
    if (pl === 'right' && hole.x + hole.w + GAP + BW + M > W) pl = 'bottom';
    if (pl === 'left' && hole.x - GAP - BW < M) pl = 'bottom';
    var pos = { width: BW }, arrow;
    if (pl === 'top' || pl === 'bottom') {
      var left = gdClamp(cxm - BW / 2, M, W - BW - M);
      pos.left = left;
      if (pl === 'bottom') pos.top = hole.y + hole.h + GAP; else pos.bottom = H - hole.y + GAP;
      arrow = gdClamp(cxm - left, 24, BW - 24);
    } else {
      var top = gdClamp(cym - BH / 2, M, H - BH - M);
      pos.top = top;
      if (pl === 'right') pos.left = hole.x + hole.w + GAP; else pos.left = hole.x - GAP - BW;
      arrow = gdClamp(cym - top, 24, BH - 24);
    }
    pos['--jp-cm-ax'] = arrow + 'px';

    var dots = [];
    for (var i = 1; i <= total; i++) dots.push(h('i', { key: i, className: cx(i === step && 'jp-cm-dot-on', i < step && 'jp-cm-dot-done') }));
    var last = step >= total;

    var bubble = h('div', {
      ref: bubbleRef, role: 'dialog', 'aria-modal': inline ? undefined : true,
      'aria-labelledby': titleId, 'aria-describedby': textId, tabIndex: -1,
      className: cx('jp-cm-bubble', 'jp-cm-at-' + pl), style: pos
    },
      h('div', { className: 'jp-cm-headrow' },
        h('span', { className: 'jp-cm-dots', 'aria-hidden': true }, dots),
        h('span', { className: 'jp-cm-count' }, h('span', { className: 'jp-gd-sr' }, 'Bước '), step + '/' + total),
        h('button', { type: 'button', className: 'jp-cm-skip', onClick: skip }, p.skipLabel || 'Bỏ qua')),
      h('div', { className: 'jp-cm-main', key: 'm' + step },
        p.speaker ? h('div', { className: 'jp-cm-speaker' }, p.speaker) : null,
        h('div', null,
          h('h2', { id: titleId, className: 'jp-cm-title' }, p.title),
          h('p', { id: textId, className: 'jp-cm-text' }, p.text))),
      h('div', { className: 'jp-cm-actions' },
        step > 1 ? h(Button, { variant: 'secondary', onClick: back }, p.backLabel || 'Quay lại') : null,
        h(Button, { variant: 'primary', onClick: next, 'data-autofocus': true }, p.nextLabel || (last ? 'Đã hiểu' : 'Tiếp'))));

    var holeEl = h('div', { className: 'jp-cm-hole', 'aria-hidden': true, style: { transform: 'translate(' + hole.x + 'px,' + hole.y + 'px)', width: hole.w, height: hole.h, borderRadius: p.radius !== undefined ? p.radius : 14 } });

    if (inline) {
      return h('div', { ref: layerRef, className: cx('jp-cm-inline', p.className), style: Object.assign({ height: p.height || 320 }, p.style) },
        h('div', { className: 'jp-cm-mock', 'aria-hidden': true }, h('i'), h('i'), h('i'), h('i')),
        h('div', { className: 'jp-cm-fake', style: { left: r.x, top: r.y, width: r.w, height: r.h } },
          p.children !== undefined ? p.children : h('span', { className: 'jp-cm-fake-def' }, h(Icon, { name: 'target', size: 22, variant: 'duo' }))),
        holeEl, bubble);
    }
    return h('div', { ref: layerRef, className: cx('jp-cm-layer', p.className) },
      h('div', { className: 'jp-cm-catch', onClick: function (e) { e.stopPropagation(); } }),
      holeEl,
      h('div', { className: 'jp-gd-sr', 'aria-live': 'polite' }, 'Bước ' + step + '/' + total + ': ' + (typeof p.title === 'string' ? p.title : '')),
      bubble);
  }

  /* ---------- Popover ---------- */
  function Popover(p) {
    var o = gdUseOpen(p, false), open = o[0], setOpen = o[1];
    var placement = ['top', 'bottom', 'left', 'right'].indexOf(p.placement) >= 0 ? p.placement : 'bottom';
    var align = p.align === 'start' || p.align === 'end' ? p.align : 'center';
    var id = gdUseId(), titleId = gdUseId();
    var wrapRef = React.useRef(null), panelRef = React.useRef(null), userRef = React.useRef(false);
    var axS = React.useState(null);

    function focusTrigger() {
      var t = wrapRef.current && wrapRef.current.querySelector('.jp-pop-anchor');
      var f = t && (gdFocusables(t)[0] || t);
      if (f) gdFocus(f);
    }
    function toggle() { userRef.current = !open; setOpen(!open); }

    React.useLayoutEffect(function () {
      var t = wrapRef.current && wrapRef.current.querySelector('.jp-pop-anchor');
      if (!t) return;
      var half = Math.round((placement === 'left' || placement === 'right' ? t.offsetHeight : t.offsetWidth) / 2);
      if (half !== axS[0]) axS[1](half);
    });
    React.useEffect(function () {
      if (!open) return undefined;
      if (userRef.current && panelRef.current) gdFocus(panelRef.current);
      userRef.current = false;
      function down(e) { if (wrapRef.current && !wrapRef.current.contains(e.target)) setOpen(false); }
      function key(e) {
        if (e.key !== 'Escape') return;
        var inside = wrapRef.current && wrapRef.current.contains(document.activeElement);
        setOpen(false);
        if (inside) { e.stopPropagation(); focusTrigger(); }
      }
      document.addEventListener('pointerdown', down, true);
      document.addEventListener('keydown', key);
      return function () { document.removeEventListener('pointerdown', down, true); document.removeEventListener('keydown', key); };
    }, [open]);

    var a11y = { 'aria-expanded': open, 'aria-controls': id, 'aria-haspopup': 'dialog' };
    var trig = p.trigger;
    var anchor = React.isValidElement(trig)
      ? React.cloneElement(trig, Object.assign({}, a11y, { onClick: function (e) { if (trig.props.onClick) trig.props.onClick(e); if (!e.defaultPrevented) toggle(); } }))
      : h('button', Object.assign({ type: 'button', className: 'jp-pop-btn', onClick: toggle, 'aria-label': p.triggerLabel }, a11y), trig || h(Icon, { name: 'info', size: 20 }));

    var axStyle = {};
    if (p.width) axStyle['--jp-pop-w'] = typeof p.width === 'number' ? p.width + 'px' : p.width;
    if (align !== 'center' && axS[0] !== null) axStyle['--jp-pop-ax'] = Math.max(20, axS[0]) + 'px';

    return h('span', { ref: wrapRef, className: cx('jp-pop', p.className), style: p.style },
      h('span', { className: 'jp-pop-anchor' }, anchor),
      open ? h('div', {
        ref: panelRef, id: id, role: 'dialog', tabIndex: -1,
        'aria-labelledby': p.title ? titleId : undefined, 'aria-label': p.title ? undefined : (p.label || 'Chi tiết'),
        className: cx('jp-pop-panel', 'jp-pop-' + placement, 'jp-pop-al-' + align, p.tone === 'tip' && 'jp-pop-tip'), style: axStyle
      },
        p.title ? h('div', { className: 'jp-pop-head' },
          h('strong', { id: titleId, className: 'jp-pop-title' }, p.title),
          h('button', { type: 'button', className: 'jp-pop-close', 'aria-label': 'Đóng', onClick: function () { setOpen(false); focusTrigger(); } }, h(Icon, { name: 'close', size: 18 }))) : null,
        h('div', { className: 'jp-pop-body' }, p.children)) : null);
  }


  /* ===== kit.js ===== */
  /* ---------- kit: ProgressRing, MiniBars, Spotlight, SectionHeader, WordChip ---------- */
  /* exports: ProgressRing, MiniBars, Spotlight, SectionHeader, WordChip */

  /* helpers (prefixed kt1* so they never collide with other groups in the shared IIFE scope) */
  function kt1Uid() {
    var s = React.useState(function () { return 'jp-kt-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  function kt1Reduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function kt1Raf(fn) {
    return (typeof window !== 'undefined' && window.requestAnimationFrame) ? window.requestAnimationFrame(fn) : setTimeout(fn, 16);
  }
  function kt1Caf(id) {
    if (typeof window !== 'undefined' && window.cancelAnimationFrame) window.cancelAnimationFrame(id); else clearTimeout(id);
  }
  function kt1Num(v) { var n = +v; return isFinite(n) ? n : 0; }
  function kt1Fmt(v) { return typeof v === 'number' ? v.toLocaleString('vi-VN') : v; }
  function kt1Unit(unit) { unit = unit ? String(unit).trim() : ''; return !unit ? '' : (/^[%\/°]/.test(unit) ? unit : ' ' + unit); }
  function kt1Sr(text) { return h('span', { className: 'jp-kt-sr' }, text); }
  /* the value drawn on screen: starts at `from` and eases to `target` (counts up numbers, drives the ring arc) */
  function kt1Tween(target, animate, dur) {
    var st = React.useState(animate ? 0 : target), shown = st[0], setShown = st[1];
    var ref = React.useRef(animate ? 0 : target);
    React.useEffect(function () {
      if (!animate || kt1Reduced()) { ref.current = target; setShown(target); return undefined; }
      var from = ref.current, t0 = null, id;
      function step(t) {
        if (t0 == null) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        var e = 1 - Math.pow(1 - k, 4); /* ease-out quart — matches the arc's settle */
        var v = from + (target - from) * e;
        ref.current = v; setShown(v);
        if (k < 1) id = kt1Raf(step);
      }
      id = kt1Raf(step);
      return function () { kt1Caf(id); };
    }, [target, animate]);
    return shown;
  }
  /* returns false on the first paint, true one frame later — lets CSS transitions sweep in from 0 */
  function kt1Mounted(animate) {
    var s = React.useState(!animate), on = s[0], set = s[1];
    React.useEffect(function () {
      if (on) return undefined;
      var id1, id2;
      id1 = kt1Raf(function () { id2 = kt1Raf(function () { set(true); }); });
      return function () { kt1Caf(id1); kt1Caf(id2); };
    }, []);
    return on;
  }
  function kt1Action(a, cls, extra) {
    if (!a) return null;
    var kids = [a.iconStart ? h(Icon, { key: 'is', name: a.iconStart, size: 18 }) : null, h('span', { key: 'l' }, a.label), extra];
    var props = { className: cls, onClick: a.onClick, 'aria-label': a.ariaLabel };
    return a.href ? h('a', Object.assign(props, { href: a.href }), kids) : h('button', Object.assign(props, { type: 'button' }), kids);
  }

  /* ================= ProgressRing ================= */
  var KT1_RING_TONES = ['correct', 'ai', 'brand', 'yuzu', 'wrong', 'current'];
  function ProgressRing(p) {
    var max = p.max > 0 ? p.max : 100;
    var v = Math.max(0, Math.min(kt1Num(p.value), max));
    var pct = (v / max) * 100;
    var size = p.size || 64;
    var sw = p.stroke || Math.max(4, Math.round(size / 9));
    var r = (size - sw) / 2;
    var animate = p.animate !== false;
    var tone = p.tone && p.tone !== 'auto' && KT1_RING_TONES.indexOf(p.tone) >= 0 ? p.tone : (pct < 60 ? 'wrong' : 'correct');
    var mounted = kt1Mounted(animate);
    var shown = kt1Tween(pct, animate, 1000);
    var drawPct = mounted ? pct : 0;
    var showValue = p.showValue !== false;
    var pctText = Math.round(pct) + '%';
    /* centre text: ~27% of the ring, shrunk so longer strings ("100%", "12/20") stay inside the hole */
    var chars = p.valueText != null ? String(p.valueText).length : String(Math.round(pct)).length + 0.56;
    var fs = Math.max(10, Math.round(Math.min(size * 0.27, (size - 2 * sw) * 0.72 / (chars * 0.68))));
    var center = p.children != null ? p.children
      : !showValue ? null
      : p.valueText != null ? h('span', { className: 'jp-kt-ring-text' }, p.valueText)
      : h('span', { className: 'jp-kt-ring-text' }, Math.round(shown), h('small', null, '%'));
    var rest = omit(p, ['value', 'max', 'size', 'stroke', 'tone', 'track', 'showValue', 'valueText', 'label', 'animate', 'className', 'style', 'children']);
    return h('div', Object.assign({}, rest, {
      className: cx('jp-kt-ring', 'jp-kt-ring-' + tone, p.track === 'light' && 'jp-kt-ring-light', animate && 'jp-kt-ring-anim', pct >= 100 && 'jp-kt-ring-full', p.className),
      style: Object.assign({ width: size, height: size, '--kt-ring-fs': fs + 'px' }, p.style),
      role: 'progressbar', 'aria-label': p.label || undefined,
      'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': v,
      'aria-valuetext': p.valueText != null ? String(p.valueText) : pctText
    }),
    h('svg', { className: 'jp-kt-ring-svg', width: size, height: size, viewBox: '0 0 ' + size + ' ' + size, 'aria-hidden': true, focusable: 'false' },
      h('circle', { className: 'jp-kt-ring-track', cx: size / 2, cy: size / 2, r: r, strokeWidth: sw, fill: 'none' }),
      h('circle', {
        className: 'jp-kt-ring-arc', cx: size / 2, cy: size / 2, r: r, strokeWidth: sw, fill: 'none',
        pathLength: 100, strokeDasharray: '100 100', strokeDashoffset: 100 - drawPct, strokeLinecap: 'round',
        style: { opacity: drawPct <= 0 ? 0 : 1 }
      })),
    center != null ? h('span', { className: 'jp-kt-ring-center', 'aria-hidden': true }, center) : null);
  }

  /* ================= MiniBars ================= */
  function MiniBars(p) {
    var id = kt1Uid();
    var data = (p.data || []).map(function (d) { return { label: d.label, value: Math.max(0, kt1Num(d.value)) }; });
    var top = p.max > 0 ? p.max : Math.max.apply(null, data.map(function (d) { return d.value; }).concat([1]));
    var height = p.height || 72;
    var hl = p.highlight === undefined ? 0 : p.highlight;
    var animate = p.animate !== false;
    var showLabels = p.showLabels !== false;
    var tipOn = p.tooltip !== false;
    var as = React.useState(null), active = as[0], setActive = as[1];
    var tipIdx = active != null ? active : (hl != null && hl >= 0 && hl < data.length ? hl : null);
    var unit = p.unit || '';
    var fmt = p.formatValue || function (v) { return kt1Fmt(v) + kt1Unit(unit); };
    var tone = p.tone || 'brand';
    var olRef = React.useRef(null), tipRef = React.useRef(null);
    /* one tab stop for the whole chart; arrows / Home / End walk the bars */
    var rove = active != null ? active : (hl != null && hl >= 0 && hl < data.length ? hl : 0);
    function kt1BarKeys(e, i, n) {
      var k = e.key, j = i;
      if (k === 'ArrowRight' || k === 'ArrowDown') j = Math.min(n - 1, i + 1);
      else if (k === 'ArrowLeft' || k === 'ArrowUp') j = Math.max(0, i - 1);
      else if (k === 'Home') j = 0;
      else if (k === 'End') j = n - 1;
      else return;
      e.preventDefault();
      var btn = olRef.current && olRef.current.querySelectorAll('.jp-kt-bars-col')[j];
      if (btn) btn.focus();
    }
    /* keep the bubble inside the chart: shift it sideways, the arrow stays over its bar */
    React.useLayoutEffect(function () {
      var el = tipRef.current, ol = olRef.current;
      if (!el || !ol || !el.parentNode) return;
      var col = el.parentNode.getBoundingClientRect(), o = ol.getBoundingClientRect();
      var w = el.offsetWidth, c = col.left + col.width / 2;
      var dx = Math.max(o.left - (c - w / 2), Math.min(0, o.right - (c + w / 2)));
      el.style.setProperty('--kt-tip-dx', Math.round(dx) + 'px');
    });
    return h('div', {
      className: cx('jp-kt-bars', 'jp-kt-bars-' + tone, animate && 'jp-kt-bars-anim', tipOn && 'jp-kt-bars-tips', p.className),
      style: Object.assign({ '--kt-bars-h': height + 'px', '--kt-bars-n': data.length }, p.style)
    },
    h('ol', { ref: olRef, className: 'jp-kt-bars-list', 'aria-label': p.label || undefined, onMouseLeave: function () { setActive(null); } },
      data.map(function (d, i) {
        var frac = top > 0 ? Math.min(1, d.value / top) : 0;
        var isHl = i === hl;
        var sr = d.label + ': ' + fmt(d.value);
        var barKids = [
          h('span', { key: 't', className: 'jp-kt-bars-track', 'aria-hidden': true },
            h('span', {
              className: cx('jp-kt-bars-fill', d.value === 0 && 'jp-kt-bars-zero'),
              style: { height: d.value === 0 ? undefined : 'max(6px, ' + (frac * 100).toFixed(2) + '%)', animationDelay: (i * 60) + 'ms' }
            })),
          tipOn && tipIdx === i ? h('span', {
            key: 'tip', ref: tipRef, className: 'jp-kt-bars-tip', 'aria-hidden': true,
            style: { bottom: 'calc(' + (frac * 100).toFixed(2) + '% + 6px)', animationDelay: animate && active == null ? (data.length * 60 + 260) + 'ms' : '0ms' }
          }, fmt(d.value)) : null
        ];
        var bar = p.onSelect
          ? h('button', {
            type: 'button', className: 'jp-kt-bars-col', 'aria-label': sr, 'aria-current': isHl ? 'true' : undefined,
            tabIndex: i === rove ? 0 : -1,
            onClick: function () { p.onSelect(i); }, onFocus: function () { setActive(i); }, onBlur: function () { setActive(null); },
            onKeyDown: function (e) { kt1BarKeys(e, i, data.length); }
          }, barKids)
          : h('span', { className: 'jp-kt-bars-col' }, barKids, kt1Sr(sr));
        return h('li', {
          key: i, className: cx('jp-kt-bars-item', isHl && 'jp-kt-bars-hl', active === i && 'jp-kt-bars-active'),
          onMouseEnter: function () { setActive(i); }
        },
        bar,
        showLabels ? h('span', { className: 'jp-kt-bars-label', 'aria-hidden': true, id: id + '-' + i }, d.label) : null);
      })));
  }

  /* ================= Spotlight ================= */
  function kt1Star(cls) {
    return h('svg', { className: cls, viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' },
      h('path', { d: 'M12 1.5 C12.9 8.2 15.8 11.1 22.5 12 C15.8 12.9 12.9 15.8 12 22.5 C11.1 15.8 8.2 12.9 1.5 12 C8.2 11.1 11.1 8.2 12 1.5 Z' }));
  }
  function Spotlight(p) {
    var id = kt1Uid();
    var tone = ['brand', 'ai', 'yuzu'].indexOf(p.tone) >= 0 ? p.tone : 'brand';
    var size = p.size === 'lg' ? 'lg' : 'md';
    var lvl = Math.min(6, Math.max(1, p.headingLevel || 2));
    var stats = p.stats || [];
    var actions = p.actions || [];
    var hasArt = p.children != null && p.children !== false;
    var rest = omit(p, ['eyebrow', 'eyebrowIcon', 'title', 'subtitle', 'stats', 'actions', 'tone', 'size', 'sparkle', 'headingLevel', 'className', 'children', 'animate']);
    return h('section', Object.assign({}, rest, {
      className: cx('jp-kt-sp', 'jp-kt-sp-' + tone, 'jp-kt-sp-' + size, p.animate !== false && 'jp-kt-sp-anim', hasArt && 'jp-kt-sp-has-art', p.className),
      'aria-labelledby': p.title ? id + '-t' : undefined
    }),
    h('span', { className: 'jp-kt-sp-decor', 'aria-hidden': true },
      h('span', { className: 'jp-kt-sp-c1' }), h('span', { className: 'jp-kt-sp-c2' }), h('span', { className: 'jp-kt-sp-c3' }),
      p.sparkle !== false ? [kt1Star('jp-kt-sp-star jp-kt-sp-s1'), kt1Star('jp-kt-sp-star jp-kt-sp-s2'), kt1Star('jp-kt-sp-star jp-kt-sp-s3')].map(function (s, i) { return h(React.Fragment, { key: i }, s); }) : null),
    h('div', { className: 'jp-kt-sp-body' },
      h('div', { className: 'jp-kt-sp-copy' },
        p.eyebrow ? h('p', { className: 'jp-kt-sp-eyebrow' }, p.eyebrowIcon ? h(Icon, { name: p.eyebrowIcon, size: 16, variant: 'duo' }) : null, p.eyebrow) : null,
        p.title ? h('h' + lvl, { className: 'jp-kt-sp-title', id: id + '-t' }, p.title) : null,
        p.subtitle ? h('p', { className: 'jp-kt-sp-sub' }, p.subtitle) : null,
        stats.length ? h('dl', { className: 'jp-kt-sp-stats' }, stats.map(function (s, i) {
          return h('div', { key: i, className: 'jp-kt-sp-stat' },
            h('dt', { className: 'jp-kt-sp-stat-label' }, s.icon ? h(Icon, { name: s.icon, size: 14, weight: 'bold' }) : null, s.label),
            h('dd', { className: 'jp-kt-sp-stat-value' }, kt1Fmt(s.value),
              s.unit ? h('span', { className: cx('jp-kt-sp-stat-unit', /^[\/%]/.test(String(s.unit)) && 'jp-kt-sp-stat-tight') }, s.unit) : null));
        })) : null,
        actions.length ? h('div', { className: 'jp-kt-sp-actions' }, actions.map(function (a, i) {
          var v = a.variant || (i === 0 ? 'dark' : 'ghost');
          return h(React.Fragment, { key: i }, kt1Action(
            { label: a.label, href: a.href, onClick: a.onClick, ariaLabel: a.ariaLabel },
            cx('jp-kt-sp-btn', 'jp-kt-sp-btn-' + (v === 'ghost' ? 'ghost' : 'dark')),
            a.icon ? h(Icon, { key: 'i', name: a.icon, size: 18, weight: 'bold' }) : null));
        })) : null),
      hasArt ? h('div', { className: 'jp-kt-sp-art' }, p.children) : null));
  }

  /* ================= SectionHeader ================= */
  function SectionHeader(p) {
    var auto = kt1Uid();
    var id = p.id || auto;
    var lvl = Math.min(6, Math.max(1, p.headingLevel || 2));
    var size = p.size === 'lg' ? 'lg' : 'md';
    var a = p.action;
    var rest = omit(p, ['title', 'count', 'meta', 'action', 'headingLevel', 'size', 'lang', 'id', 'className', 'children']);
    return h('div', Object.assign({}, rest, { className: cx('jp-kt-sh', 'jp-kt-sh-' + size, p.meta && 'jp-kt-sh-has-meta', p.className) }),
      h('div', { className: 'jp-kt-sh-main' },
        h('h' + lvl, { className: 'jp-kt-sh-title', id: id },
          h('span', { lang: p.lang || undefined }, p.title),
          p.count != null && p.count !== '' ? h('span', { className: 'jp-kt-sh-count' }, kt1Fmt(p.count)) : null),
        p.meta ? h('p', { className: 'jp-kt-sh-meta' }, p.meta) : null),
      p.children,
      a ? kt1Action({ label: a.label, href: a.href, onClick: a.onClick, ariaLabel: a.ariaLabel }, 'jp-kt-sh-action',
        h(Icon, { key: 'i', name: a.icon || 'forward', size: 18, weight: 'bold' })) : null);
  }

  /* ================= WordChip ================= */
  function WordChip(p) {
    var id = kt1Uid();
    var playable = p.playable !== false;
    var size = p.size === 'sm' ? 'sm' : 'md';
    var lv = p.level ? String(p.level).toUpperCase() : null;
    var playing = !!p.playing && playable;
    var hasDesc = p.reading || p.meaning;
    var kids = [
      playable ? h('span', { key: 'sp', className: 'jp-kt-wc-play', 'aria-hidden': true },
        playing ? h('span', { className: 'jp-kt-wc-eq' }, h('i'), h('i'), h('i'), h('i'))
          : h(Icon, { name: 'volume', size: size === 'sm' ? 16 : 18, variant: 'duo' })) : null,
      h('span', { key: 'w', className: 'jp-kt-wc-jp' },
        p.reading ? h('span', { className: 'jp-kt-wc-reading', lang: 'ja', 'aria-hidden': playable ? true : undefined }, p.reading) : null,
        h('span', { className: 'jp-kt-wc-word', lang: 'ja' }, p.word)),
      p.meaning ? h('span', { key: 'm', className: 'jp-kt-wc-meaning', 'aria-hidden': playable ? true : undefined }, p.meaning) : null,
      lv ? h('span', { key: 'l', className: cx('jp-kt-wc-level', 'jp-kt-wc-' + lv.toLowerCase()), title: 'JLPT ' + lv }, lv) : null,
      playable && hasDesc ? h('span', { key: 'd', id: id + '-d', className: 'jp-kt-sr' },
        p.reading ? h('span', { lang: 'ja' }, p.reading) : null, p.reading && p.meaning ? ', ' : null, p.meaning || null) : null
    ];
    var cls = cx('jp-kt-wc', 'jp-kt-wc-' + size, playable && 'jp-kt-wc-btn', playing && 'jp-kt-wc-playing', p.className);
    if (!playable) return h('span', { className: cls, style: p.style }, kids);
    var rest = omit(p, ['word', 'reading', 'meaning', 'level', 'playable', 'onPlay', 'playing', 'size', 'className', 'style', 'children']);
    return h('button', Object.assign({ type: 'button' }, rest, {
      className: cls, style: p.style,
      'aria-label': p['aria-label'] || ('Nghe phát âm ' + (typeof p.word === 'string' ? p.word : '')).trim(),
      'aria-describedby': hasDesc ? id + '-d' : undefined,
      onClick: function (e) { if (p.onPlay) p.onPlay(e); if (p.onClick) p.onClick(e); }
    }), kids);
  }


  /* ===== kit2.js ===== */
  /* ---------- kit2: Slider, DatePicker, DictionaryCard, KanjiStroke ---------- */
  /* exports: Slider, DatePicker, DictionaryCard, KanjiStroke */

  /* helpers (prefixed kt2* so they never collide with other groups in the shared IIFE scope) */
  function kt2Uid() {
    var s = React.useState(function () { return 'jp-k2-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  /* controlled-or-uncontrolled value: returns [value, set, latestRef]; set() skips no-op changes */
  function kt2Control(value, def, onChange) {
    var s = React.useState(def);
    var ctrl = value !== undefined;
    var cur = ctrl ? value : s[0];
    var ref = React.useRef(cur);
    ref.current = cur;
    return [cur, function (v) {
      if (v === ref.current) return;
      ref.current = v;
      if (!ctrl) s[1](v);
      if (onChange) onChange(v);
    }, ref];
  }
  function kt2Clamp(v, lo, hi) { return Math.min(hi, Math.max(lo, v)); }
  function kt2Decimals(n) { var s = String(n), i = s.indexOf('.'); return i < 0 ? 0 : s.length - i - 1; }
  /* Vietnamese number: 1.240 · 0,75 */
  function kt2Num(v) {
    var r = Math.round(v * 1000) / 1000;
    var parts = String(Math.abs(r)).split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return (r < 0 ? '−' : '') + parts.join(',');
  }
  var kt2LayoutEffect = typeof document !== 'undefined' && document.createElement ? React.useLayoutEffect : React.useEffect;
  function kt2ReducedMotion() {
    var mq = typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;
    var s = React.useState(mq ? mq.matches : false);
    React.useEffect(function () {
      if (!mq) return undefined;
      function f() { s[1](mq.matches); }
      if (mq.addEventListener) mq.addEventListener('change', f); else if (mq.addListener) mq.addListener(f);
      return function () { if (mq.removeEventListener) mq.removeEventListener('change', f); else if (mq.removeListener) mq.removeListener(f); };
    }, []);
    return s[0];
  }

  /* ================= Slider ================= */
  function kt2SlMarks(list, min, max) {
    return (list || []).map(function (m) {
      return (m !== null && typeof m === 'object') ? { value: +m.value, label: m.label } : { value: +m, label: kt2Num(+m) };
    }).filter(function (m) { return !isNaN(m.value) && m.value >= min && m.value <= max; })
      .sort(function (a, b) { return a.value - b.value; });
  }
  function kt2SlText(p, v) {
    if (typeof p.valueText === 'function') return String(p.valueText(v));
    var n = kt2Num(v);
    if (typeof p.valueText === 'string') return p.valueText.indexOf('{value}') >= 0 ? p.valueText.replace('{value}', n) : p.valueText;
    if (p.unit) return n + (/^[A-Za-zÀ-ỹ]/.test(p.unit) ? ' ' : '') + p.unit;
    return n;
  }

  function Slider(p) {
    var id = kt2Uid();
    var min = p.min != null ? +p.min : 0;
    var max = p.max != null ? +p.max : 100;
    if (!(max > min)) max = min + 1;
    var step = p.step > 0 ? +p.step : 1;
    var dec = Math.max(kt2Decimals(step), kt2Decimals(min));
    var marks = kt2SlMarks(p.marks, min, max);
    var snapMarks = !!p.snapToMarks && marks.length > 1;
    var tone = p.tone === 'brand' ? 'brand' : 'ai';
    var disabled = !!p.disabled;

    function norm(v) {
      v = +v;
      if (isNaN(v)) v = min;
      if (snapMarks) {
        var best = marks[0].value;
        marks.forEach(function (m) { if (Math.abs(m.value - v) < Math.abs(best - v)) best = m.value; });
        return best;
      }
      v = min + Math.round((v - min) / step) * step;
      v = +v.toFixed(dec);
      return kt2Clamp(v, min, max);
    }
    var st = kt2Control(p.value, p.defaultValue != null ? p.defaultValue : min, p.onChange);
    var value = norm(st[0]);
    var setValue = function (v) { st[1](norm(v)); };

    var railRef = React.useRef(null), thumbRef = React.useRef(null), dragRef = React.useRef(false);
    var as = React.useState(false), active = as[0], setActive = as[1];
    var ms = React.useState(false), moving = ms[0], setMoving = ms[1];

    function commit() { if (p.onChangeEnd) p.onChangeEnd(st[2].current); }
    function fromX(x) {
      var r = railRef.current.getBoundingClientRect();
      var f = r.width ? kt2Clamp((x - r.left) / r.width, 0, 1) : 0;
      var v = min + f * (max - min);
      if (!snapMarks) {
        /* magnet: within 2% of the range, a mark wins */
        var tol = (max - min) * 0.02;
        marks.forEach(function (m) { if (Math.abs(m.value - v) <= tol) v = m.value; });
      }
      return v;
    }
    function down(e) {
      if (disabled || (e.button != null && e.button !== 0)) return;
      e.preventDefault();
      if (thumbRef.current) { try { thumbRef.current.focus({ preventScroll: true }); } catch (err) { thumbRef.current.focus(); } }
      if (e.currentTarget.setPointerCapture && e.pointerId != null) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch (err) { /* noop */ } }
      dragRef.current = true;
      setActive(true);
      setValue(fromX(e.clientX));
    }
    function move(e) {
      if (!dragRef.current) return;
      if (!moving) setMoving(true);
      setValue(fromX(e.clientX));
    }
    function up() {
      if (!dragRef.current) return;
      dragRef.current = false;
      setActive(false); setMoving(false);
      commit();
    }
    function key(e) {
      if (disabled) return;
      var k = e.key, v = value;
      if (snapMarks) {
        var idx = 0;
        marks.forEach(function (m, i) { if (m.value === value) idx = i; });
        if (k === 'ArrowRight' || k === 'ArrowUp' || k === 'PageUp') idx++;
        else if (k === 'ArrowLeft' || k === 'ArrowDown' || k === 'PageDown') idx--;
        else if (k === 'Home') idx = 0;
        else if (k === 'End') idx = marks.length - 1;
        else return;
        v = marks[kt2Clamp(idx, 0, marks.length - 1)].value;
      } else {
        var big = step * Math.max(1, Math.round((max - min) / step / 10));
        if (k === 'ArrowRight' || k === 'ArrowUp') v += step;
        else if (k === 'ArrowLeft' || k === 'ArrowDown') v -= step;
        else if (k === 'PageUp') v += big;
        else if (k === 'PageDown') v -= big;
        else if (k === 'Home') v = min;
        else if (k === 'End') v = max;
        else return;
      }
      e.preventDefault();
      setValue(v);
      commit();
    }

    var pct = function (v) { return (v - min) / (max - min) * 100; };
    var txt = kt2SlText(p, value);
    var bubble = p.showBubble !== false;
    var showVal = p.label && !p.hideValue;
    var hintId = p.hint ? id + '-h' : undefined;

    return h('div', {
      className: cx('jp-k2-sl', 'jp-k2-sl-' + tone, disabled && 'jp-k2-sl-disabled', active && 'jp-k2-sl-active', moving && 'jp-k2-sl-moving',
        p.showBubble === 'always' && 'jp-k2-sl-always', marks.some(function (m) { return m.label; }) && 'jp-k2-sl-has-marks', p.className),
      style: p.style
    },
    p.label ? h('div', { className: 'jp-k2-sl-head' },
      h('span', { id: id + '-l', className: 'jp-k2-sl-label' }, p.label),
      showVal ? h('span', { className: 'jp-k2-sl-value', 'aria-hidden': true }, txt) : null) : null,
    h('div', {
      className: 'jp-k2-sl-ctl', onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up, onLostPointerCapture: up
    },
    h('div', { ref: railRef, className: 'jp-k2-sl-rail' },
      h('div', { className: 'jp-k2-sl-fill', style: { width: pct(value) + '%' } }),
      marks.map(function (m) {
        if (m.value === min || m.value === max) return null;
        return h('span', { key: m.value, className: cx('jp-k2-sl-tick', m.value <= value && 'jp-k2-sl-tick-on'), style: { left: pct(m.value) + '%' } });
      }),
      h('div', {
        ref: thumbRef, role: 'slider', tabIndex: disabled ? -1 : 0, className: 'jp-k2-sl-thumb', style: { left: pct(value) + '%' },
        'aria-valuemin': min, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-valuetext': txt, 'aria-orientation': 'horizontal',
        'aria-labelledby': p.label ? id + '-l' : p['aria-labelledby'], 'aria-label': p.label ? undefined : p['aria-label'],
        'aria-describedby': hintId, 'aria-disabled': disabled || undefined, onKeyDown: key
      },
      bubble ? h('span', { className: 'jp-k2-sl-bubble', 'aria-hidden': true }, txt) : null)),
    marks.some(function (m) { return m.label; }) ? h('div', { className: 'jp-k2-sl-marks', 'aria-hidden': true }, marks.map(function (m) {
      if (!m.label) return null;
      var at = pct(m.value);
      return h('span', {
        key: m.value, style: { left: at + '%' },
        className: cx('jp-k2-sl-mark', m.value === value && 'jp-k2-sl-mark-on', at === 0 && 'jp-k2-sl-mark-start', at === 100 && 'jp-k2-sl-mark-end')
      }, m.label);
    })) : null),
    p.hint ? h('p', { id: hintId, className: 'jp-k2-sl-hint' }, p.hint) : null,
    p.name ? h('input', { type: 'hidden', name: p.name, value: value }) : null);
  }

  /* ================= DatePicker ================= */
  var KT2_WD = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
  var KT2_WD_FULL = ['Thứ Hai', 'Thứ Ba', 'Thứ Tư', 'Thứ Năm', 'Thứ Sáu', 'Thứ Bảy', 'Chủ nhật'];
  function kt2Pad(n) { return (n < 10 ? '0' : '') + n; }
  function kt2Iso(y, m, d) { return y + '-' + kt2Pad(m + 1) + '-' + kt2Pad(d); } /* m: 0-based */
  function kt2Parse(s) {
    var m = /^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?/.exec(s || '');
    return m ? { y: +m[1], m: +m[2] - 1, d: m[3] ? +m[3] : 1 } : null;
  }
  function kt2D(iso) { var q = kt2Parse(iso); return new Date(q.y, q.m, q.d, 12); }
  function kt2ToIso(dt) { return kt2Iso(dt.getFullYear(), dt.getMonth(), dt.getDate()); }
  function kt2AddDays(iso, n) { var d = kt2D(iso); d.setDate(d.getDate() + n); return kt2ToIso(d); }
  function kt2AddMonths(iso, n) {
    var q = kt2Parse(iso), t = new Date(q.y, q.m + n, 1, 12);
    var last = new Date(t.getFullYear(), t.getMonth() + 1, 0, 12).getDate();
    return kt2Iso(t.getFullYear(), t.getMonth(), Math.min(q.d, last));
  }
  function kt2Wd(iso) { return (kt2D(iso).getDay() + 6) % 7; } /* Monday = 0 */
  function kt2MonthOf(iso) { return iso.slice(0, 7); }
  function kt2NormMonth(s) { var q = kt2Parse(s); return q ? kt2Iso(q.y, q.m, 1).slice(0, 7) : null; }
  function kt2MonthTitle(month) { var q = kt2Parse(month); return 'Tháng ' + (q.m + 1) + '/' + q.y; }

  function DatePicker(p) {
    var id = kt2Uid();
    var today = (kt2Parse(p.today) && p.today.slice(0, 10)) || kt2ToIso(new Date());
    var min = p.min || null, max = p.max || null;
    function clampIso(iso) { if (min && iso < min) return min; if (max && iso > max) return max; return iso; }
    function enabled(iso) { return !(min && iso < min) && !(max && iso > max) && !(p.isDateDisabled && p.isDateDisabled(iso)); }

    var sel = kt2Control(p.value, p.defaultValue || null, p.onChange);
    var selected = sel[0] || null;
    var mon = kt2Control(p.month !== undefined ? kt2NormMonth(p.month) : undefined,
      kt2MonthOf(p.defaultMonth ? kt2NormMonth(p.defaultMonth) + '-01' : (selected || clampIso(today))), p.onMonthChange);
    var month = mon[0];
    var fs = React.useState(null), focusIso = fs[0], setFocus = fs[1];
    var ds = React.useState(null), dir = ds[0], setDir = ds[1];
    var wantFocus = React.useRef(false);
    var gridRef = React.useRef(null);

    var first = month + '-01';
    var lastDay = new Date(kt2D(first).getFullYear(), kt2D(first).getMonth() + 1, 0, 12).getDate();
    function inMonth(iso) { return iso && kt2MonthOf(iso) === month; }
    var fd = inMonth(focusIso) ? focusIso : (inMonth(selected) && enabled(selected)) ? selected : (inMonth(today) && enabled(today)) ? today : (function () {
      for (var d = 1; d <= lastDay; d++) { var iso = month + '-' + kt2Pad(d); if (enabled(iso)) return iso; }
      return first;
    })();

    React.useEffect(function () {
      if (!wantFocus.current) return;
      wantFocus.current = false;
      var el = gridRef.current && gridRef.current.querySelector('[data-iso="' + fd + '"]');
      if (el) el.focus();
    });

    var prevMonth = kt2MonthOf(kt2AddMonths(first, -1)), nextMonth = kt2MonthOf(kt2AddMonths(first, 1));
    var prevOff = !!(min && prevMonth < kt2MonthOf(min)), nextOff = !!(max && nextMonth > kt2MonthOf(max));

    function goMonth(m, focus, grabFocus) {
      if (m === month) return;
      setDir(m > month ? 'next' : 'prev');
      setFocus(focus || null);
      if (grabFocus) wantFocus.current = true;
      mon[1](m);
    }
    function nav(delta) {
      var m = delta < 0 ? prevMonth : nextMonth;
      var target = clampIso(kt2AddMonths(fd, delta));
      /* the button the user pressed becomes disabled at the range edge: hand focus to the grid */
      var edge = delta < 0 ? (min && kt2MonthOf(kt2AddMonths(m + '-01', -1)) < kt2MonthOf(min)) : (max && kt2MonthOf(kt2AddMonths(m + '-01', 1)) > kt2MonthOf(max));
      goMonth(m, kt2MonthOf(target) === m ? target : null, !!edge);
    }
    function moveFocus(iso) {
      iso = clampIso(iso);
      wantFocus.current = true;
      if (kt2MonthOf(iso) !== month) goMonth(kt2MonthOf(iso), iso, true);
      else setFocus(iso);
    }
    function key(e) {
      var k = e.key, n;
      if (k === 'ArrowLeft') n = kt2AddDays(fd, -1);
      else if (k === 'ArrowRight') n = kt2AddDays(fd, 1);
      else if (k === 'ArrowUp') n = kt2AddDays(fd, -7);
      else if (k === 'ArrowDown') n = kt2AddDays(fd, 7);
      else if (k === 'Home') n = kt2AddDays(fd, -kt2Wd(fd));
      else if (k === 'End') n = kt2AddDays(fd, 6 - kt2Wd(fd));
      else if (k === 'PageUp') n = kt2AddMonths(fd, e.shiftKey ? -12 : -1);
      else if (k === 'PageDown') n = kt2AddMonths(fd, e.shiftKey ? 12 : 1);
      else return;
      e.preventDefault();
      moveFocus(n);
    }
    function pick(iso) {
      if (!enabled(iso)) return;
      setFocus(iso);
      sel[1](iso);
    }

    var hl = {};
    (p.highlights || []).forEach(function (x) { if (x && x.date && !hl[x.date]) hl[x.date] = x; });
    var monthHl = (p.highlights || []).filter(function (x) { return x && inMonth(x.date); })
      .sort(function (a, b) { return a.date < b.date ? -1 : 1; });

    var start = kt2AddDays(first, -kt2Wd(first));
    var rows = [];
    for (var r = 0; r < 6; r++) {
      var cells = [];
      for (var c = 0; c < 7; c++) {
        var iso = kt2AddDays(start, r * 7 + c);
        var q = kt2Parse(iso);
        if (!inMonth(iso)) {
          cells.push(h('td', { key: iso, className: 'jp-k2-dp-cell jp-k2-dp-out' }, h('span', { className: 'jp-k2-dp-outnum', 'aria-hidden': true }, q.d)));
          continue;
        }
        var x = hl[iso], isSel = iso === selected, isToday = iso === today, off = !enabled(iso);
        var name = KT2_WD_FULL[c] + ', ' + q.d + ' tháng ' + (q.m + 1) + ' năm ' + q.y + (isToday ? ', hôm nay' : '') + (x && x.label ? ', ' + x.label : '');
        cells.push(h('td', { key: iso, className: 'jp-k2-dp-cell', 'aria-selected': isSel },
          h('button', {
            type: 'button', tabIndex: iso === fd ? 0 : -1, 'data-iso': iso, 'aria-label': name,
            'aria-current': isToday ? 'date' : undefined, 'aria-disabled': off || undefined,
            className: cx('jp-k2-dp-day', 'jp-k2-dp-c' + c, isSel && 'jp-k2-dp-sel', isToday && 'jp-k2-dp-today', off && 'jp-k2-dp-off',
              x && 'jp-k2-dp-hl jp-k2-dp-hl-' + (x.tone === 'brand' || x.tone === 'ai' ? x.tone : 'yuzu')),
            onClick: (function (d) { return function () { pick(d); }; })(iso),
            onFocus: (function (d) { return function () { if (d !== focusIso) setFocus(d); }; })(iso)
          },
          h('span', { className: 'jp-k2-dp-num' }, q.d),
          x ? h('span', { className: 'jp-k2-dp-dot', 'aria-hidden': true }) : null,
          x && x.label ? h('span', { className: 'jp-k2-dp-tip', 'aria-hidden': true }, x.label) : null)));
      }
      rows.push(h('tr', { key: r }, cells));
    }

    function goToday() { goMonth(kt2MonthOf(today), today, true); }
    var showToday = p.showToday !== false && kt2MonthOf(today) !== month && enabled(today);
    var titleId = id + '-t', labelId = p.label ? id + '-l' : null;

    return h('div', { className: cx('jp-k2-dp', p.bare && 'jp-k2-dp-bare', p.className), style: p.style },
      p.label ? h('div', { className: 'jp-k2-dp-top' },
        h('p', { id: labelId, className: 'jp-k2-dp-label' }, p.label),
        showToday ? h('button', { type: 'button', className: 'jp-k2-dp-todaybtn', onClick: goToday },
          h(Icon, { name: 'calendar', size: 14, weight: 'bold' }), 'Hôm nay') : null) : null,
      h('div', { className: 'jp-k2-dp-head' },
        h('div', { id: titleId, className: 'jp-k2-dp-title', 'aria-live': 'polite' },
          h('span', { key: month, className: cx('jp-k2-dp-title-in', dir && 'jp-k2-dp-' + dir) }, kt2MonthTitle(month))),
        !p.label && showToday ? h('button', { type: 'button', className: 'jp-k2-dp-nav jp-k2-dp-todayicon', 'aria-label': 'Về hôm nay', title: 'Về hôm nay', onClick: goToday },
          h(Icon, { name: 'calendar', size: 20 })) : null,
        h('div', { className: 'jp-k2-dp-navs' },
          h('button', { type: 'button', className: 'jp-k2-dp-nav', 'aria-label': 'Tháng trước', disabled: prevOff, onClick: function () { nav(-1); } }, h(Icon, { name: 'back', size: 20, weight: 'bold' })),
          h('button', { type: 'button', className: 'jp-k2-dp-nav', 'aria-label': 'Tháng sau', disabled: nextOff, onClick: function () { nav(1); } }, h(Icon, { name: 'forward', size: 20, weight: 'bold' })))),
      h('div', { className: 'jp-k2-dp-gridwrap' },
        h('table', { ref: gridRef, role: 'grid', className: 'jp-k2-dp-grid', 'aria-labelledby': labelId ? labelId + ' ' + titleId : titleId, onKeyDown: key },
          h('thead', null, h('tr', null, KT2_WD.map(function (w, i) {
            return h('th', { key: w, scope: 'col', abbr: KT2_WD_FULL[i], className: 'jp-k2-dp-wd' }, h('span', { 'aria-hidden': true }, w), h('span', { className: 'jp-k2-sr' }, KT2_WD_FULL[i]));
          }))),
          h('tbody', { key: month, className: cx('jp-k2-dp-body', dir && 'jp-k2-dp-' + dir) }, rows))),
      monthHl.length && p.legend !== false ? h('ul', { className: 'jp-k2-dp-legend', key: 'lg-' + month }, monthHl.map(function (x) {
        var q = kt2Parse(x.date);
        return h('li', { key: x.date, className: 'jp-k2-dp-lg jp-k2-dp-hl-' + (x.tone === 'brand' || x.tone === 'ai' ? x.tone : 'yuzu') },
          h('span', { className: 'jp-k2-dp-lgdot', 'aria-hidden': true }),
          h('span', { className: 'jp-k2-dp-lgdate' }, KT2_WD[kt2Wd(x.date)] + ' ' + q.d + '/' + (q.m + 1)),
          h('span', { className: 'jp-k2-dp-lgtext' }, x.label));
      })) : null);
  }

  /* ================= DictionaryCard ================= */
  function kt2MarkWord(text, word) {
    if (!word || typeof text !== 'string' || text.indexOf(word) < 0) return text;
    var out = [];
    text.split(word).forEach(function (s, i) {
      if (i) out.push(h('mark', { key: 'm' + i, className: 'jp-k2-dc-mark' }, word));
      if (s) out.push(h(React.Fragment, { key: 's' + i }, s));
    });
    return out;
  }
  var KT2_BURST = [[0, -22], [19, -11], [19, 11], [0, 22], [-19, 11], [-19, -11]];

  function DictionaryCard(p) {
    var id = kt2Uid();
    var floating = p.variant !== 'inline';
    var sv = kt2Control(p.saved, !!p.defaultSaved, p.onToggleSave);
    var saved = !!sv[0];
    var bs = React.useState(0), burst = bs[0], setBurst = bs[1];
    var ls = React.useState(''), live = ls[0], setLive = ls[1];
    var ps = React.useState(false), pulse = ps[0], setPulse = ps[1];
    var rootRef = React.useRef(null), timer = React.useRef(null);
    var playing = p.playing !== undefined ? !!p.playing : pulse;

    React.useEffect(function () {
      if (p.autoFocus && rootRef.current) { try { rootRef.current.focus({ preventScroll: true }); } catch (e) { rootRef.current.focus(); } }
      return function () { clearTimeout(timer.current); };
    }, []);

    function toggle() {
      var next = !saved;
      sv[1](next);
      if (next) setBurst(function (b) { return b + 1; });
      /* alternate a trailing space so a repeated message is announced again */
      setLive(function (o) { var m = next ? 'Đã lưu vào Sổ tay' : 'Đã bỏ lưu khỏi Sổ tay'; return o === m ? m + ' ' : m; });
    }
    function play() {
      if (p.onPlay) p.onPlay();
      if (p.playing === undefined) {
        setPulse(false);
        clearTimeout(timer.current);
        timer.current = setTimeout(function () { setPulse(true); timer.current = setTimeout(function () { setPulse(false); }, 1200); }, 16);
      }
    }
    var lvl = Math.min(6, Math.max(2, p.headingLevel || 2));
    var ex = (p.examples || []).slice(0, 2);
    var more = p.moreHref || p.onMore;
    var arrowX = p.arrowX == null ? '50%' : (typeof p.arrowX === 'number' ? p.arrowX + 'px' : p.arrowX);

    return h('section', {
      ref: rootRef, tabIndex: -1,
      role: floating ? 'dialog' : undefined, 'aria-modal': floating ? false : undefined,
      'aria-labelledby': id + '-w', 'aria-describedby': id + '-m',
      className: cx('jp-k2-dc', floating ? 'jp-k2-dc-floating' : 'jp-k2-dc-inline', p.arrow && floating && 'jp-k2-dc-arrow-' + p.arrow, p.className),
      style: Object.assign({ '--jp-k2-dc-ax': arrowX }, p.style),
      onKeyDown: function (e) { if (e.key === 'Escape' && p.onClose) { e.stopPropagation(); p.onClose(); } }
    },
    p.arrow && floating ? h('span', { className: 'jp-k2-dc-caret', 'aria-hidden': true }) : null,
    h('div', { className: 'jp-k2-dc-head' },
      h('div', { className: 'jp-k2-dc-titles' },
        p.reading ? h('span', { className: 'jp-k2-dc-reading', lang: 'ja' }, p.reading) : null,
        h('div', { className: 'jp-k2-dc-wordrow' },
          h('h' + lvl, { id: id + '-w', className: 'jp-k2-dc-word', lang: 'ja' }, p.word),
          p.onPlay ? h('button', {
            type: 'button', className: cx('jp-k2-dc-play', playing && 'jp-k2-dc-playing'), onClick: play,
            'aria-label': p.playLabel || 'Nghe phát âm'
          }, h(Icon, { name: 'volume', size: 22, variant: 'duo' })) : null)),
      p.onClose ? h('button', { type: 'button', className: 'jp-k2-dc-close', 'aria-label': 'Đóng', onClick: p.onClose }, h(Icon, { name: 'close', size: 20, weight: 'bold' })) : null),
    (p.level || p.pos) ? h('div', { className: 'jp-k2-dc-meta' },
      p.level ? h(LevelBadge, { level: p.level }) : null,
      p.pos ? h('span', { className: 'jp-k2-dc-pos' }, p.pos) : null) : null,
    h('p', { id: id + '-m', className: 'jp-k2-dc-meaning' }, p.meaning),
    ex.length ? h('ul', { className: 'jp-k2-dc-ex', 'aria-label': 'Ví dụ' }, ex.map(function (x, i) {
      return h('li', { key: i, className: 'jp-k2-dc-exitem' },
        h('p', { className: 'jp-k2-dc-ja', lang: 'ja' }, kt2MarkWord(x.ja, p.word)),
        x.vi ? h('p', { className: 'jp-k2-dc-vi' }, x.vi) : null);
    })) : null,
    h('div', { className: 'jp-k2-dc-foot' },
      !p.hideSave ? h('button', {
        type: 'button', className: cx('jp-k2-dc-save', saved && 'jp-k2-dc-saved'), 'aria-pressed': saved, onClick: toggle
      },
      h('span', { key: 'bm' + burst, className: cx('jp-k2-dc-bm', burst > 0 && saved && 'jp-k2-dc-bm-pop'), 'aria-hidden': true },
        h('svg', { className: 'jp-k2-dc-bmsvg', viewBox: '0 0 24 24', width: 22, height: 22, fill: 'none', stroke: 'currentColor', strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', focusable: 'false' },
          h('path', { className: 'jp-k2-dc-bmbody', d: 'M7 3.5H17A1.5 1.5 0 0 1 18.5 5V20.5L12 16.5L5.5 20.5V5A1.5 1.5 0 0 1 7 3.5Z' }),
          saved ? h('path', { className: 'jp-k2-dc-bmcheck', d: 'M8.9 9.7L11.3 12.1L15.3 7.9', pathLength: 10 }) : null),
        burst > 0 && saved ? h('span', { className: 'jp-k2-dc-burst' }, KT2_BURST.map(function (d, i) {
          return h('i', { key: i, style: { '--dx': d[0] + 'px', '--dy': d[1] + 'px' } });
        })) : null),
      h('span', null, saved ? 'Đã lưu' : 'Lưu')) : null,
      more ? h(p.moreHref ? 'a' : 'button', {
        className: 'jp-k2-dc-more', href: p.moreHref, type: p.moreHref ? undefined : 'button', onClick: p.onMore
      }, p.moreLabel || 'Xem chi tiết', h(Icon, { name: 'forward', size: 18, weight: 'bold' })) : null),
    h('span', { className: 'jp-k2-sr', role: 'status', 'aria-live': 'polite' }, live));
  }

  /* ================= KanjiStroke ================= */
  /* Demo stroke data, 109×109 grid, KanjiVG conventions (one path per stroke, in stroke order).
     Hand-authored for previews only — production should use KanjiVG (CC BY-SA 3.0, Ulrich Apel). */
  var KT2_KANJI = {
    '日': [
      'M31,22.5c0.9,1.1,1.6,2.6,1.6,4.3c0,8.3,0,49.6,0,65.2',
      'M33.5,25c8.8-0.8,34.3-2.7,41.6-3.2c3.3-0.2,5.6,1.4,5.6,4.6c0,10.4-0.2,49.5-0.2,65.6',
      'M33.5,56.5c11.4-0.8,35.1-2.1,46-2.5',
      'M33.5,89.2c11.8-0.6,34.9-1.4,46.2-1.6'
    ],
    '本': [
      'M15.5,37.6c2.6,0.9,6.4,1,9,0.8c16.6-1.2,43.3-3.1,59.4-3.6c4.3-0.1,7.1,0.3,9.4,0.9',
      'M52.6,11.5c1.3,0.9,2.3,2.7,2.3,4.6c0,13.2,0,72.4,0,81.4',
      'M52.2,38.6C45.3,55.8,30.6,73.6,13.8,84.9',
      'M57.6,39.3c7.1,15.3,20.5,32.5,37.6,43.4',
      'M36.4,73.6c3,0.6,5.9,0.6,8.6,0.4c6.9-0.5,13.3-1,19.6-1.3c2.5-0.1,4.5,0.1,5.8,0.5'
    ],
    '山': [
      'M52.3,13.3c1.2,0.9,2.1,2.7,2.1,4.5c0,13.9,0,49.7,0,63.6',
      'M22.4,40.3c1,1,1.8,2.4,1.8,4.2c0,7.8,0,31.4,0,37.4c0,1.4,1.3,2.4,2.9,2.3c13.7-0.8,40.1-1.9,58.8-2.3',
      'M84.6,36.6c1,1,1.9,2.5,1.9,4.3c0,9.3,0,37.6,0,44.6'
    ],
    '人': [
      'M55.4,14.3c0.4,2.2,0.4,4.6-0.1,7C52,39.7,39.5,66.8,14.6,87.4',
      'M53.2,43.8c6.7,13.6,19.6,32.9,40.7,44.6'
    ]
  };
  function kt2Nums(s) { return (s.match(/-?(?:\d+\.?\d*|\.\d+)(?:e-?\d+)?/gi) || []).map(Number); }
  /* walk the path: start point, first direction point, rough (chord) length */
  function kt2PathInfo(d) {
    var re = /([MmLlHhVvCcSsQqTtZz])([^MmLlHhVvCcSsQqTtZzAa]*)/g, m, x = 0, y = 0, sx = 0, sy = 0, start = null, dirPt = null, len = 0;
    function go(nx, ny, cx1, cy1) {
      if (start && !dirPt) {
        if (cx1 != null && (Math.abs(cx1 - x) > 0.3 || Math.abs(cy1 - y) > 0.3)) dirPt = [cx1, cy1];
        else if (Math.abs(nx - x) > 0.3 || Math.abs(ny - y) > 0.3) dirPt = [nx, ny];
      }
      len += Math.sqrt((nx - x) * (nx - x) + (ny - y) * (ny - y));
      x = nx; y = ny;
    }
    while ((m = re.exec(d || ''))) {
      var c = m[1], n = kt2Nums(m[2]), rel = c === c.toLowerCase(), C = c.toUpperCase(), i;
      if (C === 'M') {
        for (i = 0; i + 1 < n.length; i += 2) {
          var mx = (rel ? x : 0) + n[i], my = (rel ? y : 0) + n[i + 1];
          if (i === 0) { x = mx; y = my; sx = x; sy = y; if (!start) start = [x, y]; } else go(mx, my);
        }
      } else if (C === 'L' || C === 'T') {
        for (i = 0; i + 1 < n.length; i += 2) go((rel ? x : 0) + n[i], (rel ? y : 0) + n[i + 1]);
      } else if (C === 'H') { for (i = 0; i < n.length; i++) go((rel ? x : 0) + n[i], y); }
      else if (C === 'V') { for (i = 0; i < n.length; i++) go(x, (rel ? y : 0) + n[i]); }
      else if (C === 'C') {
        for (i = 0; i + 5 < n.length; i += 6) { var ox = rel ? x : 0, oy = rel ? y : 0; go(ox + n[i + 4], oy + n[i + 5], ox + n[i], oy + n[i + 1]); }
      } else if (C === 'S' || C === 'Q') {
        for (i = 0; i + 3 < n.length; i += 4) { var px = rel ? x : 0, py = rel ? y : 0; go(px + n[i + 2], py + n[i + 3], px + n[i], py + n[i + 1]); }
      } else if (C === 'Z') go(sx, sy);
    }
    return { start: start, dir: dirPt, len: len };
  }
  function kt2NumPos(info, gap) {
    if (!info.start) return null;
    var s = info.start, d = info.dir || [s[0], s[1] + 1];
    var vx = d[0] - s[0], vy = d[1] - s[1], l = Math.sqrt(vx * vx + vy * vy) || 1;
    /* behind the start point, nudged a little to the left of the stroke direction */
    var px = s[0] - vx / l * gap + vy / l * gap * 0.35, py = s[1] - vy / l * gap - vx / l * gap * 0.35;
    return [kt2Clamp(px, 6, 103), kt2Clamp(py, 7, 104)];
  }

  /* place each stroke number near its start point, clear of every stroke and of earlier numbers */
  function kt2PlaceNums(infos, samples, r, clear) {
    var placed = [];
    return infos.map(function (inf) {
      if (!inf.start) return null;
      var s = inf.start, d = inf.dir || [s[0], s[1] + 1];
      var bx = s[0] - d[0], by = s[1] - d[1], l = Math.sqrt(bx * bx + by * by) || 1;
      bx /= l; by /= l;
      var best = null, bestScore = -1e9;
      [1, 1.4, 1.8].forEach(function (k, ki) {
        for (var a = -150; a <= 180; a += 30) {
          var rad = a * Math.PI / 180, co = Math.cos(rad), si = Math.sin(rad);
          var x = s[0] + (bx * co - by * si) * r * k, y = s[1] + (bx * si + by * co) * r * k;
          if (x < 5 || x > 104 || y < 6 || y > 104) continue;
          var dmin = 1e9;
          samples.forEach(function (pts) { pts.forEach(function (q) { var dx = q[0] - x, dy = q[1] - y, dd = Math.sqrt(dx * dx + dy * dy); if (dd < dmin) dmin = dd; }); });
          placed.forEach(function (q) { var dx = q[0] - x, dy = q[1] - y, dd = Math.sqrt(dx * dx + dy * dy) * 0.7; if (dd < dmin) dmin = dd; });
          var score = Math.min(dmin, clear) * 10 - Math.min(Math.abs(a), 360 - Math.abs(a)) / 30 - ki * 3;
          if (score > bestScore) { bestScore = score; best = [x, y]; }
        }
      });
      if (best) placed.push(best);
      return best;
    });
  }

  function KanjiStroke(p) {
    var id = kt2Uid();
    var strokes = p.strokes || KT2_KANJI[p.kanji] || [];
    var n = strokes.length;
    var size = p.size || 160;
    var speed = p.speed > 0 ? +p.speed : 1;
    var reduce = kt2ReducedMotion();
    var showGrid = p.showGrid !== false, showNumbers = p.showNumbers !== false, controls = p.controls !== false;
    var initStep = kt2Clamp(p.initialStep | 0, 0, n);
    var initProg = kt2Clamp(+p.initialProgress || 0, 0, 0.999);
    var autoplay = p.play !== false && initStep < n;

    var ss = React.useState(function () {
      return { done: initStep, drawing: !autoplay && initProg > 0 && initStep < n, paused: !autoplay, mode: 'play', run: 0 };
    });
    var s = ss[0], set = ss[1];
    var lens = React.useState(null), lengths = lens[0], setLengths = lens[1];
    var nps = React.useState(null), numPos = nps[0], setNumPos = nps[1];
    var bgRefs = React.useRef([]);
    var doneRef = React.useRef(p.onDone);
    doneRef.current = p.onDone;

    var numFont = Math.max(6.5, 11 * 109 / size);
    var sw = p.strokeWidth || 4.6;
    var infos = React.useMemo(function () { return strokes.map(kt2PathInfo); }, [strokes.join('|')]);
    kt2LayoutEffect(function () {
      var out = strokes.map(function (d, i) {
        var el = bgRefs.current[i];
        try { var L = el && el.getTotalLength ? el.getTotalLength() : 0; return L > 0 ? L : null; } catch (e) { return null; }
      });
      setLengths(out);
      var samples = [];
      try {
        strokes.forEach(function (d, i) {
          var el = bgRefs.current[i], L = out[i], pts = [];
          if (!L || !el.getPointAtLength) throw new Error('no geometry');
          for (var t = 0; t <= L; t += 2) { var q = el.getPointAtLength(t); pts.push([q.x, q.y]); }
          samples.push(pts);
        });
        setNumPos(kt2PlaceNums(infos, samples, numFont * 0.95, sw / 2 + numFont * 0.6 + 1));
      } catch (e) { setNumPos(null); }
    }, [strokes.join('|'), size, sw]);

    function lenOf(i) { return (lengths && lengths[i]) || infos[i].len || 60; }
    function durOf(i) { return Math.round(kt2Clamp(lenOf(i) * 10, 300, 1100) / speed); }

    /* new character: start over */
    var strokesKey = strokes.join('|'), firstKey = React.useRef(strokesKey);
    React.useEffect(function () {
      if (firstKey.current === strokesKey) return;
      firstKey.current = strokesKey;
      set(function (o) { return { done: 0, drawing: false, paused: p.play === false, mode: 'play', run: o.run + 1 }; });
    }, [strokesKey]);

    /* react to the `play` prop changing after mount */
    var firstPlay = React.useRef(true);
    React.useEffect(function () {
      if (firstPlay.current) { firstPlay.current = false; return; }
      if (p.play === false) set(function (o) { return Object.assign({}, o, { paused: true }); });
      else set(function (o) { return o.done >= n ? { done: 0, drawing: false, paused: false, mode: 'play', run: o.run + 1 } : Object.assign({}, o, { paused: false, mode: 'play' }); });
    }, [p.play]);

    /* between strokes: wait, then start drawing the next one */
    React.useEffect(function () {
      if (s.drawing || s.paused || s.done >= n) return undefined;
      var wait = s.done === 0 && s.run === 0 ? 350 : (reduce ? 520 : 200) / speed;
      var t = setTimeout(function () {
        set(function (o) { return (o.drawing || o.paused) ? o : Object.assign({}, o, { drawing: true }); });
      }, wait);
      return function () { clearTimeout(t); };
    }, [s.drawing, s.paused, s.done, s.run, n, reduce, speed]);

    function finishStroke(e) {
      if (e && e.animationName && e.animationName.indexOf('jp-k2-ks-draw') < 0) return;
      set(function (o) {
        if (!o.drawing) return o;
        var done = o.done + 1;
        if (done >= n && doneRef.current) setTimeout(function () { doneRef.current(); }, 0);
        return Object.assign({}, o, { done: done, drawing: false, paused: o.mode === 'step' || done >= n ? true : o.paused });
      });
    }
    var finished = s.done >= n;
    var running = !s.paused && !finished;
    function togglePlay() {
      if (finished) set({ done: 0, drawing: false, paused: false, mode: 'play', run: s.run + 1 });
      else if (running) set(Object.assign({}, s, { paused: true }));
      else set(Object.assign({}, s, { paused: false, mode: 'play' }));
    }
    function stepOnce() {
      if (finished) set({ done: 0, drawing: true, paused: false, mode: 'step', run: s.run + 1 });
      else if (s.drawing) {
        var done = s.done + 1;
        if (done >= n && doneRef.current) setTimeout(function () { doneRef.current(); }, 0);
        set(Object.assign({}, s, { done: done, drawing: false, paused: true, mode: 'step' }));
      } else set(Object.assign({}, s, { drawing: true, paused: false, mode: 'step' }));
    }
    function replay() { set({ done: 0, drawing: false, paused: false, mode: 'play', run: s.run + 1 }); }

    var cur = s.drawing ? s.done : -1;
    var shown = s.drawing ? s.done + 1 : s.done;
    var status = n === 0 ? 'Chưa có dữ liệu nét' : finished ? 'Xong · ' + n + '/' + n + ' nét' : shown === 0 ? n + ' nét' : 'Nét ' + shown + '/' + n;
    var name = 'Thứ tự nét chữ ' + (p.kanji || '') + ', ' + n + ' nét';

    var paths = strokes.map(function (d, i) {
      var L = lengths && lengths[i];
      var dash = L ? L : 100, off = (L ? L : 100) + sw + 2;
      var isDone = i < s.done, isCur = i === cur;
      var st = { strokeDasharray: dash + ' ' + off, strokeDashoffset: isDone ? 0 : off, '--jp-k2-len': off };
      if (isCur) {
        st.animationDuration = durOf(i) + 'ms';
        st.animationPlayState = s.paused ? 'paused' : 'running';
        if (s.paused && s.run === 0 && i === initStep && initProg > 0) st.animationDelay = -Math.round(durOf(i) * initProg) + 'ms';
      }
      return h('path', {
        key: s.run + '-' + i, d: d, pathLength: L ? undefined : 100, style: st,
        className: cx('jp-k2-ks-stroke', isDone && 'jp-k2-ks-done', isCur && 'jp-k2-ks-cur'),
        onAnimationEnd: isCur ? finishStroke : undefined
      });
    });

    return h('div', { className: cx('jp-k2-ks', controls && 'jp-k2-ks-ctrl', p.className), style: Object.assign({ '--jp-k2-ks-size': size + 'px' }, p.style) },
      h('div', { className: 'jp-k2-ks-box' },
        h('svg', { className: 'jp-k2-ks-svg', viewBox: '0 0 109 109', role: 'img', 'aria-label': name },
          showGrid ? h('g', { className: 'jp-k2-ks-grid', 'aria-hidden': true },
            h('line', { x1: 54.5, y1: 3, x2: 54.5, y2: 106 }), h('line', { x1: 3, y1: 54.5, x2: 106, y2: 54.5 })) : null,
          h('g', { className: 'jp-k2-ks-ghosts', 'aria-hidden': true, strokeWidth: sw }, strokes.map(function (d, i) {
            return h('path', { key: i, d: d, ref: function (el) { bgRefs.current[i] = el; } });
          })),
          h('g', { className: 'jp-k2-ks-ink', 'aria-hidden': true, strokeWidth: sw }, paths),
          showNumbers ? h('g', { className: 'jp-k2-ks-nums', 'aria-hidden': true, style: { fontSize: numFont } }, infos.map(function (inf, i) {
            var pos = (numPos && numPos[i]) || kt2NumPos(inf, numFont * 0.95);
            if (!pos) return null;
            return h('text', {
              key: i, x: pos[0], y: pos[1],
              className: cx('jp-k2-ks-num', i < s.done && 'jp-k2-ks-num-done', i === cur && 'jp-k2-ks-num-cur')
            }, i + 1);
          })) : null)),
      h('div', { className: cx('jp-k2-ks-meta', !controls && 'jp-k2-sr') },
        h('div', { className: 'jp-k2-ks-progress', 'aria-hidden': true }, strokes.map(function (d, i) {
          return h('span', { key: i, className: cx('jp-k2-ks-seg', i < s.done && 'jp-k2-ks-seg-done', i === cur && 'jp-k2-ks-seg-cur') });
        })),
        h('p', { className: 'jp-k2-ks-status', role: 'status', 'aria-live': 'polite' }, status)),
      controls ? h('div', { className: 'jp-k2-ks-controls', role: 'group', 'aria-label': 'Điều khiển nét viết' },
        h('button', { type: 'button', className: 'jp-k2-ks-btn jp-k2-ks-btn-main', onClick: togglePlay, disabled: !n },
          h(Icon, { name: running ? 'pause' : 'play', size: 20, variant: 'duo' }), h('span', null, running ? 'Tạm dừng' : 'Phát')),
        h('button', { type: 'button', className: 'jp-k2-ks-btn', onClick: stepOnce, disabled: !n },
          h(Icon, { name: 'skip', size: 20 }), h('span', null, 'Từng nét')),
        h('button', { type: 'button', className: 'jp-k2-ks-btn', onClick: replay, disabled: !n },
          h(Icon, { name: 'replay', size: 20 }), h('span', null, 'Làm lại'))) : null);
  }
  KanjiStroke.samples = KT2_KANJI;


  /* ===== lesson.js ===== */
  /* ---------- Lesson (Bài học): LessonHeader, CheckBar, SessionSummary ---------- */
  /* exports: LessonHeader, CheckBar, SessionSummary */

  function lsnReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function lsnRaf(fn) { return window.requestAnimationFrame ? window.requestAnimationFrame(fn) : setTimeout(fn, 16); }
  function lsnCaf(id) { if (window.cancelAnimationFrame) window.cancelAnimationFrame(id); else clearTimeout(id); }
  function lsnNum(n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function lsnClock(sec) {
    sec = Math.max(0, Math.round(+sec || 0));
    var m = Math.floor(sec / 60), s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }
  function lsnSr(text) { return h('span', { className: 'jp-lsn-sr' }, text); }
  /* remembers the previous value of a prop */
  function lsnPrev(v) {
    var r = React.useRef(v);
    var prev = r.current;
    React.useEffect(function () { r.current = v; });
    return prev;
  }
  /* counts 0 -> target in `dur` ms after `delay` ms (ease-out quart); jumps straight there when reduced motion / animate=false */
  function lsnCount(target, animate, delay, dur, replay) {
    var s = React.useState(animate ? 0 : target), v = s[0], set = s[1];
    React.useEffect(function () {
      if (!animate || lsnReduced()) { set(target); return undefined; }
      set(0);
      var id, t0 = null, timer = setTimeout(function () {
        function step(t) {
          if (t0 == null) t0 = t;
          var k = Math.min(1, (t - t0) / dur);
          set(target * (1 - Math.pow(1 - k, 4)));
          if (k < 1) id = lsnRaf(step);
        }
        id = lsnRaf(step);
      }, delay);
      return function () { clearTimeout(timer); lsnCaf(id); };
    }, [target, animate, replay]);
    return v;
  }

  /* ================= LessonHeader ================= */
  function LessonHeader(p) {
    var max = Math.max(1, +p.max || 10);
    var value = Math.max(0, Math.min(+p.value || 0, max));
    var pct = (value / max) * 100;
    var segmented = p.variant === 'segmented';
    var celebrate = p.celebrate !== false;
    var prevValue = lsnPrev(value);
    var comboNow = p.combo == null ? null : +p.combo;
    var prevCombo = lsnPrev(comboNow);
    var sk = React.useState({ k: 0, from: 0 }), spk = sk[0], setSpk = sk[1];
    var sparkKey = spk.k;
    React.useEffect(function () {
      /* sparkle only for a forward step that was a correct answer: combo went up (or combo not tracked) */
      if (celebrate && value > prevValue && (comboNow == null || comboNow > (prevCombo || 0))) setSpk(function (o) { return { k: o.k + 1, from: prevValue, at: segmented ? ((value - 0.5) / max) * 100 : pct }; });
    }, [value]);

    var combo = p.combo == null ? null : Math.max(0, Math.floor(p.combo));
    var comboMin = p.comboMin || 3;
    var hot = combo != null && combo >= comboMin;
    var hasLives = p.lives != null;
    var lives = hasLives ? Math.max(0, Math.floor(p.lives)) : 0;
    var maxLives = p.maxLives || 5;
    var prevLives = lsnPrev(lives);
    var lostKey = React.useRef(0);
    if (hasLives && lives < prevLives) lostKey.current += 1;
    var hasMeta = p.title != null || combo != null;

    var spark = sparkKey > 0 ? h('span', {
      key: 's' + sparkKey, className: 'jp-lsn-spark', 'aria-hidden': true,
      style: { left: spk.at + '%' }
    }, h('i', { className: 'jp-lsn-spark-ring' }), h(Icon, { name: 'sparkle', size: 22, variant: 'duo' })) : null;

    var track = segmented
      ? h('div', { className: 'jp-lsn-segs' }, Array.apply(null, Array(max)).map(function (_, i) {
        var on = i < value;
        return h('span', { key: i + (on ? 'on' : 'off'), className: cx('jp-lsn-seg', on && 'jp-lsn-seg-on', on && sparkKey > 0 && i >= spk.from && 'jp-lsn-seg-new') });
      }))
      : h('div', { className: 'jp-lsn-track' },
        h('div', { className: 'jp-lsn-fill', style: { width: value > 0 ? 'max(20px, ' + pct + '%)' : '0%' } }));

    return h('header', {
      className: cx('jp-lsn-head', p.sticky !== false && 'jp-lsn-sticky', p.className), style: p.style
    },
    h('button', {
      type: 'button', className: 'jp-lsn-close', onClick: p.onClose,
      'aria-label': p.closeLabel || 'Thoát bài học'
    }, h(Icon, { name: 'close', size: 24, weight: 'bold' })),
    h('div', { className: 'jp-lsn-mid' },
      hasMeta ? h('div', { className: 'jp-lsn-meta' },
        h('span', { className: 'jp-lsn-title' }, p.title || ''),
        combo != null && combo >= 2 ? h('span', {
          key: 'c' + combo, className: cx('jp-lsn-combo', hot && 'jp-lsn-combo-hot'),
          role: 'img', 'aria-label': combo + ' câu đúng liền'
        }, h(Icon, { name: hot ? 'bolt' : 'check', size: 14, weight: 'bold', variant: 'duo' }),
        h('span', { 'aria-hidden': true }, combo + ' câu đúng liền')) : null) : null,
      h('div', {
        className: 'jp-lsn-bar', role: 'progressbar', 'aria-label': p.progressLabel || 'Tiến độ bài học',
        'aria-valuemin': 0, 'aria-valuemax': max, 'aria-valuenow': value, 'aria-valuetext': value + '/' + max + ' câu'
      }, track, spark)),
    hasLives ? h('span', {
      className: cx('jp-lsn-lives', lives === 0 && 'jp-lsn-lives-empty'), role: 'img',
      'aria-label': lives === 0 ? 'Hết lượt sai cho phép' : 'Còn ' + lives + '/' + maxLives + ' lượt sai',
      title: lives === 0 ? 'Hết lượt sai' : 'Còn ' + lives + ' lượt sai'
    },
    h('span', { key: 'k' + lostKey.current, className: cx('jp-lsn-kumo', lostKey.current > 0 && 'jp-lsn-kumo-lost') },
      h(Icon, { name: 'kumo', size: 22, variant: lives === 0 ? 'line' : 'duo' }),
      lostKey.current > 0 ? h('i', { className: 'jp-lsn-drop' }) : null),
    h('span', { className: 'jp-lsn-lives-num', 'aria-hidden': true }, lives)) : null);
  }

  /* ================= CheckBar ================= */
  var LSN_FEEDBACK = {
    correct: { icon: 'check', heading: 'Chính xác', answerLabel: 'Đáp án' },
    wrong: { icon: 'close', heading: 'Chưa đúng', answerLabel: 'Đáp án đúng' },
    skipped: { icon: 'skip', heading: 'Đã bỏ qua', answerLabel: 'Đáp án' }
  };
  function lsnAnswer(a, lang) {
    if (a == null || a === '') return null;
    return typeof a === 'string' || typeof a === 'number' ? h('span', { lang: lang || 'ja' }, a) : a;
  }
  function lsnText(node) {
    if (node == null || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(lsnText).join('');
    if (node.props) return lsnText(node.props.children);
    return '';
  }
  function CheckBar(p) {
    var state = LSN_FEEDBACK[p.state] ? p.state : 'idle';
    var fb = LSN_FEEDBACK[state];
    var contRef = React.useRef(null);
    var prevState = lsnPrev(state);
    React.useEffect(function () {
      if (fb && prevState !== state && p.autoFocus !== false && contRef.current) {
        try { contRef.current.focus({ preventScroll: true }); } catch (e) { contRef.current.focus(); }
      }
    }, [state]);
    var heading = fb ? (p.heading || fb.heading) : '';
    var ans = fb ? lsnAnswer(p.answer, p.answerLang) : null;
    var announce = fb ? heading + '. ' + (ans ? (p.answerLabel || fb.answerLabel) + ': ' + lsnText(ans) + '. ' : '') + lsnText(p.explanation) : '';

    /* "Báo lỗi": beside "Tiếp tục" on narrow bars, under the explanation on wide ones (CSS shows one) */
    function report(where) {
      return p.onReport ? h('button', { type: 'button', className: cx('jp-lsn-ck-report', where), onClick: p.onReport },
        h(Icon, { name: 'flag', size: 18 }), p.reportLabel || 'Báo lỗi') : null;
    }
    var actions;
    if (!fb) {
      actions = h('div', { className: 'jp-lsn-ck-actions' },
        p.onSkip ? h(Button, { variant: 'secondary', size: 'lg', className: 'jp-lsn-ck-skip', onClick: p.onSkip }, p.skipLabel || 'Bỏ qua') : h('span', { className: 'jp-lsn-ck-gap' }),
        h(Button, { size: 'lg', className: 'jp-lsn-ck-main', disabled: !p.canCheck, onClick: p.onCheck }, p.checkLabel || 'Kiểm tra'));
    } else {
      actions = h('div', { className: 'jp-lsn-ck-actions' },
        report('jp-lsn-ck-report-out') || h('span', { className: 'jp-lsn-ck-gap' }),
        h('button', { type: 'button', className: 'jp-btn jp-btn-primary jp-btn-lg jp-lsn-ck-main', onClick: p.onContinue, ref: contRef }, p.continueLabel || 'Tiếp tục'));
    }

    return h('div', {
      className: cx('jp-lsn-ck', 'jp-lsn-ck-' + state, p.sticky !== false && 'jp-lsn-sticky-b', p.className), style: p.style
    },
    fb ? h('span', { key: 'bg' + state, className: 'jp-lsn-ck-bg', 'aria-hidden': true }) : null,
    h('span', { className: 'jp-lsn-sr', role: 'status', 'aria-live': 'polite' }, announce),
    h('div', { key: 'in' + state, className: cx('jp-lsn-ck-in', fb && 'jp-lsn-ck-rise') },
      fb ? h('div', { className: 'jp-lsn-ck-fb' },
        h('span', { className: 'jp-lsn-ck-icon' }, h(Icon, { name: fb.icon, size: 26, weight: 'bold' })),
        h('div', { className: 'jp-lsn-ck-copy' },
          h('p', { className: 'jp-lsn-ck-head' }, heading),
          ans ? h('p', { className: 'jp-lsn-ck-ans' },
            h('span', { className: 'jp-lsn-ck-anslabel' }, (p.answerLabel || fb.answerLabel) + ': '), ans) : null,
          p.explanation ? h('div', { className: 'jp-lsn-ck-exp' }, p.explanation) : null,
          report('jp-lsn-ck-report-in'))) : null,
      actions));
  }

  /* ================= SessionSummary ================= */
  function lsnTile(t, i, animate, replay) {
    var v = lsnCount(t.value, animate, 200 + i * 160, 800, replay);
    return h('div', { key: t.key, className: 'jp-lsn-tile jp-lsn-tile-' + t.tone, style: { animationDelay: (120 + i * 120) + 'ms' } },
      h('span', { className: 'jp-lsn-tile-label' }, h(Icon, { name: t.icon, size: 18, variant: 'duo' }), t.label),
      h('span', { className: 'jp-lsn-tile-value', 'aria-hidden': true }, t.fmt(v)),
      lsnSr(t.label + ': ' + t.sr));
  }
  function SessionSummary(p) {
    var ids = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); }), tid = ids[0];
    var animate = p.animate !== false;
    var replay = p.replayKey;
    var xp = Math.max(0, +p.xp || 0);
    var acc = Math.max(0, Math.min(100, +p.accuracy || 0));
    var time = Math.max(0, +p.time || 0);
    var tiles = [
      { key: 'xp', tone: 'yuzu', icon: 'bolt', label: 'Tổng XP', value: xp, fmt: function (v) { return '+' + lsnNum(v); }, sr: '+' + lsnNum(xp) + ' XP' },
      { key: 'acc', tone: 'correct', icon: 'target', label: 'Độ chính xác', value: acc, fmt: function (v) { return Math.round(v) + '%'; }, sr: Math.round(acc) + '%' },
      { key: 'time', tone: 'ai', icon: 'timer', label: 'Thời gian', value: time, fmt: lsnClock, sr: Math.floor(time / 60) + ' phút ' + Math.round(time % 60) + ' giây' }
    ];
    var bonuses = (p.bonuses || []).map(function (b) { return typeof b === 'string' ? { label: b } : b; });
    var mistakes = p.mistakes == null ? null : Math.max(0, Math.floor(p.mistakes));
    var showReview = p.onReview && mistakes !== 0;
    var mascot = p.mascot ? h('div', { className: 'jp-lsn-sum-kumo' },
      h(Mascot, Object.assign({ mood: 'cheer', weather: 'sun', size: 120, decorative: true }, typeof p.mascot === 'object' ? p.mascot : null))) : null;
    var baseDelay = 120 + tiles.length * 120 + 280;

    return h('section', {
      className: cx('jp-lsn-sum', !animate && 'jp-lsn-sum-still', p.className), style: p.style,
      'aria-labelledby': tid, key: replay
    },
    mascot,
    h('h2', { className: 'jp-lsn-sum-title', id: tid }, p.title || 'Xong bài!'),
    p.subtitle ? h('p', { className: 'jp-lsn-sum-sub' }, p.subtitle) : null,
    h('div', { className: 'jp-lsn-tiles' }, tiles.map(function (t, i) { return lsnTile(t, i, animate, replay); })),
    bonuses.length || mistakes === 0 ? h('ul', { className: 'jp-lsn-bonus' },
      bonuses.map(function (b, i) {
        return h('li', { key: i, className: 'jp-lsn-bonus-row', style: { animationDelay: (baseDelay + i * 120) + 'ms' } },
          h('span', { className: 'jp-lsn-bonus-icon' }, h(Icon, { name: b.icon || 'sparkle', size: 18, variant: 'duo' })),
          h('span', { className: 'jp-lsn-bonus-label' }, b.label),
          b.value != null ? h('span', { className: 'jp-lsn-bonus-value' }, b.value) : null);
      }),
      mistakes === 0 ? h('li', { key: 'perfect', className: 'jp-lsn-bonus-row jp-lsn-bonus-perfect', style: { animationDelay: (baseDelay + bonuses.length * 120) + 'ms' } },
        h('span', { className: 'jp-lsn-bonus-icon' }, h(Icon, { name: 'check-circle', size: 18, variant: 'duo' })),
        h('span', { className: 'jp-lsn-bonus-label' }, p.perfectLabel || 'Không sai câu nào')) : null) : null,
    h('div', { className: cx('jp-lsn-sum-actions', !showReview && 'jp-lsn-sum-actions-one'), style: { animationDelay: (baseDelay + (bonuses.length + (mistakes === 0 ? 1 : 0)) * 120) + 'ms' } },
      showReview ? h(Button, { variant: 'secondary', size: 'lg', onClick: p.onReview },
        p.reviewLabel || 'Ôn câu sai', mistakes ? h('span', { className: 'jp-lsn-sum-count', 'aria-hidden': true }, mistakes) : null, mistakes ? lsnSr(', ' + mistakes + ' câu') : null) : null,
      h(Button, { size: 'lg', onClick: p.onContinue }, p.continueLabel || 'Tiếp tục')));
  }


  /* ===== navigation.js ===== */
  /* ---------- Navigation: TabBar, Sidebar, TopBar, Tabs, Breadcrumb, Pagination ---------- */
  /* exports: TabBar, Sidebar, TopBar, Tabs, Breadcrumb, Pagination */

  /* controlled-or-uncontrolled value */
  function navUseValue(value, defaultValue, onChange) {
    var s = React.useState(defaultValue);
    var controlled = value !== undefined;
    return [controlled ? value : s[0], function (v) {
      if (!controlled) s[1](v);
      if (onChange) onChange(v);
    }];
  }
  function navUseId(prefix) {
    var s = React.useState(function () { return 'jp-' + (prefix || '') + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  /* badge: number -> count pill, true -> dot; returns [node, srText] */
  function navBadge(badge, cls) {
    if (badge == null || badge === false || badge === 0) return [null, ''];
    if (badge === true) return [h('span', { className: cx('jp-navbadge', 'jp-navbadge-dot', cls), 'aria-hidden': true }), 'có mục mới'];
    var n = typeof badge === 'number' && badge > 99 ? '99+' : String(badge);
    return [h('span', { className: cx('jp-navbadge', cls), 'aria-hidden': true }, n), n + ' mới'];
  }
  function navSr(text) { return text ? h('span', { className: 'jp-navsr' }, ', ' + text) : null; }

  /* ===== TabBar (mobile bottom bar) ===== */
  var TABBAR_ITEMS = [
    { id: 'home', label: 'Trang chủ', icon: 'home' },
    { id: 'exam', label: 'Đề thi', icon: 'exam' },
    { id: 'bank', label: 'Câu hỏi', icon: 'bank' },
    { id: 'vocab', label: 'Từ vựng', icon: 'vocab' },
    { id: 'user', label: 'Tôi', icon: 'user' }
  ];
  function TabBar(p) {
    var items = p.items && p.items.length ? p.items : TABBAR_ITEMS;
    var st = navUseValue(p.active, p.defaultActive !== undefined ? p.defaultActive : items[0].id, p.onChange);
    var active = st[0];
    var rest = omit(p, ['items', 'active', 'defaultActive', 'onChange', 'fixed', 'label', 'className', 'style']);
    return h('nav', Object.assign({}, rest, {
      'aria-label': p.label || 'Điều hướng chính',
      className: cx('jp-tabbar', p.fixed && 'jp-tabbar-fixed', p.className),
      style: Object.assign({ gridTemplateColumns: 'repeat(' + items.length + ', minmax(0, 1fr))' }, p.style)
    }), items.map(function (it) {
      var on = it.id === active;
      var b = navBadge(it.badge, 'jp-tabbar-badge');
      var props = {
        key: it.id, className: cx('jp-tabbar-item', on && 'jp-tabbar-on'),
        'aria-current': on ? 'page' : undefined,
        onClick: function () { st[1](it.id); }
      };
      var kids = [
        h('span', { className: 'jp-tabbar-icon' },
          h('span', { className: 'jp-tabbar-pill', 'aria-hidden': true }),
          h(Icon, { name: it.icon, size: 24, variant: on ? 'duo' : 'line', animate: on ? 'pop' : undefined }),
          b[0]),
        h('span', { className: 'jp-tabbar-label' }, it.label),
        navSr(b[1])
      ];
      return h.apply(null, [it.href ? 'a' : 'button', Object.assign(props, it.href ? { href: it.href } : { type: 'button' })].concat(kids));
    }));
  }

  /* ===== Sidebar (desktop) ===== */
  var SIDEBAR_SECTIONS = [
    { items: [
      { id: 'home', label: 'Trang chủ', icon: 'home' },
      { id: 'exam', label: 'Đề thi thử', icon: 'exam' },
      { id: 'bank', label: 'Ngân hàng câu hỏi', icon: 'bank' },
      { id: 'vocab', label: 'Từ vựng', icon: 'vocab' },
      { id: 'grammar', label: 'Ngữ pháp', icon: 'grammar' }
    ] },
    { title: 'Luyện thêm', items: [
      { id: 'games', label: 'Trò chơi', icon: 'games' },
      { id: 'stats', label: 'Thống kê', icon: 'chart' },
      { id: 'leaderboard', label: 'Bảng xếp hạng', icon: 'leaderboard' }
    ] },
    { title: 'Cá nhân', items: [
      { id: 'account', label: 'Tài khoản', icon: 'user' }
    ] }
  ];
  function Sidebar(p) {
    var sections = p.sections || (p.items ? [{ items: p.items }] : SIDEBAR_SECTIONS);
    var first = sections[0] && sections[0].items[0];
    var st = navUseValue(p.active, p.defaultActive !== undefined ? p.defaultActive : first && first.id, p.onChange);
    var cs = navUseValue(p.collapsed, !!p.defaultCollapsed, p.onCollapsedChange);
    var active = st[0], collapsed = cs[0];
    var uid = navUseId('side');
    var rest = omit(p, ['sections', 'items', 'active', 'defaultActive', 'onChange', 'collapsed', 'defaultCollapsed', 'onCollapsedChange',
      'collapsible', 'brand', 'footer', 'user', 'width', 'label', 'className', 'style', 'children']);

    var brand = p.brand !== undefined ? p.brand
      : collapsed ? h('span', { className: 'jp-side-mark', role: 'img', 'aria-label': 'Pass JLPT' }, h(Icon, { name: 'kumo', size: 26, variant: 'duo' }))
      : typeof Logo === 'function' ? h(Logo, { variant: 'horizontal', size: 32 })
      : h('span', { className: 'jp-side-wordmark' }, 'Pass JLPT');

    var footer = p.footer;
    if (footer === undefined && p.user) {
      var u = p.user;
      var card = [
        h('span', { className: 'jp-side-avatar', 'aria-hidden': true }, u.initials || (u.name || '?').slice(0, 2).toUpperCase()),
        collapsed ? null : h('span', { className: 'jp-side-usertext' },
          h('span', { className: 'jp-side-username' }, u.name),
          u.meta ? h('span', { className: 'jp-side-usermeta' }, u.meta) : null)
      ];
      var uprops = { className: 'jp-side-user', title: collapsed ? u.name : undefined, 'aria-label': collapsed ? u.name + (u.meta ? ', ' + u.meta : '') : undefined };
      footer = h.apply(null, [u.href ? 'a' : u.onClick ? 'button' : 'div',
        Object.assign(uprops, u.href ? { href: u.href } : u.onClick ? { type: 'button', onClick: u.onClick } : {})].concat(card));
    }

    return h('aside', Object.assign({}, rest, {
      className: cx('jp-side', collapsed && 'jp-side-collapsed', p.className),
      style: Object.assign({ width: collapsed ? 84 : (p.width || 248) }, p.style)
    }),
    h('div', { className: 'jp-side-brand' }, brand),
    h('nav', { className: 'jp-side-nav', 'aria-label': p.label || 'Điều hướng chính' },
      sections.map(function (sec, si) {
        var tid = uid + '-s' + si;
        return h('div', { key: si, className: 'jp-side-section', role: sec.title ? 'group' : undefined, 'aria-labelledby': sec.title ? tid : undefined },
          sec.title ? h('div', { id: tid, className: cx('jp-side-title', collapsed && 'jp-navsr') }, sec.title) : null,
          sec.title && collapsed && si > 0 ? h('hr', { className: 'jp-side-rule', 'aria-hidden': true }) : null,
          sec.items.map(function (it) {
            var on = it.id === active;
            var b = navBadge(it.badge, collapsed ? 'jp-side-badge-c' : 'jp-side-badge');
            var props = {
              key: it.id, className: cx('jp-side-item', on && 'jp-side-on'),
              'aria-current': on ? 'page' : undefined,
              title: collapsed ? it.label : undefined,
              onClick: function () { st[1](it.id); }
            };
            var kids = [
              h('span', { className: 'jp-side-icon' },
                h(Icon, { name: it.icon, size: 22, variant: on ? 'duo' : 'line', animate: on ? 'pop' : undefined }),
                collapsed ? b[0] : null),
              h('span', { className: cx('jp-side-label', collapsed && 'jp-navsr') }, it.label),
              collapsed ? null : b[0],
              navSr(b[1])
            ];
            return h.apply(null, [it.href ? 'a' : 'button', Object.assign(props, it.href ? { href: it.href } : { type: 'button' })].concat(kids));
          }));
      })),
    p.children,
    (footer || p.collapsible) ? h('div', { className: 'jp-side-foot' },
      footer || null,
      p.collapsible ? h('button', {
        type: 'button', className: 'jp-side-item jp-side-toggle', 'aria-expanded': !collapsed,
        title: collapsed ? 'Mở rộng' : undefined,
        onClick: function () { cs[1](!collapsed); }
      },
      h('span', { className: 'jp-side-icon' }, h(Icon, { name: collapsed ? 'arrow-right' : 'arrow-left', size: 22 })),
      h('span', { className: cx('jp-side-label', collapsed && 'jp-navsr') }, collapsed ? 'Mở rộng' : 'Thu gọn')) : null) : null);
  }

  /* ===== TopBar (app header) ===== */
  function navIconBtn(o) {
    var b = navBadge(o.badge, 'jp-topbar-badge');
    var props = {
      key: o.key, className: 'jp-topbar-btn', 'aria-label': o.label + (b[1] ? ', ' + b[1] : ''),
      title: o.label, onClick: o.onClick
    };
    var kids = [h(Icon, { name: o.icon, size: 22 }), b[0]];
    return h.apply(null, [o.href ? 'a' : 'button', Object.assign(props, o.href ? { href: o.href } : { type: 'button', disabled: o.disabled })].concat(kids));
  }
  function TopBar(p) {
    var leading = p.leading || 'none';
    var variant = p.variant || 'plain';
    var rest = omit(p, ['title', 'subtitle', 'leading', 'backHref', 'onBack', 'backLabel', 'actions', 'trailing', 'variant',
      'sticky', 'center', 'titleAs', 'className', 'children']);
    var lead = leading === 'none' ? null : navIconBtn({
      key: 'lead', icon: leading === 'close' ? 'close' : 'back',
      label: p.backLabel || (leading === 'close' ? 'Đóng' : 'Quay lại'),
      href: p.backHref, onClick: p.onBack
    });
    var right = (p.actions || []).map(function (a, i) { return navIconBtn(Object.assign({ key: 'a' + i }, a)); });
    var titleBlock = (p.title || p.subtitle) ? h('div', { className: 'jp-topbar-titles' },
      p.title ? h(p.titleAs || 'h1', { className: 'jp-topbar-title' }, p.title) : null,
      p.subtitle ? h('p', { className: 'jp-topbar-sub' }, p.subtitle) : null) : h('div', { className: 'jp-topbar-titles' });
    return h('header', Object.assign({}, rest, {
      className: cx('jp-topbar', 'jp-topbar-' + variant, p.sticky && 'jp-topbar-sticky', p.center && 'jp-topbar-center', p.className)
    }),
    h('div', { className: 'jp-topbar-row' },
      h('div', { className: 'jp-topbar-lead' }, lead),
      titleBlock,
      h('div', { className: 'jp-topbar-trail' }, right, p.trailing)),
    p.children ? h('div', { className: 'jp-topbar-extra' }, p.children) : null);
  }

  /* ===== Tabs ===== */
  function Tabs(p) {
    var items = p.items || [];
    var st = navUseValue(p.value, p.defaultValue !== undefined ? p.defaultValue : items[0] && items[0].value, p.onChange);
    var value = st[0];
    var uid = navUseId('tabs');
    var variant = p.variant || 'underline';
    var listRef = React.useRef(null);
    var ind = React.useState(null), indicator = ind[0], setIndicator = ind[1];
    var rest = omit(p, ['items', 'value', 'defaultValue', 'onChange', 'variant', 'fullWidth', 'label', 'renderPanel', 'children', 'className']);

    var measure = React.useCallback(function () {
      var list = listRef.current; if (!list) return;
      var tab = list.querySelector('[aria-selected="true"]');
      if (!tab || !tab.offsetWidth) { setIndicator(null); return; }
      setIndicator(function (prev) {
        var next = { left: tab.offsetLeft, width: tab.offsetWidth, top: tab.offsetTop, height: tab.offsetHeight, moved: !!prev };
        return prev && prev.left === next.left && prev.width === next.width && prev.top === next.top && prev.height === next.height ? prev : next;
      });
    }, []);
    React.useLayoutEffect(measure, [value, items.length, variant, p.fullWidth, measure]);
    React.useEffect(function () {
      var list = listRef.current;
      if (!list || typeof ResizeObserver === 'undefined') return;
      var ro = new ResizeObserver(function () { measure(); });
      ro.observe(list);
      return function () { ro.disconnect(); };
    }, [measure]);

    function onKey(e) {
      var enabled = items.filter(function (it) { return !it.disabled; });
      var idx = enabled.findIndex(function (it) { return it.value === value; });
      var next = null;
      if (e.key === 'ArrowRight') next = enabled[(idx + 1) % enabled.length];
      else if (e.key === 'ArrowLeft') next = enabled[(idx - 1 + enabled.length) % enabled.length];
      else if (e.key === 'Home') next = enabled[0];
      else if (e.key === 'End') next = enabled[enabled.length - 1];
      if (!next) return;
      e.preventDefault();
      st[1](next.value);
      var el = listRef.current && listRef.current.querySelector('[data-value="' + String(next.value).replace(/"/g, '\\"') + '"]');
      if (el) el.focus();
    }

    var panelFn = p.renderPanel || (typeof p.children === 'function' ? p.children : null);
    var idx = items.findIndex(function (it) { return it.value === value; });
    return h('div', Object.assign({}, rest, { className: cx('jp-tabs', 'jp-tabs-' + variant, p.fullWidth && 'jp-tabs-full', p.className) }),
      h('div', { className: 'jp-tabs-scroll' },
        h('div', { ref: listRef, role: 'tablist', 'aria-label': p.label, className: 'jp-tabs-list', onKeyDown: onKey },
          indicator ? h('span', {
            className: cx('jp-tabs-ind', indicator.moved && 'jp-tabs-ind-move'), 'aria-hidden': true,
            style: variant === 'pill'
              ? { width: indicator.width, height: indicator.height, transform: 'translate(' + indicator.left + 'px,' + indicator.top + 'px)' }
              : { width: indicator.width, transform: 'translateX(' + indicator.left + 'px)' }
          }) : null,
          items.map(function (it, i) {
            var on = it.value === value;
            return h('button', {
              key: String(it.value), type: 'button', role: 'tab', id: uid + '-t' + i, 'data-value': String(it.value),
              'aria-selected': on, 'aria-controls': panelFn ? uid + '-p' + i : undefined,
              tabIndex: on ? 0 : -1, disabled: it.disabled,
              className: cx('jp-tabs-tab', on && 'jp-tabs-on', !indicator && on && 'jp-tabs-on-static'),
              onClick: function () { st[1](it.value); }
            },
            it.icon ? h(Icon, { name: it.icon, size: 18, variant: on ? 'duo' : 'line' }) : null,
            h('span', { className: 'jp-tabs-label', lang: it.lang }, it.label),
            it.count != null ? h('span', { className: 'jp-tabs-count' }, it.count) : null);
          }))),
      panelFn && idx >= 0 ? h('div', {
        key: String(value), role: 'tabpanel', id: uid + '-p' + idx, 'aria-labelledby': uid + '-t' + idx,
        tabIndex: 0, className: 'jp-tabs-panel'
      }, panelFn(value)) : null);
  }

  /* ===== Breadcrumb ===== */
  function Breadcrumb(p) {
    var items = p.items || [];
    var rest = omit(p, ['items', 'label', 'className']);
    return h('nav', Object.assign({}, rest, { 'aria-label': p.label || 'Đường dẫn', className: cx('jp-crumb', p.className) }),
      h('ol', { className: 'jp-crumb-list' }, items.map(function (it, i) {
        var last = i === items.length - 1;
        return h('li', { key: i, className: 'jp-crumb-item' },
          last ? h('span', { className: 'jp-crumb-current', 'aria-current': 'page', title: it.label }, it.label)
            : it.href ? h('a', { className: 'jp-crumb-link', href: it.href, onClick: it.onClick }, i === 0 && it.icon ? h(Icon, { name: it.icon, size: 16 }) : null, it.label)
            : h('button', { type: 'button', className: 'jp-crumb-link', onClick: it.onClick }, i === 0 && it.icon ? h(Icon, { name: it.icon, size: 16 }) : null, it.label),
          last ? null : h(Icon, { name: 'forward', size: 16, className: 'jp-crumb-sep' }));
      })));
  }

  /* ===== Pagination ===== */
  function navPageList(page, count, sib) {
    var total = sib * 2 + 5;
    var out = [], i;
    if (count <= total) { for (i = 1; i <= count; i++) out.push(i); return out; }
    var lo = Math.max(page - sib, 2), hi = Math.min(page + sib, count - 1);
    if (lo <= 3) { lo = 2; hi = Math.max(hi, sib * 2 + 3); }
    if (hi >= count - 2) { hi = count - 1; lo = Math.min(lo, count - sib * 2 - 2); }
    out.push(1);
    if (lo > 2) out.push('…a');
    for (i = lo; i <= hi; i++) out.push(i);
    if (hi < count - 1) out.push('…b');
    out.push(count);
    return out;
  }
  function Pagination(p) {
    var count = Math.max(1, p.pageCount || 1);
    var st = navUseValue(p.page, p.defaultPage || 1, p.onChange);
    var page = Math.min(Math.max(1, st[0]), count);
    var rest = omit(p, ['page', 'defaultPage', 'pageCount', 'onChange', 'siblings', 'hrefFor', 'compact', 'label', 'className']);
    function go(n) { if (n >= 1 && n <= count && n !== page) st[1](n); }
    function cell(n, content, extra) {
      var dis = extra.disabled;
      var props = Object.assign({ className: cx('jp-page-btn', extra.cls), onClick: dis ? undefined : function () { go(n); } }, extra.attrs);
      if (p.hrefFor && !dis) return h('a', Object.assign(props, { key: extra.key, href: p.hrefFor(n) }), content);
      return h('button', Object.assign(props, { key: extra.key, type: 'button', disabled: dis }), content);
    }
    var nums = p.compact
      ? [h('span', { key: 'c', className: 'jp-page-status', 'aria-live': 'polite' }, 'Trang ' + page + ' / ' + count)]
      : navPageList(page, count, p.siblings != null ? p.siblings : 1).map(function (n) {
        if (typeof n === 'string') return h('span', { key: n, className: 'jp-page-gap', 'aria-hidden': true }, '…');
        var on = n === page;
        return cell(n, n, { key: 'p' + n, cls: on && 'jp-page-on', attrs: { 'aria-label': 'Trang ' + n, 'aria-current': on ? 'page' : undefined } });
      });
    return h('nav', Object.assign({}, rest, { 'aria-label': p.label || 'Phân trang', className: cx('jp-page', p.className) }),
      cell(page - 1, h(Icon, { name: 'back', size: 20 }), { key: 'prev', cls: 'jp-page-step', disabled: page <= 1, attrs: { 'aria-label': 'Trang trước' } }),
      nums,
      cell(page + 1, h(Icon, { name: 'forward', size: 20 }), { key: 'next', cls: 'jp-page-step', disabled: page >= count, attrs: { 'aria-label': 'Trang sau' } }));
  }


  /* ===== overlays.js ===== */
  /* ---------- Overlays (Lớp nổi): BottomSheet, Dialog, Toast, Menu, Tooltip ---------- */
  /* exports: BottomSheet, Dialog, Toast, Menu, Tooltip */

  var OVL_FOCUSABLE = 'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),iframe,[contenteditable="true"],[tabindex]:not([tabindex="-1"])';
  function ovlFocusables(root) {
    if (!root) return [];
    return Array.prototype.filter.call(root.querySelectorAll(OVL_FOCUSABLE), function (el) { return el.getClientRects().length > 0; });
  }
  function ovlReduced() {
    try { return window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; }
  }
  function ovlFocus(el) {
    if (!el || !el.focus) return;
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
  }
  function ovlUseId(given) {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return given || s[0];
  }
  /* open state: controlled (`open`) or uncontrolled (`defaultOpen`) */
  function ovlUseOpen(p, onChange) {
    var s = React.useState(!!p.defaultOpen);
    var controlled = p.open !== undefined && p.open !== null;
    var open = controlled ? !!p.open : s[0];
    function set(v) { if (!controlled) s[1](v); if (onChange) onChange(v); }
    return [open, set];
  }
  /* keep the node mounted while its exit animation plays */
  function ovlUsePresence(open, exitMs) {
    var s = React.useState(open), kept = s[0], setKept = s[1];
    React.useEffect(function () {
      if (open) { setKept(true); return undefined; }
      var id = setTimeout(function () { setKept(false); }, ovlReduced() ? 0 : exitMs);
      return function () { clearTimeout(id); };
    }, [open]);
    return { show: open || kept, closing: !open && kept };
  }
  /* modal focus: move focus in on open, trap Tab, Escape → onEscape, return focus on close */
  function ovlUseModal(active, panelRef, onEscape, focusFirst) {
    React.useEffect(function () {
      if (!active) return undefined;
      var prev = document.activeElement;
      var panel = panelRef.current;
      if (panel) ovlFocus(panel.querySelector('[data-autofocus],[autofocus]') || (focusFirst && ovlFocusables(panel)[0]) || panel);
      return function () { if (prev && document.contains(prev)) ovlFocus(prev); };
    }, [active]);
    return function (e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); onEscape(); return; }
      if (e.key !== 'Tab') return;
      var list = ovlFocusables(panelRef.current);
      if (!list.length) { e.preventDefault(); return; }
      var first = list[0], last = list[list.length - 1], cur = document.activeElement;
      if (e.shiftKey && (cur === first || cur === panelRef.current)) { e.preventDefault(); ovlFocus(last); }
      else if (!e.shiftKey && cur === last) { e.preventDefault(); ovlFocus(first); }
    };
  }
  function ovlCloseBtn(onClick, label) {
    return h('button', { type: 'button', className: 'jp-ovl-iconbtn', 'aria-label': label || 'Đóng', onClick: onClick }, h(Icon, { name: 'close', size: 20 }));
  }
  function ovlChain(a, b) { return function (e) { if (a) a(e); if (b && !(e && e.defaultPrevented)) b(e); }; }

  /* BottomSheet — slides up from the bottom; drag the handle down to dismiss */
  function BottomSheet(p) {
    var st = ovlUseOpen(p), open = st[0], setOpen = st[1];
    var inline = !!p.inline;
    var pres = ovlUsePresence(open, 280);
    var id = ovlUseId(p.id);
    var panelRef = React.useRef(null), dragRef = React.useRef(null);
    var ds = React.useState(0), dy = ds[0], setDy = ds[1];
    var dismissible = p.dismissible !== false;
    React.useEffect(function () { if (open) setDy(0); }, [open]);
    function close() { if (!open && !inline) return; setOpen(false); if (p.onClose) p.onClose(); }
    var onKeyDown = ovlUseModal(open && !inline, panelRef, function () { if (dismissible) close(); }, false);
    if (!inline && !pres.show) return null;

    function endDrag(e) {
      var d = dragRef.current; if (!d) return;
      dragRef.current = null;
      var dist = e.clientY - d.y, speed = dist / Math.max(1, Date.now() - d.t);
      if (dist > 96 || (dist > 24 && speed > 0.6)) close(); else setDy(0);
    }
    var drag = dismissible && !inline ? {
      onPointerDown: function (e) { if (e.button) return; dragRef.current = { y: e.clientY, t: Date.now() }; try { e.currentTarget.setPointerCapture(e.pointerId); } catch (x) { /* noop */ } },
      onPointerMove: function (e) { if (dragRef.current) setDy(Math.max(0, e.clientY - dragRef.current.y)); },
      onPointerUp: endDrag, onPointerCancel: endDrag
    } : {};
    var hasTitle = p.title != null && p.title !== '', hasDesc = p.description != null && p.description !== '';
    var style = Object.assign({}, p.style, dy ? { transform: 'translateY(' + dy + 'px)', '--jp-sheet-dy': dy + 'px' } : null);
    var panel = h('div', {
      ref: panelRef, id: id, role: 'dialog', 'aria-modal': inline ? undefined : true, tabIndex: -1,
      'aria-labelledby': hasTitle ? id + '-t' : undefined, 'aria-label': hasTitle ? undefined : (p.label || 'Bảng tuỳ chọn'),
      'aria-describedby': hasDesc ? id + '-d' : undefined, onKeyDown: inline ? undefined : onKeyDown,
      className: cx('jp-sheet', 'jp-sheet-' + (p.size || 'auto'), inline && 'jp-sheet-inline', pres.closing && 'jp-sheet-closing', dragRef.current && 'jp-sheet-dragging', p.className),
      style: style
    },
      p.showHandle !== false ? h('div', Object.assign({ className: cx('jp-sheet-grip', drag.onPointerDown && 'jp-sheet-grip-drag'), 'aria-hidden': true }, drag), h('span', { className: 'jp-sheet-handle' })) : null,
      (hasTitle || hasDesc || dismissible) ? h('div', { className: 'jp-sheet-head' },
        h('div', { className: 'jp-sheet-titles' },
          hasTitle ? h('h2', { id: id + '-t', className: 'jp-sheet-title' }, p.title) : null,
          hasDesc ? h('p', { id: id + '-d', className: 'jp-sheet-desc' }, p.description) : null),
        dismissible ? ovlCloseBtn(close) : null) : null,
      h('div', { className: 'jp-sheet-body' }, p.children),
      p.footer ? h('div', { className: 'jp-sheet-foot' }, p.footer) : null);
    if (inline) return panel;
    return h('div', { className: cx('jp-ovl-layer', 'jp-ovl-layer-sheet', pres.closing && 'jp-ovl-closing') },
      h('div', { className: 'jp-scrim', 'aria-hidden': true, onClick: dismissible ? close : undefined }), panel);
  }

  /* Dialog — centred modal; actions [{label, variant, onClick, loading}] or a footer node */
  function Dialog(p) {
    var st = ovlUseOpen(p), open = st[0], setOpen = st[1];
    var inline = !!p.inline;
    var pres = ovlUsePresence(open, 170);
    var id = ovlUseId(p.id);
    var panelRef = React.useRef(null);
    var dismissible = p.dismissible !== false;
    var danger = p.tone === 'danger';
    function close() { if (!open && !inline) return; setOpen(false); if (p.onClose) p.onClose(); }
    var onKeyDown = ovlUseModal(open && !inline, panelRef, function () { if (dismissible) close(); }, true);
    if (!inline && !pres.show) return null;

    var media = p.mascot
      ? h('div', { className: 'jp-dialog-media' }, h(Mascot, Object.assign({ size: 72, decorative: true }, p.mascot)))
      : (danger || p.icon) ? h('div', { className: cx('jp-dialog-icon', danger && 'jp-dialog-icon-danger'), 'aria-hidden': true }, h(Icon, { name: p.icon || 'alert', size: 28 })) : null;
    var acts = p.actions || [];
    var foot = p.footer ? h('div', { className: 'jp-dialog-foot' }, p.footer)
      : acts.length ? h('div', { className: 'jp-dialog-actions' }, acts.map(function (a, i) {
        var v = a.variant || (i === acts.length - 1 ? 'primary' : 'secondary');
        var isDanger = v === 'danger' || (danger && v === 'primary');
        return h(Button, {
          key: i, variant: isDanger ? 'primary' : v, loading: a.loading, loadingText: a.loadingText, disabled: a.disabled,
          onClick: a.onClick, className: isDanger ? 'jp-btn-danger' : undefined, 'data-autofocus': a.autoFocus ? 'true' : undefined
        }, a.label);
      })) : null;
    var hasTitle = p.title != null && p.title !== '', hasDesc = p.description != null && p.description !== '';
    var panel = h('div', {
      ref: panelRef, id: id, role: danger ? 'alertdialog' : 'dialog', 'aria-modal': inline ? undefined : true, tabIndex: -1,
      'aria-labelledby': hasTitle ? id + '-t' : undefined, 'aria-label': hasTitle ? undefined : p.label,
      'aria-describedby': hasDesc ? id + '-d' : undefined, onKeyDown: inline ? undefined : onKeyDown,
      className: cx('jp-dialog', 'jp-dialog-' + (p.size === 'md' ? 'md' : 'sm'), media && 'jp-dialog-centered', inline && 'jp-dialog-inline', pres.closing && 'jp-dialog-closing', p.className),
      style: p.style
    },
      media,
      hasTitle ? h('h2', { id: id + '-t', className: 'jp-dialog-title' }, p.title) : null,
      hasDesc ? h('p', { id: id + '-d', className: 'jp-dialog-desc' }, p.description) : null,
      p.children != null ? h('div', { className: 'jp-dialog-body' }, p.children) : null,
      foot);
    if (inline) return panel;
    return h('div', { className: cx('jp-ovl-layer', 'jp-ovl-layer-center', pres.closing && 'jp-ovl-closing') },
      h('div', { className: 'jp-scrim', 'aria-hidden': true, onClick: dismissible ? close : undefined }), panel);
  }

  /* Toast — short status message; auto-hides after `duration` ms, paused on hover/focus */
  var OVL_TOAST_ICON = { neutral: 'bell', success: 'check-circle', error: 'x-circle', info: 'info' };
  function Toast(p) {
    var st = ovlUseOpen(p), open = st[0], setOpen = st[1];
    var inline = !!p.inline;
    var tone = OVL_TOAST_ICON[p.tone] ? p.tone : 'neutral';
    var duration = p.duration == null ? (inline ? 0 : 4000) : p.duration;
    var pres = ovlUsePresence(open, 180);
    var hs = React.useState(false), hover = hs[0], setHover = hs[1];
    var fs = React.useState(false), focus = fs[0], setFocus = fs[1];
    var paused = hover || focus;
    var left = React.useRef(duration), closeRef = React.useRef(null);
    function close() { setOpen(false); setHover(false); setFocus(false); if (p.onClose) p.onClose(); }
    closeRef.current = close;
    React.useEffect(function () { if (open) left.current = duration; }, [open, duration, p.message]);
    React.useEffect(function () {
      if (!open || paused || !duration || inline) return undefined;
      var start = Date.now();
      var tid = setTimeout(function () { closeRef.current(); }, Math.max(0, left.current));
      return function () { clearTimeout(tid); left.current -= Date.now() - start; };
    }, [open, paused, duration, p.message, inline]);

    var icon = p.icon === false ? null : (p.icon || OVL_TOAST_ICON[tone]);
    var timed = duration > 0 && !inline;
    var card = (inline || pres.show) ? h('div', {
      className: cx('jp-toast', 'jp-toast-' + tone, inline && 'jp-toast-inline', pres.closing && 'jp-toast-closing', paused && 'jp-toast-paused', p.className),
      style: p.style,
      onMouseEnter: function () { setHover(true); }, onMouseLeave: function () { setHover(false); },
      onFocus: function () { setFocus(true); },
      onBlur: function (e) { if (!e.currentTarget.contains(e.relatedTarget)) setFocus(false); }
    },
      icon ? h('span', { className: 'jp-toast-icon', 'aria-hidden': true }, h(Icon, { name: icon, size: 20 })) : null,
      h('p', { className: 'jp-toast-msg' }, p.message != null ? p.message : p.children),
      p.actionLabel ? h('button', { type: 'button', className: 'jp-toast-action', onClick: function () { if (p.onAction) p.onAction(); close(); } }, p.actionLabel) : null,
      (p.dismissible || (!inline && !duration) || (inline && p.duration === 0)) ? ovlCloseBtn(close, 'Đóng thông báo') : null,
      timed ? h('span', { key: String(p.message), className: 'jp-toast-timer', style: { animationDuration: duration + 'ms' }, 'aria-hidden': true }) : null
    ) : null;
    var live = { role: tone === 'error' ? 'alert' : 'status', 'aria-live': tone === 'error' ? 'assertive' : 'polite' };
    if (inline) return h('div', Object.assign({ className: 'jp-toast-region-inline' }, live), card);
    return h('div', Object.assign({ className: cx('jp-toast-region', 'jp-toast-region-' + (p.position === 'top' ? 'top' : 'bottom')) }, live), card);
  }

  /* Menu — menu button + popover list (role=menu), arrow keys, typeahead, Escape/outside click */
  function ovlNorm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd'); }
  function Menu(p) {
    var st = ovlUseOpen(p, p.onOpenChange), open = st[0], setOpen = st[1];
    var pres = ovlUsePresence(open, 130);
    var id = ovlUseId(p.id);
    var wrapRef = React.useRef(null), listRef = React.useRef(null), focusRef = React.useRef(null), closeRef = React.useRef(null);
    var us = React.useState(false), up = us[0], setUp = us[1];
    var items = p.items || [];
    var align = p.align === 'start' ? 'start' : 'end';
    var anyIcon = items.some(function (it) { return (it.icon || it.checked != null) && !it.divider; });
    function itemEls() { return listRef.current ? Array.prototype.slice.call(listRef.current.querySelectorAll('[role^="menuitem"]:not([aria-disabled="true"])')) : []; }
    function triggerEl() { return wrapRef.current && wrapRef.current.querySelector('[id="' + id + '-btn"]'); }
    function openMenu(where) { focusRef.current = where; if (!open) setOpen(true); }
    function closeMenu(refocus) { if (open) setOpen(false); if (refocus) ovlFocus(triggerEl()); }
    closeRef.current = closeMenu;

    React.useLayoutEffect(function () {
      if (!open) return;
      var list = listRef.current, wrap = wrapRef.current;
      if (list && wrap) {
        var r = wrap.getBoundingClientRect(), hgt = list.offsetHeight + 8;
        setUp(r.bottom + hgt > window.innerHeight - 8 && r.top - hgt > 8);
      }
      if (focusRef.current) {
        var els = itemEls();
        ovlFocus(focusRef.current === 'last' ? els[els.length - 1] : els[0]);
        focusRef.current = null;
      }
    }, [open]);
    React.useEffect(function () {
      if (!open) return undefined;
      function onDown(e) { if (wrapRef.current && !wrapRef.current.contains(e.target)) closeRef.current(false); }
      document.addEventListener('pointerdown', onDown);
      return function () { document.removeEventListener('pointerdown', onDown); };
    }, [open]);

    function onTriggerClick() { if (open) closeMenu(false); else openMenu('first'); }
    function onTriggerKey(e) {
      if (e.key === 'ArrowDown') { e.preventDefault(); openMenu('first'); }
      else if (e.key === 'ArrowUp') { e.preventDefault(); openMenu('last'); }
    }
    function onMenuKey(e) {
      var els = itemEls(), n = els.length, i = els.indexOf(document.activeElement), k = e.key;
      if (k === 'Escape') { e.preventDefault(); e.stopPropagation(); closeMenu(true); return; }
      if (k === 'Tab') { closeMenu(false); return; }
      if (!n) return;
      if (k === 'ArrowDown') { e.preventDefault(); ovlFocus(els[(i + 1) % n]); }
      else if (k === 'ArrowUp') { e.preventDefault(); ovlFocus(els[(i - 1 + n) % n]); }
      else if (k === 'Home' || k === 'PageUp') { e.preventDefault(); ovlFocus(els[0]); }
      else if (k === 'End' || k === 'PageDown') { e.preventDefault(); ovlFocus(els[n - 1]); }
      else if (k.length === 1 && /\S/.test(k) && !e.ctrlKey && !e.metaKey && !e.altKey) {
        var ch = ovlNorm(k);
        for (var j = 1; j <= n; j++) {
          var el = els[(i + j + n) % n];
          if (ovlNorm(el.textContent).charAt(0) === ch) { ovlFocus(el); break; }
        }
      }
    }
    function select(it, i) {
      if (it.disabled) return;
      closeMenu(true);
      if (it.onSelect) it.onSelect(it);
      if (p.onSelect) p.onSelect(it, i);
    }

    var tProps = { id: id + '-btn', 'aria-haspopup': 'menu', 'aria-expanded': open, 'aria-controls': pres.show ? id : undefined };
    var trig;
    if (p.trigger && React.isValidElement(p.trigger)) {
      var tp = p.trigger.props;
      trig = React.cloneElement(p.trigger, Object.assign({}, tProps, { onClick: ovlChain(tp.onClick, onTriggerClick), onKeyDown: ovlChain(tp.onKeyDown, onTriggerKey) }));
    } else if (p.triggerLabel) {
      trig = h('button', Object.assign({ type: 'button', className: 'jp-menu-trigger', onClick: onTriggerClick, onKeyDown: onTriggerKey }, tProps),
        p.triggerIcon ? h(Icon, { name: p.triggerIcon, size: 18 }) : null, p.triggerLabel, h(Icon, { name: 'chevron-down', size: 18, className: 'jp-menu-caret' }));
    } else {
      trig = h('button', Object.assign({ type: 'button', className: 'jp-ovl-iconbtn', 'aria-label': p.label || 'Thêm tuỳ chọn', onClick: onTriggerClick, onKeyDown: onTriggerKey }, tProps),
        h(Icon, { name: p.icon || 'more', size: 22 }));
    }
    var list = pres.show ? h('div', {
      ref: listRef, id: id, role: 'menu', 'aria-labelledby': id + '-btn', tabIndex: -1, onKeyDown: onMenuKey,
      className: cx('jp-menu', 'jp-menu-' + align, up && 'jp-menu-up', pres.closing && 'jp-menu-closing')
    }, items.map(function (it, i) {
      if (it.divider) return h('div', { key: i, role: 'separator', className: 'jp-menu-sep' });
      return h('button', {
        key: i, type: 'button', role: it.checked != null ? 'menuitemradio' : 'menuitem', 'aria-checked': it.checked != null ? !!it.checked : undefined,
        tabIndex: -1, 'aria-disabled': it.disabled ? 'true' : undefined,
        className: cx('jp-menu-item', it.danger && 'jp-menu-item-danger'),
        onClick: function () { select(it, i); },
        onMouseMove: it.disabled ? undefined : function (e) { if (document.activeElement !== e.currentTarget) ovlFocus(e.currentTarget); }
      }, (it.icon || it.checked) ? h(Icon, { name: it.checked ? 'check' : it.icon, size: 20, className: it.checked ? 'jp-menu-check' : undefined }) : (anyIcon ? h('span', { className: 'jp-menu-icon-gap', 'aria-hidden': true }) : null),
        h('span', { className: 'jp-menu-label' }, it.label),
        it.hint ? h('span', { className: 'jp-menu-hint' }, it.hint) : null);
    })) : null;
    return h('div', { ref: wrapRef, className: cx('jp-menu-wrap', p.className), style: p.style }, trig, list);
  }

  /* Tooltip — short hint on hover/focus after 300ms; Escape hides it */
  function Tooltip(p) {
    var id = ovlUseId(p.id);
    var vs = React.useState(false), vis = vs[0], setVis = vs[1];
    var timer = React.useRef(null), pressed = React.useRef(false);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    React.useEffect(function () {
      if (!vis) return undefined;
      function onKey(e) { if (e.key === 'Escape') { e.stopPropagation(); setVis(false); } }
      document.addEventListener('keydown', onKey, true);
      return function () { document.removeEventListener('keydown', onKey, true); };
    }, [vis]);
    function show() { if (pressed.current) return; clearTimeout(timer.current); timer.current = setTimeout(function () { setVis(true); }, p.delay == null ? 300 : p.delay); }
    function hide() { clearTimeout(timer.current); setVis(false); }
    var shown = p.open != null ? !!p.open : vis;
    var isEl = React.isValidElement(p.children);
    var child = isEl ? p.children : h('span', { tabIndex: 0, className: 'jp-tip-text' }, p.children);
    var desc = [child.props['aria-describedby'], id].filter(Boolean).join(' ');
    return h('span', {
      className: cx('jp-tip-wrap', !isEl && 'jp-tip-wrap-text', p.className), style: p.style,
      onMouseEnter: show, onFocus: show,
      onMouseLeave: function () { pressed.current = false; hide(); },
      onBlur: function () { pressed.current = false; hide(); },
      onPointerDown: function () { pressed.current = true; hide(); }
    },
      React.cloneElement(child, { 'aria-describedby': desc }),
      h('span', { id: id, role: 'tooltip', className: cx('jp-tip', 'jp-tip-' + (p.placement === 'bottom' ? 'bottom' : 'top'), shown && 'jp-tip-show') }, p.content));
  }


  /* ===== path.js ===== */
  /* ---------- path: PathNode, UnitBanner, LearningPath — the cloud-journey learning path ---------- */
  /* exports: PathNode, UnitBanner, LearningPath */

  /* helpers (prefixed pth* so they never collide with other groups in the shared IIFE scope) */
  function pthUid(prefix) {
    var s = React.useState(function () { return 'jp-' + (prefix || 'pth') + '-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  function pthReduced() {
    return typeof window !== 'undefined' && window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)').matches : false;
  }
  /* controlled-or-uncontrolled boolean */
  function pthToggle(value, def, onChange) {
    var s = React.useState(!!def);
    var ctrl = value !== undefined && value !== null;
    var cur = ctrl ? !!value : s[0];
    return [cur, function (v) {
      if (v === cur) return;
      if (!ctrl) s[1](v);
      if (onChange) onChange(v);
    }];
  }

  var PTH_KIND = {
    kana: { icon: 'furigana', label: 'Bảng chữ' },
    vocab: { icon: 'vocab', label: 'Từ vựng' },
    grammar: { icon: 'grammar', label: 'Ngữ pháp' },
    listening: { icon: 'headphones', label: 'Nghe hiểu' },
    reading: { icon: 'book', label: 'Đọc hiểu' },
    exam: { icon: 'exam', label: 'Thi thử' },
    review: { icon: 'replay', label: 'Ôn tập' },
    chest: { icon: 'gift', label: 'Rương thưởng' },
    milestone: { icon: 'torii', label: 'Cột mốc' }
  };
  var PTH_STATE = { locked: 'Đã khoá', available: 'Sẵn sàng', current: 'Đang học', done: 'Đã xong' };
  var PTH_STAR_PTS = '12,3.4 14.59,9.04 20.75,9.76 16.18,13.96 17.41,20.04 12,17 6.59,20.04 7.82,13.96 3.25,9.76 9.41,9.04';

  function pthStars(n, cls) {
    var out = [];
    for (var i = 0; i < 3; i++) {
      out.push(h('svg', { key: i, className: cx('jp-pn-star', i < n && 'jp-pn-star-on'), viewBox: '0 0 24 24', width: 18, height: 18, 'aria-hidden': true, focusable: 'false' },
        h('polygon', { points: PTH_STAR_PTS, strokeLinejoin: 'round' })));
    }
    return h('span', { className: cx('jp-pn-stars', cls), 'aria-hidden': true }, out);
  }

  /* reward chest — tokens only, lid hinges open */
  function pthChest() {
    return h('svg', { className: 'jp-pn-chest', viewBox: '0 0 64 60', width: 64, height: 60, 'aria-hidden': true, focusable: 'false' },
      h('ellipse', { className: 'jp-pn-chest-glow', cx: 32, cy: 30, rx: 22, ry: 10 }),
      h('path', { className: 'jp-pn-chest-body', d: 'M8 30 H56 V50 A6 6 0 0 1 50 56 H14 A6 6 0 0 1 8 50 Z' }),
      h('path', { className: 'jp-pn-chest-band', d: 'M8 44 H56' }),
      h('g', { className: 'jp-pn-chest-lid' },
        h('path', { className: 'jp-pn-chest-body', d: 'M8 30 V22 A12 12 0 0 1 20 10 H44 A12 12 0 0 1 56 22 V30 Z' }),
        h('path', { className: 'jp-pn-chest-band', d: 'M20 10.5 V30 M44 10.5 V30' })),
      h('rect', { className: 'jp-pn-chest-plate', x: 26, y: 26, width: 12, height: 12, rx: 3.5 }),
      h('circle', { className: 'jp-pn-chest-hole', cx: 32, cy: 32, r: 1.8 }));
  }

  /* ================= PathNode ================= */
  function PathNode(p) {
    var kind = PTH_KIND[p.kind] ? p.kind : 'vocab';
    var state = PTH_STATE[p.state] ? p.state : 'available';
    var meta = PTH_KIND[kind];
    var isChest = kind === 'chest', isExam = kind === 'exam';
    var locked = state === 'locked', done = state === 'done', current = state === 'current';
    var stars = Math.max(0, Math.min(3, p.stars | 0));
    var mastered = done && stars === 3 && !isChest;
    var id = pthUid('pn');
    var rootRef = React.useRef(null), btnRef = React.useRef(null);
    var usePop = p.popover !== false;

    var pop = pthToggle(p.popoverOpen, p.defaultPopoverOpen, p.onPopoverOpenChange);
    var open = usePop && pop[0], setOpen = pop[1];

    /* chest: opened controlled/uncontrolled; done chest is always open */
    var op = pthToggle(p.opened, p.defaultOpened, p.onOpenedChange);
    var opened = isChest && (op[0] || done);
    var burstS = React.useState(false), burst = burstS[0];
    var prevOpened = React.useRef(opened);
    React.useEffect(function () {
      if (opened && !prevOpened.current && !pthReduced()) {
        burstS[1](true);
        var t = setTimeout(function () { burstS[1](false); }, 900);
        prevOpened.current = opened;
        return function () { clearTimeout(t); };
      }
      prevOpened.current = opened;
      return undefined;
    }, [opened]);

    /* outside click + Escape close the popover */
    React.useEffect(function () {
      if (!open) return undefined;
      function down(e) { if (rootRef.current && !rootRef.current.contains(e.target)) setOpen(false); }
      function key(e) { if (e.key === 'Escape') { setOpen(false); if (btnRef.current) btnRef.current.focus(); } }
      document.addEventListener('mousedown', down);
      document.addEventListener('touchstart', down);
      document.addEventListener('keydown', key);
      return function () {
        document.removeEventListener('mousedown', down);
        document.removeEventListener('touchstart', down);
        document.removeEventListener('keydown', key);
      };
    }, [open, setOpen]);

    function start() {
      setOpen(false);
      if (p.onStart) p.onStart();
    }
    function onClick() {
      if (isChest && !locked && !opened) {
        op[1](true);
        if (p.onStart) p.onStart();
        return;
      }
      if (usePop && !(isChest && opened)) setOpen(!open);
      else if (!locked && !isChest && p.onStart) p.onStart();
    }

    /* locked keeps its own icon (greyed) so learners can see what is coming; a small lock badge marks it */
    var iconName = mastered ? 'crown' : done ? 'check' : meta.icon;
    var big = current && !isChest;
    var iconSize = big ? 38 : 32;
    var showCallout = current && !open && p.callout !== false && !(isChest && opened);
    var calloutText = typeof p.callout === 'string' ? p.callout : 'Bắt đầu';
    /* glyph: 1–2 Japanese characters drawn on the stone instead of the icon (not on chest/exam); locked shows it greyed */
    var glyph = !isChest && !isExam && p.glyph != null && p.glyph !== '' ? String(p.glyph) : null;
    var glyphLen = glyph ? Array.from(glyph).length : 0;
    var showGlyph = !!glyph;

    var face;
    if (isChest) face = pthChest();
    else if (isExam) face = h('span', { className: 'jp-pn-face' },
      h(Icon, { name: iconName, size: 28, weight: 'bold' }),
      h('span', { className: 'jp-pn-exam-label' }, p.label || (done ? 'Đã thi' : 'Thi thử')));
    else if (showGlyph) face = h('span', {
      className: cx('jp-pn-glyph', 'jp-pn-glyph-' + Math.min(3, glyphLen)), lang: 'ja', 'aria-hidden': true
    }, glyph);
    else face = h(Icon, { name: iconName, size: iconSize, weight: 'bold' });
    /* done glyph stone keeps its character and wears a small check (crown when mastered) badge */
    var badge = showGlyph && done ? h('span', { className: 'jp-pn-badge', 'aria-hidden': true },
      h(Icon, { name: mastered ? 'crown' : 'check', size: mastered ? 14 : 16, weight: 'bold' }))
      : locked && !isChest ? h('span', { className: 'jp-pn-badge jp-pn-badge-lock', 'aria-hidden': true }, h(Icon, { name: 'lock', size: 14, weight: 'bold' }))
      : null;

    var popId = id + '-pop', titleId = id + '-t';
    var startLabel = p.startLabel || (done ? 'Ôn lại' : isExam ? 'Vào thi' : 'Học');
    var popover = open ? h('div', {
      id: popId, role: 'dialog', 'aria-labelledby': titleId,
      className: cx('jp-pn-pop', 'jp-pn-pop-' + state),
      style: p.popoverShift ? { '--pn-shift': p.popoverShift + 'px' } : undefined
    },
      h('span', { className: 'jp-pn-pop-arrow', 'aria-hidden': true }),
      h('p', { className: 'jp-pn-pop-kind' }, h(Icon, { name: meta.icon, size: 16 }), meta.label,
        done && !isChest ? h('span', { className: 'jp-pn-pop-stars' }, pthStars(stars, 'jp-pn-stars-sm'), stars + '/3') : null),
      h('p', { id: titleId, className: 'jp-pn-pop-title' }, p.title || meta.label),
      p.description ? h('p', { className: 'jp-pn-pop-desc' }, p.description) : null,
      locked
        ? h('p', { id: id + '-lk', className: 'jp-pn-pop-note' }, h(Icon, { name: 'lock', size: 16 }), p.lockedText || (isChest ? 'Xong các bài phía trước để mở rương.' : 'Hoàn thành bài trước để mở khoá.'))
        : null,
      /* locked lesson: same button, greyed and disabled, so the learner sees what the lesson will be */
      isChest ? null
        : h(Button, { variant: done ? 'secondary' : 'primary', block: true, disabled: locked, icon: locked ? 'lock' : undefined, onClick: locked ? undefined : start, 'aria-describedby': locked ? id + '-lk' : undefined }, startLabel)) : null;

    var srText = [meta.label, p.title ? ': ' : null, p.title || null, ' — ' + (isChest && opened ? 'đã mở' : PTH_STATE[state]) +
      (done && !isChest && stars ? ', ' + stars + '/3 sao' : '')];

    var rest = omit(p, ['kind', 'state', 'title', 'stars', 'onStart', 'popover', 'popoverOpen', 'defaultPopoverOpen', 'onPopoverOpenChange',
      'popoverShift', 'opened', 'defaultOpened', 'onOpenedChange', 'label', 'description', 'startLabel', 'lockedText', 'callout', 'className', 'animate', 'aria-label', 'glyph']);

    return h('div', Object.assign({}, rest, {
      ref: rootRef,
      className: cx('jp-pn', 'jp-pn-' + state, 'jp-pn-k-' + kind, big && 'jp-pn-big', isExam && 'jp-pn-pill', isChest && 'jp-pn-chesty',
        mastered && 'jp-pn-mastered', opened && 'jp-pn-opened', open && 'jp-pn-open', showGlyph && 'jp-pn-glyphed', p.animate === false && 'jp-pn-still', p.className)
    }),
      h('span', { className: 'jp-pn-cloud', 'aria-hidden': true },
        h('svg', { viewBox: '0 0 120 40', preserveAspectRatio: 'none' },
          h('path', { d: 'M12 34 A10 10 0 0 1 14 16 A14 14 0 0 1 40 10 A18 18 0 0 1 76 8 A14 14 0 0 1 104 16 A10 10 0 0 1 108 34 Z' }))),
      current && !isChest ? h('span', { className: 'jp-pn-ring', 'aria-hidden': true }) : null,
      showCallout ? h('span', { className: 'jp-pn-callout', 'aria-hidden': true }, calloutText) : null,
      h('button', {
        ref: btnRef, type: 'button', className: 'jp-pn-btn',
        'aria-label': p['aria-label'] || undefined,
        'aria-haspopup': usePop && !(isChest && !locked) ? 'dialog' : undefined,
        'aria-expanded': usePop && !(isChest && !locked) ? open : undefined,
        'aria-controls': open ? popId : undefined,
        'aria-current': current ? 'step' : undefined,
        onClick: onClick
      }, face, badge, p['aria-label'] ? null : h.apply(null, ['span', { className: 'jp-pn-sr' }].concat(srText))),
      burst ? h('span', { className: 'jp-pn-sparks', 'aria-hidden': true },
        [0, 1, 2, 3, 4].map(function (i) { return h('span', { key: i, className: 'jp-pn-spark jp-pn-spark-' + i }, h(Icon, { name: 'sparkle', size: i % 2 ? 16 : 22 })); })) : null,
      done && !isChest && stars > 0 ? pthStars(stars) : null,
      popover);
  }

  /* ================= UnitBanner ================= */
  function UnitBanner(p) {
    var tone = ['brand', 'ai', 'yuzu', 'level'].indexOf(p.tone) >= 0 ? p.tone : 'brand';
    var lv = p.level ? String(p.level).toLowerCase() : null;
    var total = Math.max(0, p.total | 0), done = Math.max(0, Math.min(total, p.done | 0));
    var pct = total ? Math.round(done / total * 100) : 0;
    var complete = total > 0 && done >= total;
    var id = pthUid('ub');
    var Hd = 'h' + Math.min(6, Math.max(2, p.headingLevel || 2));
    var rest = omit(p, ['unit', 'title', 'subtitle', 'level', 'done', 'total', 'tone', 'onGuide', 'guideLabel', 'headingLevel', 'className', 'unitLabel']);
    return h('section', Object.assign({ 'aria-labelledby': id }, rest, {
      className: cx('jp-ub', 'jp-ub-' + tone, tone === 'level' && lv && 'jp-ub-lv-' + lv, complete && 'jp-ub-complete', p.className)
    }),
      h('svg', { className: 'jp-ub-art', viewBox: '0 0 160 80', 'aria-hidden': true, focusable: 'false', preserveAspectRatio: 'xMaxYMax meet' },
        h('path', { className: 'jp-ub-art-m', d: 'M52 80 L90 30 A5 5 0 0 1 98 30 L136 80 Z' }),
        h('path', { className: 'jp-ub-art-m2', d: 'M108 80 L132 48 A4 4 0 0 1 138 48 L160 80 Z' }),
        h('path', { className: 'jp-ub-art-c', d: 'M100 78 A7 7 0 0 1 102 66 A10 10 0 0 1 120 62 A12 12 0 0 1 144 65 A8 8 0 0 1 150 78 Z' })),
      h('div', { className: 'jp-ub-main' },
        h('p', { className: 'jp-ub-over' },
          h('span', null, (p.unitLabel || 'Chặng') + ' ' + (p.unit != null ? p.unit : '')),
          p.level ? h(LevelBadge, { level: p.level }) : null),
        h(Hd, { id: id, className: 'jp-ub-title' }, p.title),
        p.subtitle ? h('p', { className: 'jp-ub-sub' }, p.subtitle) : null,
        total ? h('div', { className: 'jp-ub-prog' },
          h('span', {
            className: 'jp-ub-track', role: 'progressbar', 'aria-valuemin': 0, 'aria-valuemax': total, 'aria-valuenow': done,
            'aria-label': 'Tiến độ chặng', 'aria-valuetext': done + '/' + total + ' bài'
          }, h('span', { className: 'jp-ub-fill', style: { width: pct + '%' } })),
          h('span', { className: 'jp-ub-count' },
            complete ? h(Icon, { name: 'check-circle', size: 16 }) : null,
            done + '/' + total)) : null),
      p.onGuide !== null ? h('button', {
        type: 'button', className: 'jp-ub-guide', onClick: p.onGuide,
        'aria-label': (p.guideLabel || 'Sổ tay') + ' ' + (p.unitLabel || 'chặng').toLowerCase() + ' ' + (p.unit != null ? p.unit : '')
      }, h(Icon, { name: 'notebook', size: 20 }), h('span', null, p.guideLabel || 'Sổ tay')) : null);
  }

  /* ================= LearningPath ================= */
  var PTH_DECO = ['cloud', 'mountain', 'cloud', 'torii', 'cloud', 'leaf'];
  function pthScrollParent(el) {
    var n = el && el.parentElement;
    while (n && n !== document.body && n !== document.documentElement) {
      var s = window.getComputedStyle(n);
      if (/(auto|scroll)/.test(s.overflowY) && n.scrollHeight > n.clientHeight) return n;
      n = n.parentElement;
    }
    return null;
  }

  function LearningPath(p) {
    var units = p.units || [];
    var compact = !!p.compact;
    var A = p.amplitude != null ? p.amplitude : (compact ? 44 : 72);
    var ROW = compact ? 104 : 112, CALL = 44, HALF_W = A + 110;
    var openS = React.useState(null), openId = openS[0], setOpenId = openS[1];
    var rootRef = React.useRef(null);
    var curRef = React.useRef(null);

    var currentId = null;
    units.forEach(function (u) { (u.nodes || []).forEach(function (n) { if (n.state === 'current' && currentId == null) currentId = n.id; }); });

    React.useEffect(function () {
      if (p.scrollToCurrent === false || !curRef.current) return;
      var el = curRef.current;
      var behavior = pthReduced() || p.scrollBehavior === 'auto' ? 'auto' : (p.scrollBehavior || 'smooth');
      var sp = pthScrollParent(el);
      if (sp) {
        var r = el.getBoundingClientRect(), pr = sp.getBoundingClientRect();
        var top = sp.scrollTop + (r.top - pr.top) - (sp.clientHeight - r.height) / 2;
        sp.scrollTo({ top: Math.max(0, top), behavior: behavior });
      } else if (p.scrollToCurrent === 'page') {
        var rr = el.getBoundingClientRect();
        window.scrollTo({ top: Math.max(0, window.pageYOffset + rr.top - (window.innerHeight - rr.height) / 2), behavior: behavior });
      }
    }, [currentId]);

    var rest = omit(p, ['units', 'onStart', 'onGuide', 'compact', 'scrollToCurrent', 'scrollBehavior', 'amplitude', 'stickyBanners', 'decorations', 'className', 'calloutLabel']);

    return h('div', Object.assign({}, rest, { ref: rootRef, className: cx('jp-lp', compact && 'jp-lp-compact', p.stickyBanners && 'jp-lp-sticky', p.className) }),
      units.map(function (u, k) {
        var nodes = u.nodes || [];
        var sign = k % 2 ? -1 : 1;
        var y = 28, pts = [];
        var rows = nodes.map(function (n, i) {
          var x = Math.round(A * Math.sin(i * Math.PI / 4) * sign);
          /* room for the "Bắt đầu" callout; a bit more when the stone above shows its star row */
          var prev = nodes[i - 1];
          var prevStars = prev && prev.state === 'done' && prev.kind !== 'chest' && (prev.stars | 0) > 0;
          var pad = n.state === 'current' && n.kind !== 'chest' ? CALL + (prevStars ? 14 : 0) : 0;
          var hgt = ROW + pad;
          var cy = y + pad + ROW / 2;
          pts.push({ x: x, y: cy, reached: n.state === 'done' || n.state === 'current' });
          y += hgt;
          return { n: n, x: x, pad: pad, hgt: hgt };
        });
        var H = y + 28;
        /* trail segments: lead-in, node→node, tail */
        var segs = [];
        function seg(a, b, reached) {
          var my = (a.y + b.y) / 2;
          segs.push({ d: 'M' + a.x + ' ' + a.y + ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y, on: reached });
        }
        if (pts.length) {
          seg({ x: 0, y: 0 }, pts[0], pts[0].reached);
          for (var i = 1; i < pts.length; i++) seg(pts[i - 1], pts[i], pts[i].reached);
          var last = pts[pts.length - 1];
          seg(last, { x: 0, y: H }, last.reached && nodes[nodes.length - 1].state === 'done');
        }
        var decos = p.decorations === false ? [] : rows.map(function (r, i) {
          if (i % 2 !== 1) return null;
          var side = r.x === 0 ? -sign : -Math.sign(r.x);
          var kind = PTH_DECO[((i - 1) / 2 + k * 3) % PTH_DECO.length];
          var dx = side * (A + (compact ? 92 : 104));
          return { key: i, kind: kind, x: dx, y: pts[i].y + (i % 4 === 1 ? -14 : 12) };
        }).filter(Boolean);

        var tone = u.tone || (k % 2 ? 'level' : 'brand');
        var doneCount = nodes.filter(function (n) { return n.state === 'done'; }).length;
        var titleText = typeof u.title === 'string' ? u.title : '';
        return h('div', { key: u.id != null ? u.id : k, className: 'jp-lp-unit' },
          h(UnitBanner, {
            className: 'jp-lp-banner', unit: u.unit != null ? u.unit : k + 1, title: u.title, subtitle: u.subtitle, level: u.level, tone: tone,
            done: u.done != null ? u.done : doneCount, total: u.total != null ? u.total : nodes.length,
            onGuide: p.onGuide ? function () { p.onGuide(u.unit != null ? u.unit : k + 1, u); } : undefined
          }),
          h('div', { className: 'jp-lp-track', style: { height: H } },
            h('svg', {
              className: 'jp-lp-trail', 'aria-hidden': true, focusable: 'false',
              width: HALF_W * 2, height: H, viewBox: (-HALF_W) + ' 0 ' + (HALF_W * 2) + ' ' + H, style: { marginLeft: -HALF_W }
            },
              segs.map(function (s, j) { return h('path', { key: 'b' + j, className: cx('jp-lp-band', s.on && 'jp-lp-on'), d: s.d }); }),
              segs.map(function (s, j) { return h('path', { key: 'd' + j, className: cx('jp-lp-dots', s.on && 'jp-lp-on'), d: s.d }); })),
            decos.length ? h('div', { className: 'jp-lp-decos', 'aria-hidden': true },
              decos.map(function (d) {
                var inner = d.kind === 'cloud'
                  ? h('svg', { viewBox: '0 0 64 32', width: 56, height: 28 }, h('path', { d: 'M8 28 A7 7 0 0 1 10 15 A10 10 0 0 1 28 10 A12 12 0 0 1 50 13 A8 8 0 0 1 56 28 Z' }))
                  : h(Icon, { name: d.kind, size: d.kind === 'leaf' ? 26 : 38, variant: 'duo' });
                return h('span', { key: d.key, className: 'jp-lp-deco jp-lp-deco-' + d.kind, style: { left: 'clamp(30px, calc(50% + ' + d.x + 'px), calc(100% - 30px))', top: d.y } }, inner);
              })) : null,
            h('ol', { className: 'jp-lp-list', 'aria-label': ('Chặng ' + (u.unit != null ? u.unit : k + 1)) + (titleText ? ': ' + titleText : '') },
              rows.map(function (r) {
                var n = r.n, isOpen = openId === n.id;
                return h('li', {
                  key: n.id, ref: n.id === currentId ? curRef : undefined,
                  className: cx('jp-lp-row', isOpen && 'jp-lp-row-open'),
                  style: { height: r.hgt, paddingTop: r.pad }
                },
                  h('div', { className: 'jp-lp-slot', style: { left: r.x } },
                    h(PathNode, {
                      kind: n.kind, state: n.state, title: n.title, stars: n.stars, description: n.description, label: n.label, glyph: n.glyph,
                      startLabel: n.startLabel, lockedText: n.lockedText, animate: n.animate, 'aria-label': n['aria-label'],
                      opened: n.opened, defaultOpened: n.defaultOpened, callout: n.callout != null ? n.callout : p.calloutLabel,
                      popoverOpen: isOpen, popoverShift: Math.round(-r.x * 0.7),
                      onPopoverOpenChange: function (v) { setOpenId(v ? n.id : null); },
                      onStart: function () { if (p.onStart) p.onStart(n.id, n); }
                    })));
              }))));
      }));
  }


  /* ===== sound.js ===== */
  /* exports: Sfx */
  /* Sfx — UI sounds synthesised with WebAudio (no files) + haptics via navigator.vibrate.
     Spec: Sound.md. State is in memory only (no localStorage). */
  var SFX_NAMES = ['tap', 'toggle', 'correct', 'wrong', 'combo', 'complete', 'streak', 'levelup', 'chest', 'error', 'notification'];
  /* Relative loudness (0–1) before master volume. */
  var SFX_GAIN = { tap: 0.15, toggle: 0.18, correct: 0.45, wrong: 0.3, combo: 0.45, complete: 0.44, streak: 0.5, levelup: 0.55, chest: 0.55, error: 0.35, notification: 0.6 };
  /* 0 micro · 1 feedback · 2 celebrate — a lower rank never interrupts a higher one. */
  var SFX_RANK = { tap: 0, toggle: 0, correct: 1, wrong: 1, combo: 1, error: 1, notification: 1, complete: 2, streak: 2, levelup: 2, chest: 2 };
  var SFX_HAPTIC = { tap: 'selection', toggle: 'selection', correct: 'success', wrong: 'light', combo: 'medium', complete: 'success', streak: 'success', levelup: 'heavy', chest: 'medium', error: 'error', notification: 'light' };
  var SFX_VIBRATE = { selection: [8], light: [12], medium: [22], heavy: [36], success: [14, 70, 22], warning: [24, 90, 24], error: [30, 60, 30, 60, 30] };
  /* Yo-scale pentatonic (D E G A B) — soft, bright, original. */
  var SFX_N = { A4: 440, Fs4: 369.99, B4: 493.88, D5: 587.33, E5: 659.26, G5: 783.99, A5: 880, B5: 987.77, D6: 1174.66, E6: 1318.51, G6: 1567.98, A6: 1760, B6: 1975.53, D7: 2349.32, E7: 2637.02 };
  var SFX_SCALE = [SFX_N.D5, SFX_N.E5, SFX_N.G5, SFX_N.A5, SFX_N.B5, SFX_N.D6, SFX_N.E6, SFX_N.G6, SFX_N.A6, SFX_N.B6, SFX_N.D7, SFX_N.E7];

  var sfxCtx = null, sfxMaster = null, sfxNoiseBuf = null, sfxCur = null, sfxLastTap = -1;

  function sfxContext() {
    if (sfxCtx) return sfxCtx;
    var AC = typeof window !== 'undefined' && (window.AudioContext || window.webkitAudioContext);
    if (!AC) return null;
    try {
      sfxCtx = new AC();
      var comp = sfxCtx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.ratio.value = 4;
      sfxMaster = sfxCtx.createGain();
      sfxMaster.connect(comp); comp.connect(sfxCtx.destination);
    } catch (e) { sfxCtx = null; }
    return sfxCtx;
  }
  function sfxResume(c) {
    if (c.state !== 'suspended' || !c.resume) return;
    try { var pr = c.resume(); if (pr && pr.catch) pr.catch(function () { /* needs a user gesture */ }); } catch (e) { /* noop */ }
  }
  function sfxReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  /* One pitched voice: attack 4ms, exponential decay over dur; optional glide, overtone, lowpass. */
  function sfxTone(ctx, out, t, f, dur, o) {
    o = o || {};
    var g = ctx.createGain(), osc = ctx.createOscillator(), peak = o.peak == null ? 1 : o.peak, atk = o.attack || 0.004;
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(f, t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(o.to, t + (o.glide || dur * 0.6));
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    var node = osc;
    if (o.lowpass) { var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = o.lowpass; osc.connect(lp); node = lp; }
    node.connect(g); g.connect(out);
    osc.start(t); osc.stop(t + dur + 0.02);
    if (o.over) sfxTone(ctx, out, t, f * o.over, dur * 0.35, { peak: peak * (o.overPeak || 0.25), type: 'sine' });
  }
  /* Marimba-like: sine + quick 4th harmonic. */
  function sfxMallet(ctx, out, t, f, dur, peak) { sfxTone(ctx, out, t, f, dur, { peak: peak == null ? 1 : peak, over: 4, overPeak: 0.22 }); }
  /* Furin glass bell: inharmonic partials with staggered decays. */
  function sfxBell(ctx, out, t, f, dur, peak) {
    var p = [1, 2.76, 5.4, 8.93], a = [1, 0.42, 0.22, 0.1], d = [1, 0.6, 0.35, 0.2];
    for (var i = 0; i < p.length; i++) sfxTone(ctx, out, t, f * p[i], dur * d[i], { peak: (peak == null ? 1 : peak) * a[i], attack: 0.003 });
  }
  function sfxNoise(ctx, out, t, dur, o) {
    if (!sfxNoiseBuf) {
      sfxNoiseBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.6), ctx.sampleRate);
      var ch = sfxNoiseBuf.getChannelData(0);
      for (var i = 0; i < ch.length; i++) ch[i] = Math.random() * 2 - 1;
    }
    var src = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), g = ctx.createGain();
    src.buffer = sfxNoiseBuf;
    flt.type = o.type || 'lowpass'; flt.Q.value = o.q || 1;
    flt.frequency.setValueAtTime(o.f, t);
    if (o.to) flt.frequency.exponentialRampToValueAtTime(o.to, t + dur * 0.8);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(o.peak || 0.6, t + (o.attack || 0.01));
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(flt); flt.connect(g); g.connect(out);
    src.start(t); src.stop(t + dur + 0.02);
  }
  /* Recipes — durations and contours match Sound.md. Return total length in seconds. */
  var SFX_RECIPES = {
    tap: function (c, o, t) { sfxTone(c, o, t, 1400, 0.045, { to: 900, glide: 0.025 }); return 0.05; },
    toggle: function (c, o, t, opt) {
      var a = opt.on === false ? 1320 : 880, b = opt.on === false ? 880 : 1320;
      sfxTone(c, o, t, a, 0.04, { type: 'triangle', peak: 0.8 }); sfxTone(c, o, t + 0.045, b, 0.05, { type: 'triangle', peak: 0.8 }); return 0.1;
    },
    correct: function (c, o, t) { sfxMallet(c, o, t, SFX_N.G5, 0.22); sfxMallet(c, o, t + 0.08, SFX_N.D6, 0.28); return 0.36; },
    wrong: function (c, o, t) {
      sfxTone(c, o, t, SFX_N.A4, 0.16, { type: 'triangle', lowpass: 1400 }); sfxTone(c, o, t + 0.11, SFX_N.Fs4, 0.2, { type: 'triangle', lowpass: 1200, peak: 0.85 }); return 0.31;
    },
    combo: function (c, o, t, opt) {
      var lv = Math.max(1, Math.min(5, opt.level || 1)), i0 = 2 + lv;
      for (var i = 0; i < 3; i++) sfxMallet(c, o, t + i * 0.055, SFX_SCALE[i0 + i], 0.16, 0.85);
      sfxTone(c, o, t + 0.165, SFX_SCALE[i0 + 2] * 2, 0.16, { peak: 0.25 }); return 0.33;
    },
    complete: function (c, o, t, opt) {
      if (opt.reduced) { sfxBell(c, o, t, SFX_N.D6, 0.35, 0.7); sfxBell(c, o, t, SFX_N.A6, 0.3, 0.35); return 0.35; }
      [SFX_N.D5, SFX_N.E5, SFX_N.G5, SFX_N.A5].forEach(function (f, i) { sfxMallet(c, o, t + i * 0.085, f, 0.2, 0.8); });
      sfxBell(c, o, t + 0.36, SFX_N.D6, 0.85, 0.75); sfxBell(c, o, t + 0.36, SFX_N.A6, 0.7, 0.35); return 1.21;
    },
    streak: function (c, o, t, opt) {
      var s = 0;
      if (!opt.reduced) { sfxNoise(c, o, t, 0.3, { type: 'bandpass', f: 400, to: 2400, q: 1.2, peak: 0.5, attack: 0.12 }); s = 0.22; }
      sfxMallet(c, o, t + s, SFX_N.A5, 0.2); sfxMallet(c, o, t + s + 0.1, SFX_N.E6, 0.3); return s + 0.4;
    },
    levelup: function (c, o, t, opt) {
      var s = 0;
      if (!opt.reduced) { [SFX_N.G5, SFX_N.B5, SFX_N.D6, SFX_N.G6].forEach(function (f, i) { sfxMallet(c, o, t + i * 0.07, f, 0.18, 0.8); }); s = 0.3; }
      var d = opt.reduced ? 0.45 : 1.1;
      [SFX_N.G5, SFX_N.B5, SFX_N.D6].forEach(function (f) { sfxTone(c, o, t + s, f, d, { type: 'triangle', attack: 0.03, peak: 0.42, lowpass: 3200 }); });
      sfxBell(c, o, t + s, SFX_N.G6, d * 0.8, 0.3); return s + d;
    },
    chest: function (c, o, t, opt) {
      var s = 0;
      if (!opt.reduced) { sfxNoise(c, o, t, 0.12, { f: 320, peak: 0.9, attack: 0.004 }); sfxTone(c, o, t + 0.1, 2200, 0.03, { type: 'triangle', peak: 0.4 }); s = 0.18; }
      var sp = opt.reduced ? [SFX_N.G6, SFX_N.B6, SFX_N.D7] : [SFX_N.E6, SFX_N.G6, SFX_N.A6, SFX_N.B6, SFX_N.D7];
      sp.forEach(function (f, i) { sfxTone(c, o, t + s + i * 0.05, f, 0.14, { peak: 0.5 }); });
      if (opt.reduced) return 0.25;
      sfxBell(c, o, t + s + 0.25, SFX_N.D7, 0.45, 0.35); return s + 0.7;
    },
    error: function (c, o, t) {
      sfxTone(c, o, t, SFX_N.B4, 0.09, { type: 'triangle', lowpass: 1800 }); sfxTone(c, o, t + 0.15, SFX_N.B4, 0.09, { type: 'triangle', lowpass: 1800 }); return 0.24;
    },
    notification: function (c, o, t) { sfxBell(c, o, t, SFX_N.E6, 0.7, 0.8); return 0.7; }
  };

  function Sfx(props) {
    props = props || {};
    React.useEffect(function () {
      if (props.enabled != null) Sfx.enabled = !!props.enabled;
      if (props.haptics != null) Sfx.hapticsEnabled = !!props.haptics;
      if (props.volume != null) Sfx.volume = Math.max(0, Math.min(1, +props.volume));
    }, [props.enabled, props.haptics, props.volume]);
    React.useEffect(function () {
      if (!props.exam) return undefined;
      Sfx.exam = true;
      return function () { Sfx.exam = false; };
    }, [!!props.exam]);
    return null;
  }
  Sfx.names = SFX_NAMES.slice();
  Sfx.hapticMap = SFX_HAPTIC;
  Sfx.enabled = true;
  Sfx.hapticsEnabled = true;
  Sfx.volume = 0.8;
  Sfx.exam = false;
  Sfx.supported = function () {
    var w = typeof window !== 'undefined' ? window : {};
    return { audio: !!(w.AudioContext || w.webkitAudioContext), vibrate: typeof navigator !== 'undefined' && typeof navigator.vibrate === 'function' };
  };
  /* Call once from the first user gesture (pointerdown) so later sounds start without delay. */
  Sfx.unlock = function () {
    var c = sfxContext();
    if (c) sfxResume(c);
  };
  Sfx.haptic = function (kind) {
    if (!Sfx.hapticsEnabled) return false;
    if (Sfx.exam && kind !== 'selection') return false;
    var p = SFX_VIBRATE[kind];
    if (!p || typeof navigator === 'undefined' || typeof navigator.vibrate !== 'function') return false;
    try { return navigator.vibrate(p) !== false; } catch (e) { return false; }
  };
  /* Returns true when the sound was scheduled. */
  Sfx.play = function (name, opts) {
    opts = opts || {};
    var recipe = SFX_RECIPES[name];
    if (!recipe) return false;
    if (opts.haptic !== false) Sfx.haptic(SFX_HAPTIC[name]);
    if (!Sfx.enabled || Sfx.exam) return false;
    if (typeof document !== 'undefined' && document.hidden) return false;
    var c = sfxContext();
    if (!c) return false;
    sfxResume(c);
    var now = c.currentTime, rank = SFX_RANK[name];
    if (name === 'tap') { if (now - sfxLastTap < 0.06) return false; sfxLastTap = now; }
    if (sfxCur && now < sfxCur.until) {
      if (rank < sfxCur.rank) return false;
      try { sfxCur.gain.gain.setTargetAtTime(0.0001, now, 0.01); } catch (e) { /* already stopped */ }
    }
    var vol = Math.max(0, Math.min(1, opts.volume == null ? 1 : +opts.volume)) * Math.max(0, Math.min(1, +Sfx.volume)) * SFX_GAIN[name];
    if (vol <= 0) return false;
    var out = c.createGain();
    out.gain.value = vol; out.connect(sfxMaster);
    var len = recipe(c, out, now + 0.01, { level: opts.level, on: opts.on, reduced: opts.reduced == null ? sfxReduced() : !!opts.reduced });
    sfxCur = { rank: rank, until: now + 0.01 + len, gain: out };
    setTimeout(function () { try { out.disconnect(); } catch (e) { /* noop */ } }, (len + 0.3) * 1000);
    return true;
  };


  /* ===== voice.js ===== */
  /* ---------- voice: ListenButtons, SpeakButton, WritingPad (nghe · nói · viết) ---------- */
  /* exports: ListenButtons, SpeakButton, WritingPad */

  function voUseId() {
    var s = React.useState(function () { return 'jp-' + Math.random().toString(36).slice(2, 8); });
    return s[0];
  }
  function voReduced() {
    try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch (e) { return false; }
  }
  function voSr(text) { return h('span', { className: 'jp-vo-sr' }, text); }
  function voSvg(size, kids, cls) {
    return h('svg', {
      className: cx('jp-vo-glyph', cls), viewBox: '0 0 24 24', width: size, height: size, fill: 'none', stroke: 'currentColor',
      strokeWidth: 2.25, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true, focusable: 'false'
    }, kids);
  }

  /* Speaker with three sound arcs (arcs ripple while playing) — drawn in the "Bo" icon style */
  function voSpeaker(size) {
    return voSvg(size, [
      h('path', { key: 'b', className: 'jp-vo-spk-body', d: 'M3.5 9.6 H6.6 L11 5.8 V18.2 L6.6 14.4 H3.5 A1 1 0 0 1 2.5 13.4 V10.6 A1 1 0 0 1 3.5 9.6 Z' }),
      h('path', { key: 'w1', className: 'jp-vo-wave jp-vo-wave-1', d: 'M14.4 9.6 Q15.8 12 14.4 14.4' }),
      h('path', { key: 'w2', className: 'jp-vo-wave jp-vo-wave-2', d: 'M17 7.4 Q19.8 12 17 16.6' }),
      h('path', { key: 'w3', className: 'jp-vo-wave jp-vo-wave-3', d: 'M19.6 5.2 Q23.6 12 19.6 18.8' })
    ], 'jp-vo-spk');
  }
  /* Slow motif: a small cloud drifting, with two trailing breeze lines */
  function voSlowCloud(size) {
    return voSvg(size, [
      h('g', { key: 'c', className: 'jp-vo-cloud' },
        h('path', { className: 'jp-vo-cloud-body', d: 'M9.4 17.5 H18.6 A3.4 3.4 0 0 0 18.9 10.7 A4.6 4.6 0 0 0 10.2 9.9 A3.8 3.8 0 0 0 9.4 17.5 Z' })),
      h('path', { key: 't1', className: 'jp-vo-trail', d: 'M2 11.5 H5.2' }),
      h('path', { key: 't2', className: 'jp-vo-trail jp-vo-trail-2', d: 'M3 15.2 H5.6' })
    ], 'jp-vo-slow');
  }

  /* ----- ListenButtons ----- */
  function ListenButtons(p) {
    var controlled = p.playing !== undefined;
    var st = React.useState(p.defaultPlaying || null), inner = st[0], setInner = st[1];
    var playing = controlled ? p.playing : inner;
    var timer = React.useRef(null);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    var size = p.size === 'md' ? 'md' : 'lg';
    function play(speed) {
      if (p.disabled) return;
      if (p.onPlay) p.onPlay(speed);
      if (!controlled) {
        setInner(speed);
        clearTimeout(timer.current);
        timer.current = setTimeout(function () { setInner(null); }, (speed === 'slow' ? 1.5 : 1) * (p.demoDuration || 2400));
      }
    }
    var rest = omit(p, ['playing', 'defaultPlaying', 'onPlay', 'disabled', 'size', 'slow', 'demoDuration', 'className', 'label', 'slowLabel']);
    var status = playing === 'normal' ? 'Đang phát' : playing === 'slow' ? 'Đang phát chậm' : '';
    return h('div', Object.assign(rest, {
      className: cx('jp-vo-listen', 'jp-vo-listen-' + size, playing && 'jp-vo-listen-on', p.className),
      role: 'group', 'aria-label': rest['aria-label'] || 'Nghe câu'
    }),
      h('button', {
        type: 'button', className: cx('jp-vo-play', playing === 'normal' && 'jp-vo-playing'),
        disabled: !!p.disabled, 'aria-label': p.label || 'Nghe', onClick: function () { play('normal'); }
      }, h('span', { className: 'jp-vo-play-ring', 'aria-hidden': true }), voSpeaker(size === 'lg' ? 44 : 32)),
      p.slow === false ? null : h('button', {
        type: 'button', className: cx('jp-vo-slowbtn', playing === 'slow' && 'jp-vo-playing'),
        disabled: !!p.disabled, onClick: function () { play('slow'); }
      }, voSlowCloud(size === 'lg' ? 26 : 22), h('span', { className: 'jp-vo-slowbtn-text' }, p.slowLabel || 'Nghe chậm')),
      h('span', { className: 'jp-vo-sr', role: 'status' }, status));
  }

  /* ----- SpeakButton ----- */
  var VO_BARS = [0.35, 0.6, 0.85, 0.55, 1, 0.7, 0.9, 0.5, 0.75, 0.45, 0.3];
  var VO_DEMO_TRANSCRIPT = [{ text: 'お', ok: true }, { text: 'は', ok: true }, { text: 'よ', ok: true }, { text: 'う', ok: false }, { text: 'ご', ok: true }, { text: 'ざ', ok: true }, { text: 'い', ok: true }, { text: 'ま', ok: true }, { text: 'す', ok: true }];

  function voScoreRing(score, good) {
    var r = 26, c = 2 * Math.PI * r, v = Math.max(0, Math.min(100, score | 0));
    return h('span', { className: cx('jp-vo-score', good ? 'jp-vo-score-good' : 'jp-vo-score-retry'), role: 'img', 'aria-label': 'Điểm phát âm ' + v + '/100' },
      h('svg', { viewBox: '0 0 64 64', width: 64, height: 64, 'aria-hidden': true, focusable: 'false' },
        h('circle', { className: 'jp-vo-score-track', cx: 32, cy: 32, r: r }),
        h('circle', { className: 'jp-vo-score-fill', cx: 32, cy: 32, r: r, strokeDasharray: c, strokeDashoffset: c * (1 - v / 100), style: { '--vo-c': c } })),
      h('span', { className: 'jp-vo-score-num', 'aria-hidden': true }, v));
  }

  function SpeakButton(p) {
    var controlled = p.state !== undefined;
    var st = React.useState(p.defaultState || 'idle'), inner = st[0], setInner = st[1];
    var state = controlled ? p.state : inner;
    var timer = React.useRef(null);
    React.useEffect(function () { return function () { clearTimeout(timer.current); }; }, []);
    var transcript = p.transcript || VO_DEMO_TRANSCRIPT;
    var score = p.score != null ? p.score : 86;
    var good = score >= (p.passScore != null ? p.passScore : 70);
    var hasLevel = typeof p.level === 'number';
    var lvl = hasLevel ? Math.max(0, Math.min(1, p.level)) : 0;

    function go(next) { if (!controlled) setInner(next); }
    function start() {
      if (p.onStart) p.onStart();
      go('recording');
    }
    function stop() {
      if (p.onStop) p.onStop();
      if (!controlled) {
        setInner('processing');
        clearTimeout(timer.current);
        timer.current = setTimeout(function () { setInner('result'); }, 1400);
      }
    }
    function skip() { if (p.onSkip) p.onSkip(); }

    var rest = omit(p, ['state', 'defaultState', 'level', 'transcript', 'score', 'passScore', 'onStart', 'onStop', 'onSkip', 'onRetry', 'disabled', 'className']);
    var skipBtn = h('button', { type: 'button', className: 'jp-vo-skip', onClick: skip }, 'Không dùng micro lúc này');
    var body;

    if (state === 'unavailable') {
      body = h('div', { className: 'jp-vo-unavail' },
        h('span', { className: 'jp-vo-unavail-ic', 'aria-hidden': true }, h(Icon, { name: 'mic', size: 28 }), h('i', { className: 'jp-vo-slash' })),
        h('div', { className: 'jp-vo-unavail-text' },
          h('p', { className: 'jp-vo-title' }, 'Micro chưa sẵn sàng'),
          h('p', { className: 'jp-vo-sub' }, 'Bạn có thể bỏ qua câu nói này, không bị trừ điểm.')),
        h('div', { className: 'jp-vo-unavail-actions' },
          h(Button, { variant: 'secondary', onClick: function () { if (p.onSkip) p.onSkip(); } }, 'Không dùng micro lúc này'),
          h(Button, { variant: 'ghost', icon: 'refresh', onClick: function () { if (p.onRetry) p.onRetry(); go('idle'); } }, 'Thử lại micro')));
    } else if (state === 'result') {
      body = h('div', { className: cx('jp-vo-result', good ? 'jp-vo-result-good' : 'jp-vo-result-retry') },
        h('div', { className: 'jp-vo-result-head' },
          voScoreRing(score, good),
          h('div', { className: 'jp-vo-result-text' },
            h('p', { className: 'jp-vo-title' }, h(Icon, { name: good ? 'check-circle' : 'refresh', size: 20 }), good ? 'Phát âm tốt!' : 'Thử lại nhé'),
            h('p', { className: 'jp-vo-sub' }, good ? 'Mình nghe rõ gần hết rồi.' : 'Chú ý các âm được gạch dưới.'))),
        h('p', { className: 'jp-vo-transcript', lang: 'ja' },
          transcript.map(function (m, i) {
            return h('span', { key: i, className: cx('jp-vo-mora', m.ok === false && 'jp-vo-mora-bad') }, m.text,
              m.ok === false ? voSr(' (chưa rõ)') : null);
          })),
        h('div', { className: 'jp-vo-result-actions' },
          h(Button, { variant: good ? 'ghost' : 'secondary', icon: 'mic', onClick: start }, 'Nói lại')));
    } else {
      var rec = state === 'recording', busy = state === 'processing';
      var caption = rec ? 'Đang ghi âm · nhấn để dừng' : busy ? 'Đang chấm phát âm' : 'Nhấn để nói';
      body = h('div', { className: 'jp-vo-speak-main' },
        h('span', { className: 'jp-vo-mic-wrap' },
          rec ? h('span', { className: 'jp-vo-mic-pulse', 'aria-hidden': true, style: hasLevel ? { transform: 'scale(' + (1.04 + lvl * 0.22).toFixed(3) + ')' } : null }) : null,
          h('button', {
            type: 'button', className: cx('jp-vo-mic', rec && 'jp-vo-mic-rec', busy && 'jp-vo-mic-busy'),
            disabled: busy || !!p.disabled, 'aria-busy': busy || undefined,
            'aria-label': rec ? 'Dừng ghi âm' : busy ? 'Đang chấm phát âm' : 'Nhấn để nói',
            onClick: rec ? stop : start
          }, rec ? h('span', { className: 'jp-vo-stop', 'aria-hidden': true }) : busy ? h(Dots) : h(Icon, { name: 'mic', size: 36 }))),
        h('span', { className: cx('jp-vo-bars', rec && 'jp-vo-bars-live', rec && !hasLevel && 'jp-vo-bars-auto'), 'aria-hidden': true },
          VO_BARS.map(function (b, i) {
            var style = rec && hasLevel ? { transform: 'scaleY(' + Math.max(0.12, Math.min(1, b * (0.25 + lvl * 0.95))).toFixed(3) + ')' } : { animationDelay: (i * 90) + 'ms', '--vo-b': b };
            return h('i', { key: i, style: style });
          })),
        h('span', { className: 'jp-vo-caption', role: 'status' }, caption),
        state === 'idle' ? skipBtn : null);
    }
    return h('div', Object.assign(rest, { className: cx('jp-vo-speak', 'jp-vo-speak-' + state, p.className) }), body);
  }

  /* ----- WritingPad ----- */
  function voFirstPoint(d) {
    var m = /M\s*(-?[\d.]+)[\s,]+(-?[\d.]+)/i.exec(d || '');
    return m ? [+m[1], +m[2]] : null;
  }
  function voPointsToD(pts) {
    if (!pts.length) return '';
    var d = 'M' + pts[0][0].toFixed(1) + ',' + pts[0][1].toFixed(1);
    if (pts.length === 1) return d + 'l0.1,0';
    for (var i = 1; i < pts.length; i++) d += 'L' + pts[i][0].toFixed(1) + ',' + pts[i][1].toFixed(1);
    return d;
  }

  function WritingFree(p) {
    var labelId = voUseId();
    var samples = (window.PassJlpt && window.PassJlpt.KanjiStroke && window.PassJlpt.KanjiStroke.samples) || {};
    var strokes = p.strokes || samples[p.char] || [];
    var total = strokes.length;
    var size = p.size || 240;
    var showGhost = p.showGhost !== false;
    var reduce = voReduced();

    var inkS = React.useState(function () { return (p.defaultInk || []).slice(); }), ink = inkS[0], setInk = inkS[1];
    var curS = React.useState(null), cur = curS[0], setCur = curS[1];
    var hintS = React.useState({ on: !!p.defaultHint, key: 0 }), hint = hintS[0], setHint = hintS[1];
    var modelS = React.useState({ on: !!p.defaultModel, key: 0 }), model = modelS[0], setModel = modelS[1];
    var svgRef = React.useRef(null);
    var drawing = React.useRef(null);

    var count = ink.length;
    var nextIdx = Math.min(count, total - 1);
    var done = total > 0 && count >= total;

    function toLocal(e) {
      var r = svgRef.current.getBoundingClientRect();
      return [Math.max(0, Math.min(109, (e.clientX - r.left) / r.width * 109)), Math.max(0, Math.min(109, (e.clientY - r.top) / r.height * 109))];
    }
    function down(e) {
      if (p.disabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      try { svgRef.current.setPointerCapture(e.pointerId); } catch (x) {}
      drawing.current = { id: e.pointerId, pts: [toLocal(e)] };
      setCur(drawing.current.pts.slice());
      if (model.on) setModel({ on: false, key: model.key });
    }
    function move(e) {
      var d = drawing.current;
      if (!d || d.id !== e.pointerId) return;
      var pt = toLocal(e), last = d.pts[d.pts.length - 1];
      if (Math.abs(pt[0] - last[0]) + Math.abs(pt[1] - last[1]) < 0.8) return;
      d.pts.push(pt);
      setCur(d.pts.slice());
    }
    function up(e) {
      var d = drawing.current;
      if (!d || d.id !== e.pointerId) return;
      drawing.current = null;
      setCur(null);
      var next = ink.concat([voPointsToD(d.pts)]);
      setInk(next);
      setHint({ on: false, key: hint.key });
      if (p.onStroke) p.onStroke(next.length, d.pts);
    }
    function undo() {
      if (!count) return;
      var next = ink.slice(0, -1);
      setInk(next);
      if (p.onStroke) p.onStroke(next.length, null);
    }
    function clear() {
      setInk([]); setHint({ on: false, key: hint.key });
      if (p.onClear) p.onClear();
    }
    function showHint() { setModel({ on: false, key: model.key }); setHint({ on: true, key: hint.key + 1 }); }
    function toggleModel() { setHint({ on: false, key: hint.key }); setModel({ on: !model.on, key: model.key + 1 }); }

    var status = p.status || 'none';
    var stw = p.strokeWidth || 5;
    var counter = total ? 'Nét ' + Math.min(count, total) + '/' + total : 'Nét ' + count;
    var feedback = status === 'correct' ? 'Viết đúng rồi' : status === 'wrong' ? 'Chưa giống mẫu — thử Gợi ý' : null;

    var ghost = null;
    if (showGhost) {
      ghost = total
        ? h('g', { className: 'jp-vo-ghost' }, strokes.map(function (d, i) { return h('path', { key: i, d: d }); }))
        : (p.char ? h('text', { className: 'jp-vo-ghost-char', x: 54.5, y: 56, lang: 'ja' }, p.char) : null);
    }
    var hintEl = null;
    if (hint.on && total && !done) {
      var fp = voFirstPoint(strokes[nextIdx]);
      hintEl = h('g', { key: 'h' + hint.key, className: cx('jp-vo-hint', reduce && 'jp-vo-static') },
        h('path', { className: 'jp-vo-hint-path', d: strokes[nextIdx], pathLength: 1 }),
        fp ? h('circle', { className: 'jp-vo-hint-dot', cx: fp[0], cy: fp[1], r: 3.6 }) : null);
    }
    var modelEl = null;
    if (model.on && total) {
      modelEl = h('g', { key: 'm' + model.key, className: cx('jp-vo-model', reduce && 'jp-vo-static') },
        strokes.map(function (d, i) {
          return h('path', { key: i, d: d, pathLength: 1, style: { animationDelay: (i * 700) + 'ms' } });
        }));
    }

    var rest = omit(p, ['char', 'strokes', 'showGhost', 'status', 'onStroke', 'onClear', 'size', 'defaultInk', 'defaultHint', 'defaultModel', 'disabled', 'strokeWidth', 'className', 'reading', 'meaning']);
    function tool(icon, label, onClick, opts) {
      opts = opts || {};
      return h('button', Object.assign({ type: 'button', className: 'jp-vo-tool', onClick: onClick, disabled: !!opts.disabled || !!p.disabled }, opts.pressed != null ? { 'aria-pressed': opts.pressed } : {}),
        h(Icon, { name: icon, size: 20 }), h('span', null, label));
    }
    return h('div', Object.assign(rest, { className: cx('jp-vo-pad', 'jp-vo-pad-' + status, p.className), style: Object.assign({ '--vo-size': size + 'px' }, p.style) }),
      h('div', { className: 'jp-vo-pad-head' },
        h('span', { className: 'jp-vo-pad-char', lang: 'ja', id: labelId }, p.char),
        h('span', { className: 'jp-vo-count', 'aria-live': 'polite' }, counter)),
      h('div', { className: 'jp-vo-paper' },
        h('svg', {
          ref: svgRef, className: 'jp-vo-canvas', viewBox: '0 0 109 109', width: size, height: size,
          role: 'img', 'aria-label': 'Ô luyện viết chữ ' + (p.char || '') + ', đã viết ' + count + (total ? ' trên ' + total : '') + ' nét. Dùng nút Xem mẫu nếu không vẽ được.',
          onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up
        },
          h('g', { className: 'jp-vo-grid', 'aria-hidden': true },
            h('line', { x1: 54.5, y1: 4, x2: 54.5, y2: 105 }), h('line', { x1: 4, y1: 54.5, x2: 105, y2: 54.5 })),
          ghost, modelEl, hintEl,
          h('g', { className: 'jp-vo-ink', style: { strokeWidth: stw } },
            ink.map(function (d, i) { return h('path', { key: i, d: d, className: i === count - 1 ? 'jp-vo-ink-last' : null }); }),
            cur ? h('polyline', { points: cur.map(function (q) { return q[0].toFixed(1) + ',' + q[1].toFixed(1); }).join(' ') }) : null)),
        feedback ? h('span', { className: 'jp-vo-feedback', role: status === 'wrong' ? 'alert' : 'status' },
          h(Icon, { name: status === 'correct' ? 'check-circle' : 'x-circle', size: 18 }), feedback) : h('span', { className: 'jp-vo-sr', role: 'status' })),
      h('div', { className: 'jp-vo-tools' },
        tool('rewind', 'Hoàn tác', undo, { disabled: !count }),
        tool('trash', 'Xoá', clear, { disabled: !count }),
        tool('lightbulb', 'Gợi ý', showHint, { disabled: !total || done }),
        tool('eye', 'Xem mẫu', toggleModel, { disabled: !total, pressed: model.on })));
  }

  /* ----- WritingPad · trace mode: the learner drags along a highlighted guide stroke, one stroke at a time ----- */
  /* sample a stroke path into evenly spaced points (109 grid); measured in a hidden <svg> so it works in every browser */
  function voSample(d) {
    try {
      var NS = 'http://www.w3.org/2000/svg';
      var svg = document.createElementNS(NS, 'svg');
      svg.setAttribute('width', '0'); svg.setAttribute('height', '0');
      svg.style.position = 'absolute'; svg.style.visibility = 'hidden';
      var el = document.createElementNS(NS, 'path');
      el.setAttribute('d', d); svg.appendChild(el); document.body.appendChild(svg);
      var L = el.getTotalLength(), n = Math.max(24, Math.ceil(L / 1.5)), pts = [];
      for (var i = 0; i <= n; i++) { var q = el.getPointAtLength(L * i / n); pts.push([q.x, q.y]); }
      document.body.removeChild(svg);
      return { len: L, pts: pts };
    } catch (e) {
      var fp = voFirstPoint(d);
      return { len: 0, pts: fp ? [fp] : [] };
    }
  }
  function voDist(a, b) { var dx = a[0] - b[0], dy = a[1] - b[1]; return Math.sqrt(dx * dx + dy * dy); }
  function voNearest(pts, pt, from, to) {
    var best = { i: from, d: Infinity };
    for (var i = from; i <= to; i++) { var dd = voDist(pts[i], pt); if (dd < best.d) best = { i: i, d: dd }; }
    return best;
  }
  var VO_COACH = { start: 'Bắt đầu từ chấm tròn nhé', off: 'Đi theo nét xanh nhé', short: 'Kéo hết nét đến cuối nhé' };

  function WritingTrace(p) {
    var labelId = voUseId();
    var samplesLib = (window.PassJlpt && window.PassJlpt.KanjiStroke && window.PassJlpt.KanjiStroke.samples) || {};
    var strokes = p.strokes || samplesLib[p.char] || [];
    var total = strokes.length;
    var size = p.size || 240;
    var reduce = voReduced();
    var stw = p.strokeWidth || 5;
    var tol = p.tolerance || 13;

    var tracedS = React.useState(function () { return Math.max(0, Math.min(total, p.defaultTraced | 0)); }), traced = tracedS[0], setTraced = tracedS[1];
    var progS = React.useState(0), prog = progS[0], setProg = progS[1];
    var coachS = React.useState({ kind: null, key: 0 }), coach = coachS[0], setCoach = coachS[1];
    var svgRef = React.useRef(null), active = React.useRef(null);
    var sig = strokes.join('|');
    var sampled = React.useMemo(function () { return strokes.map(voSample); }, [sig]);

    var done = total > 0 && traced >= total;
    var cur = done ? null : sampled[traced];
    var n = cur ? cur.pts.length : 0;

    function toLocal(e) {
      var r = svgRef.current.getBoundingClientRect();
      return [(e.clientX - r.left) / r.width * 109, (e.clientY - r.top) / r.height * 109];
    }
    function miss(kind) { setCoach({ kind: kind, key: coach.key + 1 }); }
    function complete() {
      if (done || p.disabled) return;
      var next = traced + 1;
      active.current = null;
      setTraced(next); setProg(0); setCoach({ kind: null, key: coach.key });
      if (p.onStroke) p.onStroke(next, null);
      if (next >= total && p.onComplete) p.onComplete();
    }
    function down(e) {
      if (p.disabled || done || !cur || !n || (e.pointerType === 'mouse' && e.button !== 0)) return;
      e.preventDefault();
      var pt = toLocal(e);
      var r = voNearest(cur.pts, pt, 0, Math.max(0, Math.ceil((n - 1) * 0.12)));
      if (r.d > tol + 3) { miss('start'); return; }
      try { svgRef.current.setPointerCapture(e.pointerId); } catch (x) {}
      active.current = { id: e.pointerId, idx: r.i };
      setProg(r.i);
    }
    function move(e) {
      var a = active.current;
      if (!a || a.id !== e.pointerId) return;
      var look = Math.max(8, Math.ceil(n * 0.22));
      var r = voNearest(cur.pts, toLocal(e), Math.max(0, a.idx - 3), Math.min(n - 1, a.idx + look));
      if (r.d <= tol) { if (r.i > a.idx) { a.idx = r.i; setProg(r.i); } }
      else if (r.d > tol * 1.6) { active.current = null; setProg(0); miss('off'); }
    }
    function up(e) {
      var a = active.current;
      if (!a || a.id !== e.pointerId) return;
      active.current = null;
      if (a.idx >= (n - 1) * 0.86) complete();
      else { setProg(0); if (a.idx > 2) miss('short'); }
    }
    function key(e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); complete(); }
    }

    var status = p.status || 'none';
    var counter = total ? 'Nét ' + Math.min(traced, total) + '/' + total : 'Nét 0';
    var frac = n > 1 ? prog / (n - 1) : 0;
    var start = cur && n ? cur.pts[0] : null;
    var arrow = null;
    if (cur && n > 3) {
      var e1 = cur.pts[n - 1], e0 = cur.pts[n - 4], ang = Math.atan2(e1[1] - e0[1], e1[0] - e0[0]) * 180 / Math.PI;
      arrow = h('path', { className: 'jp-vo-tr-arrow', d: 'M-3.2,-3.4 L3.6,0 L-3.2,3.4 Z', transform: 'translate(' + e1[0].toFixed(1) + ',' + e1[1].toFixed(1) + ') rotate(' + ang.toFixed(1) + ')' });
    }
    var feedback = status === 'correct' ? 'Viết đúng rồi' : status === 'wrong' ? 'Chưa đúng — tô lại theo nét xanh' : null;
    var coachText = !feedback && coach.kind && !done ? VO_COACH[coach.kind] : null;

    var rest = omit(p, ['char', 'strokes', 'showGhost', 'status', 'onStroke', 'onClear', 'onComplete', 'size', 'defaultInk', 'defaultHint', 'defaultModel', 'defaultTraced', 'tolerance', 'mode', 'disabled', 'strokeWidth', 'className', 'reading', 'meaning']);
    return h('div', Object.assign(rest, { className: cx('jp-vo-pad', 'jp-vo-pad-trace', 'jp-vo-pad-' + status, p.className), style: Object.assign({ '--vo-size': size + 'px' }, p.style) }),
      h('div', { className: 'jp-vo-pad-head' },
        h('span', { className: 'jp-vo-pad-char', lang: 'ja', id: labelId }, p.char),
        h('span', { className: 'jp-vo-count', 'aria-live': 'polite' }, counter)),
      h('div', { className: 'jp-vo-paper' },
        h('svg', {
          ref: svgRef, className: cx('jp-vo-canvas', coach.kind && 'jp-vo-tr-miss', reduce && 'jp-vo-static'), key: 'tr-' + coach.key,
          viewBox: '0 0 109 109', width: size, height: size,
          role: 'button', tabIndex: p.disabled || done ? -1 : 0, 'aria-disabled': p.disabled || done ? 'true' : undefined,
          'aria-label': 'Tô chữ ' + (p.char || '') + (done ? ', đã tô đủ ' + total + ' nét.' : ', nét ' + (traced + 1) + ' trên ' + total + '. Kéo từ chấm tròn theo nét xanh, hoặc nhấn Enter để tô nét này.'),
          onPointerDown: down, onPointerMove: move, onPointerUp: up, onPointerCancel: up, onKeyDown: key
        },
          h('g', { className: 'jp-vo-grid', 'aria-hidden': true },
            h('line', { x1: 54.5, y1: 4, x2: 54.5, y2: 105 }), h('line', { x1: 4, y1: 54.5, x2: 105, y2: 54.5 })),
          p.showGhost === false ? null : h('g', { className: 'jp-vo-ghost' }, strokes.map(function (d, i) { return i > traced ? h('path', { key: i, d: d }) : null; })),
          /* traced strokes sit under the guide so the next start dot is never hidden */
          h('g', { className: 'jp-vo-ink', style: { strokeWidth: stw } },
            strokes.map(function (d, i) { return i < traced ? h('path', { key: i, d: d, className: i === traced - 1 ? 'jp-vo-ink-last' : null }) : null; })),
          cur ? h('g', { className: 'jp-vo-tr-cur', 'aria-hidden': true },
            h('path', { className: 'jp-vo-tr-guide', d: strokes[traced], style: { strokeWidth: stw * 2.4 } }),
            h('path', { className: 'jp-vo-tr-flow', d: strokes[traced], pathLength: 1, style: { strokeWidth: stw * 0.7 } }),
            arrow,
            prog > 0 ? h('path', { className: 'jp-vo-tr-fill', d: strokes[traced], pathLength: 1, style: { strokeWidth: stw * 1.25, strokeDasharray: frac.toFixed(4) + ' 1' } }) : null,
            start ? h('g', { className: 'jp-vo-tr-start' },
              h('circle', { className: 'jp-vo-tr-ping', cx: start[0], cy: start[1], r: 5.6 }),
              h('circle', { className: 'jp-vo-tr-dot', cx: start[0], cy: start[1], r: 5.6 }),
              h('text', { x: start[0], y: start[1] + 0.3 }, String(traced + 1))) : null) : null),
        feedback ? h('span', { className: 'jp-vo-feedback', role: status === 'wrong' ? 'alert' : 'status' },
          h(Icon, { name: status === 'correct' ? 'check-circle' : 'x-circle', size: 18 }), feedback)
          : coachText ? h('span', { key: 'c' + coach.key, className: 'jp-vo-feedback jp-vo-tr-coach', role: 'status' }, h(Icon, { name: 'info', size: 18 }), coachText)
          : h('span', { className: 'jp-vo-sr', role: 'status' })));
  }

  /* free drawing (default) or guided tracing (mode="trace") */
  function WritingPad(p) {
    return h(p.mode === 'trace' ? WritingTrace : WritingFree, p);
  }


  /* ===== widget.js ===== */
  /* ---------- HomeWidget — "Bầu trời của Kumo": home-screen and lock-screen widgets ---------- */
  /* exports: HomeWidget */
  /* The widget background is Kumo's sky. It follows the time of day and whether the learner has studied today:
     sunrise → clear noon → sunset → dusk → night, rain when the streak is lost, a rainbow on milestones.
     A sea of clouds (雲海) along the bottom is the calm surface under the text. HomeWidget.resolve(data) is pure,
     so boards and native widgets can share the same state machine and copy. */
  var HW_DIM = { small: [158, 158], medium: [338, 158], large: [338, 354], circular: [72, 72], rectangular: [160, 72], inline: [0, 20] };
  var HW_LOCK = { circular: 1, rectangular: 1, inline: 1 };
  var HW_KINDS = { kumo: 1, goal: 1, countdown: 1, review: 1, word: 1, league: 1, quest: 1, combo: 1 };
  var HW_MILESTONES = [7, 30, 100, 365];
  var HW_KEYS = ['top', 'bot', 'ink', 'ink2', 'sea', 'sea2', 'cloud', 'sun', 'star', 'drop', 'hi', 'track', 'chip', 'chipink', 'tile', 'flame', 'fire'];
  /* Sky palettes: illustration hexes (Illustration.md), fixed per sky, with a light and a dark (widget appearance) version.
     Text pairs checked ≥ 4.5:1 for ink/ink2 on top, bot and sea. */
  function hwPal(o, base) { var r = {}; for (var k in base) r[k] = base[k]; for (k in o) r[k] = o[k]; return r; }
  var HW_LIGHT = { ink: '#1d1b26', ink2: '#3d3a4c', sea: '#ffffff', cloud: '#ffffffcc', star: '#ffffff', drop: '#3f78b0', hi: '#1b3fa8', track: '#1d1b2621', chip: '#ffffffe0', chipink: '#1d1b26', tile: '#ffffffa8', flame: '#7a5200', fire: '#ffc933' };
  var HW_DARK = { ink: '#ffffff', ink2: '#d9dbf2', cloud: '#ffffff21', star: '#fff3c4', drop: '#8fd0ff', hi: '#ffcf4a', track: '#ffffff38', chip: '#ffffff26', chipink: '#ffffff', tile: '#ffffff1c', flame: '#ffd666', fire: '#ffc933' };
  var HW_SKY = {
    sunrise: { l: hwPal({ top: '#a8d8ff', bot: '#ffdac8', sea2: '#ffe9dc', sun: '#ffc933' }, HW_LIGHT),
      d: hwPal({ top: '#22305e', bot: '#6c4866', sea: '#2a2c55', sea2: '#45395f', sun: '#ffb65c', ink2: '#e6def4' }, HW_DARK) },
    day: { l: hwPal({ top: '#62baff', bot: '#d2ecff', sea2: '#e2f2ff', sun: '#ffd23f', ink2: '#24304a' }, HW_LIGHT),
      d: hwPal({ top: '#163766', bot: '#2a5d90', sea: '#1d3257', sea2: '#274674', sun: '#ffd23f', ink2: '#d6e6ff' }, HW_DARK) },
    sunny: { l: hwPal({ top: '#4fb4ff', bot: '#c6e7ff', sea2: '#dff0ff', sun: '#ffd23f', ink2: '#202b45' }, HW_LIGHT),
      d: hwPal({ top: '#163766', bot: '#2a5d90', sea: '#1d3257', sea2: '#274674', sun: '#ffd23f', ink2: '#d6e6ff' }, HW_DARK) },
    sunset: { l: hwPal({ top: '#ffa08e', bot: '#ffd685', sea: '#fff6ee', sea2: '#ffe3cf', sun: '#fff1b3', ink2: '#4a2a26' }, HW_LIGHT),
      d: hwPal({ top: '#3f2350', bot: '#a24f4c', sea: '#331f3e', sea2: '#57304c', sun: '#ffb36b', ink2: '#ffe3da' }, HW_DARK) },
    dusk: { l: hwPal({ top: '#353c90', bot: '#684fae', sea: '#2b2f73', sea2: '#4f4396', sun: '#ffe08a', ink2: '#e4e0fd' }, HW_DARK),
      d: hwPal({ top: '#22265f', bot: '#6a51a6', sea: '#1f2257', sea2: '#3b3276', sun: '#ffe08a', ink2: '#e0dcfa' }, HW_DARK) },
    night: { l: hwPal({ top: '#171b42', bot: '#2d3477', sea: '#272c64', sea2: '#1e2253', sun: '#ffe08a' }, HW_DARK),
      d: hwPal({ top: '#0c0f26', bot: '#1f2353', sea: '#1b1e49', sea2: '#14173b', sun: '#ffe08a' }, HW_DARK) },
    rain: { l: hwPal({ top: '#a4b7cc', bot: '#dde6ef', sea: '#f6f9fb', sea2: '#e4ebf2', sun: '#eef3f8', cloud: '#ffffffb8', ink2: '#333e4d', flame: '#7a5200' }, HW_LIGHT),
      d: hwPal({ top: '#1f2737', bot: '#323f58', sea: '#273143', sea2: '#313d54', sun: '#c9d3e0', ink2: '#d5dcea', hi: '#8fd0ff' }, HW_DARK) },
    rainNight: { l: hwPal({ top: '#1f2550', bot: '#3c4579', sea: '#272d5c', sea2: '#333b6f', sun: '#ffe08a' }, HW_DARK),
      d: hwPal({ top: '#13172f', bot: '#29305e', sea: '#1c2048', sea2: '#262c58', sun: '#ffe08a' }, HW_DARK) },
    rainbow: { l: hwPal({ top: '#6cc2ff', bot: '#e2f3ff', sea2: '#e6f4ff', sun: '#ffd23f', ink2: '#24304a' }, HW_LIGHT),
      d: hwPal({ top: '#173a6b', bot: '#2c6197', sea: '#1d3257', sea2: '#274674', sun: '#ffd23f', ink2: '#d6e6ff' }, HW_DARK) },
    plain: { l: { top: 'var(--surface-raised)', bot: 'var(--brand-soft)', ink: 'var(--ink)', ink2: 'var(--ink-muted)', sea: 'var(--surface-raised)', sea2: 'var(--brand-soft)', cloud: 'transparent', sun: 'var(--yuzu)', star: 'var(--yuzu)', drop: 'var(--brand)', hi: 'var(--ai)', track: 'var(--surface-sunken)', chip: 'var(--surface-sunken)', chipink: 'var(--ink)', tile: 'var(--surface-sunken)', flame: 'var(--yuzu-ink)', fire: 'var(--yuzu)' } }
  };
  (function () { for (var k in HW_SKY) if (k !== 'plain') { HW_SKY[k].l.tile = HW_SKY[k].l.sea2; HW_SKY[k].d.tile = HW_SKY[k].d.sea2; } })();
  var HW_NIGHT = { dusk: 1, night: 1, rainNight: 1 };

  /* State machine (Notifications.md tone: concrete, calm, no guilt, no fake urgency). sky 'time' = follows the hour. */
  var HW_ST = {
    morning: { label: 'Buổi sáng', when: '05:00–11:00, chưa học', sky: 'sunrise', mood: 'happy', pose: 'wave', greet: 'おはよう' },
    afternoon: { label: 'Buổi chiều', when: '11:00–17:00, chưa học', sky: 'day', mood: 'think', greet: 'こんにちは' },
    evening: { label: 'Chiều tối', when: '17:00–20:00, chưa học', sky: 'sunset', mood: 'determined', greet: 'こんばんは' },
    nightWarn: { label: 'Còn vài giờ', when: '20:00–22:00, chưa học', sky: 'dusk', mood: 'surprised', greet: 'こんばんは' },
    lastCall: { label: 'Giờ cuối', when: '22:00–24:00, chưa học', sky: 'rainNight', mood: 'confused', pose: 'clock', weather: 'rain', greet: 'だいじょうぶ' },
    sleeping: { label: 'Đêm khuya', when: '00:00–05:00, chưa học', sky: 'night', mood: 'sleepy', pose: 'sleep', weather: 'night', greet: 'おやすみ' },
    done: { label: 'Đã học', when: '05:00–20:00, đã học hôm nay', sky: 'sunny', mood: 'cheer', weather: 'sun', flame: 'lit', greet: 'よくできました' },
    doneNight: { label: 'Đã học, buổi tối', when: '20:00–05:00, đã học hôm nay', sky: 'night', mood: 'sleepy', flame: 'lit', greet: 'おやすみ' },
    milestone: { label: 'Cột mốc', when: 'Đã học và chuỗi vừa tròn 7 · 30 · 100 · 365 ngày', sky: 'rainbow', mood: 'cheer', weather: 'rainbow', flame: 'lit', greet: 'おめでとう' },
    lost: { label: 'Mất chuỗi', when: 'Hôm qua không học, còn hạn khôi phục', sky: 'rain', mood: 'sad', weather: 'rain', flame: 'out' },
    shieldUsed: { label: 'Khiên đã dùng', when: 'Khiên chuỗi giữ chuỗi hôm qua, hôm nay chưa học', sky: 'time', mood: 'wink', greet: 'セーフ' },
    newUser: { label: 'Người mới', when: 'Chưa có chuỗi nào', sky: 'time', mood: 'happy', pose: 'wave', flame: 'none', greet: 'はじめまして' },
    signedOut: { label: 'Chưa đăng nhập', when: 'Widget chưa có tài khoản', sky: 'day', mood: 'think', pose: 'point', flame: 'none' },
    placeholder: { label: 'Đang tải', when: 'Hệ thống dựng widget, chưa có dữ liệu', sky: 'plain', flame: 'none' },
    examFar: { label: 'Còn hơn 30 ngày', when: 'Đếm ngược: còn > 30 ngày', sky: 'time', mood: 'happy', pose: 'book', exam: 1 },
    exam30: { label: 'Mùa thi', when: 'Đếm ngược: còn 8–30 ngày', sky: 'time', mood: 'determined', exam: 1, season: 'exam' },
    exam7: { label: 'Tuần cuối', when: 'Đếm ngược: còn 2–7 ngày', sky: 'time', mood: 'determined', pose: 'flashcard', exam: 1, season: 'exam' },
    exam1: { label: 'Ngày mai thi', when: 'Đếm ngược: còn 1 ngày', sky: 'time', mood: 'happy', exam: 1, season: 'exam' },
    examDay: { label: 'Ngày thi', when: 'Đếm ngược: hôm nay thi', sky: 'sunrise', mood: 'cheer', exam: 1, season: 'exam', torii: 1, greet: 'がんばって' },
    afterExam: { label: 'Sau kỳ thi', when: 'Đếm ngược: kỳ thi đã qua', sky: 'time', mood: 'love', exam: 1 },
    noExam: { label: 'Chưa đặt ngày thi', when: 'Đếm ngược: chưa có ngày thi', sky: 'time', mood: 'think', pose: 'clock', exam: 1 }
  };
  /* signed out: one neutral line per kind, never sample data */
  var HW_SIGNED_OUT = {
    kumo: ['kumo', 'Pass JLPT', 'Pass JLPT', 'Đăng nhập để xem chuỗi'], combo: ['kumo', 'Pass JLPT', 'Pass JLPT', 'Đăng nhập để học tiếp'],
    goal: ['target', 'Mục tiêu', 'Mục tiêu hôm nay', 'Đăng nhập để xem mục tiêu'], countdown: ['calendar', 'Kỳ thi', 'Kỳ thi JLPT', 'Đăng nhập để xem ngày thi'],
    review: ['vocab', 'Ôn tập', 'Ôn tập', 'Đăng nhập để xem thẻ ôn'], word: ['book', 'Từ mới', 'Từ của ngày', 'Đăng nhập để nhận từ mới'],
    league: ['trophy', 'Giải tuần', 'Giải đấu tuần', 'Đăng nhập để xem giải tuần'], quest: ['target', 'Nhiệm vụ', 'Nhiệm vụ ngày', 'Đăng nhập để xem nhiệm vụ']
  };
  var HW_DEEP = {
    kumo: ['passjlpt://learn/next', 'Mở bài học tiếp theo'], goal: ['passjlpt://learn/next', 'Mở bài học'],
    countdown: ['passjlpt://exam/plan', 'Mở lộ trình ôn thi'], review: ['passjlpt://review/due', 'Mở bài ôn'],
    word: ['passjlpt://vocab/word', 'Mở thẻ từ'], league: ['passjlpt://league', 'Mở bảng xếp hạng'],
    quest: ['passjlpt://quests', 'Mở nhiệm vụ'], combo: ['passjlpt://home', 'Mở Trang chủ']
  };

  function hwNum(n) { return String(Math.round(+n || 0)).replace(/\B(?=(\d{3})+(?!\d))/g, '.'); }
  function hwPad(n) { return (n < 10 ? '0' : '') + n; }
  function hwDur(min) {
    min = Math.max(0, Math.round(min)); var hh = Math.floor(min / 60), mm = min % 60;
    return hh ? hh + ' giờ' + (mm ? ' ' + mm + ' phút' : '') : mm + ' phút';
  }
  function hwDate(v) {
    if (v == null || v === '') return null;
    var d = v instanceof Date ? v : new Date(typeof v === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(v) ? v + 'T00:00:00' : v);
    return isNaN(d.getTime()) ? null : d;
  }
  var HW_WD = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  function hwDay(d, year) { return HW_WD[d.getDay()] + ' ' + hwPad(d.getDate()) + '/' + hwPad(d.getMonth() + 1) + (year ? '/' + d.getFullYear() : ''); }
  function hwHM(v) {
    if (v == null || v === '') return null;
    if (typeof v === 'string' && !/^\d{4}-/.test(v)) return v;
    var d = hwDate(v); return d ? hwPad(d.getHours()) + ':' + hwPad(d.getMinutes()) : null;
  }
  function hwClock(p) {
    if (p.hour != null) {
      var hr = +p.hour;
      var mi = p.minute != null && p.minute !== '' ? Math.max(0, Math.min(59, Math.round(+p.minute) || 0)) : Math.min(59, Math.round((hr - Math.floor(hr)) * 60));
      return { h: ((Math.floor(hr) % 24) + 24) % 24, m: mi };
    }
    var d = p.now != null ? new Date(p.now) : new Date();
    return { h: d.getHours(), m: d.getMinutes() };
  }
  function hwTimeSky(H) { return H < 5 ? 'night' : H < 11 ? 'sunrise' : H < 17 ? 'day' : H < 20 ? 'sunset' : H < 22 ? 'dusk' : 'night'; }
  function hwDaysLeft(p) {
    if (p.daysLeft != null) return Math.round(+p.daysLeft);
    var d = hwDate(p.examDate); if (!d) return null;
    var now = p.now != null ? new Date(p.now) : new Date();
    var a = Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()), b = Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());
    return Math.round((b - a) / 86400000);
  }
  function hwExamState(d) { return d == null ? 'noExam' : d < 0 ? 'afterExam' : d === 0 ? 'examDay' : d === 1 ? 'exam1' : d <= 7 ? 'exam7' : d <= 30 ? 'exam30' : 'examFar'; }

  /* Pure: data → state + Kumo + sky + copy. */
  function hwResolve(p) {
    p = p || {};
    var c = hwClock(p), H = c.h + c.m / 60;
    var n = Math.max(0, Math.floor(+p.streak || 0));
    var studied = !!p.studied;
    var left = p.minutesLeft != null ? Math.max(0, +p.minutesLeft) : 1440 - (c.h * 60 + c.m);
    var days = hwDaysLeft(p);
    var m = p.lessonMinutes || 5;
    var state = HW_ST[p.state] ? p.state : null;
    if (!state) {
      if (p.placeholder) state = 'placeholder';
      else if (p.signedIn === false) state = 'signedOut';
      else if (p.kind === 'countdown') state = hwExamState(days);
      else if (p.lost) state = 'lost';
      else if (studied) state = HW_MILESTONES.indexOf(n) >= 0 ? 'milestone' : (H >= 20 || H < 5 ? 'doneNight' : 'done');
      else if (!n) state = 'newUser';
      else if (p.shieldUsed && H >= 5 && H < 20) state = 'shieldUsed';
      else state = H < 5 ? 'sleeping' : H < 11 ? 'morning' : H < 17 ? 'afternoon' : H < 20 ? 'evening' : H < 22 ? 'nightWarn' : 'lastCall';
    }
    var S = HW_ST[state];
    var sky = S.sky === 'time' ? hwTimeSky(H) : S.sky;
    if (state === 'done' && H >= 17) sky = 'sunset';
    var level = p.level || 'JLPT';
    var ex = hwDate(p.examDate);
    var goal = p.goal && p.goal.max ? p.goal : null;
    var hrs = Math.floor(left / 60);
    var T = {
      morning: ['Sáng nay học ' + m + ' phút?', n ? 'Giữ chuỗi ' + n + ' ngày' : 'Bài đầu ngày đã sẵn sàng', 'Bài sáng đã sẵn sàng'],
      afternoon: ['Nghỉ tay học ' + m + ' phút?', n ? 'Chuỗi ' + n + ' ngày đang chờ bạn' : 'Mình chọn sẵn bài rồi', 'Mình chọn sẵn bài rồi'],
      evening: ['Tối nay học ' + m + ' phút nhé', n ? 'Giữ chuỗi ' + n + ' ngày' : 'Mình chọn sẵn bài rồi', 'Một bài là giữ chuỗi'],
      nightWarn: [hrs >= 1 ? 'Còn ' + hrs + ' giờ giữ chuỗi' : 'Còn ' + left + ' phút giữ chuỗi', 'Một bài 3 phút là đủ'],
      lastCall: ['Còn ' + hwDur(left) + ' hôm nay', 'Ôn 5 thẻ là giữ chuỗi'],
      sleeping: ['Ngủ ngon, mai học tiếp', n ? 'Chuỗi ' + n + ' ngày vẫn an toàn' : 'Sáng mai mình bắt đầu nhé', n ? 'Chuỗi vẫn an toàn' : null],
      done: [n ? 'Đã giữ chuỗi ' + n + ' ngày' : 'Xong bài hôm nay', goal ? hwNum(goal.value) + '/' + hwNum(goal.max) + ' phút hôm nay' : 'Hẹn bạn ngày mai'],
      doneNight: ['Xong bài hôm nay', n ? 'Chuỗi ' + n + ' ngày · ngủ ngon nhé' : 'Ngủ ngon nhé', 'Ngủ ngon nhé'],
      milestone: ['Chuỗi ' + n + ' ngày!', 'Kumo vẽ cầu vồng tặng bạn', 'Cầu vồng tặng bạn'],
      lost: [n ? 'Khôi phục chuỗi ' + n + ' ngày' : 'Khôi phục chuỗi', p.minutesLeft != null ? 'Còn ' + hwDur(left) + ' để khôi phục' : 'Mở app để khôi phục', p.minutesLeft != null ? 'Còn ' + hwDur(left) : null],
      shieldUsed: ['Khiên đã giữ chuỗi hôm qua', n ? 'Học hôm nay để nối chuỗi ' + n + ' ngày' : 'Học hôm nay để nối chuỗi', 'Học để nối chuỗi'],
      newUser: ['Bắt đầu chuỗi đầu tiên', 'Bài 3 phút cho người mới', 'Bài 3 phút, dễ thôi'],
      signedOut: [(HW_SIGNED_OUT[p.kind] || HW_SIGNED_OUT.kumo)[3], 'Mở Pass JLPT để tiếp tục', 'Mở Pass JLPT'],
      placeholder: ['', ''],
      examFar: [days + ' ngày nữa thi ' + level, ex ? hwDay(ex, true) : 'Lộ trình đang chạy đúng hạn'],
      exam30: ['Mùa thi bắt đầu rồi', '25 phút mỗi ngày là kịp'],
      exam7: ['Tuần cuối trước kỳ thi', 'Ôn lại thẻ hay sai nhất'],
      exam1: ['Mai là ngày thi', 'Ôn nhẹ rồi ngủ sớm nhé'],
      examDay: ['Hôm nay thi!', 'Chúc bạn may mắn'],
      afterExam: ['Kỳ thi đã xong', 'Bạn đã cố gắng hết sức'],
      noExam: ['Đặt ngày thi', 'Mình xếp lộ trình cho bạn']
    }[state];
    var season = p.season && p.season !== 'none' ? p.season : null;
    if (S.season || (days != null && days >= 0 && days <= 30 && p.kind !== 'countdown' && !S.exam && p.examSeason !== false)) season = 'exam';
    if (state === 'signedOut' || state === 'placeholder') season = p.season && p.season !== 'none' && p.season !== 'exam' ? p.season : null;
    else if (state === 'examFar' || state === 'afterExam' || state === 'noExam') season = p.season && p.season !== 'none' && p.season !== 'exam' ? p.season : null;
    return {
      state: state, label: S.label, when: S.when, sky: sky,
      mood: S.mood || 'happy', pose: S.pose || 'none', weather: S.weather || 'none', season: season,
      flame: S.flame || (n ? 'idle' : 'none'), greet: S.greet || null, torii: !!S.torii,
      title: T[0], sub: T[1], hint: T[2] || T[1], streak: n, studied: studied, minutesLeft: left, daysLeft: days,
      hour: c.h, minute: c.m, night: !!HW_NIGHT[sky] || (sky === 'sunrise' && (H < 5 || H >= 22))
    };
  }

  function hwSay(parts) {
    var out = '';
    for (var i = 0; i < parts.length; i++) {
      var t = parts[i]; if (t == null || t === '') continue; t = String(t).trim();
      out += (out ? (/[.!?！？]$/.test(out) ? ' ' : '. ') : '') + t;
    }
    return out && !/[.!?！？]$/.test(out) ? out + '.' : out;
  }
  /* ---------- colour helpers for tinted / dynamic appearances ---------- */
  function hwRgb(hex) {
    var m = /^#?([0-9a-f]{6})$/i.exec(String(hex || '').trim()); if (!m) return null;
    var v = parseInt(m[1], 16); return [v >> 16 & 255, v >> 8 & 255, v & 255];
  }
  function hwHue(rgb) {
    var r = rgb[0] / 255, g = rgb[1] / 255, b = rgb[2] / 255, mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, hh = 0, s = 0;
    if (mx !== mn) {
      var d = mx - mn; s = l > 0.5 ? d / (2 - mx - mn) : d / (mx + mn);
      hh = (mx === r ? (g - b) / d + (g < b ? 6 : 0) : mx === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60;
    }
    return [hh, s * 100];
  }
  function hwHsl(hh, s, l, a) { return 'hsl(' + Math.round(hh) + ' ' + Math.round(s) + '% ' + Math.round(l) + '%' + (a != null ? ' / ' + a : '') + ')'; }
  function hwDynamic(accent) {
    var hs = hwHue(hwRgb(accent) || [77, 179, 255]), H = hs[0], s = Math.min(hs[1], 82);
    return {
      l: { top: hwHsl(H, s * 0.7, 86), bot: hwHsl(H, s * 0.55, 94), ink: hwHsl(H, 38, 12), ink2: hwHsl(H, 24, 28), sea: hwHsl(H, s * 0.45, 98), sea2: hwHsl(H, s * 0.5, 91),
        cloud: hwHsl(0, 0, 100, 0.7), sun: hwHsl(H, s * 0.85, 72), star: hwHsl(H, s * 0.6, 97), drop: hwHsl(H, s * 0.8, 46), hi: hwHsl(H, Math.max(s, 55), 36),
        track: hwHsl(H, 30, 14, 0.14), chip: hwHsl(H, s * 0.6, 97, 0.92), chipink: hwHsl(H, 38, 12), tile: hwHsl(0, 0, 100, 0.62), flame: hwHsl(H, 50, 24), fire: hwHsl(H, s * 0.9, 74) },
      d: { top: hwHsl(H, s * 0.35, 17), bot: hwHsl(H, s * 0.3, 23), ink: hwHsl(H, 60, 95), ink2: hwHsl(H, 30, 82), sea: hwHsl(H, s * 0.3, 12), sea2: hwHsl(H, s * 0.3, 19),
        cloud: hwHsl(0, 0, 100, 0.08), sun: hwHsl(H, s * 0.7, 76), star: hwHsl(H, 60, 90), drop: hwHsl(H, 70, 74), hi: hwHsl(H, 80, 80),
        track: hwHsl(0, 0, 100, 0.18), chip: hwHsl(0, 0, 100, 0.12), chipink: hwHsl(H, 60, 95), tile: hwHsl(0, 0, 100, 0.08), flame: hwHsl(H, 70, 84), fire: hwHsl(H, 70, 70) }
    };
  }
  function hwTinted(accent) {
    var hs = hwHue(hwRgb(accent) || [142, 197, 255]), H = hs[0], s = Math.min(Math.max(hs[1], 50), 90);
    var ink = hwHsl(H, s, 84);
    var t = { top: hwHsl(H, s * 0.45, 24, 0.82), bot: hwHsl(H, s * 0.45, 15, 0.82), ink: ink, ink2: hwHsl(H, s, 84, 0.74), sea: hwHsl(H, s, 80, 0.13), sea2: hwHsl(H, s, 80, 0.07),
      cloud: hwHsl(H, s, 85, 0.1), sun: hwHsl(H, s, 84, 0.22), star: hwHsl(H, s, 88, 0.85), drop: hwHsl(H, s, 84, 0.55), hi: ink, track: hwHsl(H, s, 84, 0.24),
      chip: hwHsl(H, s, 84, 0.16), chipink: ink, tile: hwHsl(H, s, 84, 0.1), flame: ink, fire: hwHsl(H, s, 84, 0.35) };
    return { l: t, d: t };
  }
  function hwVars(pal) {
    var st = {}, l = pal.l, d = pal.d || pal.l;
    for (var i = 0; i < HW_KEYS.length; i++) { var k = HW_KEYS[i]; st['--hw-l-' + k] = l[k]; st['--hw-d-' + k] = d[k]; }
    return st;
  }

  /* Japanese runs inside Vietnamese copy get lang="ja" + font-jp */
  var HW_JA_SPLIT = /([　-ヿ㐀-鿿！-｠]+)/;
  function hwTx(s) {
    if (s == null || s === '') return null;
    s = String(s);
    var parts = s.split(HW_JA_SPLIT);
    if (parts.length === 1) return s;
    return parts.map(function (t, i) { return i % 2 ? h('span', { key: i, lang: 'ja', className: 'jp-hw-ja' }, t) : t; });
  }
  function hwJa(s, cls, style) { return h('span', { lang: 'ja', className: cx('jp-hw-ja', cls), style: style }, s); }

  /* ---------- scene (SVG) ---------- */
  function hwF(v) { return Math.round(v * 10) / 10; }
  function hwSeaPath(W, H, y, step, amp, ph) {
    var d = 'M-6 ' + (H + 2) + ' L-6 ' + hwF(y), x = -6, i = 0;
    while (x < W + 6) {
      var dx = step * (0.78 + 0.44 * (((i * 7 + ph) % 5) / 4));
      var nx = x + dx, ny = y + ((((i * 3 + ph) % 4) - 1.5) * amp);
      var r = dx * 0.56;
      d += ' A' + hwF(r) + ' ' + hwF(r) + ' 0 0 1 ' + hwF(nx) + ' ' + hwF(ny);
      x = nx; i++;
    }
    return d + ' L' + hwF(x) + ' ' + (H + 2) + ' Z';
  }
  function hwPuff(x, y, w) {
    var t = w * 0.3, r = t / 2;
    return 'M' + hwF(x + r) + ' ' + hwF(y + t) + ' A' + hwF(r) + ' ' + hwF(r) + ' 0 0 1 ' + hwF(x + r) + ' ' + hwF(y) +
      ' A' + hwF(w * 0.2) + ' ' + hwF(w * 0.2) + ' 0 0 1 ' + hwF(x + w * 0.52) + ' ' + hwF(y - w * 0.1) +
      ' A' + hwF(w * 0.17) + ' ' + hwF(w * 0.17) + ' 0 0 1 ' + hwF(x + w - r) + ' ' + hwF(y) +
      ' A' + hwF(r) + ' ' + hwF(r) + ' 0 0 1 ' + hwF(x + w - r) + ' ' + hwF(y + t) + ' Z';
  }
  function hwSpark(x, y, r) {
    var q = r * 0.22;
    return 'M' + hwF(x) + ' ' + hwF(y - r) + ' Q' + hwF(x + q) + ' ' + hwF(y - q) + ' ' + hwF(x + r) + ' ' + hwF(y) + ' Q' + hwF(x + q) + ' ' + hwF(y + q) + ' ' + hwF(x) + ' ' + hwF(y + r) +
      ' Q' + hwF(x - q) + ' ' + hwF(y + q) + ' ' + hwF(x - r) + ' ' + hwF(y) + ' Q' + hwF(x - q) + ' ' + hwF(y - q) + ' ' + hwF(x) + ' ' + hwF(y - r) + ' Z';
  }
  function hwMoon(x, y, r) {
    return 'M' + hwF(x) + ' ' + hwF(y - r) + ' A' + hwF(r) + ' ' + hwF(r) + ' 0 1 0 ' + hwF(x) + ' ' + hwF(y + r) + ' A' + hwF(r * 0.62) + ' ' + hwF(r) + ' 0 1 1 ' + hwF(x) + ' ' + hwF(y - r) + ' Z';
  }
  function hwMai(x, y, s, k) {
    var out = [];
    for (var i = 0; i < 5; i++) {
      var a = (-90 + i * 72) * Math.PI / 180;
      out.push(h('circle', { key: k + 'p' + i, cx: hwF(x + Math.cos(a) * 3 * s), cy: hwF(y + Math.sin(a) * 3 * s), r: hwF(2.6 * s), className: 'jp-hw-decor' }));
    }
    out.push(h('circle', { key: k + 'c', cx: x, cy: y, r: hwF(1.5 * s), fill: '#ff8a3d' }));
    return h('g', { key: k, className: 'jp-hw-float' }, out);
  }
  function hwScene(o) {
    var W = o.W, H = o.H, k = o.kumo, sky = o.sky, R = o.R, kids = [];
    var night = R.night || HW_NIGHT[sky];
    /* stars (night skies, and the rain-night sky between drops) */
    if (night || sky === 'rainNight') {
      (o.stars || []).forEach(function (s, i) {
        kids.push(s[2] > 2.2 ? h('path', { key: 's' + i, d: hwSpark(s[0], s[1], s[2]), fill: 'var(--hw-star)', className: 'jp-hw-tw', style: { animationDelay: (i * 0.53 % 2.4).toFixed(2) + 's' } })
          : h('circle', { key: 's' + i, cx: s[0], cy: s[1], r: s[2], fill: 'var(--hw-star)', className: 'jp-hw-tw', opacity: 0.85, style: { animationDelay: (i * 0.71 % 2.4).toFixed(2) + 's' } }));
      });
      if (o.season === 'yearend') [[0.42, 0.14, 4.2], [0.08, 0.36, 3.4]].forEach(function (s, i) {
        kids.push(h('path', { key: 'ys' + i, d: hwSpark(W * s[0], H * s[1], s[2]), className: 'jp-hw-decor jp-hw-tw', style: { animationDelay: (i * 0.8) + 's' } }));
      });
    }
    /* celestial body */
    var ksun = R.weather === 'sun' && o.kumoWeather, kmoon = (R.weather === 'night' || R.pose === 'sleep') && o.kumoWeather;
    if ((sky === 'sunrise' || sky === 'sunset') && o.horizon) {
      var hz = o.horizon, sr = hz.r;
      kids.push(h('g', { key: 'sun', className: 'jp-hw-sunh' },
        h('circle', { cx: hz.x, cy: o.seaY + sr * 0.15, r: sr * 2.15, fill: 'var(--hw-sun)', className: 'jp-hw-h2' }),
        h('circle', { cx: hz.x, cy: o.seaY + sr * 0.15, r: sr * 1.55, fill: 'var(--hw-sun)', className: 'jp-hw-h1' }),
        h('circle', { cx: hz.x, cy: o.seaY + sr * 0.15, r: sr, fill: 'var(--hw-sun)' })));
    } else if ((sky === 'day' || sky === 'sunny' || sky === 'rainbow') && !ksun && !o.noSun && (o.sun || k)) {
      var sx = o.sun ? o.sun[0] : k.x + k.s * 0.24, sy = o.sun ? o.sun[1] : k.y + k.s * 0.3, rr = o.sun ? o.sun[2] : Math.max(9, k.s * 0.19);
      kids.push(h('g', { key: 'sun' },
        h('circle', { cx: sx, cy: sy, r: rr * 2.2, fill: 'var(--hw-sun)', className: 'jp-hw-h2' }),
        h('circle', { cx: sx, cy: sy, r: rr * 1.55, fill: 'var(--hw-sun)', className: 'jp-hw-h1' }),
        h('circle', { cx: sx, cy: sy, r: rr, fill: 'var(--hw-sun)' })));
    } else if ((night || sky === 'rainNight') && !kmoon && o.moon) {
      var mo = o.moon, full = o.season === 'trungthu';
      kids.push(h('g', { key: 'moon', transform: 'rotate(-24 ' + mo[0] + ' ' + mo[1] + ')' },
        h('circle', { cx: mo[0], cy: mo[1], r: mo[2] * 1.9, fill: 'var(--hw-sun)', opacity: 0.1 }),
        full ? h('circle', { cx: mo[0], cy: mo[1], r: mo[2], fill: 'var(--hw-sun)' }) : h('path', { d: hwMoon(mo[0], mo[1], mo[2]), fill: 'var(--hw-sun)' })));
    }
    /* rainbow behind Kumo */
    if (sky === 'rainbow' && k) {
      var rcx = k.x + k.s * 0.5, rcy = o.seaY + 6, r0 = Math.min(k.s * 0.66, W * 0.42), sw = Math.max(4, k.s * 0.06);
      ['#ff8a73', '#ffc933', '#5fd3b8', '#4db3ff'].forEach(function (col, i) {
        var rad = r0 - i * sw;
        kids.push(h('path', { key: 'rb' + i, d: 'M' + hwF(rcx - rad) + ' ' + rcy + ' A' + hwF(rad) + ' ' + hwF(rad) + ' 0 0 1 ' + hwF(rcx + rad) + ' ' + rcy,
          fill: 'none', stroke: col, strokeWidth: sw + 0.6, opacity: 0.9, className: 'jp-hw-arc', style: { animationDelay: (i * 0.1) + 's' } }));
      });
    }
    /* drifting clouds */
    if (sky !== 'plain') (o.clouds || []).forEach(function (c, i) {
      kids.push(h('path', { key: 'c' + i, d: hwPuff(c[0], c[1], c[2]), fill: 'var(--hw-cloud)', className: i % 2 ? 'jp-hw-drift jp-hw-drift-b' : 'jp-hw-drift' }));
    });
    /* season accents (Seasons.md: ≤ 3 small motifs, decoration only) */
    if (o.season === 'tet' && o.decor) o.decor.forEach(function (d, i) { kids.push(hwMai(d[0], d[1], d[2], 'mai' + i)); });
    if (o.season === 'sakura' && o.decor) o.decor.forEach(function (d, i) {
      kids.push(h('path', { key: 'pt' + i, className: 'jp-hw-petal', fill: '#ffb8cc', style: { animationDelay: (i * 1.3) + 's' },
        d: 'M' + d[0] + ' ' + (d[1] + 3.6 * d[2]) + ' c' + hwF(-3.2 * d[2]) + ' ' + hwF(-1.6 * d[2]) + ' ' + hwF(-3.2 * d[2]) + ' ' + hwF(-5.4 * d[2]) + ' ' + hwF(-1.4 * d[2]) + ' ' + hwF(-7 * d[2]) +
          ' l' + hwF(1.4 * d[2]) + ' ' + hwF(1.2 * d[2]) + ' l' + hwF(1.4 * d[2]) + ' ' + hwF(-1.2 * d[2]) + ' c' + hwF(1.8 * d[2]) + ' ' + hwF(1.6 * d[2]) + ' ' + hwF(1.8 * d[2]) + ' ' + hwF(5.4 * d[2]) + ' ' + hwF(-1.4 * d[2]) + ' ' + hwF(7 * d[2]) + ' z' }));
    });
    /* sea of clouds */
    if (o.seaY != null && sky !== 'plain') {
      kids.push(h('path', { key: 'sea2', d: hwSeaPath(W, H, o.seaY - (o.seaGap || 9), o.seaStep || 30, 2.2, 2), fill: 'var(--hw-sea2)' }));
      kids.push(h('path', { key: 'sea', d: hwSeaPath(W, H, o.seaY, (o.seaStep || 30) * 1.12, 2.6, 0), fill: 'var(--hw-sea)', className: 'jp-hw-sea' }));
    }
    /* rain in front of the sea */
    if (sky === 'rain' || sky === 'rainNight') {
      var drops = o.drops || 9;
      for (var i = 0; i < drops; i++) {
        var dx = ((i * 37 + 11) % 97) / 97 * W, dy = ((i * 53 + 7) % 89) / 89 * (o.seaY || H) * 0.82;
        kids.push(h('path', { key: 'd' + i, d: 'M' + hwF(dx) + ' ' + hwF(dy) + ' l-1.6 6', stroke: 'var(--hw-drop)', strokeWidth: 2, strokeLinecap: 'round', fill: 'none',
          className: 'jp-hw-drop', style: { animationDelay: ((i * 0.37) % 1.6).toFixed(2) + 's' } }));
      }
    }
    return h('svg', { className: 'jp-hw-scene', width: W, height: H, viewBox: '0 0 ' + W + ' ' + H, 'aria-hidden': true, focusable: 'false' }, kids);
  }

  /* ---------- small building blocks ---------- */
  function hwFlame(R, sz, cls) {
    var lit = R.flame === 'lit';
    return h('span', { className: cx('jp-hw-flame', lit && 'jp-hw-flame-lit', R.flame === 'out' && 'jp-hw-flame-out', cls) },
      h(Icon, { name: 'fire', size: sz, variant: lit ? 'duo' : 'line' }));
  }
  function hwStreak(R, o) {
    o = o || {};
    if (!R.streak) return null;
    var fs = o.fs || 30, digits = String(R.streak).length;
    if (digits >= 3) fs = Math.round(fs * (digits >= 4 ? 0.7 : 0.82));
    return h('span', { className: 'jp-hw-streak' }, hwFlame(R, o.icon || 20),
      h('span', { className: 'jp-hw-big', style: { fontSize: fs } }, hwNum(R.streak)),
      o.unit === false ? null : h('span', { className: 'jp-hw-unit', style: { fontSize: o.us || 13 } }, 'ngày'),
      R.state === 'shieldUsed' ? h('span', { className: 'jp-hw-shield' }, h(Icon, { name: 'shield', size: Math.round((o.icon || 20) * 0.9), variant: 'duo' })) : null);
  }
  function hwOver(icon, text, extra) {
    return h('span', { className: 'jp-hw-ov' }, icon ? (typeof icon === 'string' ? h(Icon, { name: icon, size: 14 }) : icon) : null, h('span', { className: 'jp-hw-ov-t' }, hwTx(text)), extra || null);
  }
  function hwRing(sz, sw, frac, kids, cls, segs) {
    var r = (sz - sw) / 2, C = 2 * Math.PI * r, f = Math.max(0, Math.min(1, frac || 0)), arcs = [];
    if (segs) {
      var gap = sw * 1.4, seg = C / segs.total;
      for (var i = 0; i < segs.total; i++) {
        arcs.push(h('circle', { key: i, cx: sz / 2, cy: sz / 2, r: r, fill: 'none', stroke: i < segs.done ? 'var(--hw-hi)' : 'var(--hw-track)', strokeWidth: sw, strokeLinecap: 'round',
          strokeDasharray: hwF(Math.max(0.1, seg - gap)) + ' ' + hwF(C), strokeDashoffset: hwF(-(i * seg + gap / 2)) }));
      }
    } else {
      arcs.push(h('circle', { key: 't', cx: sz / 2, cy: sz / 2, r: r, fill: 'none', stroke: 'var(--hw-track)', strokeWidth: sw }));
      if (f > 0) arcs.push(h('circle', { key: 'v', className: 'jp-hw-ring-v', cx: sz / 2, cy: sz / 2, r: r, fill: 'none', stroke: 'var(--hw-hi)', strokeWidth: sw, strokeLinecap: 'round',
        strokeDasharray: hwF(C * f) + ' ' + hwF(C), style: { '--hw-c': hwF(C) } }));
    }
    return h('span', { className: cx('jp-hw-ring', cls), style: { width: sz, height: sz } },
      h('svg', { width: sz, height: sz, viewBox: '0 0 ' + sz + ' ' + sz, 'aria-hidden': true, focusable: 'false' }, arcs),
      kids ? h('span', { className: 'jp-hw-ring-in' }, kids) : null);
  }
  function hwChip(icon, text, cls) {
    return h('span', { className: cx('jp-hw-chip', cls) }, icon ? h(Icon, { name: icon, size: 14 }) : null, hwTx(text));
  }
  function hwSegs(done, total, w) {
    var out = [];
    for (var i = 0; i < total; i++) out.push(h('i', { key: i, className: i < done ? 'jp-hw-seg-on' : '' }));
    return h('span', { className: 'jp-hw-segs', style: { width: w } }, out);
  }
  function hwWordSize(ja, base) { var n = String(ja || '').length; return n <= 2 ? base : n === 3 ? Math.round(base * 0.84) : n === 4 ? Math.round(base * 0.7) : Math.round(base * 0.58); }
  function hwLeague(p) {
    var tiers = typeof LeagueBadge !== 'undefined' && LeagueBadge.tiers || [];
    var t = p.league != null ? p.league : 'kumo', L = null;
    for (var i = 0; i < tiers.length; i++) if (tiers[i].id === String(t).toLowerCase() || i + 1 === +t) L = tiers[i];
    return L || { id: 'kumo', vi: 'Mây', name: 'Mây' };
  }
  function hwLeagueName(L) { return L.vi || L.name || L.romaji || 'Mây'; }

  /* ---------- copy per kind (home-screen & lock-screen share it) ---------- */
  function hwKindInfo(kind, R, p) {
    var due = Math.max(0, Math.floor(+p.due || 0)), nd = hwHM(p.nextDue);
    var goal = p.goal && p.goal.max ? p.goal : null;
    var q = p.quests || null;
    var L = hwLeague(p);
    var w = p.word || { ja: '旅行', reading: 'りょこう', meaning: 'du lịch' };
    var xz = p.xpToZone != null ? Math.round(+p.xpToZone) : null;
    var zone = p.zone || (xz != null && xz <= 0 ? 'promote' : 'safe');
    var next = q && q.items ? q.items.filter(function (it) { return !(it.done || (it.max && it.value >= it.max)); })[0] : null;
    switch (kind) {
      case 'goal': {
        if (!goal) return { over: 'Mục tiêu hôm nay', icon: 'target', num: null, unit: null, frac: 0, done: false, empty: true,
          title: 'Chưa đặt mục tiêu', sub: 'Chọn số phút mỗi ngày', aria: 'Chưa đặt mục tiêu học mỗi ngày', lock: null, inline: 'Đặt mục tiêu mỗi ngày', cta: 'Đặt mục tiêu' };
        var gv = goal.value, gm = goal.max, gl = Math.max(0, gm - gv);
        return { over: 'Mục tiêu hôm nay', icon: 'target', num: hwNum(gv), unit: '/' + hwNum(gm) + ' phút', frac: gv / gm, done: gv >= gm,
          title: gv >= gm ? 'Đạt mục tiêu hôm nay' : 'Còn ' + gl + ' phút là đạt', sub: gv >= gm ? 'Hẹn bạn ngày mai' : 'Học tiếp ' + Math.min(gl, 10) + ' phút nhé',
          aria: 'Mục tiêu hôm nay ' + gv + ' trên ' + gm + ' phút' + (gv >= gm ? ', đã đạt' : ', còn ' + gl + ' phút'),
          lock: [hwNum(gv), '/' + hwNum(gm)], inline: hwNum(gv) + '/' + hwNum(gm) + ' phút hôm nay', cta: gv >= gm ? null : 'Học tiếp' };
      }
      case 'countdown': {
        var d = R.daysLeft, lv = p.level || 'JLPT', ex = hwDate(p.examDate);
        var showNum = d != null && d > 0;
        return { over: 'Kỳ thi ' + lv, icon: 'calendar', num: showNum ? hwNum(d) : null, unit: showNum ? (d === 1 ? 'ngày nữa' : 'ngày nữa thi') : null,
          date: ex ? hwDay(ex, false) : null, dateLong: ex ? hwDay(ex, true) : null,
          title: R.title, sub: R.state === 'examDay' ? 'Chúc bạn may mắn. がんばって' : R.sub,
          aria: hwSay([showNum ? 'Còn ' + d + ' ngày đến kỳ thi ' + lv + (ex ? ', ' + hwDay(ex, true) : '') : R.title, R.state === 'examFar' ? null : R.sub]),
          lock: showNum ? [hwNum(d), 'ngày'] : null, inline: showNum ? d + ' ngày nữa thi ' + lv : R.state === 'examDay' ? 'Hôm nay thi ' + lv : R.title };
      }
      case 'review':
        if (!due && !nd && R.state === 'newUser') return { over: 'Ôn tập', icon: 'vocab', num: null, unit: null, fresh: true,
          title: 'Chưa có thẻ ôn', sub: 'Học bài đầu để có thẻ', aria: 'Chưa có thẻ ôn. Học bài đầu để có thẻ', lock: null, inline: 'Chưa có thẻ ôn' };
        return { over: 'Ôn tập', icon: 'vocab', num: due ? hwNum(due) : null, unit: due ? 'thẻ đến hạn' : null,
          title: due ? 'Chừng ' + Math.max(1, Math.ceil(due / 3)) + ' phút là xong' : 'Ôn xong rồi', sub: nd ? (due ? 'Đợt sau ' + nd : 'Thẻ mới lúc ' + nd) : (due ? 'Mình xếp thẻ dễ lên trước' : 'Hẹn bạn đợt sau'),
          aria: due ? due + ' thẻ đến hạn ôn' + (nd ? ', đợt sau lúc ' + nd : '') : 'Đã ôn xong thẻ đến hạn' + (nd ? ', thẻ mới lúc ' + nd : ''),
          lock: due ? [hwNum(due), 'thẻ'] : null, inline: due ? due + ' thẻ đến hạn' : 'Ôn xong' + (nd ? ' · ' + nd : '') };
      case 'word':
        return { over: 'Từ của ngày' + (w.level ? ' · ' + w.level : ''), icon: 'book', word: w,
          aria: 'Từ của ngày: ' + w.ja + (w.reading ? ', đọc là ' + w.reading : ''), inline: w.ja + (w.reading ? '（' + w.reading + '）' : '') };
      case 'league': {
        var rk = p.rank != null ? +p.rank : null, nm = hwLeagueName(L);
        if (rk == null) return { over: p.league != null ? 'Giải ' + nm : 'Giải tuần', league: p.league != null ? L : null, icon: 'trophy', num: null, unit: null, zone: 'none', fresh: true,
          title: 'Chưa vào giải tuần', sub: 'Học 1 bài để tham gia', aria: 'Chưa vào giải tuần. Học 1 bài để tham gia', lock: null, inline: 'Giải tuần · học 1 bài để vào' };
        var zt = zone === 'promote' ? 'Đang ở nhóm lên hạng' : zone === 'demote' ? (xz != null ? 'Thêm ' + hwNum(Math.abs(xz)) + ' XP để giữ hạng' : 'Một bài nữa để giữ hạng') : (xz != null ? 'Thêm ' + hwNum(xz) + ' XP để lên hạng' : 'Giữ nhịp học đều nhé');
        return { over: 'Giải ' + nm, league: L, num: rk != null ? '#' + rk : null, unit: 'hạng tuần này', zone: zone, title: zt, sub: p.leagueEnds ? 'Kết thúc ' + p.leagueEnds : 'Giải tuần ' + nm,
          aria: (rk != null ? 'Hạng ' + rk + ' giải ' + nm + ' tuần này' : 'Giải ' + nm) + '. ' + zt,
          lock: rk != null ? ['#' + rk, null] : null, inline: (rk != null ? 'Hạng ' + rk + ' · ' : '') + 'giải ' + nm };
      }
      case 'quest': {
        if (!q) return { over: 'Nhiệm vụ ngày', icon: 'target', num: null, unit: null, fresh: true,
          title: 'Chưa có nhiệm vụ', sub: 'Học 1 bài để mở nhiệm vụ', aria: 'Chưa có nhiệm vụ ngày. Học 1 bài để mở nhiệm vụ', lock: [null, null], inline: 'Nhiệm vụ ngày' };
        var qd = q.done || 0, qt = q.total || 3;
        return { over: 'Nhiệm vụ ngày', icon: 'target', num: qd + '/' + qt, unit: 'đã xong', done: qd >= qt, items: q && q.items, next: next,
          title: qd >= qt ? 'Xong cả ' + qt + ' nhiệm vụ' : next ? next.title : 'Còn ' + (qt - qd) + ' nhiệm vụ',
          sub: qd >= qt ? 'Mở Hộp Kumo nhé' : next && next.max ? hwNum(next.value || 0) + '/' + hwNum(next.max) + (next.unit ? ' ' + next.unit : '') : 'Hết hạn lúc 23:59',
          aria: 'Nhiệm vụ ngày: xong ' + qd + ' trên ' + qt + (next ? '. Tiếp theo: ' + next.title : ''),
          lock: [qd + '/' + qt, null], inline: 'Nhiệm vụ ' + qd + '/' + qt };
      }
      default:
        return { aria: (R.streak ? 'Chuỗi ' + R.streak + ' ngày' + (R.studied ? ', đã học hôm nay' : R.state === 'lost' ? ' đã dừng' : ', chưa học hôm nay') : '') };
    }
  }

  /* ---------- home-screen layouts ---------- */
  function hwKumoEl(c, x, y, s, extra) {
    var R = c.R, tint = c.appearance === 'tinted';
    return h('span', { key: 'kumo', className: cx('jp-hw-kumo', extra && extra.cls), style: { left: x, top: y, width: s, height: s } },
      h(Mascot, { size: s, mood: R.mood, pose: (extra && extra.pose) || R.pose, weather: R.weather === 'rainbow' && R.sky === 'rainbow' ? 'none' : R.weather, season: tint ? undefined : R.season,
        decorative: true, shadow: false, animate: c.still ? 'none' : undefined, variant: tint ? 'silhouette' : undefined }));
  }
  /* layout returns { kumo: {x,y,s}, scene: {...}, body: [...] } */
  function hwHeroKumo(c) {
    var R = c.R, W = c.W, H = c.H, P = c.P, size = c.size, st = R.state;
    var greet = R.greet ? h('span', { key: 'g', className: 'jp-hw-greet', lang: 'ja' }, R.greet) : null;
    var hasStreak = R.streak && st !== 'newUser' && st !== 'signedOut';
    var top = hasStreak ? hwStreak(R, size === 'large' ? { fs: 44, icon: 28, us: 16 } : size === 'medium' ? { fs: 30, icon: 22, us: 14 } : { fs: 32, icon: 22, unit: false })
      : st === 'signedOut' ? hwSignedOver(c) : greet;
    var sub = hasStreak || size === 'small' ? R.hint : R.sub;
    var cta = !R.studied && st !== 'signedOut' && st !== 'sleeping' ? (st === 'lost' ? hwChip('refresh', 'Khôi phục') : st === 'shieldUsed' ? hwChip('shield', 'Khiên đã dùng', 'jp-hw-chip-flat') : hwChip('play', st === 'newUser' ? 'Bắt đầu' : 'Học ' + (c.p.lessonMinutes || 5) + ' phút')) : null;
    var texts = function (extra) { return h('span', { className: 'jp-hw-text', 'aria-hidden': true, style: extra }, h('span', { className: 'jp-hw-t' }, hwTx(R.title)), sub ? h('span', { className: 'jp-hw-s' }, hwTx(sub)) : null); };
    if (size === 'small') {
      var ks = 74;
      return { kumo: { x: W - ks - 2, y: 2, s: ks }, pose: (R.season === 'tet' || R.season === 'trungthu') && R.pose === 'wave' ? 'none' : null,
        scene: { seaY: H - 58, horizon: { x: W - 40, r: 13 }, sun: [W - 10, 8, 15], moon: [W - 12, 12, 8], stars: [[70, 72, 3.2], [100, 88, 1.4], [14, 72, 1.3], [138, 86, 2.6], [84, 14, 1.2]], clouds: [[96, 76, 28]], decor: [[82, 22, 1.1], [24, 78, 0.9], [140, 86, 0.9]] },
        body: h('span', { className: 'jp-hw-col', style: { justifyContent: 'space-between' } }, h('span', { className: 'jp-hw-top', 'aria-hidden': true }, top), texts()) };
    }
    if (size === 'medium') {
      var km = 112;
      return { kumo: { x: 4, y: H - km + 4, s: km }, scene: { seaY: H - 38, horizon: { x: 122, r: 15 }, sun: [W - 12, 10, 18], moon: [116, 62, 9], stars: [[30, 26, 3.4], [134, 62, 1.4], [178, 16, 1.3], [304, 30, 2.8], [254, 12, 1.4], [322, 70, 1.3], [62, 64, 1.3]], clouds: [[206, 104, 36], [288, 92, 28]], decor: [[118, 24, 1.1], [300, 20, 1], [170, 100, 0.9]] },
        body: h('span', { className: 'jp-hw-split' },
          h('span', { className: 'jp-hw-left', style: { width: 124 }, 'aria-hidden': true }, top),
          h('span', { className: 'jp-hw-col', style: { justifyContent: 'space-between', paddingLeft: 4 } },
            h('span', { className: 'jp-hw-text', 'aria-hidden': true }, hasStreak && greet ? greet : null, h('span', { className: 'jp-hw-t' }, hwTx(R.title)), sub ? h('span', { className: 'jp-hw-s' }, hwTx(sub)) : null),
            cta ? h('span', { className: 'jp-hw-row', 'aria-hidden': true }, cta) : null)) };
    }
    /* large: hero sky (greet, streak, title beside Kumo), then the week and the next lesson on the sea of clouds */
    var kl = 150;
    return { kumo: { x: W - kl - 2, y: 18, s: kl }, scene: { seaY: 182, seaStep: 36, horizon: { x: W - 78, r: 22 }, sun: [W - 18, 14, 22], moon: [W - 156, 30, 12], stars: [[150, 26, 3.6], [190, 120, 1.5], [180, 80, 1.3], [318, 172, 3], [210, 14, 1.4], [120, 14, 1.3]], clouds: [[188, 160, 30]], decor: [[150, 36, 1.3], [180, 90, 1.1], [320, 176, 1]] },
      body: h('span', { className: 'jp-hw-col' },
        h('span', { className: 'jp-hw-top', style: { maxWidth: 176 }, 'aria-hidden': true }, hasStreak && greet ? greet : null, top),
        texts({ marginTop: 12, maxWidth: 178 }),
        h('span', { className: 'jp-hw-fill' }),
        st === 'signedOut' ? null : hwWeek(c),
        st === 'signedOut' ? hwSignInTile() : st === 'lost' ? hwRestoreTile(c) : hwLessonTile(c, cta)) };
  }
  function hwSignedOver(c) {
    var so = HW_SIGNED_OUT[c.kind] || HW_SIGNED_OUT.kumo;
    if (c.kind === 'kumo' || c.kind === 'combo') return h('span', { className: 'jp-hw-ov' }, 'Pass JLPT');
    return hwOver(so[0], c.size === 'large' ? so[2] : so[1]);
  }
  function hwSignInTile() {
    return h('span', { key: 'signin', className: 'jp-hw-tile jp-hw-tile-row' },
      h('span', { className: 'jp-hw-tile-ic' }, h(Icon, { name: 'user', size: 16 })),
      h('span', { className: 'jp-hw-tile-tx' }, h('span', { className: 'jp-hw-ov' }, 'Pass JLPT'),
        h('span', { className: 'jp-hw-tile-t' }, 'Đăng nhập'),
        h('span', { className: 'jp-hw-s' }, 'Chuỗi, thẻ ôn và lộ trình đi theo bạn')));
  }
  function hwWeek(c) {
    var R = c.R, p = c.p, out = [], today = (p.weekday != null ? +p.weekday : (new Date(p.now != null ? p.now : Date.now())).getDay());
    var idx = (today + 6) % 7; /* Monday-first */
    var week = p.week || [];
    var names = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
    for (var i = 0; i < 7; i++) {
      var done = i < idx ? (week.length ? !!week[i] : i >= idx - R.streak) : i === idx ? R.studied : false;
      if (R.state === 'lost' && i === idx - 1 && !week.length) done = false;
      var fresh = !R.streak && !week.length && i < idx;
      out.push(h('span', { key: i, className: cx('jp-hw-day', done && 'jp-hw-day-on', i === idx && 'jp-hw-day-now', (i > idx || fresh) && 'jp-hw-day-next') },
        h('span', { className: 'jp-hw-day-dot' }, done ? h(Icon, { name: 'fire', size: 16, variant: 'duo' }) : null),
        h('span', { className: 'jp-hw-day-n' }, i === idx ? 'Nay' : names[i])));
    }
    return h('span', { className: 'jp-hw-week', key: 'week' }, out);
  }
  function hwLessonInfo(p) {
    var L = p.nextLesson;
    if (!L) return null;
    if (typeof L === 'string') return { title: L };
    return L;
  }
  function hwLessonTile(c, cta, link) {
    var L = hwLessonInfo(c.p);
    if (!L) return cta ? h('span', { className: 'jp-hw-row', key: 'cta' }, cta) : null;
    var meta = [L.title && L.ja ? L.title : null, L.minutes ? L.minutes + ' phút' : null].filter(Boolean).join(' · ');
    return h(link ? 'a' : 'span', { key: 'lesson', className: cx('jp-hw-tile', 'jp-hw-tile-row', link && 'jp-hw-sublink'), href: link || undefined },
      h('span', { className: 'jp-hw-tile-ic' }, h(Icon, { name: 'play', size: 16 })),
      h('span', { className: 'jp-hw-tile-tx' },
        h('span', { className: 'jp-hw-ov' }, 'Bài tiếp theo'),
        h('span', { className: 'jp-hw-tile-t' }, hwTx(L.ja || L.title)),
        meta ? h('span', { className: 'jp-hw-s' }, hwTx(meta)) : null));
  }
  function hwRestoreTile(c) {
    var R = c.R;
    return h('span', { key: 'restore', className: 'jp-hw-tile jp-hw-tile-row' },
      h('span', { className: 'jp-hw-tile-ic' }, h(Icon, { name: 'refresh', size: 16 })),
      h('span', { className: 'jp-hw-tile-tx' }, h('span', { className: 'jp-hw-ov' }, 'Khôi phục chuỗi'),
        h('span', { className: 'jp-hw-tile-t' }, R.streak ? 'Nối lại ' + R.streak + ' ngày' : 'Nối lại chuỗi'),
        c.p.minutesLeft != null ? h('span', { className: 'jp-hw-s' }, 'Còn ' + hwDur(R.minutesLeft)) : null));
  }
  function hwReviewTile(c, link) {
    var p = c.p, due = Math.max(0, Math.floor(+p.due || 0)), nd = hwHM(p.nextDue);
    if (!due && !nd && c.R.state === 'newUser') return h(link ? 'a' : 'span', { key: 'review', className: cx('jp-hw-tile', link && 'jp-hw-sublink'), href: link || undefined },
      h('span', { className: 'jp-hw-ov' }, h(Icon, { name: 'vocab', size: 14 }), 'Ôn tập'), h('span', { className: 'jp-hw-tile-t' }, 'Chưa có thẻ'), h('span', { className: 'jp-hw-s' }, 'Học bài đầu nhé'));
    return h(link ? 'a' : 'span', { key: 'review', className: cx('jp-hw-tile', link && 'jp-hw-sublink'), href: link || undefined },
      h('span', { className: 'jp-hw-ov' }, h(Icon, { name: 'vocab', size: 14 }), 'Ôn tập'),
      h('span', { className: 'jp-hw-tile-t' }, due ? h('span', { className: 'jp-hw-big', style: { fontSize: 20 } }, hwNum(due)) : 'Ôn xong', due ? ' thẻ đến hạn' : ''),
      nd ? h('span', { className: 'jp-hw-s' }, (due ? 'Đợt sau ' : 'Thẻ mới ') + nd) : null);
  }
  function hwGoalTile(c) {
    var g = c.p.goal && c.p.goal.max ? c.p.goal : null, q = c.p.quests;
    if (!g && !q) return hwStreakTile(c);
    if (!g && q) {
      return h('span', { key: 'goal', className: 'jp-hw-tile jp-hw-tile-ring' },
        hwRing(44, 6, 0, h('span', { className: 'jp-hw-big', style: { fontSize: 13 } }, (q.done || 0) + '/' + (q.total || 3)), null, { done: q.done || 0, total: q.total || 3 }),
        h('span', { className: 'jp-hw-tile-tx' }, h('span', { className: 'jp-hw-ov' }, 'Nhiệm vụ'), h('span', { className: 'jp-hw-s' }, 'Hết hạn 23:59')));
    }
    var gv = g ? g.value : 0, gm = g ? g.max : 20;
    return h('span', { key: 'goal', className: 'jp-hw-tile jp-hw-tile-ring' },
      hwRing(44, 6, gv / gm, h('span', { className: 'jp-hw-big', style: { fontSize: 15 } }, hwNum(gv))),
      h('span', { className: 'jp-hw-tile-tx' }, h('span', { className: 'jp-hw-ov' }, 'Hôm nay'), h('span', { className: 'jp-hw-s', style: { color: 'var(--hw-ink)' } }, hwNum(gv) + '/' + hwNum(gm) + ' phút')));
  }
  function hwCombo(c) {
    var R = c.R, W = c.W, H = c.H, size = c.size, links = c.p.links || {};
    if (size === 'small') return hwHeroKumo(c);
    var status = R.studied ? (R.state === 'doneNight' ? 'Xong bài hôm nay' : 'Đã giữ chuỗi') : R.state === 'lost' ? 'Khôi phục chuỗi' : R.state === 'nightWarn' || R.state === 'lastCall' ? R.title : R.state === 'newUser' ? 'Bắt đầu chuỗi' : 'Chưa học hôm nay';
    var top = R.streak && R.state !== 'newUser' ? hwStreak(R, { fs: 28, icon: 20 }) : R.greet ? h('span', { className: 'jp-hw-greet', lang: 'ja' }, R.greet) : null;
    if (size === 'medium') {
      var km = 96;
      return { kumo: { x: 6, y: H - km + 4, s: km }, scene: { seaY: H - 34, horizon: { x: 112, r: 14 }, noSun: true, moon: [108, 70, 8], stars: [[24, 70, 2.8], [118, 70, 1.3], [96, 18, 1.2]], clouds: [[86, 96, 26]], decor: [[112, 30, 1], [20, 76, 0.9]] },
        body: h('span', { className: 'jp-hw-split' },
          h('span', { className: 'jp-hw-left', style: { width: 122 } }, top, h('span', { className: 'jp-hw-s', style: { marginTop: 2 } }, hwTx(status))),
          h('span', { className: 'jp-hw-col jp-hw-tiles' }, R.state === 'lost' ? hwRestoreTile(c) : hwLessonTile(c, null, links.lesson) || hwReviewTile(c, links.review), hwLessonInfo(c.p) ? hwReviewTile(c, links.review) : hwGoalTile(c))) };
    }
    var kl = 116;
    return { kumo: { x: 4, y: 156 - kl + 2, s: kl }, scene: { seaY: 136, seaStep: 34, horizon: { x: 70, r: 18 }, sun: [44, 52, 15], moon: [112, 26, 11], stars: [[28, 22, 3.2], [140, 62, 1.4], [310, 22, 2.8], [250, 12, 1.3], [326, 74, 1.3]], clouds: [[220, 100, 40], [296, 112, 30]], decor: [[120, 24, 1.2], [300, 18, 1], [180, 108, 0.9]] },
      body: h('span', { className: 'jp-hw-col' },
        h('span', { className: 'jp-hw-split', style: { height: 124, flex: 'none' } },
          h('span', { className: 'jp-hw-left', style: { width: 126 } }),
          h('span', { className: 'jp-hw-text', style: { justifyContent: 'flex-start' } }, top, h('span', { className: 'jp-hw-t', style: { marginTop: 4 } }, hwTx(R.title)), h('span', { className: 'jp-hw-s' }, hwTx(R.sub)))),
        h('span', { className: 'jp-hw-fill' }),
        h('span', { className: 'jp-hw-tiles jp-hw-col' },
          R.state === 'lost' ? hwRestoreTile(c) : hwLessonTile(c, null, links.lesson),
          h('span', { className: 'jp-hw-grid2' }, hwReviewTile(c, links.review), hwGoalTile(c)))) };
  }

  /* countdown: "đường tới cổng thi" — one dot per week (or per day in the last week) ending at a torii */
  function hwGate(days, still) {
    if (days == null || days <= 0) return null;
    var perDay = days <= 7, n = perDay ? days : Math.min(12, Math.ceil(days / 7)), big = n <= 8, out = [];
    for (var i = 0; i < n; i++) out.push(h('i', { key: i, className: i === 0 ? 'jp-hw-gate-now' : '', style: { width: big ? 8 : 6, height: big ? 8 : 6 } }));
    return h('span', { className: 'jp-hw-gate', 'aria-hidden': true },
      h('span', { className: 'jp-hw-gate-row', style: { gap: big ? 6 : 4 } }, out, h('span', { className: 'jp-hw-gate-torii' }, h(Icon, { name: 'torii', size: 20, weight: 'bold' }))),
      h('span', { className: 'jp-hw-s' }, perDay ? 'Còn ' + days + ' ngày tới cổng thi' : 'Còn ' + Math.ceil(days / 7) + ' tuần tới cổng thi'));
  }
  function hwTextHero(t, med, sub) {
    return h('span', { className: 'jp-hw-text' }, h('span', { className: 'jp-hw-t', style: { fontSize: med ? 20 : 17, lineHeight: med ? '25px' : '21px' } }, hwTx(t)),
      sub ? h('span', { className: 'jp-hw-s jp-hw-s2', style: { marginTop: 2 } }, hwTx(sub)) : null);
  }
  /* info kinds: small / medium hero; large = medium hero + today tiles */
  function hwInfo(c) {
    var R = c.R, W = c.W, H = c.H, size = c.size, kind = c.kind, I = c.info, p = c.p, P = c.P;
    var med = size !== 'small', large = size === 'large';
    var HH = large ? 168 : H, inH = HH - 2 * P;
    var ks = med ? 100 : 60;
    var kumo = { x: W - ks - (med ? 8 : 0), y: HH - ks + (med ? 6 : 5), s: ks }, pose = null, kumoOn = true;
    var scene = { seaY: HH - (med ? 34 : 28), seaStep: med ? 30 : 26, horizon: { x: kumo.x + ks * 0.5, r: med ? 16 : 11 },
      sun: [W - 12, 10, med ? 18 : 15], moon: med ? [W - 34, 30, 10] : [W - 22, 22, 8],
      stars: med ? [[W - 150, 22, 3], [W - 70, 18, 2.6], [W - 96, 52, 1.3], [W - 170, 58, 1.3], [W - 16, 70, 1.2]] : [[W - 44, 20, 2.6], [W - 54, 52, 1.3], [W - 16, 50, 1.3]],
      clouds: med ? [[W - 214, HH - 58, 30]] : [[W - 70, 34, 22]], decor: med ? [[W - 140, 24, 1.1], [W - 60, 40, 1]] : [[W - 30, 40, 0.9]] };
    var over = I.league ? hwOver(h(LeagueBadge, { tier: I.league.id, size: 20, animate: 'none', label: '' }), I.over) : hwOver(I.icon, !med && kind === 'goal' ? 'Hôm nay' : !med && kind === 'word' ? 'Từ của ngày' : I.over);
    over = h('span', { 'aria-hidden': true, style: { display: 'flex', minWidth: 0 } }, over);
    var body, left, right = null;
    var foot = function (t, w) { return t ? h('span', { className: cx('jp-hw-s', !med && 'jp-hw-s2'), style: { maxWidth: w } }, hwTx(t)) : null; };
    var mk = function (props) { return h(Mascot, Object.assign({ decorative: true, shadow: false, animate: c.still ? 'none' : undefined, variant: c.appearance === 'tinted' ? 'silhouette' : undefined, season: c.appearance === 'tinted' ? undefined : R.season }, props)); };
    if (kind === 'goal') {
      kumoOn = false;
      var rs = med ? 112 : 84;
      var ring = hwRing(rs, med ? 9 : 7, I.frac, mk({ size: med ? 76 : 54, mood: I.done ? 'cheer' : R.night ? 'sleepy' : 'happy' }), 'jp-hw-halo');
      if (!med) {
        body = h('span', { className: 'jp-hw-col' }, over,
          h('span', { className: 'jp-hw-split', style: { alignItems: 'center', marginTop: 2 }, 'aria-hidden': true },
            I.num != null ? h('span', { className: 'jp-hw-hero', style: { width: 46 } }, h('span', { className: 'jp-hw-big', style: { fontSize: 30 } }, I.num), h('span', { className: 'jp-hw-unit' }, I.unit))
              : h('span', { className: 'jp-hw-hero', style: { width: 46, color: 'var(--hw-ink2)' } }, h(Icon, { name: 'target', size: 28 })),
            h('span', { className: 'jp-hw-fill' }), ring),
          h('span', { className: 'jp-hw-fill' }),
          h('span', { className: 'jp-hw-s jp-hw-s2', style: { color: 'var(--hw-ink)' }, 'aria-hidden': true }, I.title));
        scene.seaY = H - 26; scene.clouds = [[8, 116, 22]]; scene.sun = [W - 6, 4, 13]; scene.moon = null;
      } else {
        right = h('span', { className: 'jp-hw-col', style: { justifyContent: 'space-between' }, 'aria-hidden': true },
          I.num != null ? h('span', { className: 'jp-hw-text' }, over, h('span', { className: 'jp-hw-hero', style: { flexDirection: 'row', alignItems: 'baseline', gap: 4, marginTop: 6 } }, h('span', { className: 'jp-hw-big', style: { fontSize: 36 } }, I.num), h('span', { className: 'jp-hw-unit', style: { fontSize: 14 } }, I.unit)),
            h('span', { className: 'jp-hw-s', style: { color: 'var(--hw-ink)', fontWeight: 700 } }, I.title))
            : h('span', { className: 'jp-hw-text' }, over, h('span', { style: { marginTop: 6 } }, hwTextHero(I.title, true, I.sub))),
          I.cta ? h('span', { className: 'jp-hw-row' }, hwChip('play', I.cta)) : h('span', { className: 'jp-hw-s' }, I.sub));
        body = h('span', { className: 'jp-hw-split', style: { alignItems: 'center', gap: 18, height: inH, flex: 'none' } }, ring, right);
        scene.seaY = HH - 30; scene.horizon = { x: W - 60, r: 16 }; scene.clouds = [[W - 96, 30, 34]]; scene.sun = [W - 12, 10, 18]; scene.moon = [W - 40, 96, 9];
        scene.stars = [[W - 70, 22, 3], [W - 20, 60, 1.3], [W - 120, 112, 1.3]];
      }
    } else if (kind === 'word') {
      var w = I.word, fs = hwWordSize(w.ja, med ? 48 : 34), rid = c.uid + '-m';
      pose = 'book';
      var reveal = c.lockless ? h('button', { type: 'button', key: 'rv', className: cx('jp-hw-reveal', c.revealed && 'jp-hw-reveal-on'), 'aria-expanded': c.revealed, 'aria-controls': rid,
        'aria-label': c.revealed ? 'Ẩn nghĩa của ' + w.ja : 'Xem nghĩa của ' + w.ja, onClick: c.toggle },
        h(Icon, { name: c.revealed ? 'eye-off' : 'eye', size: 14 }),
        h('span', { id: rid, 'aria-live': 'polite', className: 'jp-hw-reveal-t' }, c.revealed ? hwTx(w.meaning) : 'Xem nghĩa')) : null;
      var wordEl = h('span', { className: 'jp-hw-word', lang: 'ja', 'aria-hidden': true },
        w.reading ? h('span', { className: 'jp-hw-furi' }, w.reading) : null,
        h('span', { className: 'jp-hw-kanji', style: { fontSize: fs, lineHeight: (fs + 4) + 'px' } }, w.ja));
      left = h('span', { className: 'jp-hw-col', style: med ? { width: 190, flex: 'none' } : null }, over, wordEl,
        med && w.hanviet ? h('span', { className: 'jp-hw-hv', 'aria-hidden': true }, 'Hán Việt ', h('b', null, w.hanviet)) : null,
        h('span', { className: 'jp-hw-fill' }), reveal);
      body = med ? h('span', { className: 'jp-hw-split', style: { height: inH, flex: 'none' } }, left) : left;
      if (!med) { kumo = { x: W - 62, y: 34, s: 60 }; scene.sun = [W - 8, 6, 13]; scene.moon = [W - 70, 30, 7]; scene.clouds = [[W - 52, 104, 22]]; scene.stars = [[W - 20, 100, 1.3], [W - 74, 70, 2.4]]; }
    } else if (kind === 'countdown') {
      var hasNum = I.num != null, gate = med ? hwGate(R.daysLeft) : null;
      pose = R.state === 'examFar' || R.state === 'exam1' ? null : R.pose;
      var heroC = hasNum ? h('span', { className: 'jp-hw-hero' }, h('span', { className: 'jp-hw-big', style: { fontSize: med ? 54 : 46 } }, I.num), h('span', { className: 'jp-hw-unit' }, I.unit))
        : h('span', { className: 'jp-hw-text' }, h('span', { className: 'jp-hw-t', style: { fontSize: med ? 20 : 17, lineHeight: med ? '25px' : '21px' } }, hwTx(I.title)));
      if (!hasNum) heroC = h('span', { className: 'jp-hw-text' }, h('span', { className: 'jp-hw-t', style: { fontSize: med ? 20 : 17, lineHeight: med ? '25px' : '21px' } }, hwTx(I.title)),
        h('span', { className: 'jp-hw-s jp-hw-s2', style: { marginTop: 2 } }, hwTx(R.state === 'examDay' ? (med ? 'Chúc bạn may mắn. がんばって' : 'がんばって') : R.sub)));
      var cfoot = hasNum ? (R.state === 'examFar' ? (med ? I.dateLong : I.date) : (med ? R.title : I.date)) : (I.date && R.state !== 'afterExam' && R.state !== 'examDay' ? (med ? I.dateLong : I.date) : null);
      left = h('span', { className: 'jp-hw-col', style: med ? { width: 158, flex: 'none' } : null, 'aria-hidden': true }, over, h('span', { style: { marginTop: 4 } }, heroC), h('span', { className: 'jp-hw-fill' }), foot(cfoot, med ? 158 : W - P - 58));
      if (med) {
        right = h('span', { className: 'jp-hw-col', style: { alignItems: 'flex-end' } }, gate, gate && R.state !== 'examFar' && I.date ? h('span', { className: 'jp-hw-s' }, I.date) : null);
        body = h('span', { className: 'jp-hw-split', style: { gap: 8, height: inH, flex: 'none' } }, left, right);
        if (gate) { kumo = { x: W - 104, y: HH - 92, s: 96 }; scene.sun = null; scene.moon = null; scene.stars = [[W - 150, 76, 1.3], [W - 24, 84, 2.6]]; scene.clouds = [[W - 200, HH - 56, 28]]; scene.noSun = true; }
      } else body = left;
      if (R.torii) scene.torii = med ? [W - 150, HH - 56, 30] : [14, H - 52, 26];
    } else if (kind === 'quest') {
      pose = I.done ? null : 'flag';
      var qn = String(I.num).split('/');
      var heroQ = I.num != null ? h('span', { className: 'jp-hw-hero' }, h('span', { className: 'jp-hw-big', style: { fontSize: med ? 46 : 38 } }, I.num), h('span', { className: 'jp-hw-unit' }, I.unit)) : hwTextHero(I.title, med, I.sub);
      left = h('span', { className: 'jp-hw-col', style: med ? { width: I.num != null ? 128 : 200, flex: 'none' } : null, 'aria-hidden': true }, over, h('span', { style: { marginTop: med ? 6 : 4 } }, heroQ),
        I.num != null ? hwSegs(+qn[0], +qn[1], med ? 104 : 76) : null, h('span', { className: 'jp-hw-fill' }), !med && I.num != null ? foot(I.title, W - P - 60) : null);
      if (med && I.items) {
        kumoOn = !!large;
        scene.sun = scene.moon = null; scene.noSun = true;
        right = h('span', { className: 'jp-hw-col jp-hw-qlist', 'aria-hidden': true }, I.items.slice(0, 3).map(function (it, i) {
          var dn = it.done || (it.max && it.value >= it.max);
          return h('span', { key: i, className: cx('jp-hw-q', dn && 'jp-hw-q-done') },
            h('span', { className: 'jp-hw-q-ic' }, dn ? h(Icon, { name: 'check', size: 12, weight: 'bold' }) : null),
            h('span', { className: 'jp-hw-q-t' }, hwTx(it.title)),
            it.max ? h('span', { className: 'jp-hw-q-n' }, dn ? 'Xong' : hwNum(it.value || 0) + '/' + hwNum(it.max)) : null);
        }));
        if (large) { kumoOn = false; }
      } else if (med && I.num != null) right = h('span', { className: 'jp-hw-col', 'aria-hidden': true }, h('span', { className: 'jp-hw-t' }, hwTx(I.title)), h('span', { className: 'jp-hw-s' }, hwTx(I.sub)));
      body = med ? h('span', { className: 'jp-hw-split', style: { gap: 14, height: inH, flex: 'none' } }, left, right) : left;
    } else if (kind === 'league') {
      pose = I.zone === 'promote' ? 'trophy' : null;
      var heroL = I.num != null ? h('span', { className: 'jp-hw-hero' }, h('span', { className: 'jp-hw-big', style: { fontSize: med ? 46 : 40 } }, I.num), h('span', { className: 'jp-hw-unit' }, I.unit)) : hwTextHero(I.title, med, I.sub);
      left = h('span', { className: 'jp-hw-col', style: med ? { width: I.num != null ? 150 : 200, flex: 'none' } : null, 'aria-hidden': true }, over, h('span', { style: { marginTop: 4 } }, heroL), h('span', { className: 'jp-hw-fill' }),
        I.num != null ? foot(med ? I.sub : I.title, med ? 150 : W - P - 58) : null);
      if (med && I.num == null) { body = h('span', { className: 'jp-hw-split', style: { height: inH, flex: 'none' } }, left); kumo = { x: W - 94, y: HH - 88, s: 90 }; }
      else if (med) {
        var xz = p.xpToZone != null ? Math.max(0, +p.xpToZone) : null, xp = p.xp != null ? +p.xp : null;
        right = h('span', { className: 'jp-hw-col', 'aria-hidden': true },
          h('span', { className: 'jp-hw-t', style: { fontSize: 18, lineHeight: '23px' } }, I.zone === 'promote' ? 'Trong nhóm lên hạng' : xz != null ? 'Thêm ' + hwNum(xz) + ' XP' : 'Giữ nhịp nhé'),
          h('span', { className: 'jp-hw-s' }, I.zone === 'promote' ? 'Giữ vị trí đến hết tuần' : I.zone === 'demote' ? 'để giữ hạng tuần này' : 'để vào nhóm lên hạng'),
          xp != null && xz != null ? h('span', { className: 'jp-hw-bar' }, h('i', { style: { width: Math.round(100 * xp / Math.max(1, xp + xz)) + '%' } })) : null);
        body = h('span', { className: 'jp-hw-split', style: { gap: 8, height: inH, flex: 'none' } }, left, right);
        kumo = { x: W - 94, y: HH - 88, s: 90 };
      } else body = left;
    } else {
      /* review */
      pose = 'flashcard';
      var hasDue = I.num != null;
      var heroR = hasDue ? h('span', { className: 'jp-hw-hero' }, h('span', { className: 'jp-hw-big', style: { fontSize: med ? 46 : 40 } }, I.num), h('span', { className: 'jp-hw-unit' }, I.unit))
        : I.fresh ? hwTextHero(I.title, med, I.sub) : h('span', { className: 'jp-hw-t', style: { fontSize: med ? 20 : 17, lineHeight: med ? '25px' : '21px', marginTop: 4 } }, hwTx(I.title));
      left = h('span', { className: 'jp-hw-col', style: med ? { width: I.fresh ? 200 : 150, flex: 'none' } : null, 'aria-hidden': true }, over, h('span', { style: { marginTop: 4 } }, heroR), h('span', { className: 'jp-hw-fill' }), I.fresh ? null : foot(I.sub, med ? 150 : W - P - 58));
      if (med) {
        if (hasDue && p.words && p.words.length) {
          kumoOn = false; scene.sun = scene.moon = null; scene.noSun = true;
          right = h('span', { className: 'jp-hw-col jp-hw-wlist', 'aria-hidden': true }, p.words.slice(0, 3).map(function (wd, i) {
            return h('span', { key: i, className: 'jp-hw-wl', lang: 'ja' }, h('span', { className: 'jp-hw-wl-w' }, wd.ja), wd.reading ? h('span', { className: 'jp-hw-wl-r' }, wd.reading) : null);
          }), I.num && +p.due > 3 ? h('span', { className: 'jp-hw-s', style: { marginTop: 4 } }, 'và ' + hwNum(+p.due - 3) + ' thẻ khác') : null);
        } else if (hasDue) right = h('span', { className: 'jp-hw-col', 'aria-hidden': true }, h('span', { className: 'jp-hw-t' }, hwTx(I.title)));
        body = h('span', { className: 'jp-hw-split', style: { gap: 10, height: inH, flex: 'none' } }, left, right);
      } else body = left;
    }
    if (large) {
      body = h('span', { className: 'jp-hw-col' }, body, h('span', { className: 'jp-hw-fill' }),
        h('span', { className: 'jp-hw-tiles jp-hw-col' }, hwLessonTile(c, null, null),
          h('span', { className: 'jp-hw-grid2' }, kind === 'review' ? hwStreakTile(c) : hwReviewTile(c), kind === 'goal' ? hwStreakTile(c) : hwGoalTile(c))));
    }
    return { kumo: kumoOn ? kumo : null, pose: pose, scene: scene, body: body, heroH: HH };
  }
  function hwStreakTile(c) {
    var R = c.R;
    return h('span', { key: 'streak', className: 'jp-hw-tile' },
      h('span', { className: 'jp-hw-ov' }, 'Chuỗi ngày'),
      R.streak ? h('span', { className: 'jp-hw-tile-t' }, hwFlame(R, 18), h('span', { className: 'jp-hw-big', style: { fontSize: 20 } }, hwNum(R.streak)), ' ngày') : h('span', { className: 'jp-hw-tile-t' }, 'Bắt đầu hôm nay'),
      h('span', { className: 'jp-hw-s' }, R.studied ? 'Đã giữ chuỗi' : 'Chưa học hôm nay'));
  }

  /* ---------- lock-screen (monochrome, vibrant) ---------- */
  function hwLockBody(c) {
    var R = c.R, kind = c.kind, I = c.info, size = c.size, st = R.state;
    var isK = kind === 'kumo' || kind === 'combo';
    if (st === 'placeholder') return h('span', { className: 'jp-hw-lk-ph' }, h('i'), size !== 'circular' ? h('i', { style: { width: '70%' } }) : null);
    if (st === 'signedOut' && !isK) {
      var so = HW_SIGNED_OUT[kind];
      if (size === 'inline') return h('span', { className: 'jp-hw-inl' }, h(Icon, { name: so[0], size: 15 }), h('span', { className: 'jp-hw-inl-t' }, 'Đăng nhập Pass JLPT'));
      if (size === 'circular') return h('span', { className: 'jp-hw-circ' }, h('span', { className: 'jp-hw-ring-in' }, h(Icon, { name: so[0], size: 24 }), h('span', { className: 'jp-hw-lk-u', style: { marginTop: 2 } }, 'Đăng nhập')));
      return h('span', { className: 'jp-hw-rect' }, h('span', { className: 'jp-hw-rect-tx' },
        h('span', { className: 'jp-hw-rect-1' }, h(Icon, { name: so[0], size: 14 }), h('span', null, so[2])),
        h('span', { className: 'jp-hw-rect-2' }, 'Đăng nhập'), h('span', { className: 'jp-hw-rect-3' }, R.hint)));
    }
    if (size === 'inline') {
      var icon = isK ? (st === 'signedOut' || st === 'newUser' ? 'kumo' : st === 'lost' ? 'refresh' : 'fire') : { goal: 'target', countdown: 'calendar', review: 'vocab', word: 'book', league: 'trophy', quest: 'target' }[kind];
      var txt = isK ? (st === 'signedOut' ? 'Đăng nhập Pass JLPT' : st === 'newUser' ? 'Bắt đầu chuỗi' : st === 'lost' ? 'Khôi phục chuỗi ' + R.streak + ' ngày'
        : R.streak + ' ngày' + (R.studied ? ' · đã học' : st === 'nightWarn' || st === 'lastCall' ? ' · còn ' + hwDur(R.minutesLeft) : '')) : kind === 'word' && c.p.lockMeaning && I.word.meaning ? I.word.ja + ' · ' + I.word.meaning : I.inline;
      return h('span', { className: 'jp-hw-inl' }, h(Icon, { name: icon, size: 15, variant: R.studied && icon === 'fire' ? 'duo' : 'line' }), h('span', { className: 'jp-hw-inl-t' }, hwTx(txt)));
    }
    if (size === 'circular') {
      var mid, frac = 0, segs = null;
      var g = c.p.goal && c.p.goal.max ? c.p.goal : null;
      if (isK) {
        if (st === 'signedOut' || st === 'newUser') return h('span', { className: 'jp-hw-circ' }, h(Mascot, { size: 52, variant: 'silhouette', decorative: true, shadow: false, animate: 'none' }));
        frac = R.studied ? 1 : g ? g.value / g.max : 0;
        mid = [h(Icon, { key: 'i', name: st === 'lost' ? 'refresh' : 'fire', size: 16, variant: R.studied ? 'duo' : 'line' }), h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: 20 } }, hwNum(R.streak))];
      } else if (kind === 'goal') {
        if (!g) { frac = -1; mid = [h(Icon, { key: 'i', name: 'target', size: 24 }), h('span', { key: 'u', className: 'jp-hw-lk-u', style: { marginTop: 2 } }, 'Chưa đặt')]; }
        else { frac = g.value / g.max; mid = [h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: 22 } }, hwNum(g.value)), h('span', { key: 'u', className: 'jp-hw-lk-u' }, 'phút')]; }
      }
      else if (kind === 'countdown') {
        mid = I.lock ? [h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: +R.daysLeft >= 100 ? 20 : 24 } }, I.lock[0]), h('span', { key: 'u', className: 'jp-hw-lk-u' }, 'ngày')]
          : [h(Icon, { key: 'i', name: R.state === 'examDay' ? 'torii' : R.state === 'afterExam' ? 'check' : 'calendar', size: 24 }), h('span', { key: 'u', className: 'jp-hw-lk-u' }, R.state === 'examDay' ? 'Hôm nay' : R.state === 'afterExam' ? 'Đã thi' : 'Đặt ngày')];
        frac = -1;
      } else if (kind === 'review') { mid = I.lock ? [h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: 24 } }, I.lock[0]), h('span', { key: 'u', className: 'jp-hw-lk-u' }, 'thẻ')] : I.fresh ? [h(Icon, { key: 'i', name: 'vocab', size: 24 }), h('span', { key: 'u', className: 'jp-hw-lk-u', style: { marginTop: 2 } }, 'Chưa có')] : [h(Icon, { key: 'i', name: 'check', size: 26, weight: 'bold' })]; frac = -1; }
      else if (kind === 'word') { var wj = I.word.ja; mid = [h('span', { key: 'w', lang: 'ja', className: 'jp-hw-ja jp-hw-lk-w', style: { fontSize: wj.length <= 2 ? 22 : wj.length === 3 ? 17 : 14 } }, wj), I.word.reading && wj.length <= 3 ? h('span', { key: 'r', lang: 'ja', className: 'jp-hw-ja jp-hw-lk-u' }, I.word.reading) : null]; frac = -1; }
      else if (kind === 'league') { mid = I.lock ? [h(Icon, { key: 'i', name: 'trophy', size: 16 }), h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: 20 } }, I.lock[0])] : [h(Icon, { key: 'i', name: 'trophy', size: 24 }), h('span', { key: 'u', className: 'jp-hw-lk-u', style: { marginTop: 2 } }, 'Giải tuần')]; frac = -1; }
      else if (kind === 'quest') {
        var qq = c.p.quests;
        if (qq) { segs = { done: qq.done || 0, total: qq.total || 3 }; mid = [h(Icon, { key: 'i', name: 'target', size: 14 }), h('span', { key: 'n', className: 'jp-hw-big', style: { fontSize: 18 } }, (qq.done || 0) + '/' + (qq.total || 3))]; }
        else { frac = -1; mid = [h(Icon, { key: 'i', name: 'target', size: 24 }), h('span', { key: 'u', className: 'jp-hw-lk-u', style: { marginTop: 2 } }, 'Nhiệm vụ')]; }
      }
      return h('span', { className: 'jp-hw-circ' }, frac >= 0 || segs ? hwRing(72, 6, frac, mid, 'jp-hw-lk-ring', segs) : h('span', { className: 'jp-hw-ring-in' }, mid));
    }
    /* rectangular */
    var l1, l2, l3, art = null;
    if (isK) {
      art = h('span', { className: 'jp-hw-lk-art' }, h(Mascot, { size: 40, variant: 'silhouette', decorative: true, shadow: false, animate: 'none' }));
      l1 = st === 'signedOut' ? 'Pass JLPT' : R.streak && st !== 'newUser' ? [h(Icon, { key: 'i', name: st === 'lost' ? 'refresh' : 'fire', size: 15, variant: R.studied ? 'duo' : 'line' }), h('span', { key: 't' }, hwNum(R.streak) + ' ngày')] : 'Kumo';
      l2 = st === 'signedOut' ? 'Đăng nhập' : R.title; l3 = R.hint;
    } else if (kind === 'word') {
      l1 = [h(Icon, { key: 'i', name: 'book', size: 14 }), h('span', { key: 't' }, 'Từ của ngày')];
      if (c.p.lockMeaning && I.word.meaning) {
        l2 = h('span', { lang: 'ja', className: 'jp-hw-ja', style: { fontSize: 16, lineHeight: '20px', fontWeight: 700 } }, I.word.ja, I.word.reading ? h('span', { style: { fontSize: 12, fontWeight: 600, marginLeft: 5, opacity: 0.8 } }, I.word.reading) : null);
        l3 = hwTx(I.word.meaning);
      } else { l2 = h('span', { lang: 'ja', className: 'jp-hw-ja', style: { fontSize: 18, lineHeight: '22px', fontWeight: 700 } }, I.word.ja); l3 = I.word.reading ? h('span', { lang: 'ja', className: 'jp-hw-ja' }, I.word.reading) : null; }
    } else {
      var icn = { goal: 'target', countdown: 'calendar', review: 'vocab', league: 'trophy', quest: 'target' }[kind];
      l1 = [h(Icon, { key: 'i', name: icn, size: 14 }), h('span', { key: 't' }, hwTx(I.over))];
      if (I.num == null && kind !== 'countdown') { l2 = I.title; l3 = I.sub; }
      else if (kind === 'goal') { l2 = I.num + I.unit; l3 = I.title; }
      else if (kind === 'countdown') { l2 = I.num != null ? I.num + ' ' + I.unit : R.title; l3 = I.num != null ? (I.date || R.sub) : R.state === 'examDay' ? 'Chúc bạn may mắn' : R.sub; }
      else if (kind === 'review') { l2 = I.num != null ? I.num + ' ' + I.unit : I.title; l3 = I.sub; }
      else if (kind === 'league') { l2 = I.num != null ? 'Hạng ' + I.num.slice(1) : 'Giải tuần'; l3 = I.title; }
      else { l2 = I.num + ' nhiệm vụ'; l3 = I.next ? I.next.title : I.title; }
    }
    return h('span', { className: 'jp-hw-rect' }, art,
      h('span', { className: 'jp-hw-rect-tx' }, h('span', { className: 'jp-hw-rect-1' }, typeof l1 === 'string' ? hwTx(l1) : l1),
        l2 ? h('span', { className: 'jp-hw-rect-2' }, typeof l2 === 'string' ? hwTx(l2) : l2) : null,
        l3 ? h('span', { className: 'jp-hw-rect-3' }, typeof l3 === 'string' ? hwTx(l3) : l3) : null));
  }

  function hwPlaceholder(c) {
    var size = c.size, med = size !== 'small';
    var bars = [h('i', { key: 1, style: { width: '46%', height: 12 } }), h('i', { key: 2, style: { width: med ? '40%' : '58%', height: 28, marginTop: 8 } })];
    var foot = [h('i', { key: 3, style: { width: '82%', height: 12 } }), h('i', { key: 4, style: { width: '56%', height: 10, marginTop: 6 } })];
    return h('span', { className: 'jp-hw-col jp-hw-skel' }, bars, h('span', { className: 'jp-hw-fill' }),
      size === 'large' ? h('i', { key: 5, style: { width: '100%', height: 56, borderRadius: 16, marginBottom: 12 } }) : null, foot,
      h('b', { key: 'k', style: med ? { width: 84, height: 84, right: 24, top: 22 } : { width: 52, height: 52, right: 14, top: 14 } }));
  }

  function HomeWidget(p) {
    var kind = HW_KINDS[p.kind] ? p.kind : 'kumo';
    var size = HW_DIM[p.size] ? p.size : 'small';
    var lock = !!HW_LOCK[size];
    var android = p.platform === 'android';
    var appearance = lock ? 'vibrant' : (p.appearance || 'auto');
    var uidS = React.useState(function () { return 'jp-hw-' + Math.random().toString(36).slice(2, 8); }), uid = uidS[0];
    var revS = React.useState(!!p.defaultRevealed), revealed = p.revealed != null ? !!p.revealed : revS[0];
    var tickS = React.useState(0), tick = tickS[0], setTick = tickS[1];
    var live = p.live !== false;
    React.useEffect(function () { setTick(0); }, [p.minutesLeft, p.hour, p.minute]);
    React.useEffect(function () {
      if (!live) return undefined;
      var id = setInterval(function () { setTick(function (t) { return t + 1; }); }, 60000);
      return function () { clearInterval(id); };
    }, [live]);
    var data = Object.assign({}, p, { kind: kind });
    if (tick && p.minutesLeft != null) data.minutesLeft = Math.max(0, p.minutesLeft - tick);
    else if (tick && p.hour != null) { var c0 = hwClock(p), mins = c0.h * 60 + c0.m + tick; data.hour = Math.floor(mins / 60) % 24; data.minute = mins % 60; }
    var R = hwResolve(data);
    var I = hwKindInfo(kind, R, p);
    var still = p.animate === false || p.animate === 'none';
    var dim = HW_DIM[size], W = dim[0], H = dim[1];
    var P = size === 'small' ? (android ? 16 : 14) : (android ? 18 : 16);
    var toggle = function () { var nv = !revealed; if (p.revealed == null) revS[1](nv); if (p.onReveal) p.onReveal(nv); };
    var ctx = { p: p, R: R, info: I, kind: kind, size: size, W: W, H: H, P: P, android: android, appearance: appearance, still: still, uid: uid,
      revealed: revealed, toggle: toggle, lockless: !lock, kumoWeather: true };
    var st = R.state;
    var sky = appearance === 'tinted' ? R.sky : R.sky;
    var palette = appearance === 'tinted' ? hwTinted(p.accent) : appearance === 'dynamic' ? hwDynamic(p.accent) : (HW_SKY[sky] || HW_SKY.day);
    var style = Object.assign(lock ? {} : hwVars(palette), { '--hw-r': (android ? 28 : 22) + 'px', '--hw-pad': P + 'px' }, size === 'inline' ? {} : { width: W, height: H }, p.style);

    var inner = [], L = null;
    if (lock) inner.push(h(React.Fragment, { key: 'lk' }, hwLockBody(ctx)));
    else if (st === 'placeholder') inner.push(h('span', { key: 'b', className: 'jp-hw-body' }, hwPlaceholder(ctx)));
    else {
      L = kind === 'kumo' || st === 'signedOut' ? hwHeroKumo(ctx) : kind === 'combo' ? hwCombo(ctx) : hwInfo(ctx);
      var scene = Object.assign({ W: W, H: H, sky: sky, R: R, kumo: L.kumo, season: appearance === 'tinted' ? null : R.season, kumoWeather: true }, L.scene);
      if (st === 'signedOut' && size !== 'large') scene.seaY = null;
      inner.push(h(React.Fragment, { key: 'sc' }, hwScene(scene)));
      if (L.scene && L.scene.torii) {
        var tr = L.scene.torii;
        inner.push(h('span', { key: 'torii', className: 'jp-hw-torii', style: { left: tr[0], top: tr[1] } }, h(Icon, { name: 'torii', size: tr[2], weight: 'bold' })));
      }
      if (L.kumo) inner.push(hwKumoEl(ctx, L.kumo.x, L.kumo.y, L.kumo.s, { pose: L.pose }));
      inner.push(h('span', { key: 'b', className: 'jp-hw-body' }, L.body));
    }

    /* accessible name: one full sentence */
    var deep = HW_DEEP[kind];
    var spoken;
    if (st === 'placeholder') spoken = hwSay(['Widget Pass JLPT đang tải']);
    else if (st === 'signedOut') spoken = hwSay(['Pass JLPT', R.title, R.sub]);
    else if (kind === 'kumo' || kind === 'combo') {
      var Ls = kind === 'combo' ? hwLessonInfo(p) : null;
      spoken = hwSay(['Pass JLPT, bầu trời của Kumo', I.aria, R.title, R.sub, Ls ? 'Bài tiếp theo: ' + (Ls.ja || Ls.title) : null,
        kind === 'combo' && p.due != null ? (+p.due ? p.due + ' thẻ đến hạn' : 'Đã ôn xong thẻ đến hạn') : null]);
    } else spoken = hwSay(['Pass JLPT', I.aria, kind === 'word' && I.word.meaning && ((revealed && !lock) || (lock && p.lockMeaning && size !== 'circular')) ? 'Nghĩa: ' + I.word.meaning : null]);
    var actionHint = p.href ? ' ' + (st === 'lost' ? 'Mở khôi phục chuỗi' : st === 'signedOut' ? 'Mở để đăng nhập' : deep[1]) + '.' : '';
    var label = p.label || (spoken + actionHint);

    var cls = cx('jp-hw', 'jp-hw-' + size, 'jp-hw-k-' + kind, 'jp-hw-st-' + st, android ? 'jp-hw-android' : 'jp-hw-ios', lock ? 'jp-hw-lock' : 'jp-hw-home',
      'jp-hw-ap-' + appearance, still && 'jp-hw-still', R.night && 'jp-hw-night', p.className);
    var themeAttr = appearance === 'light' || appearance === 'dark' ? appearance : undefined;
    var group = !lock && ((kind === 'word') || (kind === 'combo' && p.links && (p.links.lesson || p.links.review)));
    var rest = { id: p.id, style: style, className: cls, 'data-theme': themeAttr, 'data-state': st, 'data-sky': sky };
    if (group) {
      return h('div', Object.assign(rest, { role: 'group', 'aria-label': label }),
        p.href ? h('a', { key: 'cover', className: 'jp-hw-cover', href: p.href, onClick: p.onClick, 'aria-label': (deep[1] + (kind === 'word' ? ' ' + I.word.ja : '')) }) : null,
        inner);
    }
    if (p.href || p.onClick) {
      return h(p.href ? 'a' : 'button', Object.assign(rest, { href: p.href, type: p.href ? undefined : 'button', onClick: p.onClick, 'aria-label': label }),
        h('span', { className: 'jp-hw-inner', 'aria-hidden': true }, inner));
    }
    return h('div', Object.assign(rest, { role: 'img', 'aria-label': label }), h('span', { className: 'jp-hw-inner', 'aria-hidden': true }, inner));
  }
  HomeWidget.resolve = hwResolve;
  HomeWidget.states = Object.keys(HW_ST).map(function (id) {
    var S = HW_ST[id], sample = { state: id, streak: id === 'milestone' ? 100 : id === 'newUser' ? 0 : 13, hour: { morning: 8, afternoon: 14, evening: 18, nightWarn: 21, lastCall: 23.22, sleeping: 2, done: 15, doneNight: 22 }[id] || 9,
      minutesLeft: id === 'lastCall' ? 47 : id === 'lost' ? 18 * 60 : undefined, studied: /^done|milestone/.test(id), goal: { value: 20, max: 20 },
      daysLeft: { examFar: 57, exam30: 30, exam7: 7, exam1: 1, examDay: 0, afterExam: -2 }[id], examDate: id === 'examFar' ? '2026-12-06' : undefined, level: 'N3', kind: S.exam ? 'countdown' : 'kumo' };
    var R = hwResolve(sample);
    return { id: id, label: S.label, when: S.when, kind: S.exam ? 'countdown' : 'kumo', sky: R.sky, mood: R.mood, pose: R.pose, weather: R.weather, season: R.season, title: R.title, sub: R.sub, greet: R.greet, copy: R.title + (R.sub ? ' — ' + R.sub : '') };
  });
  HomeWidget.timeline = [
    { at: '00:00', state: 'sleeping' }, { at: '05:00', state: 'morning' }, { at: '11:00', state: 'afternoon' },
    { at: '17:00', state: 'evening' }, { at: '20:00', state: 'nightWarn' }, { at: '22:00', state: 'lastCall' }
  ];
  HomeWidget.links = Object.keys(HW_DEEP).reduce(function (o, k) { o[k] = HW_DEEP[k][0]; return o; }, {});
  HomeWidget.sizes = {
    small: { ios: 'systemSmall · 158 × 158 pt', android: '2 × 2 ô', w: 158, h: 158 },
    medium: { ios: 'systemMedium · 338 × 158 pt', android: '4 × 2 ô', w: 338, h: 158 },
    large: { ios: 'systemLarge · 338 × 354 pt', android: '4 × 4 ô', w: 338, h: 354 },
    circular: { ios: 'accessoryCircular · 72 × 72 pt', android: 'Màn khoá (máy hỗ trợ) · 72 dp', w: 72, h: 72 },
    rectangular: { ios: 'accessoryRectangular · 160 × 72 pt', android: 'Màn khoá (máy hỗ trợ)', w: 160, h: 72 },
    inline: { ios: 'accessoryInline · một dòng trên đồng hồ', android: '—', w: null, h: 20 }
  };
  HomeWidget.skies = HW_SKY;


  window.PassJlpt = Object.assign(window.PassJlpt || {}, {
    AchievementBadge: AchievementBadge, BadgeUnlock: BadgeUnlock, RankChange: RankChange, AudioPlayer: AudioPlayer, ScoreBreakdown: ScoreBreakdown, Logo: Logo, Hero: Hero, PricingCard: PricingCard, PricingToggle: PricingToggle, PlanPicker: PlanPicker, Faq: Faq, SiteFooter: SiteFooter, CookieBanner: CookieBanner, Companion: Companion, DataTable: DataTable, VideoPlayer: VideoPlayer, Stepper: Stepper, ListRow: ListRow, List: List, Card: Card, Avatar: Avatar, AvatarGroup: AvatarGroup, StatTile: StatTile, BarChart: BarChart, LineChart: LineChart, Accordion: Accordion, StreakCalendar: StreakCalendar, QuestCard: QuestCard, ChestReveal: ChestReveal, StreakProtect: StreakProtect, LeaderboardRow: LeaderboardRow, WordBank: WordBank, MatchTiles: MatchTiles, KanaInput: KanaInput, Banner: Banner, EmptyState: EmptyState, ErrorState: ErrorState, CountBadge: CountBadge, LeagueBadge: LeagueBadge, Medal: Medal, StreakChip: StreakChip, XpChip: XpChip, Countdown: Countdown, TextField: TextField, OtpInput: OtpInput, SearchField: SearchField, Switch: Switch, Checkbox: Checkbox, RadioGroup: RadioGroup, SegmentedControl: SegmentedControl, Select: Select, SpeechBubble: SpeechBubble, Coachmark: Coachmark, Popover: Popover, ProgressRing: ProgressRing, MiniBars: MiniBars, Spotlight: Spotlight, SectionHeader: SectionHeader, WordChip: WordChip, Slider: Slider, DatePicker: DatePicker, DictionaryCard: DictionaryCard, KanjiStroke: KanjiStroke, LessonHeader: LessonHeader, CheckBar: CheckBar, SessionSummary: SessionSummary, TabBar: TabBar, Sidebar: Sidebar, TopBar: TopBar, Tabs: Tabs, Breadcrumb: Breadcrumb, Pagination: Pagination, BottomSheet: BottomSheet, Dialog: Dialog, Toast: Toast, Menu: Menu, Tooltip: Tooltip, PathNode: PathNode, UnitBanner: UnitBanner, LearningPath: LearningPath, Sfx: Sfx, ListenButtons: ListenButtons, SpeakButton: SpeakButton, WritingPad: WritingPad, HomeWidget: HomeWidget,
    Icon: Icon, Sticker: Sticker,
    Button: Button, FilterChip: FilterChip, LevelBadge: LevelBadge, Furigana: Furigana,
    ProgressBar: ProgressBar, ExamTimer: ExamTimer, AnswerOption: AnswerOption,
    QuestionCard: QuestionCard, QuestionNavigator: QuestionNavigator, VocabCard: VocabCard,
    ReviewRating: ReviewRating, RewardBurst: RewardBurst, Skeleton: Skeleton, Mascot: Mascot, MascotLoader: MascotLoader, formatClock: formatClock
  });
})();
