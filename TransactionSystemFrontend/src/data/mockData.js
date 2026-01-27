const mockData = [
  {
    merchant_id: "M001",
    movino_order_id: "ORD1001",
    transaction_datetime: "2026-01-20 10:30",
    transaction_amount: 1200,
    movino_status: "FAILED",
    bank_status: "PENDING",
    screenshot_path: "/screenshots/txn1.png",
  },
  {
    merchant_id: "M002",
    movino_order_id: "ORD1002",
    transaction_datetime: "2026-01-21 14:10",
    transaction_amount: 2200,
    movino_status: "PENDING",
    bank_status: "PENDING",
    screenshot_path: "/screenshots/txn2.png",
  },
  {
    merchant_id: "M003",
    movino_order_id: "ORD1003",
    transaction_datetime: "2026-01-22 09:45",
    transaction_amount: 800,
    movino_status: "FAILED",
    bank_status: "PENDING",
    screenshot_path: "/screenshots/txn3.png",
  },
  {
    merchant_id: "M004",
    movino_order_id: "ORD1004",
    transaction_datetime: "2026-01-22 11:20",
    transaction_amount: 1500,
    movino_status: "EXPIRED",
    bank_status: "PENDING",
    screenshot_path: "/screenshots/txn4.png",
  },
  {
    merchant_id: "M005",
    movino_order_id: "ORD1005",
    transaction_datetime: "2026-01-23 16:05",
    transaction_amount: 3100,
    movino_status: "FAILED",
    bank_status: "PENDING",
    screenshot_path: "/screenshots/txn5.png",
  },
];

export default mockData;