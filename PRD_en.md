# Product Requirements Document (PRD)

## 1. Project Overview
This project is an adaptive learning platform for school students and independent learners. The system teaches Mathematics, Physics and IT using AI (or algorithmic logic) to generate personalized study plans, interactive short video lessons, and gamification elements.

Problem: learners lack structure, get bored and lose motivation.

Solution: bite-sized content, game mechanics and flexible study plans.

## 2. Business Goals
- **BG-01 (Engagement):** Increase daily active users (DAU) and keep drop-off < 20% using gamification.
- **BG-02 (Retention):** Achieve ≥ 40% 30-day retention.
- **BG-03 (Completion):** Double course completion rates versus traditional online courses.
- **BG-04 (Accessibility):** Ensure stable experience in low-bandwidth regions.

## 3. Functional Requirements
The system will include the following modules:

### 3.1 Onboarding & Personalization
- **FR-01:** Ask users for subjects of interest (Math, Physics, IT) and current level (beginner, intermediate, advanced) during signup.
- **FR-02 (Diagnostic Test):** Offer a 10–15 question diagnostic test to assess actual knowledge.
- **FR-03 (Auto Study Plan):** Generate a daily/weekly study plan from onboarding data.
- **FR-04 (Smart Reschedule):** If a user is inactive for 3 days, automatically reschedule missed topics across upcoming days.

### 3.2 Video Learning Module
- **FR-05:** Videos must be 5–10 minutes (micro-learning).
- **FR-06 (Adaptive Bitrate):** Player detects user bandwidth and selects quality from 144p–1080p; switch to audio-only on very slow connections.
- **FR-07:** Support pause, 10s rewind, and playback speeds (1.25x, 1.5x, 2x).

### 3.3 Assessment & Testing
- **FR-08:** After each video, show a 3–5 question mini-quiz.
- **FR-09:** Provide a unit test at the end of each topic.
- **FR-10 (State Preservation):** If the app closes or network drops during a test, persist the last answers and resume from the same state.
- **FR-11:** On incorrect answers, show correct answer and a brief explanation.

### 3.4 Gamification & Motivation
- **FR-12 (XP & Levels):** Award XP for videos watched and correct answers; users level up.
- **FR-13 (Streak):** Show streak for consecutive study days.
- **FR-14 (Streak Freeze):** Allow users to spend points to freeze a streak for one missed day.
- **FR-15 (Badges):** Grant badges for achievements (e.g., 7-day streak, subject mastery).

### 3.5 Progress & Dashboard
- **FR-16:** Home shows "Today's plan", overall course progress (%) and current streak.
- **FR-17:** Provide analytics for user strengths and weaknesses.

## 4. Non-Functional Requirements

### 4.1 Performance
- **NFR-01:** App/web pages load within 2s on 4G.
- **NFR-02:** Video startup buffering ≤ 3s.

### 4.2 Scalability
- **NFR-03:** Support 10,000 concurrent active users.

### 4.3 Usability
- **NFR-04:** Mobile-first UI/UX.
- **NFR-05:** Simple, vibrant interface suitable for school students (max 3 clicks to core actions).

### 4.4 Security
- **NFR-06:** Store user data (name, email, progress) encrypted and GDPR-compliant.
- **NFR-07:** Session security via JWT.

## 5. User Roles
- **Student:** Enroll in courses, watch videos, take tests, view achievements, edit profile.
- **Admin:** Block/unblock users, upload content, view analytics, change system settings.
- **Content Manager:** Upload videos, tests and text; create study-plan templates.

## 6. Assumptions & Constraints
### Assumptions
- Users have at least Android 8.0 or iOS 13.
- Content team prepares all video and test materials before launch.
- Users can sign up using phone number or Google account.

### Constraints
- Offline mode is not fully supported in MVP (only cached tests work; videos require network).
- MVP launch target: 3 months.
- Initial language: Uzbek.

## 7. Acceptance Criteria
The requirements are considered met if:
- A user can select subjects and view a personalized study plan.
- Video plays reliably on low bandwidth (or switches to audio-only).
- If the app closes during a test, returning resumes the test from the saved state.
- A user who studies 3 consecutive days sees "Streak: 3".
- Returning users see "Welcome back! Let's adjust your plan" and an updated schedule.

---
## Next steps
- Create `PRD_en.md` (this file).
- Scaffold a minimal backend and demo endpoints for onboarding, diagnostic, study-plan and quiz state persistence.
