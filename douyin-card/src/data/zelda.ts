export interface ZeldaFrame { url: string; plate: string; lightText: boolean }
export interface ZeldaGame { id: string; title: string; en: string; year: number; platform: string; sales: string; intro: string; color: string; frame: string; sketch: boolean; cover: string }
export interface ZeldaChar { id: string; name: string; en: string; desc: string; game: string; img: string }

export const FRAMES: Record<string, ZeldaFrame> = {
 "oot": {
  "url": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/7e4ba90c8c0c.webp",
  "plate": "#7a1218",
  "lightText": true
 },
 "mm": {
  "url": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/facda0353dff.webp",
  "plate": "#3a1760",
  "lightText": true
 },
 "ph": {
  "url": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/686fda8c16da.webp",
  "plate": "#e6c88a",
  "lightText": false
 },
 "eow": {
  "url": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/ff02a244cc51.webp",
  "plate": "#f5efe0",
  "lightText": false
 }
};

export const GAMES: ZeldaGame[] = [
 {
  "id": "tloz",
  "title": "塞尔达传说",
  "en": "The Legend of Zelda",
  "year": 1986,
  "platform": "FC 磁碟机",
  "sales": "约 651 万",
  "intro": "系列开山之作。开放的地上世界与九座地下迷宫，奠定了探索、解谜、收集道具的基本玩法。",
  "color": "#b8862b",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/7a3753fe4f48.jpg"
 },
 {
  "id": "aol",
  "title": "林克的冒险",
  "en": "Zelda II: The Adventure of Link",
  "year": 1987,
  "platform": "FC 磁碟机",
  "sales": "约 438 万",
  "intro": "系列里唯一的横版动作角色扮演，加入了经验值、等级和魔法，难度以硬核著称。",
  "color": "#9c4a2f",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/e249ae815d5d.jpg"
 },
 {
  "id": "alttp",
  "title": "众神的三角力量",
  "en": "A Link to the Past",
  "year": 1991,
  "platform": "超级任天堂",
  "sales": "约 461 万",
  "intro": "光明世界与黑暗世界来回切换，确立了大师之剑、迷宫结构和道具体系等系列传统。",
  "color": "#2f6f4f",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/6e80fd99a6ae.jpg"
 },
 {
  "id": "la",
  "title": "织梦岛",
  "en": "Link's Awakening",
  "year": 1993,
  "platform": "Game Boy",
  "sales": "约 383 万（2019 年 Switch 重制版另售约 663 万）",
  "intro": "系列首部掌机作。林克漂流到神秘的可霍林特岛，为唤醒风之鱼而冒险，故事如梦一般。",
  "color": "#3f8fa8",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/5c3145b68208.jpg"
 },
 {
  "id": "oot",
  "title": "时之笛",
  "en": "Ocarina of Time",
  "year": 1998,
  "platform": "任天堂 64",
  "sales": "约 760 万（3DS 重制版另售约 644 万）",
  "intro": "系列首部 3D 作品。Z 键锁定、在少年与成年两个时代之间穿梭，常被评为史上最佳游戏之一。",
  "color": "#2b8a5e",
  "frame": "oot",
  "sketch": false,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/cbca85883c8e.jpg"
 },
 {
  "id": "mm",
  "title": "姆吉拉的假面",
  "en": "Majora's Mask",
  "year": 2000,
  "platform": "任天堂 64",
  "sales": "约 336 万（3DS 重制版另售约 346 万）",
  "intro": "月亮将在三天后坠落。林克靠时之歌不断重来这三天，戴上各种面具变身，帮助小镇里的人。",
  "color": "#7b3fa0",
  "frame": "mm",
  "sketch": false,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/076ad53ec200.jpg"
 },
 {
  "id": "oracle",
  "title": "不可思议的果实 大地之章／时空之章",
  "en": "Oracle of Seasons / Ages",
  "year": 2001,
  "platform": "Game Boy Color",
  "sales": "两作合计约 399 万",
  "intro": "同时发售的两部作品，一部操纵四季，一部穿梭时空。通关后可以用密码把两部的故事连起来。",
  "color": "#c0782f",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/8253b9f4fbaa.jpg"
 },
 {
  "id": "ww",
  "title": "风之杖",
  "en": "The Wind Waker",
  "year": 2002,
  "platform": "任天堂 GameCube",
  "sales": "约 443 万",
  "intro": "卡通渲染画风，海拉鲁沉入大海，林克驾着赤狮子号航行，用指挥棒操纵风向。",
  "color": "#2f86c4",
  "frame": "oot",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/f7ecec6c0721.jpg"
 },
 {
  "id": "alttp-fs",
  "title": "众神的三角力量＆四人之剑",
  "en": "A Link to the Past & Four Swords",
  "year": 2002,
  "platform": "Game Boy Advance",
  "sales": "约 282 万",
  "intro": "移植《众神的三角力量》，并收录最多 4 人联机合作的新作《四人之剑》。",
  "color": "#4f7a3a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/7474d08b944d.jpg"
 },
 {
  "id": "fsa",
  "title": "四人之剑＋",
  "en": "Four Swords Adventures",
  "year": 2004,
  "platform": "任天堂 GameCube",
  "sales": "暂无可靠公开数据",
  "intro": "用 GBA 连接 GameCube 当手柄，四个不同颜色的林克协力闯关。",
  "color": "#a83a4a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/0668a5b77c0e.jpg"
 },
 {
  "id": "mc",
  "title": "不可思议的帽子",
  "en": "The Minish Cap",
  "year": 2004,
  "platform": "Game Boy Advance",
  "sales": "暂无可靠公开数据",
  "intro": "戴上会说话的帽子艾泽洛，林克可以变小，进入小人族的世界。",
  "color": "#4f9a3a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/d497c408e96a.jpg"
 },
 {
  "id": "tp",
  "title": "黄昏公主",
  "en": "Twilight Princess",
  "year": 2006,
  "platform": "Wii／任天堂 GameCube",
  "sales": "约 893 万",
  "intro": "写实风格的海拉鲁。林克在黄昏之地化身为狼，与神秘的小鬼米多娜同行。",
  "color": "#5a6a3a",
  "frame": "oot",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/05ebf309ebf8.jpg"
 },
 {
  "id": "ph",
  "title": "梦幻沙漏",
  "en": "Phantom Hourglass",
  "year": 2007,
  "platform": "任天堂 DS",
  "sales": "约 476 万",
  "intro": "《风之杖》续作，全程触控笔操作。林克在大海上追寻幽灵船，营救被抓走的泰特拉。",
  "color": "#1f7a9c",
  "frame": "ph",
  "sketch": false,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/16dc2a28609b.jpg"
 },
 {
  "id": "st",
  "title": "大地汽笛",
  "en": "Spirit Tracks",
  "year": 2009,
  "platform": "任天堂 DS",
  "sales": "约 296 万",
  "intro": "林克成为火车司机，与变成灵魂的塞尔达公主一起，修复镇守魔王的灵魂之塔。",
  "color": "#8a5a2a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/0020c49807fd.jpg"
 },
 {
  "id": "ss",
  "title": "御天之剑",
  "en": "Skyward Sword",
  "year": 2011,
  "platform": "Wii",
  "sales": "约 367 万（2021 年 Switch 高清版另售约 415 万）",
  "intro": "系列时间线的起点，讲述大师之剑的由来。用体感手柄挥剑，在天空之岛与大地之间往返。",
  "color": "#3a7ab8",
  "frame": "oot",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/b0458aa1df7e.jpg"
 },
 {
  "id": "albw",
  "title": "众神的三角力量 2",
  "en": "A Link Between Worlds",
  "year": 2013,
  "platform": "任天堂 3DS",
  "sales": "约 426 万",
  "intro": "《众神的三角力量》的续作。林克能变成壁画在墙上移动，道具改为租借，迷宫可以自由选择顺序。",
  "color": "#6a3a8a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/e2a9b2ce094a.jpg"
 },
 {
  "id": "tfh",
  "title": "三角力量三剑士",
  "en": "Tri Force Heroes",
  "year": 2015,
  "platform": "任天堂 3DS",
  "sales": "暂无可靠公开数据",
  "intro": "三名林克叠罗汉合作解谜，主打收集材料、制作各种能力不同的服装。",
  "color": "#c05a2a",
  "frame": "eow",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/ec34e7a7fa98.jpg"
 },
 {
  "id": "botw",
  "title": "旷野之息",
  "en": "Breath of the Wild",
  "year": 2017,
  "platform": "Nintendo Switch／Wii U",
  "sales": "约 3451 万",
  "intro": "开放世界的海拉鲁。物理与化学系统带来高度自由的冒险，能看到的地方都能去。",
  "color": "#2a7a8a",
  "frame": "oot",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/dcb0c142fffe.jpg"
 },
 {
  "id": "totk",
  "title": "王国之泪",
  "en": "Tears of the Kingdom",
  "year": 2023,
  "platform": "Nintendo Switch",
  "sales": "约 2173 万",
  "intro": "《旷野之息》续作。用究极手自由组装载具与机关，探索天空群岛和广阔的地底。",
  "color": "#3a8a5a",
  "frame": "oot",
  "sketch": true,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/ead9047216b1.jpg"
 },
 {
  "id": "eow",
  "title": "智慧的再现",
  "en": "Echoes of Wisdom",
  "year": 2024,
  "platform": "Nintendo Switch",
  "sales": "约 314 万（2024 年底）",
  "intro": "塞尔达公主首次担任主角，用三角杖复制“仿品”来解谜和战斗。",
  "color": "#cf5a86",
  "frame": "eow",
  "sketch": false,
  "cover": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/340dc34bc55d.jpg"
 }
];

export const CHARS: ZeldaChar[] = [
 {
  "id": "tloz-link",
  "name": "林克",
  "en": "Link",
  "desc": "拿着木剑闯入海拉鲁的少年勇者，要收集智慧的三角力量碎片。",
  "game": "tloz",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/839eb62be45d.webp"
 },
 {
  "id": "tloz-zelda",
  "name": "塞尔达公主",
  "en": "Princess Zelda",
  "desc": "把智慧的三角力量分成八块藏起来，自己被加侬抓走。",
  "game": "tloz",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c0abf5a658fb.webp"
 },
 {
  "id": "tloz-ganon",
  "name": "加侬",
  "en": "Ganon",
  "desc": "夺走力量的三角力量的猪头魔王，系列最早的大反派。",
  "game": "tloz",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/f46b3a98fa1f.webp"
 },
 {
  "id": "aol-link",
  "name": "林克",
  "en": "Link",
  "desc": "十六岁的林克，手背浮现纹章，踏上寻找勇气的三角力量之旅。",
  "game": "aol",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/3f0dc479f759.webp"
 },
 {
  "id": "aol-zelda",
  "name": "沉睡的塞尔达",
  "en": "Sleeping Zelda",
  "desc": "远古的塞尔达公主，中了魔法师的诅咒，在北方宫殿长眠不醒。",
  "game": "aol",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c657cb19eee9.webp"
 },
 {
  "id": "aol-dark-link",
  "name": "暗影林克",
  "en": "Dark Link",
  "desc": "大神殿最深处的最终头目，是林克自己的影子。",
  "game": "aol",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e938e6b823cc.webp"
 },
 {
  "id": "alttp-link",
  "name": "林克",
  "en": "Link",
  "desc": "被塞尔达心灵呼唤的少年，往返光明与黑暗两个世界。",
  "game": "alttp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e16c403efffe.webp"
 },
 {
  "id": "alttp-agahnim",
  "name": "阿古尼姆",
  "en": "Agahnim",
  "desc": "篡夺王国的宫廷魔法师，正把七贤者的后代送往黑暗世界。",
  "game": "alttp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/9c984dfe2991.webp"
 },
 {
  "id": "alttp-zelda",
  "name": "塞尔达公主",
  "en": "Princess Zelda",
  "desc": "被关进城堡地牢的公主，用心灵感应向林克求救。",
  "game": "alttp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/14a9448c44ee.webp"
 },
 {
  "id": "la-link",
  "name": "林克",
  "en": "Link",
  "desc": "船难后漂到可霍林特岛的林克，要收集八件乐器唤醒风之鱼。",
  "game": "la",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e5dbadb79b33.webp"
 },
 {
  "id": "la-marin",
  "name": "玛琳",
  "en": "Marin",
  "desc": "在海边救起林克的姑娘，梦想飞出这座岛，喜欢唱《风之鱼之歌》。",
  "game": "la",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/cf88c6fca731.webp"
 },
 {
  "id": "la-windfish",
  "name": "风之鱼",
  "en": "Wind Fish",
  "desc": "在山顶巨蛋里沉睡的神灵，整座岛都是它的一场梦。",
  "game": "la",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b74a8fb085d0.webp"
 },
 {
  "id": "oracle-link",
  "name": "林克",
  "en": "Link",
  "desc": "被三角力量送到异国的林克，在两部作品里分别拯救季节和时间。",
  "game": "oracle",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/99c35f53e66e.webp"
 },
 {
  "id": "oracle-din",
  "name": "迪恩",
  "en": "Din",
  "desc": "四季的巫女，也是旅行舞团的舞者，被魔将奥纳克斯掳走。",
  "game": "oracle",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/41cff0ee3456.webp"
 },
 {
  "id": "oracle-nayru",
  "name": "娜露",
  "en": "Nayru",
  "desc": "时空的巫女，歌声动人，被魔女薇蕾附身。",
  "game": "oracle",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/7e813dc550ca.webp"
 },
 {
  "id": "ww-link",
  "name": "林克",
  "en": "Toon Link",
  "desc": "住在乌岛的少年，为救妹妹艾丽尔出海，成为风之勇者。",
  "game": "ww",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/2b267653aedc.webp"
 },
 {
  "id": "ww-tetra",
  "name": "泰特拉",
  "en": "Tetra",
  "desc": "海盗船的女船长，身上藏着塞尔达公主的血脉。",
  "game": "ww",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/3ca7d52106fd.webp"
 },
 {
  "id": "ww-kor",
  "name": "赤狮子之王",
  "en": "King of Red Lions",
  "desc": "会说话的红色小船，真身是沉入海底的海拉鲁国王。",
  "game": "ww",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/1c433e5697bc.webp"
 },
 {
  "id": "alttp-fs-link",
  "name": "林克",
  "en": "Link",
  "desc": "拔出四人之剑后一分为四的林克，需要伙伴协力才能前进。",
  "game": "alttp-fs",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/f7939a7edfee.webp"
 },
 {
  "id": "alttp-fs-vaati",
  "name": "瓦提",
  "en": "Vaati",
  "desc": "被四人之剑封印的风之魔人，绑走塞尔达想重获自由。",
  "game": "alttp-fs",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/944615fb9bcd.webp"
 },
 {
  "id": "alttp-fs-zelda",
  "name": "塞尔达公主",
  "en": "Princess Zelda",
  "desc": "守护四人之剑封印的公主，被瓦提掳走。",
  "game": "alttp-fs",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/0f90befb6278.webp"
 },
 {
  "id": "fsa-links",
  "name": "四个林克",
  "en": "Four Links",
  "desc": "四色林克协力作战，可以排成队形推动巨石。",
  "game": "fsa",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/3019cf8e578f.webp"
 },
 {
  "id": "fsa-shadow-link",
  "name": "暗影林克",
  "en": "Shadow Link",
  "desc": "加侬多夫用黑暗镜子造出的林克分身，四处制造混乱。",
  "game": "fsa",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/0b26f5af0888.webp"
 },
 {
  "id": "fsa-ganondorf",
  "name": "加侬多夫",
  "en": "Ganondorf",
  "desc": "偷走三叉戟而化身为魔王的格鲁德族男子。",
  "game": "fsa",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/4713c74e47e2.webp"
 },
 {
  "id": "mc-link",
  "name": "林克",
  "en": "Link",
  "desc": "铁匠的孙子，能变得和小人族一样小。",
  "game": "mc",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/d45ff4b1bcb6.webp"
 },
 {
  "id": "mc-ezlo",
  "name": "艾泽洛",
  "en": "Ezlo",
  "desc": "被瓦提变成帽子的小人族贤者，嘴碎但见多识广。",
  "game": "mc",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c82b22c9b075.webp"
 },
 {
  "id": "mc-vaati",
  "name": "瓦提",
  "en": "Vaati",
  "desc": "原本是艾泽洛的弟子，偷走帽子后变成邪恶的风之魔法师。",
  "game": "mc",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c491583385fe.webp"
 },
 {
  "id": "tp-wolf-link",
  "name": "狼林克",
  "en": "Wolf Link",
  "desc": "进入黄昏之地后变成野狼的林克。",
  "game": "tp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/256fbc70f3c3.webp"
 },
 {
  "id": "tp-midna",
  "name": "米多娜",
  "en": "Midna",
  "desc": "骑在狼林克背上的影之一族，嘴上刻薄，其实背负着故国的命运。",
  "game": "tp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/fef0527e55d3.webp"
 },
 {
  "id": "tp-zant",
  "name": "赞特",
  "en": "Zant",
  "desc": "篡夺影之王位的男人，把黄昏带到了海拉鲁。",
  "game": "tp",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/0c51411742b7.webp"
 },
 {
  "id": "st-link",
  "name": "林克",
  "en": "Link",
  "desc": "刚当上火车司机的少年，带着塞尔达的灵魂驾车穿越大地。",
  "game": "st",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/9b8436aa498c.webp"
 },
 {
  "id": "st-zelda",
  "name": "塞尔达",
  "en": "Spirit Zelda",
  "desc": "身体被夺走后成为灵魂的公主，可以附身在幽灵盔甲上并肩作战。",
  "game": "st",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/ff183d3f42cc.webp"
 },
 {
  "id": "st-cole",
  "name": "柯尔",
  "en": "Chancellor Cole",
  "desc": "表面是大臣、实为魔族的阴谋家，想让魔王复活。",
  "game": "st",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/87e4304b10a7.webp"
 },
 {
  "id": "ss-link",
  "name": "林克",
  "en": "Link",
  "desc": "天空岛骑士学校的学生，为寻找坠落地面的塞尔达而降临大地。",
  "game": "ss",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/36e8257772de.webp"
 },
 {
  "id": "ss-zelda",
  "name": "塞尔达",
  "en": "Zelda",
  "desc": "林克的青梅竹马，女神海利亚在人间的转生。",
  "game": "ss",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/91dcd12d93ab.webp"
 },
 {
  "id": "ss-ghirahim",
  "name": "吉拉希姆",
  "en": "Ghirahim",
  "desc": "自称魔族长的剑之精灵，想用塞尔达的灵魂让主人复活。",
  "game": "ss",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/435a363da159.webp"
 },
 {
  "id": "albw-link",
  "name": "林克",
  "en": "Link",
  "desc": "住在铁匠铺的少年，能化身壁画在墙上穿行。",
  "game": "albw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/23421b5594c0.webp"
 },
 {
  "id": "albw-ravio",
  "name": "拉维欧",
  "en": "Ravio",
  "desc": "住进林克家的神秘商人，把道具租给林克。",
  "game": "albw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/23d76cac544e.webp"
 },
 {
  "id": "albw-yuga",
  "name": "尤加",
  "en": "Yuga",
  "desc": "痴迷美的魔法师，把七贤者的后代都变成了画。",
  "game": "albw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/72eb71439310.webp"
 },
 {
  "id": "tfh-link",
  "name": "林克",
  "en": "Link",
  "desc": "受邀拯救服装之国的勇者，常和伙伴叠成三层罗汉。",
  "game": "tfh",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c42f3746bf7d.webp"
 },
 {
  "id": "tfh-styla",
  "name": "斯泰尔公主",
  "en": "Princess Styla",
  "desc": "服装之国的公主，被诅咒换上一身甩不掉的紧身衣。",
  "game": "tfh",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/7c53a8a731ab.webp"
 },
 {
  "id": "tfh-lady",
  "name": "魔女蕾蒂",
  "en": "The Lady",
  "desc": "嫉妒公主时尚品味的魔女，就是她下的诅咒。",
  "game": "tfh",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e02f25168910.webp"
 },
 {
  "id": "botw-link",
  "name": "林克",
  "en": "Link",
  "desc": "沉睡百年后醒来的英杰，失去了记忆。",
  "game": "botw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/3b44f6385c36.webp"
 },
 {
  "id": "botw-zelda",
  "name": "塞尔达公主",
  "en": "Princess Zelda",
  "desc": "一百年来独自封印灾厄加侬的公主，同时是热爱研究的学者。",
  "game": "botw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/cc18b4dc0cb9.webp"
 },
 {
  "id": "botw-mipha",
  "name": "米法",
  "en": "Mipha",
  "desc": "卓拉族公主、英杰之一，擅长治愈之力，从小喜欢林克。",
  "game": "botw",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/056f393d23cb.webp"
 },
 {
  "id": "totk-link",
  "name": "林克",
  "en": "Link",
  "desc": "右手被换成劳鲁的手臂，获得了究极手等新能力。",
  "game": "totk",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b4ae164d6aac.webp"
 },
 {
  "id": "totk-zelda",
  "name": "塞尔达公主",
  "en": "Princess Zelda",
  "desc": "在地底遗迹中失踪，故事的关键与远古时代紧紧相连。",
  "game": "totk",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/4ed6886a8c6a.webp"
 },
 {
  "id": "totk-ganondorf",
  "name": "加侬多夫",
  "en": "Ganondorf",
  "desc": "被封印在海拉鲁城地底的魔王，终于苏醒。",
  "game": "totk",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/7ecad3ae27cf.webp"
 },
 {
  "id": "link-child",
  "name": "林克（小孩）",
  "en": "Young Link",
  "desc": "在科奇力森林长大的海利亚少年，带着妖精搭档踏上冒险。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/1f5a21a97dc1.webp"
 },
 {
  "id": "navi",
  "name": "娜薇",
  "en": "Navi",
  "desc": "陪伴林克的妖精搭档，在科奇力森林和他第一次相遇，一路提醒他注意周围。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/f858ecc08de5.webp"
 },
 {
  "id": "zelda-oot",
  "name": "萨尔达",
  "en": "Princess Zelda",
  "desc": "海拉鲁王国的公主，在城堡中庭与林克相遇，早早察觉到加侬多夫的野心。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/02a2149cf1fa.webp"
 },
 {
  "id": "link-adult",
  "name": "林克（成人）",
  "en": "Adult Link",
  "desc": "拔出大师之剑后沉睡七年，醒来成为时之勇者。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/43aed4838e35.webp"
 },
 {
  "id": "ganondorf",
  "name": "加侬多夫",
  "en": "Ganondorf",
  "desc": "格鲁德族的首领，觊觎三角之力，是本作的最终反派。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/6b5a32990311.webp"
 },
 {
  "id": "sheik",
  "name": "希克",
  "en": "Sheik",
  "desc": "神出鬼没的希卡族青年，弹着竖琴教林克演奏旋律。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/68a44f31f578.webp"
 },
 {
  "id": "impa-oot",
  "name": "英帕",
  "en": "Impa",
  "desc": "希卡族战士，守护萨尔达公主的乳母，后来成为暗之贤者。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b2179b5e1b2d.webp"
 },
 {
  "id": "ruto",
  "name": "露朵",
  "en": "Princess Ruto",
  "desc": "卓拉族的公主，任性又直率，后来成为水之贤者。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/d94a8a2e364b.webp"
 },
 {
  "id": "darunia",
  "name": "达鲁尼亚",
  "en": "Darunia",
  "desc": "鼓隆族的首领，被族人尊称为大哥，后来成为火之贤者。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/2ed4756b292f.webp"
 },
 {
  "id": "nabooru",
  "name": "娜波露",
  "en": "Nabooru",
  "desc": "格鲁德族的女盗贼，看不惯加侬多夫的作风，后来成为魂之贤者。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/307e03bffe3f.webp"
 },
 {
  "id": "rauru",
  "name": "劳鲁",
  "en": "Rauru",
  "desc": "光之神殿里的贤者，把光之勋章交给林克。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/a4ad053becd3.webp"
 },
 {
  "id": "kaepora",
  "name": "凯波拉·格博拉",
  "en": "Kaepora Gaebora",
  "desc": "学识渊博的猫头鹰，常在路口给林克指点方向。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/92878b6e6bcf.webp"
 },
 {
  "id": "epona",
  "name": "伊波娜",
  "en": "Epona",
  "desc": "在牧场长大的骏马，只要吹起她的歌就会奔来。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/884bf33cbe6d.webp"
 },
 {
  "id": "deku-scrub",
  "name": "德库果",
  "en": "Deku Scrub",
  "desc": "躲在草丛里吐种子的小家伙，打败后会乖乖说出情报。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/908ff54c6bcc.webp"
 },
 {
  "id": "deku-baba",
  "name": "德库巴巴",
  "en": "Deku Baba",
  "desc": "森林里张着大嘴的食人植物。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/df0e503c9c3c.webp"
 },
 {
  "id": "stalfos",
  "name": "骷髅战士",
  "en": "Stalfos",
  "desc": "持剑举盾的骷髅剑士，是神殿里难缠的敌人。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/f4e5424467a9.webp"
 },
 {
  "id": "cucco",
  "name": "咕咕鸡",
  "en": "Cucco",
  "desc": "海拉鲁随处可见的鸡。欺负它太多次，会招来一群同伴反击。",
  "game": "oot",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/34d6910a7d9f.webp"
 },
 {
  "id": "link-mm",
  "name": "林克",
  "en": "Link",
  "desc": "来到异世界泰尔米纳的林克，要在三天之内阻止月亮坠落。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/15abfaf1422b.webp"
 },
 {
  "id": "goron-link",
  "name": "鼓隆林克",
  "en": "Goron Link",
  "desc": "戴上鼓隆面具后的林克，能缩成一团高速滚动。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/6e705e7ff167.webp"
 },
 {
  "id": "zora-link",
  "name": "卓拉林克",
  "en": "Zora Link",
  "desc": "戴上卓拉面具后的林克，在水里游得飞快，还会弹吉他。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/08fd71a5b050.webp"
 },
 {
  "id": "fierce-deity",
  "name": "鬼神林克",
  "en": "Fierce Deity Link",
  "desc": "戴上鬼神面具后的终极形态，只能在首领房间里变身。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b556b5ce2d56.webp"
 },
 {
  "id": "masksalesman",
  "name": "幸福面具店",
  "en": "Happy Mask Salesman",
  "desc": "背着满满面具旅行的商人，拜托林克取回被偷走的面具。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/877714ff5105.webp"
 },
 {
  "id": "majoras-mask",
  "name": "姆吉拉的面具",
  "en": "Majora's Mask",
  "desc": "古老仪式中使用的面具，藏着邪恶的力量。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/1f347ea019ea.webp"
 },
 {
  "id": "moon",
  "name": "月亮",
  "en": "The Moon",
  "desc": "长着狰狞面孔的月亮，三天后就会砸向小镇。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b71856f0cbf3.webp"
 },
 {
  "id": "tingle",
  "name": "汀空",
  "en": "Tingle",
  "desc": "一心想成为妖精的大叔，飘在空中卖地图。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/a0bf48c9d84a.webp"
 },
 {
  "id": "anju",
  "name": "安朱",
  "en": "Anju",
  "desc": "旅馆老板的独生女，正在等待未婚夫回来。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/d7b9bc896281.webp"
 },
 {
  "id": "gorman",
  "name": "戈尔曼团长",
  "en": "Gorman",
  "desc": "巡回剧团的团长。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c5f53f08af41.webp"
 },
 {
  "id": "postman",
  "name": "邮差",
  "en": "Postman",
  "desc": "守时到极点的邮差。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/64ce5a94b89f.webp"
 },
 {
  "id": "goht",
  "name": "戈特",
  "en": "Goht",
  "desc": "雪山神殿的机械公牛首领。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/27f612c4be80.webp"
 },
 {
  "id": "gyorg",
  "name": "吉奥格",
  "en": "Gyorg",
  "desc": "海洋神殿里像巨大鱼类的首领。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/cf9e88fc5d4b.webp"
 },
 {
  "id": "twinmold",
  "name": "双子魔虫",
  "en": "Twinmold",
  "desc": "石塔神殿的双头巨虫首领。",
  "game": "mm",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/41bbd67ed8ea.webp"
 },
 {
  "id": "linebeck",
  "name": "莱恩贝克",
  "en": "Linebeck",
  "desc": "嘴上爱钱又怕事的船长，载着林克在大海上航行。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e8b238a70b54.webp"
 },
 {
  "id": "cyclok",
  "name": "赛克洛克",
  "en": "Cyclok",
  "desc": "藏在旋风里的风之神殿首领。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b903aa78bb80.webp"
 },
 {
  "id": "anouki",
  "name": "阿努奇族",
  "en": "Anouki",
  "desc": "生活在冰雪小岛上、头顶长着鹿角的族群。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b2721829babe.webp"
 },
 {
  "id": "crayk",
  "name": "克雷克",
  "en": "Crayk",
  "desc": "背着巨大外壳的勇气神殿首领。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/ea1af0560be4.webp"
 },
 {
  "id": "tetra",
  "name": "泰特拉",
  "en": "Tetra",
  "desc": "率领海盗团的少女船长，在幽灵船上遭遇了意外。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/8b6170400eff.webp"
 },
 {
  "id": "oshus",
  "name": "奥修斯",
  "en": "Oshus",
  "desc": "和妖精西艾拉一起住在小岛上的老人，会教林克用剑。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/f20b6866ded4.webp"
 },
 {
  "id": "gleeok",
  "name": "格里奥克",
  "en": "Gleeok",
  "desc": "冰与火两颗头的双头龙首领。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/a01a0e350ab3.webp"
 },
 {
  "id": "eox",
  "name": "埃奥克斯",
  "en": "Eox",
  "desc": "由石块堆成的巨大守护者首领。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/593ea3bf1946.webp"
 },
 {
  "id": "bellum",
  "name": "贝鲁姆",
  "en": "Bellum",
  "desc": "长着长长触手的魔物，本作的幕后黑手。",
  "game": "ph",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/8651b2a1cf95.webp"
 },
 {
  "id": "tri",
  "name": "托力",
  "en": "Tri",
  "desc": "来自异空间的小精灵，赠予萨尔达复制之力，一路陪伴她冒险。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/43ba883d8a1b.webp"
 },
 {
  "id": "king",
  "name": "海拉鲁国王",
  "en": "King of Hyrule",
  "desc": "萨尔达的父亲，被突然出现的裂缝吞没而失踪。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/9e78e98033c0.webp"
 },
 {
  "id": "impa-eow",
  "name": "英帕",
  "en": "Impa",
  "desc": "萨尔达的乳母和守护者，一直照顾着公主。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/ea651dd26858.webp"
 },
 {
  "id": "minister",
  "name": "左坦丽大臣",
  "en": "Minister",
  "desc": "戴着红框眼镜的海拉鲁大臣。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b8d299ddc2a0.webp"
 },
 {
  "id": "general",
  "name": "右基将军",
  "en": "General",
  "desc": "海拉鲁王国的将军，听从国王调遣。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/795e0133b72d.webp"
 },
 {
  "id": "fairy",
  "name": "大妖精",
  "en": "Great Fairy",
  "desc": "住在海利亚湖的大妖精，长着蝴蝶般的翅膀。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/eb929fe2ee51.webp"
 },
 {
  "id": "kushah",
  "name": "库夏",
  "en": "Kushah",
  "desc": "海卓拉族的族长，抱着一把竖琴。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b5631cfd8106.webp"
 },
 {
  "id": "dorado",
  "name": "多拉多",
  "en": "Dorado",
  "desc": "河卓拉族的族长，扛着巨大的喇叭。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/df8c4d51ba39.webp"
 },
 {
  "id": "dalston",
  "name": "达尔斯通",
  "en": "Dalston",
  "desc": "随身带着一块石板的鼓隆族人。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/742627ab1092.webp"
 },
 {
  "id": "tona",
  "name": "透娜",
  "en": "Tona",
  "desc": "格鲁德族的年轻战士。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/1d528c761cf7.webp"
 },
 {
  "id": "dampe",
  "name": "丹培",
  "en": "Dampé",
  "desc": "热爱发明的老爷爷。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/b1be4c559769.webp"
 },
 {
  "id": "lubeli",
  "name": "卢贝里",
  "en": "Lubeli",
  "desc": "戴着螺旋眼镜的老人家。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/76fa5193a083.webp"
 },
 {
  "id": "conde",
  "name": "孔德",
  "en": "Conde",
  "desc": "裹着厚厚羊毛、提着灯笼的小家伙。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/60b56735fafa.webp"
 },
 {
  "id": "stamp",
  "name": "纪念章侠",
  "en": "Stamp Guy",
  "desc": "热爱收集纪念章的怪人，总从意想不到的地方冒出来。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/e731779a41c1.webp"
 },
 {
  "id": "deku-merchant",
  "name": "小贩果",
  "en": "Deku Merchant",
  "desc": "摆摊做生意的德库族商人。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/c2cf03c035a2.webp"
 },
 {
  "id": "deku-eow",
  "name": "德库果",
  "en": "Deku Scrubs",
  "desc": "三五成群的德库族小家伙。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/268b92a17b4f.webp"
 },
 {
  "id": "bunjiro",
  "name": "邦吉罗",
  "en": "Bunjiro",
  "desc": "长耳朵的圆滚滚小动物。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/d30a28edd166.webp"
 },
 {
  "id": "moblin",
  "name": "莫力布林",
  "en": "Moblin",
  "desc": "闻到肉香就会凑过来的猪头怪物。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/9dc7b7988329.webp"
 },
 {
  "id": "ganon",
  "name": "加侬",
  "en": "Ganon",
  "desc": "以魔兽姿态出现的魔王，萨尔达的宿敌。",
  "game": "eow",
  "img": "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/54f4d8d8dd68.webp"
 }
];

export const SOUNDS = {"scratch":"https://lf-aihub.douyinvod.com/obj/developer/card_7721693002657336064_ext/e31f799074f9.mp3","chime":"https://lf-aihub.douyinvod.com/obj/developer/card_7721693002657336064_ext/476b983bbd61.mp3"};

export const FOIL_URL = "https://lf-aihub.douyinpic.com/obj/developer/card_7721693002657336064_ext/imagex-q75/0ff5bf6dacb5.png";

export const STORAGE_KEY = "zelda-scratch-v1";
