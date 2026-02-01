# Automated Attendance System Checklist

## Phase 1: Design & Planning
- [x] Design "Sosyal" HTML Email Template
    - [x] Add "Brief Explanation" request
    - [x] Update Footer with correct organization name
- [x] Establish Standard Database Structure (Since user didn't provide headers)
- [x] Finalize Implementation Plan

## Phase 2: Development (Google Apps Script)
- [x] Create `Code.gs` for backend logic
    - [x] Implement `doGet` for Web App
    - [x] Implement `processFile` for CSV parsing
    - [x] Implement `sendMemos` with Gmail Alias support
- [x] Create `index.html` for the Upload UI
- [/] Setup Google Sheet Database Tabs (`MasterList`, `AttendanceLog`)

## Phase 3: Dashboard & Analytics
- [ ] Connect Google Sheet to Looker Studio
- [ ] Create simple charts (Absence Trends)

## Phase 4: Verification
- [ ] Manual Test with Dummy Data
- [ ] Verify Email Formatting in Outlook/Gmail
