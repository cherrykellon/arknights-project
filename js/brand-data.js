// ==========================================
// Arknights 同人站 - 皮肤图鉴页脚本
// ==========================================

var brandAllData = {
  EPOQUE: {
    brandKey: "EPOQUE", brandName: "时代",
    logoImg: "../image/Skin_brand_时代.png", bannerImg: "../时代.png",
    descText: "你的时代，你的过去，你的未来\n时代企划源自于服装设计师们的无心之举，在几个世纪中逐渐变成了设计师间约定俗成的传统。",
    skinList: [
      { name: "失焦", tag: "活动获得", img: "../image/立绘/立绘_忍冬_skin1.png", id: "skin_ep_01" },
      { name: "舒心野趣", tag: "活动获得", img: "../image/立绘/立绘_阿罗玛_skin1.png", id: "skin_ep_02" },
      { name: "轻语入梦", tag: "活动获得", img: "../image/立绘/立绘_水灯心_skin1.png", id: "skin_ep_03" },
      { name: "追悼", tag: "活动获得", img: "../image/立绘/立绘_魔王_skin1.png", id: "skin_ep_04" },
      { name: "光耀之途", tag: "赛季服饰", img: "../image/立绘/立绘_维娜·维多利亚_skin1.png", id: "skin_ep_05" },
      { name: "万顷阳光", tag: "活动获得", img: "../image/立绘/立绘_万顷_skin1.png", id: "skin_ep_06" }
    ]
  },
  TEMPEST: {
    brandKey: "TEMPEST", brandName: "0011-飙系列",
    logoImg: "Skin_brand_0011-飙系列.png", bannerImg: "../飙.jpg",
    descText: "新的一年，新的潮流\n0011子品牌\"飙\"主打新年喜庆与街头风格，再现新年的红火。",
    skinList: [
      { name: "来路", tag: "", img: "../image/立绘/立绘_明椒_skin1.png", id: "skin_tp_01" },
      { name: "无拘无束", tag: "", img: "../image/立绘/立绘_刻俄柏_skin2.png", id: "skin_tp_02" },
      { name: "街道狂花", tag: "", img: "../image/立绘/立绘_槐琥_skin1.png", id: "skin_tp_03" },
      { name: "捉风", tag: "活动获得", img: "../image/立绘/立绘_远牙_skin1.png", id: "skin_tp_04" }
    ]
  },
  YUN: {
    brandKey: "YUN", brandName: "0011-韵系列",
    logoImg: "../image/Skin_brand_0011-韵系列.png", bannerImg: "../韵.jpg",
    descText: "意韵不绝\n0011子品牌\"韵\"回顾城市往昔，重拾经典之美。",
    skinList: [
      { name: "棠云巧梦", tag: "", img: "../image/立绘/立绘_子月_skin1.png", id: "skin_yun_01" },
      { name: "伴青莲", tag: "", img: "../image/立绘/立绘_截云_skin1.png", id: "skin_yun_02" },
      { name: "步芳兰", tag: "", img: "../image/立绘/立绘_小满_skin1.png", id: "skin_yun_03" },
      { name: "抚云间", tag: "", img: "../image/立绘/立绘_白面鸮_skin2.png", id: "skin_yun_04" },
      { name: "松间月", tag: "", img: "../image/立绘/立绘_铎铃_skin1.png", id: "skin_yun_05" },
      { name: "寄遥思", tag: "", img: "../image/立绘/立绘_露托_skin1.png", id: "skin_yun_06" }
    ]
  },
  CORAL: {
    brandKey: "CORAL", brandName: "珊瑚海岸",
    logoImg: "../image/Skin_brand_珊瑚海岸.png", bannerImg: "../珊瑚海岸.jpg",
    descText: "展现真实的自我!\n珊瑚海岸是玛尔特旗下子品牌，主要面向水上运动与夏日服装领域。",
    skinList: [
      { name: "夏卉 FA062", tag: "", img: "../assets/skin/CORAL/skin_coral_01.img", id: "skin_coral_01" },
      { name: "悠然假日 HDm57", tag: "活动获得", img: "../assets/skin/CORAL/skin_coral_02.img", id: "skin_coral_02" },
      { name: "悠然假日 HD49", tag: "活动获得", img: "../assets/skin/CORAL/skin_coral_03.img", id: "skin_coral_03" }
    ]
  },
  AMBIENCE: {
    brandKey: "AMBIENCE", brandName: "音律联觉",
    logoImg: "../image/Skin_brand_音律联觉.png", bannerImg: "../skin_banner_ambience.img",
    descText: "心随律动，纵情摇摆\n每场音乐会都凝聚着举办者的心血，为乐手提供最为合适的演出服装。",
    skinList: [
      { name: "爆裂菲林", tag: "", img: "../assets/skin/AMBIENCE/skin_ambi_01.img", id: "skin_ambi_01" },
      { name: "无言狂响", tag: "", img: "../assets/skin/AMBIENCE/skin_ambi_02.img", id: "skin_ambi_02" },
      { name: "漆黑热浪", tag: "", img: "../assets/skin/AMBIENCE/skin_ambi_03.img", id: "skin_ambi_03" }
    ]
  },
  DEVOTION: {
    brandKey: "DEVOTION", brandName: "待予花冠",
    logoImg: "../image/Skin_brand_待予花冠.png", bannerImg: "../宣传图_待予花冠.png",
    descText: "万众期待\n汇聚卡西米尔千万设计英才之创意，只在限定时间限量呈现。",
    skinList: [
      { name: "红丝绒之约", tag: "", img: "../立绘_豆苗_skin2.png", id: "skin_dev_01" },
      { name: "危险邀约", tag: "", img: "../立绘_芳汀_skin2.png", id: "skin_dev_02" },
      { name: "湖畔的少女", tag: "", img: "../立绘_夜魔_skin2.png", id: "skin_dev_03" }
    ]
  },
  CROSSOVER: {
    brandKey: "CROSSOVER", brandName: "合作款",
    logoImg: "../image/Skin_brand_合作款.png", bannerImg: "../CROSSOVER.jpg",
    descText: "合作愉快\n罗德岛与其他组织合作推出的时装款式。",
    skinList: [
      { name: "上任达维镇", tag: "联动获得", img: "../assets/skin/CROSSOVER/skin_cross_01.img", id: "skin_cross_01" },
      { name: "霹雳导演", tag: "联动获得", img: "../", id: "skin_cross_02" },
      { name: "全能演员", tag: "联动获得", img: "../assets/skin/CROSSOVER/skin_cross_02.img", id: "skin_cross_03" }
    ]
  },
  MARTHE: { brandKey: "MARTHE", brandName: "0011制造", logoImg: "Skin_brand_0011™制造.png", bannerImg: "../skin_banner_marthe.img", descText: "0011品牌核心系列", skinList: [] },
  CAMBRIAN: { brandKey: "CAMBRIAN", brandName: "寒武纪系列", logoImg: "../image/Skin_brand_寒武纪™系列.png", bannerImg: "../skin_banner_cambrian.img", descText: "远古的回响", skinList: [] },
  ICEFIELD: { brandKey: "ICEFIELD", brandName: "冰原信使", logoImg: "../image/Skin_brand_冰原信使.png", bannerImg: "../skin_banner_icefield.img", descText: "极地来讯", skinList: [] },
  WITCH: { brandKey: "WITCH", brandName: "巫异盛宴", logoImg: "../image/Skin_brand_巫异盛宴.png", bannerImg: "../skin_banner_witch.img", descText: "魔女们的狂欢", skinList: [] },
  TESTER: { 
    brandKey: "TESTER", brandName: "忒斯特收藏", 
    logoImg: "../image/Skin_brand_忒斯特收藏.png", bannerImg: "../宣传图_忒斯特收藏1.png", 
    descText: "始终唯一\n//Test Collection\n-资格已认证\n-订单不公开\n//制衣需要预约，6到8周制衣时间\n//Rights Reserved", 
    skinList: [
      
    ] },
  ACHIEVE: { brandKey: "ACHIEVE", brandName: "成就之星", logoImg: "../image/Skin_brand_成就之星.png", bannerImg: "../skin_banner_achieve.img", descText: "属于你的荣耀时刻", skinList: [] },
  STRIFE: { brandKey: "STRIFE", brandName: "斗争血脉", logoImg: "../image/Skin_brand_斗争血脉.png", bannerImg: "../skin_banner_strife.img", descText: "战场即是T台", skinList: [] },
  MARTHE_BASE: { brandKey: "MARTHE_BASE", brandName: "玛尔特", logoImg: "../image/Skin_brand_玛尔特.png", bannerImg: "../skin_banner_marthe_base.img", descText: "源自生活的时尚哲学", skinList: [] },
  LIFELAND: { brandKey: "LIFELAND", brandName: "生命之地", logoImg: "../image/Skin_brand_生命之地.png", bannerImg: "../skin_banner_lifeland.img", descText: "自然的呼吸", skinList: [] },
  BREAKVIEW: { brandKey: "BREAKVIEW", brandName: "破格视界", logoImg: "../image/Skin_brand_破格视界.png", bannerImg: "../skin_banner_breakview.img", descText: "突破常规", skinList: [] },
  DREAMCASTLE: { brandKey: "DREAMCASTLE", brandName: "缠梦古堡", logoImg: "../image/Skin_brand_缠梦古堡.png", bannerImg: "../skin_banner_dreamcastle.img", descText: "沉睡的古堡", skinList: [] },
  RHODESKITCHEN: { brandKey: "RHODESKITCHEN", brandName: "罗德厨房", logoImg: "../image/Skin_brand_罗德厨房.png", bannerImg: "../skin_banner_rhodeskitchen.img", descText: "美味与时尚的碰撞", skinList: [] },
  DISLOCATE: { brandKey: "DISLOCATE", brandName: "错位巡礼", logoImg: "../image/Skin_brand_错位巡礼.png", bannerImg: "../skin_banner_dislocate.img", descText: "时空交错的旅途", skinList: [] },
  SHININGSTEP: { brandKey: "SHININGSTEP", brandName: "闪耀阶梯", logoImg: "../image/Skin_brand_闪耀阶梯.png", bannerImg: "../skin_banner_shiningstep.img", descText: "一步一闪耀", skinList: [] },
  THORPIONEER: { brandKey: "THORPIONEER", brandName: "雷神开拓者", logoImg: "../image/Skin_brand_雷神开拓者.png", bannerImg: "../skin_banner_thorpioneer.img", descText: "开辟新天地", skinList: [] },
  THORPUSHER: { brandKey: "THORPUSHER", brandName: "雷神推进者", logoImg: "../image/Skin_brand_雷神推进者.png", bannerImg: "../skin_banner_thorpusher.img", descText: "永不止步", skinList: [] },
  HOWLWIND: { brandKey: "HOWLWIND", brandName: "啸风", logoImg: "../image/Skin_brand_啸风.png", bannerImg: "../skin_banner_howlwind.img", descText: "听，那是风的声音", skinList: [] },
  FATEITER: { brandKey: "FATEITER", brandName: "命途迭代", logoImg: "../image/Skin_brand_命途迭代.png", bannerImg: "../skin_banner_fateiter.img", descText: "命运的回响", skinList: [] }
};
