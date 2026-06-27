# API Documentation

## Base URL
`http://localhost:5000/api`

## Endpoints

### Trades

#### POST /trades
Create a new trade
```json
{
  "date": "2024-01-15",
  "time": "10:30",
  "instrument": "MNQ",
  "direction": "Long",
  "contracts": 1,
  "entryPrice": 16500,
  "exitPrice": 16520,
  "stopLoss": 16480,
  "strategy": "Liquidity Sweep"
}
```

#### GET /trades
Retrieve all trades

#### GET /trades/:id
Retrieve specific trade

#### PUT /trades/:id
Update trade

#### DELETE /trades/:id
Delete trade

### Evaluations

#### POST /evaluations
Start new evaluation

#### GET /evaluations/:id
Get evaluation status

#### GET /evaluations
Get all evaluations

### Analytics

#### GET /analytics/stats
Get overall trading statistics

#### GET /analytics/strategy-performance
Get performance breakdown by strategy

### AI Coach

#### POST /ai-coach/report
Generate AI coaching report
```json
{
  "period": "daily"
}
```

## Response Format

All responses follow this format:
```json
{
  "data": {},
  "error": null,
  "timestamp": "2024-01-15T10:30:00Z"
}
```

## Error Codes
- 400: Bad Request
- 404: Not Found
- 500: Server Error
