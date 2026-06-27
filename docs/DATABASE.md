# Database Schema

## Tables

### trades
- id (TEXT, PRIMARY KEY)
- date (TEXT)
- time (TEXT)
- timezone (TEXT)
- instrument (TEXT)
- direction (TEXT)
- contracts (INTEGER)
- entryPrice (REAL)
- exitPrice (REAL)
- stopLoss (REAL)
- takeProfit (REAL)
- netPnL (REAL)
- strategy (TEXT)
- confidence (INTEGER)
- stressLevel (INTEGER)
- emotionBefore (TEXT)
- emotionAfter (TEXT)
- notes (TEXT)
- createdAt (TIMESTAMP)
- updatedAt (TIMESTAMP)

### evaluations
- id (TEXT, PRIMARY KEY)
- mode (TEXT)
- status (TEXT)
- startingBalance (REAL)
- currentBalance (REAL)
- profitTarget (REAL)
- violations (TEXT)
- createdAt (TIMESTAMP)

### dailyChecklist
- id (TEXT, PRIMARY KEY)
- date (TEXT)
- economicCalendarChecked (BOOLEAN)
- marketStructureAnalyzed (BOOLEAN)
- emotionCheckCompleted (BOOLEAN)
- completedAt (TIMESTAMP)

### goals
- id (TEXT, PRIMARY KEY)
- title (TEXT)
- targetValue (REAL)
- currentValue (REAL)
- status (TEXT)
- createdAt (TIMESTAMP)

### journalNotes
- id (TEXT, PRIMARY KEY)
- date (TEXT)
- title (TEXT)
- content (TEXT)
- tags (TEXT)
- createdAt (TIMESTAMP)
