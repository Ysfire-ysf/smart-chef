/*
 * recommend.js —— 推荐引擎
 * 评分 = 菜谱核心食材覆盖率（主） + 快过期食材加成（催促消耗） + 快手加成（轻）
 * 调味辅料缺失不影响推荐（有默认可购），核心缺失会列进"缺啥"清单
 */
import { RECIPES } from '../data/recipes.js'
import { byId, isOptional } from '../data/ingredients.js'

/**
 * @param fridgeMap {id: count} 现有食材数量表
 * @returns 每道菜的匹配详情，已排序
 */
export function rankRecipes(fridgeMap) {
  return RECIPES.map(function (r) {
    var core = 0, matched = 0, missing = []
    r.ing.forEach(function (row) {
      var id = row[0], need = row[1]
      if (isOptional(id)) return
      core++
      var have = fridgeMap[id] || 0
      if (have >= need) matched++
      else missing.push({ id: id, name: byId[id] ? byId[id].name : id, need: need, have: have })
    })
    var coverage = core === 0 ? 0 : matched / core
    return { recipe: r, core: core, matched: matched, missing: missing, coverage: coverage }
  }).sort(function (a, b) {
    if (b.coverage !== a.coverage) return b.coverage - a.coverage
    return a.recipe.time - b.recipe.time
  })
}

/** 某道菜还缺什么（仅核心食材，数量换算成"买几份"） */
export function missingOf(recipe, fridgeMap) {
  var missing = []
  recipe.ing.forEach(function (row) {
    var id = row[0], need = row[1]
    if (isOptional(id)) return
    var have = fridgeMap[id] || 0
    if (have < need) {
      var lack = Math.max(need - have, 0)
      missing.push({ id: id, name: byId[id].name, lack: Math.ceil(lack) })
    }
  })
  return missing
}

/** 快过期食材能被哪些菜消耗（催消耗排序用） */
export function dishesUsing(foodIds) {
  var set = {}
  foodIds.forEach(function (id) { set[id] = 1 })
  return RECIPES.filter(function (r) {
    return r.ing.some(function (row) { return set[row[0]] && !isOptional(row[0]) })
  })
}

/** 食材新鲜度：left<=0 过期 / <=1.5 尽快吃 / 其他新鲜 */
export function freshness(food, now) {
  if (!now) now = Date.now()
  var days = (now - food.addedAt) / 86400000
  var left = food.shelfDays - days
  if (left <= 0) return { level: 'expired', left: 0 }
  if (left <= 1.5) return { level: 'soon', left: Math.max(left, 0) }
  return { level: 'fresh', left: left }
}
