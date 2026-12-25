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
  "3DStudio",
  "WorldBoxMapLab",
];

// 記錄目前的顯示順序。未列入的新增編號會由大到小顯示在前方。
const displayOrder = [4, 18, 19, 17, 16, 13, 15, 14, 12, 11, 10, 9, 8, 7, 6, 5, 3, 2, 1];
