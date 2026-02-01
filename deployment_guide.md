# 🚀 Installation Guide: "Attendance Automator"

Dahil sa security restrictions, hindi ko pwedeng buksan directly ang Google Sheet mo. (Privacy first!).
**Mas madali ito:** I-aadjust natin ang Google Sheet mo para mag-fit sa system.

### Step 1: Prepare your Google Sheet
Buksan mo ang existing file mo at siguraduhing **ganito ang pagkakasunod-sunod ng Columns**. I-drag and drop mo lang kung kailangan.

**Tab Name:** `MasterList` (Rename mo kung iba)
- **Column A:** Full Name (Dapat match sa Zoom name)
- **Column B:** Email Address
- **Column C:** CC Email (Pwede blank, o lagyan mo ng email ng office)
- **Column D:** Group (e.g., "Saturday Finance", "Monday Servants", or "All")

**Tab Name:** `AttendanceLog` (Gumawa ng bagong Tab na ganito ang pangalan)
- Leave it blank. Dito magsusulat ang robot.

---

### Step 2: Open the "Engine"
1. Sa Google Sheet mo, click **Extensions** (sa menu sa taas).
2. Click **Apps Script**.
3. May magbubukas na bagong tab na puti ang background.

### Step 3: Copy the Codes
Buburahin mo ang laman ng files doon at papalitan nitong mga gawa ko.

**File 1: `Code.gs`**
1. Click `Code.gs` sa kaliwa.
2. Burahin lahat ng laman.
3. **COPY & PASTE** ang code na ito:
   *(Note: I will provide the Code block in the chat or you can open the file `Code.gs` I sent earlier)*

**File 2: `index.html`**
1. Click **+ (Plus Sign)** sa tabi ng "Files" -> Select **HTML**.
2. Name it standard: `index`
3. Burahin ang laman.
4. **COPY & PASTE** ang code mula sa `index.html` file.

**File 3: `email_template.html`**
1. Click **+ (Plus Sign)** -> Select **HTML**.
2. Name it: `email_template`
3. Burahin ang laman.
4. **COPY & PASTE** ang code mula sa `email_template.html` file.

---

### Step 4: Deploy (Paandarin na!)
1. Click **Deploy** button (blue button sa taas kanan).
2. Select **New deployment**.
3. Sa "Select type", piliin ang **Web app**.
4. **Description:** "Attendance App v1"
5. **Execute as:** `Me` (Important!)
6. **Who has access:** `Only myself` (Para ikaw lang makabukas) or `Anyone within [Organization]` kung gusto mo ipagamit sa iba.
7. Click **Deploy**.
8. **Copy** the "Web App URL".

'Yan na ang link ng **Attendance Dashboard** mo! 
Pwede mo na i-bookmark. ✨
