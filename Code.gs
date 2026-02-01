/* 
 * AUTOMATED ATTENDANCE SYSTEM - BACKEND
 * Copyright 2026 Members Church of God International
 */

// CONFIGURATION - Update this ID with your Google Sheet ID
const SHEET_ID = 'YOUR_GOOGLE_SHEET_ID_HERE'; 
const OFFICE_EMAIL_ALIAS = ''; // Leave empty to use default, or put 'office@cogisd.org' if configured as alias

function doGet() {
  return HtmlService.createTemplateFromFile('index')
      .evaluate()
      .setTitle('Attendance Automator')
      .setXFrameOptionsMode(HtmlService.XFrameOptionsMode.ALLOWALL);
}

function processFile(fileData, meetingType, meetingDate) {
  try {
    const ss = SpreadsheetApp.openById(SHEET_ID);
    const masterSheet = ss.getSheetByName('MasterList');
    const logSheet = ss.getSheetByName('AttendanceLog');
    
    if (!masterSheet || !logSheet) {
      throw new Error('Missing tabs! Please ensure "MasterList" and "AttendanceLog" tabs exist.');
    }

    // 1. Get Master List Data (Assuming Row 1 is Header)
    // COLUMNS: A=Name, B=Email, C=CC_Email, D=Group
    const masterData = masterSheet.getRange(2, 1, masterSheet.getLastRow() - 1, 4).getValues();
    
    // 2. Parse Zoom CSV Data
    const csvString = Utilities.newBlob(Utilities.base64Decode(fileData.data), fileData.mimeType).getDataAsString();
    const csvRows = Utilities.parseCsv(csvString);
    
    // Extract Unique Attendees from CSV (Assuming Name is in Col 1 or found via header)
    // Zoom CSV structure varies, but usually "Name (Original Name)" is Column 1 (index 0)
    // or look for "User Email" if Registration is On.
    // For now, we strictly match NAME based on user requirement.
    
    let attendeeNames = new Set();
    
    // Simple logic: Find the 'Name' column or default to First Column
    let nameColIndex = 0; 
    
    // Loop through CSV to harvest names
    for (let i = 1; i < csvRows.length; i++) { // Skip header
      let name = csvRows[i][nameColIndex];
      if (name) {
        attendeeNames.add(name.trim().toLowerCase());
      }
    }

    // 3. Compare Master List vs Attendees
    let absentees = [];
    let presentCount = 0;
    let timeStamp = new Date();

    masterData.forEach(row => {
      let masterName = row[0]; // Col A
      let masterEmail = row[1]; // Col B
      let ccEmail = row[2]; // Col C
      let group = row[3]; // Col D
      
      if (!masterName) return; // Skip empty rows

      // Check if this person belongs to the selected Meeting Group
      if (meetingType.toLowerCase().includes(group.toLowerCase()) || group === 'All') {
        let isPresent = attendeeNames.has(masterName.trim().toLowerCase());
        
        let status = isPresent ? 'Present' : 'Absent';
        
        // Log to Database
        logSheet.appendRow([timeStamp, meetingDate, meetingType, masterName, status]);
        
        if (isPresent) {
          presentCount++;
        } else {
          absentees.push({
            name: masterName,
            email: masterEmail,
            cc: ccEmail,
            date: meetingDate,
            meeting: meetingType
          });
        }
      }
    });

    return {
      success: true,
      summary: {
        total: masterData.length,
        present: presentCount,
        absent: absentees.length,
        absenteesList: absentees // Return this list to frontend for review
      }
    };

  } catch (e) {
    return { success: false, error: e.toString() };
  }
}

function sendMemosBatch(recipients) {
  // recipients = Array of objects {name, email, cc, date, meeting}
  let senderEmail = Session.getActiveUser().getEmail();
  
  if (OFFICE_EMAIL_ALIAS) {
    senderEmail = OFFICE_EMAIL_ALIAS;
  }

  // Load HTML Template
  // Note: We need to store the HTML template as a string in the script or usage a workaround since we can't read local files here.
  // Ideally, create an 'email_template.html' in Apps Script.
  const htmlTemplate = HtmlService.createHtmlOutputFromFile('email_template').getContent();

  let sentCount = 0;

  recipients.forEach(person => {
    if (person.email) {
      let body = htmlTemplate
        .replace('{{Name}}', person.name)
        .replace('{{Date}}', person.date)
        .replace('{{MeetingName}}', person.meeting);

      let options = {
        htmlBody: body,
        name: 'WCU Attendance Bot' // Sender Display Name
      };

      if (person.cc) {
        options.cc = person.cc;
      }
      
      // If using an alias
      if (OFFICE_EMAIL_ALIAS) {
        options.from = OFFICE_EMAIL_ALIAS;
      }

      GmailApp.sendEmail(person.email, "Attendance Notice: " + person.meeting, "Please enable HTML emails.", options);
      sentCount++;
    }
  });

  return "Successfully sent " + sentCount + " memos.";
}
