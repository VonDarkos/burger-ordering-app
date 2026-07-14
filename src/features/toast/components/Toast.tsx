
import { useEffect } from 'react'
import { useToastStore } from '../../../store/ToastStore'
import "./Toast.css"
export default function Toast() {
    const message = useToastStore((state)=>state.message)
    const hideToast = useToastStore((state)=>state.hideToast)

    useEffect(()=>{
        if(message===null)return
       
        const timer = setTimeout(()=>{
            hideToast()
        },3000)

        return ()=>clearTimeout(timer)
    },[message,hideToast])

    
    if(!message)return
  return (
  <div className="toast" role="status" aria-live="polite">
    {message}
  </div>
);
}
