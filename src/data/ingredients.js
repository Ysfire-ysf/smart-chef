/*
 * ingredients.js —— 食材数据库（约 100 种常见食材）
 * 营养字段为每 100g 近似值：kcal 热量 / protein 蛋白质 g / fat 脂肪 g / carb 碳水 g / fiber 膳食纤维 g
 * unit 日常单位；gpu = 每单位近似克重（营养换算用）
 * shelfDays 该类食材冷藏/常温默认保质天数
 */
export const CATS = [
  { id: 'veg', name: '蔬菜菌菇', emoji: '🥬', shelfDays: 5 },
  { id: 'protein', name: '肉蛋水产', emoji: '🥩', shelfDays: 3 },
  { id: 'staple', name: '主食五谷', emoji: '🍚', shelfDays: 180 },
  { id: 'fruit', name: '水果', emoji: '🍎', shelfDays: 7 },
  { id: 'dairy', name: '奶制品', emoji: '🥛', shelfDays: 14 },
  { id: 'seasoning', name: '调味干货', emoji: '🧂', shelfDays: 365 }
]

export const INGREDIENTS = [
  /* ---- 蔬菜菌菇 ---- */
  { id:'tomato', name:'番茄', cat:'veg', emoji:'🍅', kcal:20, protein:0.9, fat:0.2, carb:4, fiber:1.2, unit:'个', gpu:180 },
  { id:'cucumber', name:'黄瓜', cat:'veg', emoji:'🥒', kcal:16, protein:0.7, fat:0.1, carb:2.9, fiber:0.5, unit:'根', gpu:250 },
  { id:'potato', name:'土豆', cat:'veg', emoji:'🥔', kcal:81, protein:2, fat:0.2, carb:17, fiber:1.4, unit:'个', gpu:150 },
  { id:'greenpepper', name:'青椒', cat:'veg', emoji:'🫑', kcal:22, protein:1, fat:0.2, carb:5, fiber:1.4, unit:'个', gpu:80 },
  { id:'onion', name:'洋葱', cat:'veg', emoji:'🧅', kcal:40, protein:1.1, fat:0.1, carb:9, fiber:0.9, unit:'个', gpu:200 },
  /* ---- 调味香料（划入 seasoning：可缺辅料，不计入主料匹配） ---- */
  { id:'garlic', name:'大蒜', cat:'seasoning', emoji:'🧄', kcal:128, protein:4.5, fat:0.2, carb:27, fiber:1.1, unit:'头', gpu:30 },
  { id:'ginger', name:'生姜', cat:'seasoning', emoji:'🫚', kcal:46, protein:1.3, fat:0.3, carb:10, fiber:2, unit:'块', gpu:30 },
  { id:'scallion', name:'小葱', cat:'seasoning', emoji:'🌿', kcal:34, protein:1.6, fat:0.4, carb:6, fiber:1.4, unit:'把', gpu:50 },
  { id:'jiucai', name:'韭菜', cat:'veg', emoji:'🌿', kcal:26, protein:2.4, fat:0.4, carb:4.5, fiber:1.2, unit:'把', gpu:250 },
  { id:'napCabbage', name:'大白菜', cat:'veg', emoji:'🥬', kcal:18, protein:1.5, fat:0.2, carb:3, fiber:0.8, unit:'颗', gpu:500 },
  { id:'spinach', name:'菠菜', cat:'veg', emoji:'🍃', kcal:24, protein:2.6, fat:0.3, carb:4.5, fiber:1.7, unit:'把', gpu:300 },
  { id:'lettuce', name:'生菜', cat:'veg', emoji:'🥗', kcal:15, protein:1.4, fat:0.2, carb:2, fiber:0.7, unit:'把', gpu:300 },
  { id:'broccoli', name:'西兰花', cat:'veg', emoji:'🥦', kcal:34, protein:2.8, fat:0.4, carb:6.6, fiber:2.6, unit:'颗', gpu:350 },
  { id:'carrot', name:'胡萝卜', cat:'veg', emoji:'🥕', kcal:41, protein:0.9, fat:0.2, carb:9.6, fiber:1.2, unit:'根', gpu:120 },
  { id:'radish', name:'白萝卜', cat:'veg', emoji:'⚪', kcal:21, protein:0.9, fat:0.1, carb:5, fiber:1, unit:'根', gpu:600 },
  { id:'mushroom', name:'口蘑', cat:'veg', emoji:'🍄', kcal:22, protein:3.1, fat:0.3, carb:3.3, fiber:1, unit:'个', gpu:20 },
  { id:'shiitake', name:'鲜香菇', cat:'veg', emoji:'🍄', kcal:26, protein:2.2, fat:0.3, carb:5.2, fiber:3.3, unit:'朵', gpu:15 },
  { id:'enoki', name:'金针菇', cat:'veg', emoji:'🍄', kcal:32, protein:2.7, fat:0.4, carb:6, fiber:2.7, unit:'袋', gpu:200 },
  { id:'beansprout', name:'豆芽', cat:'veg', emoji:'🌱', kcal:16, protein:1.7, fat:0.1, carb:3, fiber:1, unit:'袋', gpu:300 },
  { id:'eggplant', name:'茄子', cat:'veg', emoji:'🍆', kcal:23, protein:1.1, fat:0.2, carb:5, fiber:1.3, unit:'根', gpu:200 },
  { id:'greenbean', name:'四季豆', cat:'veg', emoji:'🫛', kcal:31, protein:2, fat:0.4, carb:6, fiber:2.6, unit:'把', gpu:250 },
  { id:'waxgourd', name:'冬瓜', cat:'veg', emoji:'🍈', kcal:12, protein:0.4, fat:0.2, carb:2.6, fiber:0.7, unit:'块', gpu:500 },
  { id:'pumpkin', name:'南瓜', cat:'veg', emoji:'🎃', kcal:26, protein:0.7, fat:0.1, carb:6.5, fiber:0.5, unit:'块', gpu:400 },
  { id:'corn', name:'鲜玉米', cat:'veg', emoji:'🌽', kcal:112, protein:4, fat:1.2, carb:22.8, fiber:2.7, unit:'根', gpu:200 },
  { id:'lotus', name:'莲藕', cat:'veg', emoji:'🪷', kcal:47, protein:1.2, fat:0.2, carb:11, fiber:2.2, unit:'节', gpu:300 },
  { id:'yam', name:'山药', cat:'veg', emoji:'🍠', kcal:57, protein:1.9, fat:0.2, carb:12.4, fiber:0.8, unit:'根', gpu:300 },
  { id:'blackfungus', name:'木耳(干)', cat:'veg', emoji:'🍄', kcal:205, protein:12, fat:1.5, carb:66, fiber:30, unit:'袋', gpu:50 },

  /* ---- 肉蛋水产 ---- */
  { id:'egg', name:'鸡蛋', cat:'protein', emoji:'🥚', kcal:144, protein:13, fat:8.8, carb:2.8, fiber:0, unit:'个', gpu:50 },
  { id:'chickenBreast', name:'鸡胸肉', cat:'protein', emoji:'🍗', kcal:133, protein:19.4, fat:5, carb:2.5, fiber:0, unit:'块', gpu:150 },
  { id:'chickenLeg', name:'鸡腿', cat:'protein', emoji:'🍗', kcal:181, protein:16, fat:13, carb:0, fiber:0, unit:'个', gpu:200 },
  { id:'porkBelly', name:'五花肉', cat:'protein', emoji:'🥓', kcal:508, protein:7.7, fat:53, carb:1, fiber:0, unit:'块', gpu:250 },
  { id:'porkLean', name:'猪里脊', cat:'protein', emoji:'🥩', kcal:155, protein:20.2, fat:7.7, carb:0.7, fiber:0, unit:'条', gpu:250 },
  { id:'ribs', name:'排骨', cat:'protein', emoji:'🍖', kcal:278, protein:16.7, fat:23, carb:0.6, fiber:0, unit:'份', gpu:400 },
  { id:'beef', name:'牛肉', cat:'protein', emoji:'🥩', kcal:250, protein:26, fat:15, carb:0, fiber:0, unit:'块', gpu:200 },
  { id:'lamb', name:'羊肉', cat:'protein', emoji:'🍖', kcal:294, protein:16.5, fat:25, carb:0, fiber:0, unit:'份', gpu:300 },
  { id:'shrimp', name:'鲜虾', cat:'protein', emoji:'🦐', kcal:93, protein:20.7, fat:0.7, carb:0.8, fiber:0, unit:'份', gpu:300 },
  { id:'fish', name:'鲈鱼', cat:'protein', emoji:'🐟', kcal:105, protein:18.6, fat:3.4, carb:0, fiber:0, unit:'条', gpu:500 },
  { id:'hairtail', name:'带鱼', cat:'protein', emoji:'🐟', kcal:127, protein:17.7, fat:4.9, carb:3.3, fiber:0, unit:'段', gpu:300 },
  { id:'salmon', name:'三文鱼', cat:'protein', emoji:'🍣', kcal:139, protein:17.2, fat:7.8, carb:0, fiber:0, unit:'块', gpu:150 },
  { id:'squid', name:'鱿鱼', cat:'protein', emoji:'🦑', kcal:84, protein:17.4, fat:1.6, carb:0, fiber:0, unit:'只', gpu:200 },
  { id:'bacon', name:'培根', cat:'protein', emoji:'🥓', kcal:181, protein:22, fat:11, carb:2, fiber:0, unit:'片', gpu:15 },
  { id:'ham', name:'火腿肠', cat:'protein', emoji:'🌭', kcal:212, protein:14, fat:10, carb:7, fiber:0, unit:'根', gpu:50 },
  { id:'tofu', name:'豆腐', cat:'protein', emoji:'🧊', kcal:81, protein:8.1, fat:3.7, carb:4.2, fiber:0.6, unit:'块', gpu:400 },
  { id:'tofuDry', name:'豆干', cat:'protein', emoji:'🟫', kcal:148, protein:16, fat:5, carb:4, fiber:0.8, unit:'份', gpu:100 },
  { id:'fuzhu', name:'腐竹(干)', cat:'protein', emoji:'🟫', kcal:459, protein:45, fat:22, carb:23, fiber:1, unit:'袋', gpu:100 },

  /* ---- 主食五谷 ---- */
  { id:'rice', name:'大米', cat:'staple', emoji:'🍚', kcal:346, protein:7.4, fat:0.8, carb:77, fiber:0.7, unit:'杯', gpu:150 },
  { id:'noodles', name:'面条', cat:'staple', emoji:'🍜', kcal:350, protein:11, fat:0.5, carb:74, fiber:0.8, unit:'把', gpu:100 },
  { id:'dumplingSkin', name:'饺子皮', cat:'staple', emoji:'🥟', kcal:280, protein:8.5, fat:0.5, carb:60, fiber:1, unit:'张', gpu:20 },
  { id:'mantou', name:'馒头', cat:'staple', emoji:'🍞', kcal:223, protein:7, fat:1.1, carb:47, fiber:1.5, unit:'个', gpu:100 },
  { id:'bread', name:'切片面包', cat:'staple', emoji:'🍞', kcal:312, protein:8.3, fat:5, carb:58, fiber:2, unit:'片', gpu:30 },
  { id:'oat', name:'燕麦片', cat:'staple', emoji:'🥣', kcal:367, protein:15, fat:6.7, carb:61, fiber:10, unit:'袋', gpu:250 },
  { id:'glutinous', name:'糯米', cat:'staple', emoji:'🍚', kcal:350, protein:7.3, fat:0.8, carb:78, fiber:0.8, unit:'杯', gpu:150 },
  { id:'sweetPotato', name:'红薯', cat:'staple', emoji:'🍠', kcal:99, protein:1.1, fat:0.2, carb:24, fiber:1.6, unit:'个', gpu:250 },
  { id:'purplePotato', name:'紫薯', cat:'staple', emoji:'🍠', kcal:106, protein:1.3, fat:0.2, carb:25, fiber:2.5, unit:'个', gpu:150 },
  { id:'pasta', name:'意大利面', cat:'staple', emoji:'🍝', kcal:358, protein:13, fat:1.5, carb:72, fiber:3, unit:'袋', gpu:250 },
  { id:'vermicelli', name:'粉丝', cat:'staple', emoji:'🍜', kcal:338, protein:0.5, fat:0.1, carb:84, fiber:0.6, unit:'把', gpu:50 },
  { id:'cornmeal', name:'玉米面', cat:'staple', emoji:'🌽', kcal:341, protein:8, fat:1.2, carb:73, fiber:6, unit:'袋', gpu:400 },

  /* ---- 水果 ---- */
  { id:'apple', name:'苹果', cat:'fruit', emoji:'🍎', kcal:53, protein:0.2, fat:0.2, carb:14, fiber:1.2, unit:'个', gpu:200 },
  { id:'banana', name:'香蕉', cat:'fruit', emoji:'🍌', kcal:93, protein:1.4, fat:0.2, carb:22, fiber:1.2, unit:'根', gpu:120 },
  { id:'orange', name:'橙子', cat:'fruit', emoji:'🍊', kcal:48, protein:0.8, fat:0.2, carb:11, fiber:0.6, unit:'个', gpu:180 },
  { id:'lemon', name:'柠檬', cat:'fruit', emoji:'🍋', kcal:37, protein:1.1, fat:0.3, carb:6, fiber:1.3, unit:'个', gpu:80 },
  { id:'strawberry', name:'草莓', cat:'fruit', emoji:'🍓', kcal:32, protein:1, fat:0.2, carb:7, fiber:1.1, unit:'盒', gpu:250 },
  { id:'blueberry', name:'蓝莓', cat:'fruit', emoji:'🫐', kcal:57, protein:0.7, fat:0.3, carb:14, fiber:2.4, unit:'盒', gpu:125 },
  { id:'watermelon', name:'西瓜', cat:'fruit', emoji:'🍉', kcal:26, protein:0.5, fat:0.1, carb:6, fiber:0.3, unit:'块', gpu:300 },
  { id:'grape', name:'葡萄', cat:'fruit', emoji:'🍇', kcal:45, protein:0.4, fat:0.3, carb:10, fiber:0.4, unit:'串', gpu:400 },
  { id:'mango', name:'芒果', cat:'fruit', emoji:'🥭', kcal:35, protein:0.6, fat:0.2, carb:8, fiber:1.3, unit:'个', gpu:300 },
  { id:'kiwi', name:'猕猴桃', cat:'fruit', emoji:'🥝', kcal:61, protein:0.8, fat:0.6, carb:14, fiber:3, unit:'个', gpu:100 },

  /* ---- 奶制品 ---- */
  { id:'milk', name:'牛奶', cat:'dairy', emoji:'🥛', kcal:65, protein:3.3, fat:3.6, carb:4.9, fiber:0, unit:'盒', gpu:250 },
  { id:'yogurt', name:'酸奶', cat:'dairy', emoji:'🥛', kcal:72, protein:2.8, fat:3.2, carb:9.7, fiber:0, unit:'杯', gpu:200 },
  { id:'cheese', name:'奶酪', cat:'dairy', emoji:'🧀', kcal:328, protein:25, fat:23, carb:3.4, fiber:0, unit:'包', gpu:100 },
  { id:'butter', name:'黄油', cat:'dairy', emoji:'🧈', kcal:888, protein:0.5, fat:98, carb:0, fiber:0, unit:'盒', gpu:100 },
  { id:'cream', name:'淡奶油', cat:'dairy', emoji:'🥛', kcal:337, protein:2.8, fat:36, carb:3, fiber:0, unit:'盒', gpu:200 },

  /* ---- 调味干货 ---- */
  { id:'salt', name:'食盐', cat:'seasoning', emoji:'🧂', kcal:0, protein:0, fat:0, carb:0, fiber:0, unit:'勺', gpu:6 },
  { id:'sugar', name:'白糖', cat:'seasoning', emoji:'🧂', kcal:400, protein:0, fat:0, carb:99.9, fiber:0, unit:'勺', gpu:10 },
  { id:'soySauce', name:'生抽', cat:'seasoning', emoji:'🍶', kcal:63, protein:5.6, fat:0.1, carb:10, fiber:0, unit:'勺', gpu:15 },
  { id:'darkSoy', name:'老抽', cat:'seasoning', emoji:'🍶', kcal:129, protein:7.3, fat:0.2, carb:25, fiber:0, unit:'勺', gpu:15 },
  { id:'vinegar', name:'醋', cat:'seasoning', emoji:'🍶', kcal:31, protein:0.9, fat:0.3, carb:4.9, fiber:0, unit:'勺', gpu:15 },
  { id:'cookingWine', name:'料酒', cat:'seasoning', emoji:'🍶', kcal:40, protein:0.2, fat:0, carb:2, fiber:0, unit:'勺', gpu:15 },
  { id:'oysterSauce', name:'蚝油', cat:'seasoning', emoji:'🍶', kcal:85, protein:4.4, fat:0.2, carb:15, fiber:0, unit:'勺', gpu:15 },
  { id:'doubanjiang', name:'豆瓣酱', cat:'seasoning', emoji:'🌶️', kcal:178, protein:13, fat:7, carb:13, fiber:2, unit:'勺', gpu:15 },
  { id:'ketchup', name:'番茄酱', cat:'seasoning', emoji:'🍅', kcal:85, protein:3, fat:0.6, carb:16, fiber:1, unit:'勺', gpu:15 },
  { id:'sesameOil', name:'香油', cat:'seasoning', emoji:'🍶', kcal:898, protein:0, fat:100, carb:0, fiber:0, unit:'勺', gpu:8 },
  { id:'cookingOil', name:'食用油', cat:'seasoning', emoji:'🛢️', kcal:899, protein:0, fat:100, carb:0, fiber:0, unit:'勺', gpu:10 },
  { id:'pepper', name:'胡椒粉', cat:'seasoning', emoji:'🧂', kcal:351, protein:9.9, fat:2.4, carb:68, fiber:5, unit:'勺', gpu:2 },
  { id:'driedChili', name:'干辣椒', cat:'seasoning', emoji:'🌶️', kcal:212, protein:12, fat:6, carb:31, fiber:14, unit:'个', gpu:2 },
  { id:'huajiao', name:'花椒', cat:'seasoning', emoji:'🧂', kcal:258, protein:6.7, fat:8.9, carb:53, fiber:30, unit:'勺', gpu:2 },
  { id:'bajiao', name:'八角', cat:'seasoning', emoji:'🧂', kcal:300, protein:4, fat:5, carb:60, fiber:43, unit:'个', gpu:1 },
  { id:'starch', name:'淀粉', cat:'seasoning', emoji:'🧂', kcal:346, protein:1.5, fat:0, carb:85, fiber:0, unit:'勺', gpu:10 },
  { id:'sesame', name:'白芝麻', cat:'seasoning', emoji:'🧂', kcal:517, protein:19, fat:46, carb:24, fiber:10, unit:'勺', gpu:3 },
  { id:'honey', name:'蜂蜜', cat:'seasoning', emoji:'🍯', kcal:321, protein:0.4, fat:0, carb:82, fiber:0, unit:'勺', gpu:20 },
  { id:'peanut', name:'花生', cat:'seasoning', emoji:'🥜', kcal:573, protein:25, fat:44, carb:16, fiber:8, unit:'袋', gpu:200 },
  { id:'redDate', name:'红枣', cat:'seasoning', emoji:'🍒', kcal:276, protein:3.2, fat:0.5, carb:67, fiber:6.2, unit:'个', gpu:10 },
  { id:'goji', name:'枸杞', cat:'seasoning', emoji:'🔴', kcal:258, protein:13, fat:1.5, carb:53, fiber:16, unit:'勺', gpu:10 },
  { id:'silverFungus', name:'银耳(干)', cat:'seasoning', emoji:'🍄', kcal:261, protein:10, fat:1.4, carb:65, fiber:30, unit:'袋', gpu:80 },
  { id:'seaweed', name:'紫菜', cat:'seasoning', emoji:'🌿', kcal:250, protein:26, fat:1.7, carb:44, fiber:21, unit:'袋', gpu:50 },
  { id:'driedShrimp', name:'虾皮', cat:'seasoning', emoji:'🦐', kcal:153, protein:30, fat:2.6, carb:2.7, fiber:0, unit:'袋', gpu:80 },
  { id:'driedShiitake', name:'香菇(干)', cat:'seasoning', emoji:'🍄', kcal:296, protein:20, fat:1.2, carb:61, fiber:32, unit:'袋', gpu:80 }
]

export const byId = {}
INGREDIENTS.forEach(function (i) { byId[i.id] = i })
export const catById = {}
CATS.forEach(function (c) { catById[c.id] = c })

/** 判断某食材是否为可缺的辅料（调味干货默认可缺） */
export function isOptional(id) {
  var i = byId[id]
  return !!i && i.cat === 'seasoning'
}

/** 每餐营养目标（一个成年人的家常一餐，供均衡分析） */
export const MEAL_TARGET = {
  kcal: [500, 800],
  protein: [20, 40],
  fat: [15, 30],
  carb: [50, 80],
  fiber: [5, 100]
}
