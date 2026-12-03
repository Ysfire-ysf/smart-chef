/*
 * nutrition.js —— 营养计算引擎
 * 菜谱营养 = Σ(食材用量 × 每100g营养 / 100)，调味按实际用量计入
 */
import { byId, MEAL_TARGET } from '../data/ingredients.js'

function round(n) {
  return Math.round(n * 10) / 10
}

/** 一道菜的总营养 */
export function dishNutrition(recipe) {
  var out = { kcal: 0, protein: 0, fat: 0, carb: 0, fiber: 0 }
  recipe.ing.forEach(function (row) {
    var id = row[0], need = row[1]
    var i = byId[id]
    if (!i) return
    var grams = need * (i.gpu || 100)
    var f = grams / 100
    out.kcal += i.kcal * f
    out.protein += i.protein * f
    out.fat += i.fat * f
    out.carb += i.carb * f
    out.fiber += i.fiber * f
  })
  return { kcal: Math.round(out.kcal), protein: round(out.protein), fat: round(out.fat), carb: round(out.carb), fiber: round(out.fiber) }
}

/** 多道菜合计 */
export function sumNutrition(list) {
  var out = { kcal: 0, protein: 0, fat: 0, carb: 0, fiber: 0 }
  list.forEach(function (n) {
    Object.keys(out).forEach(function (k) { out[k] += n[k] })
  })
  return { kcal: Math.round(out.kcal), protein: round(out.protein), fat: round(out.fat), carb: round(out.carb), fiber: round(out.fiber) }
}

function inRange(v, range) {
  return v >= range[0] && v <= range[1]
}

/**
 * 一餐均衡分析：返回每项指标状态 + 缺口建议
 * status: ok(达标) / low(不足) / high(超出)
 */
export function analyzeMeal(total) {
  var t = MEAL_TARGET
  var items = [
    { key: 'kcal', name: '热量', unit: 'kcal', value: total.kcal, target: t.kcal, status: inRange(total.kcal, t.kcal) ? 'ok' : (total.kcal < t.kcal[0] ? 'low' : 'high') },
    { key: 'protein', name: '蛋白质', unit: 'g', value: total.protein, target: t.protein, status: inRange(total.protein, t.protein) ? 'ok' : (total.protein < t.protein[0] ? 'low' : 'high') },
    { key: 'fat', name: '脂肪', unit: 'g', value: total.fat, target: t.fat, status: inRange(total.fat, t.fat) ? 'ok' : (total.fat < t.fat[0] ? 'low' : 'high') },
    { key: 'carb', name: '碳水', unit: 'g', value: total.carb, target: t.carb, status: inRange(total.carb, t.carb) ? 'ok' : (total.carb < t.carb[0] ? 'low' : 'high') },
    { key: 'fiber', name: '膳食纤维', unit: 'g', value: total.fiber, target: t.fiber, status: inRange(total.fiber, t.fiber) ? 'ok' : (total.fiber < t.fiber[0] ? 'low' : 'high') }
  ]
  return { items: items, suggestions: buildSuggestions(items) }
}

function buildSuggestions(items) {
  var tips = []
  var get = function (k) { return items.find(function (i) { return i.key === k }) }
  if (get('protein').status === 'low') {
    tips.push({ level: 'warn', text: '蛋白质不够这一餐的标准，建议补一个鸡蛋、一份虾仁或 100g 豆腐。' })
  }
  if (get('fiber').status === 'low') {
    tips.push({ level: 'warn', text: '膳食纤维偏少，建议加一份绿叶菜（蒜蓉菠菜/凉拌黄瓜都行）。' })
  }
  if (get('carb').status === 'low') {
    tips.push({ level: 'warn', text: '主食偏少，下午容易饿，建议补半碗米饭或一个红薯。' })
  }
  if (get('fat').status === 'high') {
    tips.push({ level: 'info', text: '脂肪超出目标，今晚这顿少放油、别再配油炸食品。' })
  }
  if (get('kcal').status === 'high') {
    tips.push({ level: 'info', text: '热量超标，可以把主食减半或把硬菜换成清淡的蒸菜。' })
  }
  if (!tips.length) {
    tips.push({ level: 'good', text: '这一餐五大营养素都在合理区间，搭配得很均衡，保持！' })
  }
  return tips
}
