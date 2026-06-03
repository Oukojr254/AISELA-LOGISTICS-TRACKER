# 🚢 Aisela Container Tracker

**Built by Shawn Eddy Ouko for Aisela Logistics Ltd, Nairobi, Kenya**

An automated container lifecycle and billing tracking system built using Google Forms, Google Sheets, and Google Apps Script — with zero manual data entry.

---

## 📋 What This System Does

Aisela Logistics manages a yard of up to 20 shipping containers at any given time. Each container goes through a lifecycle of events — arriving, being purchased, undergoing fabrication, going into storage, and eventually leaving the yard.

Before this system, the yard manager had to:
- Walk the yard manually every day
- Write updates in a notebook
- Manually transfer data to Google Sheets
- Manually calculate daily charges per container
- Risk missing days and causing billing disputes

**This system replaces all of that with a single Google Form submission.**

---

## ⚡ How It Works

```
Yard Manager fills Google Form
            ↓
Google Apps Script triggers instantly
            ↓
Reads the UPDATE TYPE field
            ↓
Routes data to correct column in REGISTRY
            ↓
BILLING tab recalculates automatically
            ↓
MD opens BILLING — all numbers are ready
```

---

## 🗂️ System Architecture

### Google Sheet — 2 Tabs

**REGISTRY Tab**

The master record of every container in the yard.

| Column | Field | Description |
|--------|-------|-------------|
| A | CONTAINER NO | Unique container reference e.g. SUDU 6838411 |
| B | SIZE | 20FT or 40FT |
| C | CLIENT | Name of the client who owns the container |
| D | DATE ARRIVED | Date container entered the yard |
| E | DATE PURCHASED | Date client purchased the container |
| F | FABRICATION START | Date fabrication work began |
| G | FABRICATION END | Date fabrication work was completed |
| H | STORAGE START | Date storage charges began |
| I | DATE LEFT | Date container left the yard |
| J | NOTES | Any additional notes |

**BILLING Tab**

Auto-calculated billing summary for every container. No manual entry needed.

| Column | Field | Description |
|--------|-------|-------------|
| A | CONTAINER NO | Pulled from REGISTRY automatically |
| B | CLIENT | Pulled from REGISTRY automatically |
| C | FABRICATION DAYS | Auto-calculated from F and G columns |
| D | STORAGE DAYS | Auto-calculated from H and I columns |
| E | FABRICATION AMOUNT | Fabrication days × KSh 1,000 |
| F | STORAGE AMOUNT | Storage days × client rate |
| G | GRAND TOTAL | Total amount owed |

---

## 📝 Google Form — 6 Fields

| Field | Type | Purpose |
|-------|------|---------|
| UPDATE TYPE | Multiple choice | Tells the script what to do |
| CONTAINER NUMBER | Short answer | Which container is being updated |
| SIZE | Multiple choice | 20FT or 40FT |
| CLIENT NAME | Short answer | Name of the client |
| DATE | Date | Date of the event |
| NOTES | Paragraph | Any additional information |

### UPDATE TYPE Options

| Option | What It Does |
|--------|-------------|
| NEW ARRIVAL | Adds a new row to REGISTRY |
| PURCHASE RECORDED | Fills Date Purchased column |
| FABRICATION STARTED | Fills Fabrication Start column |
| FABRICATION ENDED | Fills Fabrication End column |
| STORAGE STARTED | Fills Storage Start column |
| CONTAINER LEFT | Fills Date Left column |

---

## 💰 Billing Logic

### Fabrication Rate
- **All clients:** KSh 1,000 per day
- Counted from Fabrication Start to Fabrication End
- If still ongoing, counted from start to today

### Storage Rate
- **Kimnest:** KSh 300 per day
- **All other clients:** KSh 1,000 per day
- Counted from Storage Start to Date Left
- If still in yard, counted from start to today

### Day Counting Rule
- Start day is always counted (Day 1 = the day you submit the form)
- Formula: `End Date - Start Date + 1`

### Fabrication vs Storage
- These never run simultaneously
- If container is being fabricated → no storage charge
- If fabrication is complete → storage charge begins from Storage Start date

---

## 🛠️ Tech Stack

| Tool | Role |
|------|------|
| Google Forms | Data entry interface |
| Google Apps Script | Automation engine |
| Google Sheets | Database and billing engine |

**Cost: Completely free — no paid tools required**

---

## 🚀 Setup Instructions

### Step 1 — Create Google Sheet
- Go to sheets.google.com
- Create new blank spreadsheet
- Name it: **AISELA CONTAINER TRACKER**
- Create two tabs: **REGISTRY** and **BILLING**

### Step 2 — Add REGISTRY Headers
In Row 1 of REGISTRY tab:
```
A: CONTAINER NO
B: SIZE
C: CLIENT
D: DATE ARRIVED
E: DATE PURCHASED
F: FABRICATION START
G: FABRICATION END
H: STORAGE START
I: DATE LEFT
J: NOTES
```

### Step 3 — Add BILLING Headers
In Row 1 of BILLING tab:
```
A: CONTAINER NO
B: CLIENT
C: FABRICATION DAYS
D: STORAGE DAYS
E: FABRICATION AMOUNT
F: STORAGE AMOUNT
G: GRAND TOTAL
```

### Step 4 — Add BILLING Formulas
See [BILLING_FORMULAS.md](BILLING_FORMULAS.md) for all 7 formulas.

### Step 5 — Create Google Form FROM INSIDE the Sheet
- Click **Tools** → **Create a new form**
- This links the form permanently to the sheet
- Add all 6 fields exactly as listed above

### Step 6 — Add the Apps Script
- Click **Extensions** → **Apps Script**
- Delete all existing code
- Paste the contents of [Code.gs](Code.gs)
- Press **Ctrl + S** to save

### Step 7 — Run Setup Trigger (Once Only)
- Change the function dropdown to **setupTrigger**
- Click **▶ Run**
- Authorize permissions when prompted
- Confirm: **Trigger created successfully!** in execution log

---

## 📊 Real World Example

**Container: SUDU 6838411 — Client: Kimnest**

| Event | Date | Form Submission |
|-------|------|----------------|
| Arrived at yard | 01/05/2026 | NEW ARRIVAL |
| Client purchased | 03/05/2026 | PURCHASE RECORDED |
| Fabrication began | 03/05/2026 | FABRICATION STARTED |
| Fabrication done | 08/05/2026 | FABRICATION ENDED |
| Storage started | 08/05/2026 | STORAGE STARTED |
| Container left | 20/05/2026 | CONTAINER LEFT |

**BILLING calculates automatically:**
```
Fabrication Days  → 6 days × KSh 1,000 = KSh 6,000
Storage Days      → 13 days × KSh 300  = KSh 3,900
Grand Total       → KSh 9,900
```

---

## 👤 About

Built by **Shawn Eddy Ouko**
Social Media, Operations & AI Automation — Aisela Logistics Ltd, Nairobi, Kenya

Part of an ongoing initiative to digitise and automate logistics operations for Kenyan SMEs using free, accessible tools.

---

## 📄 License

MIT License — Free to use and adapt.
