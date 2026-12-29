import Link from 'next/link'
import { Button } from '../ui/button'

// Spacing measured from the Figma screenshots (mobile ≈402, tablet ≈1024, desktop 1440).
const JoinUs = () => {
  return (
    <div className='w-full bg-linear-to-r from-[#1E3A8A] to-[#080F24] px-6 md:px-10 flex flex-col items-center justify-center pt-16 pb-16 md:pt-17.5 md:pb-28 xl:pt-14.75 xl:pb-22.5'>
       <div className='w-full max-w-237.5 flex flex-col justify-center items-center'>
          <header className='text-center text-white'>
            <h2 className='font-semibold text-lg leading-[1.3] max-w-75 mx-auto md:max-w-110 md:text-4xl md:leading-[1.15] xl:max-w-none xl:text-[44px] xl:leading-[1.2]'>Your Academic Success Starts Here</h2>
            <p className='text-sm leading-[1.35] mt-2 max-w-82.5 mx-auto md:mt-1 md:max-w-122.5 md:text-lg xl:mt-1 xl:max-w-237.5 xl:text-[22px]'>Join the large community of researchers who trust AcademiaHub with their academic research needs.</p>
          </header>

          <div className='w-full flex flex-col justify-center items-center mt-10 md:mt-15.5 xl:mt-14.25 gap-3 md:gap-5 sm:flex-row'>
            <Button asChild variant={'outline'} size={'lg'} className='w-full max-w-70.25 h-11 md:w-70.25 md:h-14.25 xl:w-61.75 xl:h-12.25 text-primary text-base leading-[130%]'>
              <Link href={'/signup'}>Join Us Now</Link>
            </Button>
            <Button asChild variant={'outline2'} size={'lg'} className='w-full max-w-70.25 h-11 md:w-70.25 md:h-14.25 xl:w-61.75 xl:h-12.25 text-white text-base leading-[130%]'>
              <Link href={'/explore'}>Browse Publications</Link>
            </Button>
          </div>
       </div>
    </div>
  )
}

export default JoinUs
