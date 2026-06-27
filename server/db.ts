import sqlite3 from 'sqlite3';
import path from 'path';

const DB_PATH = path.join(process.cwd(), 'data', 'trading-journal.db');

export const db = new sqlite3.Database(DB_PATH);

export const initializeDatabase = () => {
  db.serialize(() => {
    // Trades table
    db.run(`
      CREATE TABLE IF NOT EXISTS trades (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        timezone TEXT,
        tradingDayNumber INTEGER,
        instrument TEXT NOT NULL,
        direction TEXT NOT NULL,
        contracts INTEGER NOT NULL,
        entryPrice REAL NOT NULL,
        exitPrice REAL NOT NULL,
        stopLoss REAL,
        takeProfit REAL,
        commission REAL,
        fees REAL,
        slippage REAL,
        netPnL REAL,
        grossPnL REAL,
        pnLPercent REAL,
        pnLInR REAL,
        riskAmount REAL,
        rewardAmount REAL,
        riskRewardRatio REAL,
        entryTimeframe TEXT,
        executionTimeframe TEXT,
        confirmationTimeframe TEXT,
        strategy TEXT,
        confidence INTEGER,
        stressLevel INTEGER,
        patience INTEGER,
        discipline INTEGER,
        fear INTEGER,
        greed INTEGER,
        fomo INTEGER,
        revengeTrading BOOLEAN,
        overconfidence INTEGER,
        mentalFatigue INTEGER,
        emotionBefore TEXT,
        emotionAfter TEXT,
        notes TEXT,
        screenshots TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Evaluations table
    db.run(`
      CREATE TABLE IF NOT EXISTS evaluations (
        id TEXT PRIMARY KEY,
        mode TEXT NOT NULL,
        startDate TIMESTAMP,
        status TEXT NOT NULL,
        startingBalance REAL NOT NULL,
        currentBalance REAL NOT NULL,
        highestBalance REAL,
        trailingDrawdown REAL,
        remainingDrawdown REAL,
        profitTarget REAL,
        profitTargetProgress REAL,
        minTradingDaysRequired INTEGER,
        tradingDaysCompleted INTEGER,
        maxContractsAllowed INTEGER,
        maxContractsUsed INTEGER,
        consistencyPercent REAL,
        violations TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Daily Checklist table
    db.run(`
      CREATE TABLE IF NOT EXISTS dailyChecklist (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL UNIQUE,
        economicCalendarChecked BOOLEAN,
        majorNewsChecked BOOLEAN,
        marketStructureAnalyzed BOOLEAN,
        higherTimeframeBias TEXT,
        liquidityLevelsMarked BOOLEAN,
        riskDetermined BOOLEAN,
        maxDailyLossSet REAL,
        maxTradesSet INTEGER,
        emotionCheckCompleted BOOLEAN,
        hydrated BOOLEAN,
        focused BOOLEAN,
        completedAt TIMESTAMP,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Psychology Tracking table
    db.run(`
      CREATE TABLE IF NOT EXISTS psychologyTracking (
        id TEXT PRIMARY KEY,
        tradeId TEXT NOT NULL,
        sleepQuality INTEGER,
        mood TEXT,
        energy INTEGER,
        distractions INTEGER,
        ruleAdherence INTEGER,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        FOREIGN KEY (tradeId) REFERENCES trades(id)
      )
    `);

    // Goals table
    db.run(`
      CREATE TABLE IF NOT EXISTS goals (
        id TEXT PRIMARY KEY,
        title TEXT NOT NULL,
        description TEXT,
        type TEXT NOT NULL,
        targetValue REAL,
        currentValue REAL,
        metric TEXT,
        durationDays INTEGER,
        startDate TIMESTAMP,
        completedAt TIMESTAMP,
        progress REAL,
        status TEXT NOT NULL,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    // Journal Notes table
    db.run(`
      CREATE TABLE IF NOT EXISTS journalNotes (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL,
        title TEXT,
        content TEXT NOT NULL,
        tags TEXT,
        createdAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updatedAt TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `);

    console.log('✅ Database initialized');
  });
};

export const runAsync = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.run(sql, params, function(err) {
      if (err) reject(err);
      else resolve(this);
    });
  });
};

export const getAsync = (sql: string, params: any[] = []): Promise<any> => {
  return new Promise((resolve, reject) => {
    db.get(sql, params, (err, row) => {
      if (err) reject(err);
      else resolve(row);
    });
  });
};

export const allAsync = (sql: string, params: any[] = []): Promise<any[]> => {
  return new Promise((resolve, reject) => {
    db.all(sql, params, (err, rows) => {
      if (err) reject(err);
      else resolve(rows || []);
    });
  });
};
