import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export default function Header() {
  const headerRef = useRef<HTMLElement>(null!);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.header-logo', { y: -30, opacity: 0, duration: 0.6, ease: 'power3.out' });
      gsap.from('.header-nav li', { y: -20, opacity: 0, duration: 0.5, stagger: 0.08, ease: 'power3.out', delay: 0.2 });
      gsap.from('.header-phone', { y: -20, opacity: 0, duration: 0.5, ease: 'power3.out', delay: 0.5 });

      gsap.to('.header-bg', {
        scrollTrigger: { trigger: 'body', start: 'top -80px', toggleActions: 'play none none reverse' },
        backgroundColor: 'rgba(20, 31, 92, 0.95)',
        duration: 0.3,
      });
    }, headerRef);

    return () => ctx.revert();
  }, []);

  return (
    <header ref={headerRef} className="bg-cover relative w-full bg-[position:50%_0px] z-[1001]">
      <div className="bg-cover relative w-full bg-[position:50%_0px] z-[1001]">
        <div className="relative h-[70px] z-[10]">
          <div role="navigation" className="items-center flex size-full justify-between ml-auto mr-auto max-w-[1320px] pt-0 pr-[15px] pb-0 pl-[15px] after:table after:content-['']">
            <div className="header-logo max-h-full w-[150px] mr-[30px] leading-[16px]">
              <a href="https://8470.matbao.website/" className="block font-bold uppercase text-white text-[32px] leading-[32px]">
                <img alt="Điện năng lượng mặt trời" src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fad70f251472071159bd8bb4adb40a71895cbd174.svg?generation=1780202330577429&amp;alt=media" className="block max-w-full overflow-clip uppercase align-middle aspect-[auto_1_/_1] max-h-[70px] pt-[10px] pr-0 pb-[10px] pl-0" />
              </a>
            </div>
            <div className="grow mr-auto max-h-full basis-[0%]">
              <ul className="header-nav items-center flex flex-wrap justify-center relative w-full">
                <li className="relative mr-[9px]">
                  <a href="https://8470.matbao.website/" className="items-center inline-flex font-bold text-white text-[14.4px] leading-[50px] pt-[10px] pr-0 pb-[10px] pl-0">Trang chủ<span className="block w-[14.4062px] h-[50px] ml-[20px] origin-[7.20312px_25px] content-['']" style={{ fontFamily: 'matbaows-icons', textDecoration: 'rgb(255, 255, 255)' }}></span></a>
                </li>
                <li className="relative ml-[9px] mr-[9px]">
                  <a href="https://8470.matbao.website/dich-vu/" className="items-center inline-flex font-bold text-white text-[14.4px] leading-[50px] pt-[10px] pr-0 pb-[10px] pl-0">Dịch vụ<span className="block w-[14.4062px] h-[50px] ml-[20px] origin-[7.20312px_25px] content-['']" style={{ fontFamily: 'matbaows-icons', textDecoration: 'rgb(255, 255, 255)' }}></span></a>
                </li>
                <li className="relative ml-[9px] mr-[9px]">
                  <a href="https://8470.matbao.website/hinh-anh/" className="items-center inline-flex font-bold text-white text-[14.4px] leading-[50px] pt-[10px] pr-0 pb-[10px] pl-0">Hình ảnh<span className="block w-[14.4062px] h-[50px] ml-[20px] origin-[7.20312px_25px] content-['']" style={{ fontFamily: 'matbaows-icons', textDecoration: 'rgb(255, 255, 255)' }}></span></a>
                </li>
                <li className="relative ml-[9px] mr-[9px]">
                  <a href="https://8470.matbao.website/tin-tuc/" className="items-center inline-flex font-bold text-white text-[14.4px] leading-[50px] pt-[10px] pr-0 pb-[10px] pl-0">Tin tức<span className="block w-[14.4062px] h-[50px] ml-[20px] origin-[7.20312px_25px] content-['']" style={{ fontFamily: 'matbaows-icons', textDecoration: 'rgb(255, 255, 255)' }}></span></a>
                </li>
                <li className="relative ml-[9px]">
                  <a href="https://8470.matbao.website/lien-he/" className="items-center inline-flex font-bold text-white text-[14.4px] leading-[50px] pt-[10px] pr-0 pb-[10px] pl-0">Liên hệ</a>
                </li>
              </ul>
            </div>
            <div className="header-phone ml-auto max-h-full">
              <ul className="items-center flex flex-wrap justify-center relative w-full">
                <li className="relative w-full min-h-[15px]">
                  <div>
                    <a>
                      <div className="flex flex-wrap text-left w-full">
                        <div className="relative text-left w-10 max-w-[200px] shrink-[0]">
                          <div className="text-left">
                            <div className="text-left text-white">
                              <div className="inline size-full overflow-hidden text-left fill-white pt-[3.2px] pr-0 pb-0 pl-0">
                                <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fe6100956ae13650ed39fee0a99bd28a3f4afc8f0.svg?generation=1780202330575650&amp;alt=media" className="inline size-full" />
                              </div>
                            </div>
                          </div>
                        </div>
                        <div className="grow text-left basis-0 pt-0 pr-0 pb-0 pl-4">
                          <div className="text-left text-white text-[14.4px] leading-[23.04px]">
                            <p className="text-left">Call Us</p>
                            <h3 className="font-bold text-left w-full mb-[9px] text-[18px] leading-[28.8px]">1200 300 9000</h3>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </li>
              </ul>
            </div>
          </div>
          <div className="ml-auto mr-auto w-full max-w-[1320px] pt-0 pr-[15px] pb-0 pl-[15px] after:table after:content-['']"></div>
        </div>
        <div className="h-full absolute left-0 top-0 right-0 bottom-0">
          <div className="h-full absolute left-0 top-0 right-0 bottom-0 bg-[position:50%_0px]"></div>
          <div className="header-bg h-full absolute left-0 top-0 right-0 bottom-0 bg-[rgb(20,_31,_92)] bg-[position:50%_0px]"></div>
        </div>
      </div>
    </header>
  );
}
