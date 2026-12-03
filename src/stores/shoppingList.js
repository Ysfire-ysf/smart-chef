import { defineStore } from 'pinia'

const KEY = 'smart-chef-list-v1'

function load() {
  try {
    var raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch (e) { return [] }
}

export const useShoppingList = defineStore('list', {
  state: function () {
    return { items: load() } // [{name, done}]
  },
  actions: {
    persist: function () {
      try { localStorage.setItem(KEY, JSON.stringify(this.items)) } catch (e) { /* 忽略 */ }
    },
    /** 加进去自动去重（同一食材多道菜共享） */
    add: function (names) {
      var self = this
      names.forEach(function (n) {
        if (!self.items.some(function (i) { return i.name === n })) {
          self.items.push({ name: n, done: false })
        }
      })
      this.persist()
    },
    toggle: function (idx) {
      this.items[idx].done = !this.items[idx].done
      this.persist()
    },
    remove: function (idx) {
      this.items.splice(idx, 1)
      this.persist()
    },
    removeDone: function () {
      this.items = this.items.filter(function (i) { return !i.done })
      this.persist()
    },
    clear: function () {
      this.items = []
      this.persist()
    }
  }
})
