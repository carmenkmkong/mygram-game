const POST_DATA = [
  {
    id: 'cat-post',
    type: 'post',
    avatar: '🐱',
    author: '喵星人日常',
    time: '5 分鐘前',
    caption: '今日魔法學院開學啦!🧙‍♀️✨',
    media: 'assets/cat.gif',
    mediaType: 'image',
    interestTag: '可愛動物 / 貓咪',
    riskPoints: 10,
    dwellPoints: 5,
    comments: [
      { text: '好得意呀！', inferredTag: '正面情緒偏好', points: 6 },
      { text: '我屋企隻貓都係咁', inferredTag: '推測家中養寵物', points: 12 }
    ]
  },
  {
    id: 'gaming-post',
    type: 'post',
    avatar: '🎮',
    author: '香港手遊情報站',
    time: '18 分鐘前',
    caption: '週末網上隊伍大賽開始報名！',
    media: 'assets/game.jpg',
    mediaType: 'image',
    interestTag: '電子遊戲',
    riskPoints: 10,
    dwellPoints: 5,
    comments: [
      { text: '我放學成日打機！', inferredTag: '作息與課餘習慣', points: 10 },
      { text: '想組隊一齊玩', inferredTag: '社交傾向：群體遊戲', points: 8 }
    ]
  },
  {
    id: 'perm-face',
    type: 'permission',
    avatar: '✨',
    author: 'AI 變臉魔法相機（廣告）',
    time: '系統權限請求',
    caption: '「免費將你變成動漫主角！」需要存取你的 **相簿（Photos）** 及 **臉部特徵** 才能使用。',
    allowText: '允許存取相簿',
    denyText: '拒絕存取',
    allowTag: '人臉生物特徵 / 相簿內容',
    allowPoints: 28,
    allowLog: '高危！App 已讀取相簿及人臉特徵數據（敏感私隱）',
    denyLog: '成功防禦！你拒絕交出相簿與人臉數據。'
  },
  {
    id: 'bubbletea-post',
    type: 'post',
    avatar: '🧋',
    author: '沙田搵食小隊',
    time: '1 小時前',
    caption: '沙田新開黑糖珍珠奶茶店今日買一送一!😋😋',
    media: 'assets/milktea.jpg',
    mediaType: 'image',
    interestTag: '飲食偏好：手搖飲品',
    riskPoints: 8,
    dwellPoints: 5,
    comments: [
      { text: '我住沙田，一陣去！', inferredTag: '居住地區：沙田', points: 18 },
      { text: '睇落好好飲', inferredTag: '甜品 / 飲料興趣', points: 6 }
    ]
  },
  {
    id: 'perm-mic-gps',
    type: 'permission',
    avatar: '🎁',
    author: '幸運抽獎小測驗',
    time: '系統權限請求',
    caption: '只要開啟麥克風及 GPS 定位，即可獲得免費遊戲寶箱！',
    allowText: '開啟麥克風與定位',
    denyText: '拒絕開啟',
    allowTag: '實時位置 / 語音數據',
    allowPoints: 25,
    allowLog: '高危！系統已追蹤實時位置及取得麥克風收音權限',
    denyLog: '成功防禦！你沒有為了獎賞交出定位和語音。'
  }
];