/*
 * recipes.js —— 家常菜谱库（36 道）
 * ing 格式：[食材id, 数量(单位=食材unit)]。调味干货自动视为"可缺辅料"。
 * 营养由 ingredients.js 数据按用量自动累加计算，无需手填。
 */
export const RECIPES = [
  {
    id: 'tomatoEgg', name: '番茄炒蛋', emoji: '🍅', time: 15, difficulty: 1, tags: ['快手', '下饭', '国民菜'],
    ing: [['tomato', 2], ['egg', 3], ['scallion', 0.2], ['salt', 0.5], ['sugar', 0.5], ['cookingOil', 2], ['soySauce', 1]],
    steps: ['番茄切滚刀块，鸡蛋加少许盐打散。', '热锅倒油，蛋液倒入快速划散，凝固成大块就盛出。', '留底油下番茄，中火炒出汁水，加半勺糖提鲜。', '倒回鸡蛋翻匀，淋一勺生抽，撒葱花出锅。'],
    tip: '鸡蛋别炒老，八成熟就盛出，回锅后刚好嫩滑。'
  },
  {
    id: 'eggFriedRice', name: '黄金蛋炒饭', emoji: '🍚', time: 10, difficulty: 1, tags: ['快手', '一菜一饭'],
    ing: [['rice', 1], ['egg', 2], ['ham', 1], ['scallion', 0.2], ['salt', 0.5], ['cookingOil', 2]],
    steps: ['隔夜米饭抓散，鸡蛋打散与一半蛋液拌入米饭。', '热锅下油，倒入饭蛋液快速翻炒让每粒米裹上蛋液。', '加入火腿丁、盐翻炒 1 分钟，撒葱花出锅。'],
    tip: '用隔夜饭是关键，新煮的饭水汽重容易粘坨。'
  },
  {
    id: 'tomatoEggNoodle', name: '番茄鸡蛋面', emoji: '🍜', time: 15, difficulty: 1, tags: ['快手', '一菜一饭'],
    ing: [['tomato', 2], ['egg', 2], ['noodles', 1], ['scallion', 0.2], ['salt', 0.5], ['cookingOil', 1.5], ['soySauce', 1]],
    steps: ['番茄去皮切块炒出浓汁，加热水煮开成汤底。', '淋蛋液成蛋花，加盐、生抽调味。', '另起锅煮面，捞进汤里，撒葱花开吃。'],
    tip: '番茄去皮口感更好：开水烫 30 秒即可轻松撕皮。'
  },
  {
    id: 'greenPeeperPork', name: '青椒肉丝', emoji: '🫑', time: 20, difficulty: 2, tags: ['下饭', '经典'],
    ing: [['porkLean', 0.5], ['greenpepper', 3], ['garlic', 1], ['scallion', 0.2], ['soySauce', 1.5], ['starch', 1], ['cookingOil', 2]],
    steps: ['里脊切丝，用生抽半勺+淀粉+少许油抓匀腌 10 分钟。', '青椒切丝，蒜切片。', '热锅冷油滑炒肉丝至变白盛出。', '爆香蒜片，下青椒丝大火炒至断生，倒回肉丝，加生抽翻匀。'],
    tip: '肉丝顺着纹理切，腌过淀粉才嫩。'
  },
  {
    id: 'hotSourPotato', name: '酸辣土豆丝', emoji: '🥔', time: 15, difficulty: 1, tags: ['快手', '素菜'],
    ing: [['potato', 2], ['greenpepper', 1], ['driedChili', 2], ['vinegar', 2], ['salt', 0.5], ['cookingOil', 2]],
    steps: ['土豆切细丝，清水浸泡冲洗掉表面淀粉。', '热油爆香干辣椒，倒入土豆丝大火快炒 1 分钟。', '沿锅边淋醋，加青椒丝和盐，再炒 1 分钟出锅。'],
    tip: '土豆丝泡水去淀粉才爽脆，醋沿锅边淋才有锅气。'
  },
  {
    id: 'braisedChickenLeg', name: '红烧鸡腿', emoji: '🍗', time: 40, difficulty: 2, tags: ['硬菜', '下饭'],
    ing: [['chickenLeg', 2], ['ginger', 0.3], ['scallion', 0.2], ['soySauce', 1.5], ['darkSoy', 1], ['sugar', 1], ['cookingWine', 1.5], ['cookingOil', 1.5]],
    steps: ['鸡腿划两刀便于入味，冷水下锅加料酒焯水捞出。', '小火炒糖色至琥珀色，下鸡腿煎到两面微黄。', '加姜葱、生抽老抽、热水没过一半，中小火焖 25 分钟。', '大火收汁，汤汁浓稠裹住鸡腿即可。'],
    tip: '炒糖色全程小火，变琥珀色立刻下鸡腿，糊了会苦。'
  },
  {
    id: 'braisedRibs', name: '红烧排骨', emoji: '🍖', time: 50, difficulty: 2, tags: ['硬菜', '宴客'],
    ing: [['ribs', 0.5], ['ginger', 0.3], ['scallion', 0.2], ['soySauce', 1.5], ['darkSoy', 1], ['sugar', 1.5], ['cookingWine', 2], ['cookingOil', 1.5]],
    steps: ['排骨冷水下锅焯水，撇净浮沫捞出。', '小火炒糖色，下排骨翻炒上色。', '加热水没过排骨，放姜葱、料酒、生抽老抽，炖 35 分钟。', '大火收汁至浓稠，撒葱花出锅。'],
    tip: '加热水不加冷水，肉质不容易柴。'
  },
  {
    id: 'broccoliStir', name: '蒜蓉西兰花', emoji: '🥦', time: 12, difficulty: 1, tags: ['快手', '低脂', '素菜'],
    ing: [['broccoli', 1], ['garlic', 1.5], ['salt', 0.5], ['cookingOil', 1.5], ['oysterSauce', 1]],
    steps: ['西兰花掰小朵，盐水浸泡 5 分钟后洗净。', '沸水焯 1 分钟捞出过凉保持翠绿。', '热油小火煸香蒜末，倒入西兰花大火翻炒。', '加盐和蚝油翻匀出锅。'],
    tip: '先焯后炒，颜色翠绿还熟得均匀。'
  },
  {
    id: 'garlicShrimp', name: '蒜蓉虾仁', emoji: '🦐', time: 15, difficulty: 1, tags: ['高蛋白', '低脂'],
    ing: [['shrimp', 0.5], ['garlic', 2], ['scallion', 0.2], ['salt', 0.5], ['cookingOil', 2], ['cookingWine', 1]],
    steps: ['虾仁去虾线，用料酒和少许盐腌 5 分钟。', '一半蒜末小火炒到金黄，另一半留着。', '大火下虾仁炒到变红弯曲，倒入另一半生蒜。', '加盐翻匀，撒葱花出锅。'],
    tip: '熟蒜提香生蒜提味，两段蒜是这道菜的灵魂。'
  },
  {
    id: 'beefTomato', name: '番茄炖牛腩', emoji: '🍲', time: 90, difficulty: 2, tags: ['硬菜', '炖菜'],
    ing: [['beef', 0.5], ['tomato', 3], ['ginger', 0.3], ['soySauce', 1.5], ['cookingWine', 2], ['sugar', 1], ['salt', 0.5], ['cookingOil', 1.5]],
    steps: ['牛腩切块冷水下锅焯水，撇净浮沫。', '两个番茄炒成浓汤底，下牛腩翻炒。', '加热水、料酒、生抽，小火炖 70 分钟。', '加入剩余番茄块再炖 15 分钟，加盐调味出锅。'],
    tip: '番茄分两次放：第一次出汤底，第二次保留果肉口感。'
  },
  {
    id: 'mapoTofu', name: '麻婆豆腐', emoji: '🌶️', time: 20, difficulty: 2, tags: ['下饭', '川味'],
    ing: [['tofu', 1], ['porkLean', 0.3], ['doubanjiang', 1.5], ['garlic', 1], ['scallion', 0.2], ['pepper', 0.5], ['starch', 1], ['cookingOil', 2]],
    steps: ['豆腐切丁，盐水焯 1 分钟去豆腥更紧实。', '肉末炒散至微焦，加豆瓣酱小火炒出红油。', '加蒜末、半碗水，放入豆腐轻推，炖 3 分钟。', '水淀粉分两次勾薄芡，撒花椒粉和葱花出锅。'],
    tip: '芡分两次下，汤汁才能挂在豆腐上。'
  },
  {
    id: 'homeStyleTofu', name: '家常豆腐', emoji: '🧊', time: 20, difficulty: 2, tags: ['下饭', '豆制品'],
    ing: [['tofuDry', 1], ['greenpepper', 1], ['carrot', 0.5], ['garlic', 1], ['soySauce', 1.5], ['oysterSauce', 1], ['cookingOil', 2.5]],
    steps: ['豆腐切块煎至两面金黄盛出。', '底油爆香蒜，下青椒胡萝卜片炒 1 分钟。', '倒回豆腐，加生抽、蚝油和少许水烧 2 分钟入味。'],
    tip: '煎豆腐热锅热油再下，不粘锅。'
  },
  {
    id: 'jiucaiEgg', name: '韭菜炒蛋', emoji: '🌿', time: 10, difficulty: 1, tags: ['快手', '家常'],
    ing: [['jiucai', 0.3], ['egg', 3], ['salt', 0.5], ['cookingOil', 2]],
    steps: ['韭菜切段，蛋液加盐打散。', '热油炒蛋至八成熟盛出。', '大火快炒韭菜 30 秒，倒回鸡蛋翻匀出锅。'],
    tip: '韭菜只能炒 30 秒，久了出汤还蔫。'
  },
  {
    id: 'yuxiangEggplant', name: '鱼香茄子', emoji: '🍆', time: 25, difficulty: 2, tags: ['下饭', '川味'],
    ing: [['eggplant', 2], ['porkLean', 0.3], ['doubanjiang', 1], ['garlic', 1.5], ['ginger', 0.2], ['vinegar', 1.5], ['sugar', 1.5], ['soySauce', 1.5], ['starch', 1], ['cookingOil', 3]],
    steps: ['茄子切条，盐腌 10 分钟挤掉水分，少油煎软盛出。', '爆香姜蒜，肉末炒散，加豆瓣酱出红油。', '糖+醋+生抽+水淀粉调成鱼香汁倒入烧开。', '倒回茄子翻裹均匀收汁。'],
    tip: '茄子先腌后煎，吸油量减一半。'
  },
  {
    id: 'vinegarCabbage', name: '醋溜大白菜', emoji: '🥬', time: 12, difficulty: 1, tags: ['快手', '素菜'],
    ing: [['napCabbage', 0.5], ['driedChili', 2], ['vinegar', 2], ['soySauce', 1], ['garlic', 1], ['salt', 0.5], ['cookingOil', 2]],
    steps: ['白菜帮叶分开，帮斜刀片薄。', '热油爆香干辣椒蒜，先下白菜帮炒 1 分钟。', '再下叶子，淋醋加生抽盐，翻匀立即出锅。'],
    tip: '帮先叶后，成熟度才一致。'
  },
  {
    id: 'garlicSpinach', name: '蒜蓉菠菜', emoji: '🍃', time: 10, difficulty: 1, tags: ['快手', '补铁', '素菜'],
    ing: [['spinach', 1], ['garlic', 1.5], ['salt', 0.5], ['cookingOil', 1.5]],
    steps: ['菠菜洗净对半切。', '热油大火下蒜末爆香，倒菠菜快速翻炒。', '盐调味，叶子刚塌秧就出锅。'],
    tip: '担心草酸可先焯 20 秒，颜色更绿。'
  },
  {
    id: 'mushroomChicken', name: '香菇滑鸡', emoji: '🍄', time: 25, difficulty: 2, tags: ['嫩滑', '家常'],
    ing: [['chickenBreast', 1], ['shiitake', 10], ['ginger', 0.2], ['starch', 1], ['soySauce', 1.5], ['oysterSauce', 1], ['cookingOil', 2]],
    steps: ['鸡胸切片，用生抽、淀粉、油腌 15 分钟。', '香菇切片。热锅滑炒鸡肉至变白盛出。', '下香菇干煸 2 分钟出香，加姜、生抽、蚝油和少许水。', '倒回鸡肉翻匀焖 1 分钟，勾薄芡出锅。'],
    tip: '鸡肉腌过淀粉又热锅快滑，才做得出"滑"字。'
  },
  {
    id: 'poachedShrimp', name: '白灼虾', emoji: '🦐', time: 10, difficulty: 1, tags: ['低脂', '高蛋白', '原味'],
    ing: [['shrimp', 0.5], ['ginger', 0.3], ['scallion', 0.3], ['soySauce', 2], ['cookingWine', 1]],
    steps: ['水开加姜片、料酒、葱段。', '鲜虾倒入煮 2 分钟，变红即捞，过冰水更弹。', '生抽加姜末葱丝做蘸汁。'],
    tip: '煮 2 分钟足够，久煮肉质缩水变柴。'
  },
  {
    id: 'steamedFish', name: '清蒸鲈鱼', emoji: '🐟', time: 20, difficulty: 2, tags: ['低脂', '高蛋白', '宴客'],
    ing: [['fish', 1], ['ginger', 0.5], ['scallion', 0.5], ['soySauce', 2], ['cookingOil', 2], ['cookingWine', 1]],
    steps: ['鱼身两面划刀，抹料酒塞姜片腌 10 分钟。', '水开后上锅大火蒸 8 分钟，关火虚蒸 2 分钟。', '倒掉盘中腥水，铺新葱丝姜丝。', '浇热油激出葱香，淋蒸鱼豉油（生抽+少许糖水代替）。'],
    tip: '蒸鱼是大火快蒸，8 分钟一分钟都不能多。'
  },
  {
    id: 'braisedHairtail', name: '红烧带鱼', emoji: '🐟', time: 30, difficulty: 2, tags: ['下饭', '水产'],
    ing: [['hairtail', 1], ['ginger', 0.3], ['garlic', 1.5], ['soySauce', 1.5], ['darkSoy', 1], ['sugar', 1], ['vinegar', 1], ['cookingWine', 2], ['cookingOil', 3]],
    steps: ['带鱼段擦干，薄拍淀粉，煎至两面金黄。', '爆香姜蒜，加料酒、生抽老抽、糖和热水。', '小火烧 15 分钟，最后沿锅边淋醋提香收汁。'],
    tip: '鱼皮擦干再煎才不破皮，醋最后放才有香。'
  },
  {
    id: 'kungpaoChicken', name: '宫保鸡丁', emoji: '🥜', time: 25, difficulty: 2, tags: ['经典', '下饭'],
    ing: [['chickenBreast', 1], ['peanut', 0.3], ['driedChili', 4], ['scallion', 0.3], ['sugar', 1.5], ['vinegar', 1.5], ['soySauce', 1.5], ['starch', 1], ['cookingOil', 2.5]],
    steps: ['鸡胸切丁，生抽淀粉腌 15 分钟。', '碗汁：糖+醋+生抽+淀粉+水调匀。', '小火煸香干辣椒，下鸡丁大火炒至变白。', '倒碗汁翻匀，收浓后撒熟花生和葱段出锅。'],
    tip: '碗汁一次调好同时下锅，酸甜糊辣才平衡。'
  },
  {
    id: 'greenbeanPork', name: '四季豆炒肉', emoji: '🫛', time: 20, difficulty: 2, tags: ['家常', '下饭'],
    ing: [['greenbean', 1], ['porkLean', 0.4], ['garlic', 1.5], ['soySauce', 1.5], ['cookingOil', 2]],
    steps: ['四季豆撕筋斜切，开水焯 3 分钟捞出。', '肉片炒香，加蒜末爆香。', '下四季豆大火炒 2 分钟，生抽盐调味出锅。'],
    tip: '四季豆必须彻底做熟，夹生会有毒素。'
  },
  {
    id: 'smashedCucumber', name: '凉拌黄瓜', emoji: '🥒', time: 10, difficulty: 1, tags: ['快手', '凉菜', '开胃'],
    ing: [['cucumber', 2], ['garlic', 1.5], ['vinegar', 2], ['sesameOil', 1], ['sugar', 0.5], ['salt', 0.5], ['sesame', 0.5]],
    steps: ['黄瓜拍裂切段，盐腌 5 分钟倒掉水。', '加蒜末、糖、醋、香油拌匀。', '撒熟芝麻，冷藏 10 分钟更爽口。'],
    tip: '先拍后切更入味，冰镇后口感翻倍。'
  },
  {
    id: 'seaweedEggSoup', name: '紫菜蛋花汤', emoji: '🍲', time: 8, difficulty: 1, tags: ['快手', '汤'],
    ing: [['seaweed', 0.2], ['egg', 2], ['scallion', 0.2], ['sesameOil', 0.5], ['salt', 0.5]],
    steps: ['水开撕入紫菜。', '淋蛋液不要搅，凝固成蛋花再轻推。', '盐、香油调味，撒葱花关火。'],
    tip: '蛋液要沿筷子细细淋圈，蛋花才轻薄漂亮。'
  },
  {
    id: 'waxgourdRibsSoup', name: '冬瓜排骨汤', emoji: '🍈', time: 60, difficulty: 1, tags: ['汤', '清淡'],
    ing: [['waxgourd', 0.5], ['ribs', 0.4], ['ginger', 0.3], ['scallion', 0.2], ['salt', 0.5]],
    steps: ['排骨焯水。', '加姜片热水炖 40 分钟。', '冬瓜切块下锅再炖 12 分钟，加盐撒葱花。'],
    tip: '冬瓜后放，炖化汤就浑了。'
  },
  {
    id: 'cornRibsSoup', name: '玉米胡萝卜排骨汤', emoji: '🌽', time: 70, difficulty: 1, tags: ['汤', '清淡'],
    ing: [['corn', 2], ['carrot', 1], ['ribs', 0.4], ['ginger', 0.3], ['salt', 0.5]],
    steps: ['排骨焯水，玉米切段，胡萝卜滚刀块。', '全部下锅加姜片，大火烧开转小火炖 60 分钟。', '盐调味出锅。'],
    tip: '甜味全靠玉米胡萝卜，不加盐前先尝一口。'
  },
  {
    id: 'yamRibsSoup', name: '山药排骨汤', emoji: '🍠', time: 60, difficulty: 1, tags: ['汤', '养胃'],
    ing: [['yam', 1], ['ribs', 0.4], ['ginger', 0.3], ['salt', 0.5]],
    steps: ['排骨焯水炖 40 分钟。', '山药去皮切滚刀块（戴手套防痒），下锅炖 15 分钟。', '盐调味。'],
    tip: '山药最后 15 分钟下，久了会化进汤里。'
  },
  {
    id: 'oatMilkPorridge', name: '牛奶燕麦粥', emoji: '🥣', time: 8, difficulty: 1, tags: ['早餐', '高纤维'],
    ing: [['oat', 0.2], ['milk', 1], ['banana', 1], ['honey', 1]],
    steps: ['燕麦加半碗水小火煮 3 分钟。', '倒牛奶再煮 1 分钟关火。', '摆上香蕉片，淋蜂蜜。'],
    tip: '牛奶别久煮，沸腾前关火口感最顺。'
  },
  {
    id: 'redDateSoup', name: '红枣银耳羹', emoji: '🍒', time: 50, difficulty: 1, tags: ['甜品', '润燥'],
    ing: [['silverFungus', 0.1], ['redDate', 8], ['goji', 0.2], ['sugar', 1]],
    steps: ['银耳提前泡发 1 小时撕小朵，剪掉黄根。', '加水小火炖 40 分钟至出胶。', '加红枣再炖 8 分钟，放枸杞糖关火。'],
    tip: '银耳撕得越碎越容易出胶。'
  },
  {
    id: 'fruitYogurt', name: '水果酸奶沙拉', emoji: '🍓', time: 5, difficulty: 1, tags: ['早餐', '低卡', '快手'],
    ing: [['yogurt', 2], ['apple', 0.5], ['banana', 1], ['strawberry', 0.2], ['blueberry', 0.1]],
    steps: ['水果切块。', '酸奶淋上拌匀，或分层摆杯做酸奶杯。'],
    tip: '苹果切完泡淡盐水防氧化变黑。'
  },
  {
    id: 'leanPorkPorridge', name: '瘦肉粥', emoji: '🍚', time: 45, difficulty: 1, tags: ['早餐', '养胃'],
    ing: [['rice', 0.7], ['porkLean', 0.3], ['ginger', 0.2], ['scallion', 0.2], ['salt', 0.5]],
    steps: ['米加水 1:8，大火开转小火熬 30 分钟。', '肉丝用盐淀粉抓匀，下粥滑散煮 5 分钟。', '盐调味，撒葱花姜丝。'],
    tip: '肉丝后下才嫩，久煮变柴。'
  },
  {
    id: 'onionBeef', name: '洋葱炒牛肉', emoji: '🧅', time: 20, difficulty: 2, tags: ['高蛋白', '下饭'],
    ing: [['beef', 0.5], ['onion', 1], ['greenpepper', 1], ['garlic', 1], ['soySauce', 1.5], ['starch', 1], ['cookingOil', 2.5]],
    steps: ['牛肉逆纹切薄片，生抽淀粉油腌 15 分钟。', '热锅大火滑炒牛肉，变色就盛出。', '下洋葱青椒炒至断生，倒回牛肉加生抽翻匀。'],
    tip: '逆纹切+大火快炒是牛肉嫩的两个关键。'
  },
  {
    id: 'dryGreenbean', name: '干煸四季豆', emoji: '🫛', time: 20, difficulty: 2, tags: ['下饭', '川味'],
    ing: [['greenbean', 1], ['porkLean', 0.3], ['driedChili', 3], ['garlic', 1.5], ['soySauce', 1], ['cookingOil', 3]],
    steps: ['四季豆擦干，中火爆至虎皮起皱盛出。', '肉末煸酥，加干辣椒蒜末爆香。', '倒回四季豆，盐生抽翻匀。'],
    tip: '擦干水分再煸，不然是水煮不是干煸。'
  },
  {
    id: 'yangChunNoodle', name: '阳春面', emoji: '🍜', time: 8, difficulty: 1, tags: ['快手', '早餐', '一菜一饭'],
    ing: [['noodles', 1], ['scallion', 0.3], ['soySauce', 1.5], ['sesameOil', 1], ['salt', 0.5]],
    steps: ['碗底放生抽、盐、香油、葱花，冲半碗面汤。', '面条另锅煮至浮起。', '捞入汤碗拌匀。'],
    tip: '先冲汤再煮面，汤清味厚，3 分钟搞定。'
  },
  {
    id: 'shrimpEggRice', name: '虾仁蛋炒饭', emoji: '🦐', time: 15, difficulty: 1, tags: ['快手', '高蛋白', '一菜一饭'],
    ing: [['rice', 1], ['shrimp', 0.3], ['egg', 2], ['scallion', 0.2], ['salt', 0.5], ['cookingOil', 2]],
    steps: ['虾仁料酒腌 5 分钟，滑炒至变红盛出。', '鸡蛋炒散，下米饭炒散。', '倒回虾仁加盐翻匀，撒葱花。'],
    tip: '虾仁最后回锅，保持弹嫩。'
  },
  {
    id: 'pumpkinPorridge', name: '南瓜粥', emoji: '🎃', time: 35, difficulty: 1, tags: ['早餐', '养胃'],
    ing: [['rice', 0.7], ['pumpkin', 0.5]],
    steps: ['南瓜去皮切小块。', '与米同煮，大火开转小火 30 分钟。', '南瓜压碎融进粥里，自然清甜不用加糖。'],
    tip: '南瓜选老南瓜，甜度和颜色都更好。'
  }
]
