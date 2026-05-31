import { useScrollReveal } from '../hooks/useScrollReveal';

export default function Footer() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'fadeUp' });

  return (
    <footer ref={ref} className="relative w-full">
      <section className="items-center flex relative w-full bg-[rgb(17,_17,_17)] text-[rgb(241,_241,_241)] pt-[30px] pr-0 pb-[30px] pl-0">
        <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0"></div>
        <div className="relative w-full z-[1]">
          <div className="pt-[30px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
          <div className="flex flex-wrap ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
            <div className="footer-col relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
              <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
                <div className="relative w-[40%] mb-[16px]">
                  <div className="overflow-hidden relative">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fad70f251472071159bd8bb4adb40a71895cbd174.svg?generation=1780202330577429&alt=media" className="inline-block max-w-full overflow-clip align-middle w-full" style={{ textDecoration: 'none' }} />
                  </div>
                </div>
                <p className="mb-[20.8px]">Chúng tôi tự hào là đơn vị tiên phong cung cấp các giải pháp năng lượng mặt trời toàn diện, từ tư vấn, thiết kế, thi công đến bảo trì hệ thống. Với đội ngũ kỹ sư giàu kinh nghiệm và công nghệ hiện đại, công ty cam kết mang lại hiệu suất tối ưu và tiết kiệm năng lượng cho mọi khách hàng.</p>
              </div>
            </div>
            <div className="footer-col relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
              <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
                <h3 className="font-bold w-full mb-[10px] text-white text-[20px] leading-[32px]">Dịch vụ của chúng tôi</h3>
                <div className="pt-[15px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
                <div className="flex flex-col justify-start">
                  {['Lắp đặt pin năng lượng mặt trời', 'Thiết kế hệ thống năng lượng mặt trời', 'Bảo trì pin mặt trời'].map((item, i) => (
                    <div key={i} className="items-center flex">
                      <a href="https://8470.matbao.website/" className={`items-baseline border-b flex grow basis-[0%] min-h-10 pt-[4.8px] pr-0 pb-[4.8px] pl-0 ${i === 2 ? 'border-b-0' : ''}`} style={i < 2 ? { borderBottomColor: 'rgba(255, 255, 255, 0.2)' } : {}}>
                        <span className="block">{item}</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="footer-col relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
              <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
                <h3 className="font-bold w-full mb-[10px] text-white text-[20px] leading-[32px]">Liên hệ</h3>
                <div className="pt-[15px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
                <p className="mb-[20.8px]">54 Đường C1, P.13, Q. Tân Bình, TP. HCMliquam erat volutpat.</p>
                <div className="flex flex-col justify-start">
                  <div className="items-center flex">
                    <a className="items-baseline border-b flex grow basis-[0%] min-h-10 pt-[4.8px] pr-0 pb-[4.8px] pl-0" style={{ borderBottomColor: 'rgba(255, 255, 255, 0.2)' }}>
                      <span className="block">Số điện thoại: (028) 7777 7999</span>
                    </a>
                  </div>
                  <div className="items-center flex">
                    <a href="mailto:info@mocmoc.agency" className="items-baseline border-b flex grow basis-[0%] min-h-10 pt-[4.8px] pr-0 pb-[4.8px] pl-0" style={{ borderBottomColor: 'rgba(255, 255, 255, 0.2)' }}>
                      <span className="block">Email: info@mocmoc.agency</span>
                    </a>
                  </div>
                  <div className="items-center flex">
                    <a href="http://www.mocmoc.agency/" className="items-baseline flex grow basis-[0%] min-h-10 pt-[4.8px] pr-0 pb-[4.8px] pl-0">
                      <span className="block">Web: www.mocmoc.agency</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      <div className="bg-[rgb(11,_11,_11)] text-white/50 text-[14.4px] leading-[23.04px] pt-5 pr-0 pb-5 pl-0">
        <div className="ml-auto mr-auto w-full max-w-[1320px] pt-0 pr-[15px] pb-0 pl-[15px] after:table after:content-['']">
          <div className="float-left">
            <div>
              Copyright 2026 © <strong className="font-bold">Mộc Mộc Agency</strong>
            </div>
          </div>
        </div>
      </div>
      <a href="https://8470.matbao.website/#top" aria-label="Lên đầu trang" className="block font-bold max-w-full pointer-events-none fixed text-center uppercase align-middle right-5 bottom-5 ml-[1.8624px] mr-[1.8624px] border-white border-[2px] text-white text-[15.52px] tracking-[0.4656px] leading-[33.9888px] min-h-[38.8px] min-w-[38.8px] translate-y-[2.09034e-08%] z-[21] rounded-[0.3125rem]">
        <i className="inline-block font-normal pointer-events-none relative text-center align-middle top-[-1.5px] text-[18.624px] leading-[22.3488px]" style={{ fontFamily: 'fl-icons', textDecoration: 'none' }}>
          <span className="pointer-events-none text-center origin-[0px_0px] content-['']" style={{ textDecoration: 'rgb(255, 255, 255)' }}></span>
        </i>
      </a>
    </footer>
  );
}
