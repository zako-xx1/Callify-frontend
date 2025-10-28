import Image from 'next/image'
import slash from '../../../public/slash.svg'
import './components.css';
const MainBanner = ({name}) => {
return (
    <div className="h-[392px] mainBanner">
        <div className='flex flex-col md:flex-row md:justify-around justify-center gap-10 max-w-[1204px] mx-auto items-center h-full'>
            <h3 className='text-[48px] leading-[120%] font-akira-expanded text-primary2'>{name}</h3>
            <Image src={slash} className='hidden md:flex' />
            <p className='w-full text-center px-2 md:px-0 md:w-[35%] font-regular-poppins text-black'>Book 1-on-1 video calls with top experts, mentors, and influencers across various fields.</p>
        </div>
    </div>
)
}

export default MainBanner