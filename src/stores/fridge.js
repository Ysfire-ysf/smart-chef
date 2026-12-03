import { defineStore } from 'pinia'
import { byId, catById } from '../data/ingredients.js'

const KEY = 'smart-chef-fridge-v1'

function load() {
  try {
    var raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) { return [] }
}

export const useFridge = defineStore('fridge', {
  state: function () {
    return { foods: load() } // [{fid, count, addedAt, shelfDays}]
  },
  getters: {
    /** 推荐引擎用的 {id: count} 映射 */
    map: function (s) {
      var m = {}
      s.foods.forEach(function (f) { m[f.fid] = (m[f.fid] || 0) + f.count })
      return m
    },
    hasFood: function (s) { return s.foods.length > 0 }
  },
  actions: {
    persist: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.foods)) } catch (e) { /* 忽略 */ }
    },
    add: function (fid, count) {
      var i = byId[fid]
      if (!i) return
      var shelf = catById[i.cat].shelfDays
      var exist = this.foods.find(function (f) { return f.fid === fid })
      if (exist) exist.count += count
      else this.foods.push({ fid: fid, count: count, addedAt: Date.now(), shelfDays: shelf })
      this.persist()
    },
    setCount: function (fid, count) {
      var f = this.foods.find(function (x) { return x.fid === fid })
      if (!f) return
      f.count = Math.max(count, 0)
      if (f.count === 0) this.remove(fid)
      else this.persist()
    },
    remove: function (fid) {
      this.foods = this.foods.filter(function (f) { return f.fid !== fid })
      this.persist()
    },
    clear: function () {
      this.foods = []
      this.persist()
    }
  }
})
