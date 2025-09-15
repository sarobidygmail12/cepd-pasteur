import React,{FC} from "react"
import Image from "next/image"
import Link from "next/link"
import moment from "moment";
import 'moment/locale/fr';

interface EventListProps {
  date: string;
  title: string;
  description: string;
  adImageSrc: string;
}


 const YourEvent:FC<EventListProps> = ({ date, title, description, adImageSrc }) => {
  // Add null check for description
  const descriptionItems = description?.split("-").filter(x => x.trim() !== "") || []
  return (
    <Link href={"/evenement/"+encodeURI(title)} className="max-w-5xl mx-auto">
      <div className="bg-white rounded-2xl xs:items-center xs:justify-center shadow-lg border-[#2596be]  overflow-hidden flex flex-col md:flex-row gap-6 p-6">
        {/* Date Block */}
        <div className="bg-[#2596be] text-white p-4 rounded-lg text-center min-w-[140px] h-[140px] flex flex-col justify-center">
          <div className="text-5xl font-bold">{moment(date).format("DD")}</div>
          <div className="text-xl">{moment(date).locale('fr').format("MMMM")}</div>
        </div>

        {/* Content */}
        <div className="flex-1">
          <h1 className="text-[#2596be] text-3xl font-bold mb-4 text-center md:text-left">
            {title}
          </h1>
          <ul className="space-y-2">
            {
              descriptionItems.map((x, index) => (
                <li key={index} className="flex items-center gap-2 justify-center md:justify-start">{x.trim()}</li>
              ))
            }
          </ul>
        </div>

        <div className="bg-[#2596be] text-white p-4 rounded-lg text-center w-full md:w-[140px] h-[140px] flex flex-col justify-center relative overflow-hidden">
          <Image src={adImageSrc} alt={title} layout="fill" objectFit="cover" />
        </div>

      </div>
    </Link>
  )
}

export default  YourEvent