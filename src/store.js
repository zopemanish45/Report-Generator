import { create } from 'zustand'


export const useViewStore = create((set, get) => ({
views: JSON.parse(localStorage.getItem('views') || '{}'),
saveView: (name, payload) => {
const next = { ...get().views, [name]: payload }
localStorage.setItem('views', JSON.stringify(next))
set({ views: next })
},
deleteView: (name) => {
const next = { ...get().views }
delete next[name]
localStorage.setItem('views', JSON.stringify(next))
set({ views: next })
}
}))