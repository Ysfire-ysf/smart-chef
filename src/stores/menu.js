import { defineStore } from 'pinia'

const KEY = 'smart-chef-menu-v1'

function load() {
  try {
    var raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) { return [] }
}

export const useMenu = defineStore('menu', {
  state: function () {
    return { ids: load() } // 今日菜单里的菜谱 id 列表
  },
  actions: {
    persist: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.ids)) } catch (e) { /* 忽略 */ }
    },
    toggle: function (rid) {
      var i = this.ids.indexOf(rid)
      if (i >= 0) this.ids.splice(i, 1)
      else this.ids.push(rid)
      this.persist()
    },
    remove: function (rid) {
      this.ids = this.ids.filter(function (x) { return x !== rid })
      this.persist()
    },
    clear: function () {
      this.ids = []
      this.persist()
    }
  }
})
