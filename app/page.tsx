"use client"

import { useEffect, useState } from "react"
import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeftCircle } from "lucide-react"
const arr =
  [
    {
      status: 'unhappy',
      idx: 0,
      emojiee: '😒',
      feedback: 'We are truly sorry that your experience did not meet your expectations. We value your business and want to make things right for you as quickly as possible. Please reach out to our dedicated support team so we can listen to your specific concerns, resolve the issue immediately, and ensure your next experience is much better.'
    },
    {
      status: 'normal',
      idx: 1,
      emojiee: '🤔',
      feedback: 'Thank you for taking the time to share your honest thoughts with us. Your balanced perspective helps us understand what we are doing well and where we can still improve. If you have any specific suggestions or questions about how we can make your experience even better, please feel free to drop us a line.'
    },
    {
      status: 'happy',
      idx: 2,
      emojiee: '😊',
      feedback: 'We are absolutely thrilled to hear that you had such a wonderful experience with us! Your positive energy and kind words truly inspire our team to keep delivering the highest quality service possible. Thank you for being a valued part of our community, and we look forward to serving you again very soon.'
    }
  ]

export default function StopWatch() {
  const [selectedIndex, setSelectedIndex] = useState(28)
  const [show, setShow] = useState(1)
  const a = selectedIndex >= 0 && selectedIndex < arr.length
  console.log(selectedIndex)
  const handleclick = () => {
    if (a) {
      setShow(3)
    }
  }
  return (
    <section className={` relative overflow-hidden min-h-screen flex justify-center items-center  px-5 py-10 ppp  `}>





      <div className={`bg-white overflow-hidden select-none box w-140 h-100 flex-col flex justify-center items-center    min-h-10`}>
        <AnimatePresence mode={'popLayout'}>
          {show == 1 ?
            <motion.div
              transition={{ duration: .4 }}
              animate={{ x: 0 }}
              initial={{ x: '-100vw' }}
              key={'b1'} exit={{ x: '-100vw' }} className={` bg-[#adaaaa] w-full h-full flex flex-col justify-center p-5`}>
              <h2 className={`text-center text-4xl text-black pb-8`}>Feedback UI</h2>
              <div className={`grid grid-cols-3 gap-4 bg-gray-700 p-2`}>
                {arr.map((item) => {
                  return (
                    <div onClick={() => { setSelectedIndex(item.idx) }}
                      className={`${selectedIndex == item.idx ? 'bg-green-500' : 'bg-black/40'}
                  text-3xl max-[600px]:text-xl
                  cursor-pointer text-white px-6 py-2 flex flex-col gap-2 items-center`}
                      key={item.idx}>
                      <span className={``}>{item.emojiee}</span>
                      <span className={`  capitalize tracking-wide`}>{item.status}</span>
                    </div>
                  )
                })}
              </div>
              <div className={`flex justify-center pt-7 `}>
                <span onClick={() => { handleclick() }}
                  className={`bg-black ${a ? 'opacity-100' : 'opacity-20'}  text-white px-8 py-3 text-2xl rounded-full cursor-pointer`}>Send Review</span>
              </div>
            </motion.div>
            :
            <motion.div
              transition={{ duration: .4 }}

              exit={{ x: '100vw' }}
              animate={{ x: 0 }}
              initial={{ x: '100vw' }} key={'b2'} className={`text-green-600 relative p-5 bg-[#444] flex flex-col justify-center h-full w-full`}>
              <h3 className={`text-3xl  pb-3 text-center font-semibold`}>Thank You! </h3>

              <h4 className={`text-2xl pb-3 font-bold text-center`}>Feedback: {arr[selectedIndex].status}</h4>
              <p className={`text-xl text-center max-w-100 mx-auto`}>{arr[selectedIndex].feedback}</p>
              <div className={`absolute top-4 left-4`}>
                <ArrowLeftCircle onClick={() => { setShow(1) }} className={`size-10 cursor-pointer `}></ArrowLeftCircle>
              </div>
            </motion.div>
          }
        </AnimatePresence>
      </div>





    </section>
  )
}