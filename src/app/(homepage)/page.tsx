import { BuildingOffice2Icon, SunIcon, WrenchScrewdriverIcon, ComputerDesktopIcon } from '@heroicons/react/20/solid'
import { timeline, certs, languages1, languages2, aws, skills } from '@/components/AboutMe'
import * as Socials from '@/components/LinksAndIcons'

export default function Home() {
  return (
    <div className="py-14 sm:py-16">
      <div className="mx-auto max-w-7xl px-4 lg:px-8">
          <div className="grid grid-cols-2">
            <div className='grid-cols-1'>
              <div className="grid grid-rows-1 font-bold text-3xl text-left mb-2 flex-wrap">
                Ryan Russell
              </div>
              <div className="grid-rows-1 font-bold text-xl text-left">
                Staff Cloud Engineer, <br className="lg:hidden" />AWS Specialist, <br className="lg:hidden" />DevOps Guru, <br className="lg:hidden" />Hobbyist
              </div>
            </div>
            <div className='grid-cols-1'>
              <div className='flex justify-end items-center sm:space-x-10 space-x-6 mt-3'>
                {Socials.portfolio.map((item) => (
                  <a key={item.name} href={item.href} className="text-gray-500 dark:text-gray-300">
                    <span className="sr-only">{item.name}</span>
                    <item.icon className="h-7 w-7 sm:h-12 sm:w-12" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        <div className="w-full border-2 lines mt-4 mb-8" />
        <div className="grid sm:grid-cols-1 md:grid-cols-1 mb-16 gap-12 items-center justify-center">
          <div className="grid-cols-1 mb-1">
            <div className="flow-root">
              <div>
                <p>I am an experienced Cloud and DevOps engineer based out of Sacramento, California. I have extensive experience working hands on with AWS, and have spent the majority of my professional career improving and honing my engineering and architecture skills.</p>
              </div>
              <div className="mt-4">
                <p>I spent 3 years as a consultant with Slalom and gained a lot of experience working with a wide range of clients across several highly regulated industries.</p>
              </div>
              <div className="mt-4">
                <p>I then spent time on independent consulting projects, working closely with technology companies to design and build out critical AWS infrastructure. Today I am a Staff Cloud Engineer at Trust &amp; Will.</p>
              </div>
              <div className="mt-4">
                <p>In January of 2024 I launched Bright Wrench Design, a small online shop for hobby items that I&#39;ve created.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="w-full border-t lines" />
        <div className="grid md:grid-cols-1 lg:grid-cols-2 mt-16 gap-16">
          <div className="grid-cols-1 mb-20 flex justify-center">
            <div className="flow-root">
              <div className="relative max-w-lg">
                <div className="flex justify-center items-center">
                  <SunIcon className="h-16 mb-10" />
                </div>
                <p className="text-3xl font-bold text-center mb-7">Certifications & Training</p>
                <div className="flex justify-center grid-cols-1">
                  <ul role="list" className="mx-6">
                    {certs && certs.map((z) => (
                      <li key={z} className="mt-1 li-bullet text-lg">{z}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="relative max-w-xl">
                <div className="flex justify-center">
                  <ComputerDesktopIcon className="h-12 mb-8 mt-10" />
                </div>
                <p className="text-3xl font-bold text-center mb-7">Languages</p>
                <div className="grid grid-cols-2">
                  <div className="flex items-center justify-end grid-cols-1">
                    <ul role="list" className="mx-6">
                      {languages1 && languages1.map((z) => (
                        <li key={z} className="mt-1 li-bullet">{z}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex flex-wrap justify-center grid-cols-1">
                    <ul role="list" className="">
                      {languages2 && languages2.map((z) => (
                        <li key={z} className="mt-1 li-bullet">{z}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
              <div className="relative max-w-lg">
                <div className="flex justify-center items-center">
                  <WrenchScrewdriverIcon className="h-12 mb-8 mt-10" />
                </div>
                <p className="text-3xl font-bold text-center mb-7">Tools & Skills</p>
                <div className="grid grid-cols-2">
                  <div className="flex justify-center grid-cols-1">
                    <ul role="list" className="">
                      {aws && aws.map((z) => (
                        <li key={z} className="mt-1 li-bullet">{z}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="flex justify-end flex-wrap grid-cols-1">
                    <ul role="list">
                      {skills && skills.map((z) => (
                        <li key={z} className="mt-1 li-bullet">{z}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="grid-cols-1 mx-10">
            <div className="flow-root">
              <div className="flex justify-center items-center">
                <BuildingOffice2Icon className="h-16 mb-12" />
              </div>
              <ul role="list" className="-mb-8">
                {timeline.map((event, eventIdx) => (
                  <li key={event.id}>
                    <div className="relative pb-8">
                      {eventIdx !== timeline.length - 1 ? (
                        <span className="absolute left-4 top-4 -ml-px h-full w-0.5 bg-gray-200" aria-hidden="true" />
                      ) : null}
                      <div className="relative flex space-x-3 grid-cols-2">
                        <div>
                          { event.icon && <span
                            className="dark:bg-gray-300 bg-gray-900 h-8 w-8 rounded-full flex items-center justify-center"
                          >
                            {<event.icon className="h-5 w-5 text-white dark:text-black" aria-hidden="true" />}
                          </span>}

                          { !event.icon && <span
                            className="bg-black dark:bg-white my-2 mx-2.5 h-3 w-3 rounded-full flex items-center justify-center"
                          >
                            {<div className="h-5 w-5 text-white" aria-hidden="true" />}
                          </span>}
                          
                        </div>
                        <div className="grid">
                          <div className="grid-rows-1 text-lg text-left font-bold">
                              <span>
                                {event.company}&nbsp;&nbsp;&nbsp;
                              </span>
                              { event.location && <br className="md:hidden lg:hidden" /> } 
                              { event.location && <span className="text-sm font-normal whitespace-nowrap mx-0">{event.location}{" "}</span> }
                          </div>
                          <div className="grid-rows-1 text-left text-medium dark:text-gray-300 text-gray-600">
                            {event.title}{" "}
                          </div>
                          <div className="grid-rows-1 whitespace-nowrap text-left text-medium dark:text-gray-300 text-gray-600">
                            <time dateTime={event.datetime}>{event.date}</time>
                          </div>
                          <div className="grid-rows-1 text-md dark:text-gray-300 text-gray-600 mt-2 flex-wrap">
                            <p>
                              {event.comment}
                            </p>
                          </div>
                          <div className="grid-rows-1 text-sm dark:text-gray-300 text-gray-600 mt-2 flex-wrap">
                            <ul>
                              {event.bullets && event.bullets.map((z) => (
                                <li key={z} className="mt-1 li-bullet">{z}</li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}