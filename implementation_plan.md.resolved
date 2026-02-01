# Implementation Plan - Automated Attendance System (Google Workspace Edition)

**Goal:** Automate attendance tracking and absent memo sending using Zoom CSV reports and Google Workspace tools.
**Aesthetic:** "Sosyal," Professional HTML Emails, Modern Web Interface (Material Design).
**Constraints:** Free, Web-based, No manual code running (User Interface driven), Manual renaming in Zoom (Name Matching).

## User Review Required
> [!IMPORTANT]
> **Name Matching Protocol**: Since we are relying on manual renaming by an assigned officer, the system will use string matching. Typos by the officer (e.g., "Juan Dela Cruz" vs "Juan De La Cruz") will result in a "False Absent". We will mitigate this by adding a "Review Stage" in the Web App before sending.

> [!WARNING]
> **Email Quotas**: Google Workspace accounts have high daily sending limits (2,000/day usually), but please confirm your specific account limits. This approach should be well within limits for typical church meetings.

## Architecture
- **Database**: Google Sheet with two main tabs:
    - `MasterList`: [Name, Email, Group/category]
    - `AttendanceLog`: [Date, Name, Status, MeetingType]
- **App**: Google Apps Script Web App
    - `Code.gs`: Server-side logic to process CSV and send emails.
    - `index.html`: The UI where you upload the file and view the summary.
- **Dashboard**: Looker Studio connected to `AttendanceLog` tab.

## Proposed Changes / Creation Steps

### 1. Database Setup (Google Sheets)
You will need to create a new Google Sheet. I will provide the column headers.
- **Tabs**: `MasterList`, `AttendanceLog`, `Config` (for email templates/subjects).

### 2. The Web App (Google Apps Script)
We will create a script bound to the Google Sheet or standalone.

#### [NEW] Code.gs
- `doGet()`: Serves the HTML page.
- `processFile(data)`: Parses the uploaded Zoom CSV.
- `getAttendanceStatus()`: Compares Zoom names vs MasterList names.
- `sendMemos(absentList)`: Sends the HTML emails using `GmailApp.sendEmail` with `from` alias option.

#### [NEW] index.html
- A weirdly satisfying, "sosyal" upload interface.
- "Drag and Drop" zone for CSV.
- A Data Table preview showing: *Name | Status (Present/Absent)*.
- A big "SEND MEMOS" button that only activates after review.

#### [NEW] email-template.html
- A separate HTML file for the email body.
- Uses inline CSS for maximum compatibility.
- Placeholders for `{{Name}}` and `{{Date}}`.

### 3. Dashboard (Looker Studio)
- *Note:* I cannot "code" the Looker Studio setup since it's a GUI tool. I will provide a **Workflow/Guide** on how to connect your Sheet to Looker Studio to create the charts.

## Verification Plan

### Manual Verification
1.  **Mock Data Test**:
    - Create a dummy Master List with my email and your email.
    - Create a dummy Zoom CSV where you are Present and I am Absent.
    - Upload to the Web App.
    - Verify: You are marked Present, I am marked Absent.
    - Click Send.
    - Verify: I receive the "Sosyal" absent memo.
2.  **Alias Test**:
    - Verify the email comes from the office alias, not the main account (if configured).
