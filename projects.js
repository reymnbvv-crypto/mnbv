// 每一列保留一個永久編號。新增時放在最後，移除時將名稱改成 null。
const projects = [
  "car",
  "val",
  "war",
  "videos",
  "Great",
  "engine",
  "everest1",
  "everest2",
  "magic",
  "gana",
  "gemini-hole",
  "mnbv",
  "railpainter",
  "poker",
  "trackpainter",
  "strikesim",
  "wargame",
];

// 以永久編號指定加入當時的顯示位置，之後新增的項目仍排在前面。
const initialDisplayPositions = { 14: 2, 15: 2 };
