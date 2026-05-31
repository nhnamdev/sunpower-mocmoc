import { useScrollReveal } from '../hooks/useScrollReveal';

export default function ContactSection() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'staggerFade', stagger: 0.15 });

  return (
    <section ref={ref} className="contact-item items-center flex relative w-full bg-[rgb(102,_102,_102)] text-[rgb(241,_241,_241)]">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0"></div>
      <div className="relative w-full z-[1]">
        <div className="flex flex-wrap ml-auto mr-auto max-w-full w-full after:table after:content-['']">
          <div className="flex relative w-full basis-[33.3333%] max-w-[33.3333%]">
            <div className="bg-center bg-no-repeat bg-cover grow ml-auto relative w-full bg-[rgb(68,_81,_155)] p-[30px] shrink-[0]">
              <div className="flex flex-wrap text-left w-full">
                <div className="relative text-left w-10 max-w-[200px] shrink-[0]">
                  <div className="text-left">
                    <div className="text-left">
                      <div className="inline size-full overflow-hidden text-left fill-[rgb(241,_241,_241)] pt-[3.2px] pr-0 pb-0 pl-0">
                        <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fd7c0d9f1346b98469b59d14f02504cbbb7430aee.svg?generation=1780202331077443&alt=media" className="inline size-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grow text-left basis-0 pt-0 pr-0 pb-0 pl-4">
                  <h3 className="font-bold text-left w-full mb-[10px] text-white text-[20px] leading-[32px]">Thời gian mở cửa</h3>
                  <p className="text-left">Thứ 2 – Thứ 6: 09:00 – 18:00</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex relative w-full basis-[33.3333%] max-w-[33.3333%]">
            <div className="bg-center bg-no-repeat bg-cover grow mr-auto relative w-full bg-[rgb(43,_55,_126)] p-[30px] shrink-[0]">
              <div className="flex flex-wrap text-left w-full">
                <div className="relative text-left w-10 max-w-[200px] shrink-[0]">
                  <div className="text-left">
                    <div className="text-left">
                      <div className="inline size-full overflow-hidden text-left fill-[rgb(241,_241,_241)] pt-[3.2px] pr-0 pb-0 pl-0">
                        <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F41767469057b52217a975cdee5cf66b0d1ff376d.svg?generation=1780202331058284&alt=media" className="inline size-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grow text-left basis-0 pt-0 pr-0 pb-0 pl-4">
                  <h3 className="font-bold text-left w-full mb-[10px] text-white text-[20px] leading-[32px]">Địa chỉ</h3>
                  <p className="text-left">54 Đường C1, P.13, Q. Tân Bình, TP. HCM</p>
                </div>
              </div>
            </div>
          </div>
          <div className="flex relative w-full basis-[33.3333%] max-w-[33.3333%]">
            <div className="bg-center bg-no-repeat bg-cover grow mr-auto relative w-full bg-[rgb(20,_31,_92)] p-[30px] shrink-[0]">
              <div className="flex flex-wrap text-left w-full">
                <div className="relative text-left w-10 max-w-[200px] shrink-[0]">
                  <div className="text-left">
                    <div className="text-left">
                      <div className="inline size-full overflow-hidden text-left fill-[rgb(241,_241,_241)] pt-[3.2px] pr-0 pb-0 pl-0">
                        <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F4e50b42be60c4fb9c8fcc57a8c2731cb3a2622cc.svg?generation=1780202331121181&alt=media" className="inline size-full" />
                      </div>
                    </div>
                  </div>
                </div>
                <div className="grow text-left basis-0 pt-0 pr-0 pb-0 pl-4">
                  <h3 className="font-bold text-left w-full mb-[10px] text-white text-[20px] leading-[32px]">Hotline</h3>
                  <p className="text-left">(028) 7777 7999</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
