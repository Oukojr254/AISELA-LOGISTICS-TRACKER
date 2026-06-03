# BILLING Tab Formulas

Paste each formula into the corresponding cell in the BILLING tab.

## Cell A2 — Container No
```
=ARRAYFORMULA(IFERROR(IF(REGISTRY!A2:A="","",REGISTRY!A2:A),""))
```

## Cell B2 — Client
```
=ARRAYFORMULA(IFERROR(IF(REGISTRY!A2:A="","",REGISTRY!C2:C),""))
```

## Cell C2 — Fabrication Days
```
=ARRAYFORMULA(IFERROR(IF(REGISTRY!A2:A="","",IF(REGISTRY!F2:F="",0,IF(REGISTRY!G2:G="",TODAY()-REGISTRY!F2:F+1,REGISTRY!G2:G-REGISTRY!F2:F+1))),""))
```

## Cell D2 — Storage Days
```
=ARRAYFORMULA(IFERROR(IF(REGISTRY!A2:A="","",IF(REGISTRY!H2:H="",0,IF(REGISTRY!I2:I="",TODAY()-REGISTRY!H2:H+1,REGISTRY!I2:I-REGISTRY!H2:H+1))),""))
```

## Cell E2 — Fabrication Amount (KSh)
```
=ARRAYFORMULA(IFERROR(IF(A2:A="","",C2:C*1000),""))
```

## Cell F2 — Storage Amount (KSh)
```
=ARRAYFORMULA(IFERROR(IF(A2:A="","",IF(UPPER(B2:B)="KIMNEST",D2:D*300,D2:D*1000)),""))
```

## Cell G2 — Grand Total (KSh)
```
=ARRAYFORMULA(IFERROR(IF(A2:A="","",E2:E+F2:F),""))
```

## Billing Rules
- Fabrication rate: KSh 1,000/day for ALL clients
- Storage rate: KSh 300/day for Kimnest, KSh 1,000/day for all others
- Day counting starts from and includes the start date
- Billing stops automatically when container leaves
