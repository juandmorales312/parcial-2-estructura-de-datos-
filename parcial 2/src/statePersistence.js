import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase'
import { setPosts } from './features/posts/postsSlice'
import { setNotifications } from './features/notifications/notificationsSlice'
import { setQueue } from './features/dm/dmQueueSlice'
import { debounce } from './utils/debounce'

export async function loadGlobalState(uid, dispatch){
  const ref = doc(db, 'state', uid)
  const snap = await getDoc(ref)
  if (snap.exists()) {
    const data = snap.data()
    dispatch(setPosts(data.posts || []))
    dispatch(setNotifications(data.notifications || []))
    dispatch(setQueue(data.queue || []))
  }
}

export function startPersistence(uid, getState){
  const ref = doc(db, 'state', uid)
  const save = debounce(async () => {
    const s = getState()
    const payload = {
      posts: s.posts.items,
      notifications: s.notifications.stack,
      queue: s.dm.queue,
      savedAt: Date.now()
    }
    await setDoc(ref, payload, { merge: true })
  }, 600)

  const unsubscribe = storeSubscribe(save)
  return () => unsubscribe()
}

let storeSubscribe = () => () => {}
export function bindStoreSubscribe(fn){ storeSubscribe = fn }
