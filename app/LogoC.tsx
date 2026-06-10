import { Loader2 } from "lucide-react"
import Image from "next/image"
import { useState } from "react"

export const secretkeydontbeabithandtakeit = 'LghdqFrolNcJziVPebkyXSnuRVfHL1TQTzblOnG4'
export interface ObjSgape {

  "author_name": string[],
  "cover_i": number,
  "first_publish_year": number,



  "title": string
}


export default function Card({ item }: { item: ObjSgape }) {
  const [loading, setLoading] = useState(true)
  const [err, seter] = useState(false)
  const [retry, sretry] = useState(1)
  const handleclick = () => {
    setLoading(true)
    sretry((prev) => { return prev + 1 })
    seter(false)

  }

  return (
    <div className={`absolute border-r left-0 top-0 w-1/3 h-full bg-black`}>
      {loading && err == false &&
        <div className={`bg-black absolute w-full h-full text-white flex justify-center items-center `}
        >
          <Loader2 className={`animate-spin size-15`}></Loader2>
        </div>
      }
      {err == true &&
        <div className={`absolute bg-black p-1 w-full h-full flex flex-col gap-3 items-center justify-center `}>
          <span className={`text-white`}>image took too long</span>
          <div onClick={handleclick} className={`bg-white cursor-pointer text-black w-full flex justify-center py-3`}>Retry</div>
        </div>
      }
      <Image alt={item.title}
        width={200}
        onLoad={() => { setLoading(false) }}
        onError={() => { seter(true) }}
        height={160}
        className={`h-full w-full object-cover`}
        src={`https://covers.openlibrary.org/b/id/${item.cover_i}-L.jpg?r=${retry}`}></Image>
    </div>
  )
}
