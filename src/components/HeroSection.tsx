import { useScrollReveal } from '../hooks/useScrollReveal';

const features = [
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fbd10a2ea34ee8e8ebc73eb3b56898ffec0f5816d.svg?generation=1780202330565304&alt=media', title: 'Chuyên nghiệp' },
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F411777a6037beab4385ba34024690b3ef79830d0.svg?generation=1780202330591891&alt=media', title: 'Dễ dàng lắp đặt' },
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F66c08debc4bc25a3bde867390f768a185a334dfc.svg?generation=1780202330593942&alt=media', title: 'Tư vấn miễn phí' },
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F71c11d0b6c3377dd8f10aa573d0c0a798424d014.svg?generation=1780202330574748&alt=media', title: 'Giá cạnh tranh' },
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F3f92a5cedd635913939ada42c278aa74d674d5d5.svg?generation=1780202330580306&alt=media', title: 'Chất lượng đảm bảo' },
  { img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fa36e562ec1f3d57d6dbec469d0c8f610ca466409.svg?generation=1780202330731386&alt=media', title: 'Hỗ trợ 24/7' },
];

export default function HeroSection() {
  const sectionRef = useScrollReveal<HTMLElement>({ variant: 'fadeUp' });
  const featuresRef = useScrollReveal<HTMLDivElement>({ variant: 'fadeUp', delay: 0.3 });

  return (
    <section ref={sectionRef} className="items-center flex overflow-hidden relative w-full bg-[rgb(102,_102,_102)] text-[rgb(241,_241,_241)] pt-[30px] pr-0 pb-[30px] pl-0">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0">
        <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F78ad592a755317b70b1d2c02b6e50c7a3002a44d.jpg?generation=1780202330582296&alt=media" className="hero-bg block size-full max-w-full object-cover overflow-clip absolute align-middle left-0 top-0 aspect-[auto_1920_/_1080]" />
      </div>
      <div className="relative w-full z-[1]">
        <div className="pt-[120px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
        <div className="items-center self-center flex flex-wrap justify-center ml-auto mr-auto align-middle w-full max-w-[1320px] after:table after:content-['']">
          <div className="relative w-full basis-[66.6667%] max-w-[66.6667%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
              <div className="text-[64px] leading-[102.4px]">
                <h1 className="font-bold w-full mb-[54.4px] text-white text-[108.8px] leading-[141.44px]">Giải pháp công nghiệp năng lượng mặt trời</h1>
              </div>
            </div>
          </div>
          <div className="relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
              <div className="relative">
                <div className="relative">
                  <div className="overflow-hidden relative w-full h-[187.422px]">
                    <div className="size-full absolute left-0 translate-x-[3.66%]">
                      <div className="flex flex-wrap absolute w-full left-[0%] ml-[-15px] mr-[-15px] max-w-[1320px] after:table after:content-['']">
                        <div className="basis-full max-w-full relative w-full pt-0 pr-[15px] pb-[30px] pl-[15px]">
                          <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
                            <div className="flex flex-wrap text-left w-full">
                              <div className="grow text-left basis-0">
                                <div className="mr-auto overflow-hidden relative text-left w-[80.96px] h-4 mt-[8px] mb-[8px] leading-[16px]" style={{ fontFamily: 'fl-icons' }}>
                                  <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-0 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                  <span className="block overflow-hidden absolute text-left w-full h-[10px] left-0 top-0 pt-6 pr-0 pb-0 pl-0">
                                    <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-2 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                    <strong className="font-bold text-left"></strong>
                                  </span>
                                </div>
                                <div className="italic text-left leading-[22.4px]">
                                  <p className="italic text-left mb-[20.8px]">"Đội ngũ chuyên nghiệp, tư vấn tận tâm và luôn đồng hành cùng khách hàng trong mọi giai đoạn triển khai."</p>
                                  <p className="italic text-left">Nguyệt Ánh</p>
                                </div>
                                <div className="text-left pt-[15px] pr-0 pb-0 pl-0">
                                  <strong className="font-bold text-left"></strong>
                                  <span className="text-left"></span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap absolute w-full left-[92.68%] ml-[-15px] mr-[-15px] max-w-[1320px] opacity-[0] after:table after:content-['']">
                        <div className="basis-full max-w-full relative w-full pt-0 pr-[15px] pb-[30px] pl-[15px]">
                          <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
                            <div className="flex flex-wrap text-left w-full">
                              <div className="grow text-left basis-0">
                                <div className="mr-auto overflow-hidden relative text-left w-[80.96px] h-4 mt-[8px] mb-[8px] leading-[16px]" style={{ fontFamily: 'fl-icons' }}>
                                  <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-0 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                  <span className="block overflow-hidden absolute text-left w-full h-[10px] left-0 top-0 pt-6 pr-0 pb-0 pl-0">
                                    <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-2 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                    <strong className="font-bold text-left"></strong>
                                  </span>
                                </div>
                                <div className="italic text-left leading-[22.4px]">
                                  <p className="italic text-left mb-[20.8px]">"Công ty sử dụng công nghệ tiên tiến để mang lại hiệu suất cao nhất trong từng dự án năng lượng mặt trời."</p>
                                  <p className="italic text-left">Nguyệt Ánh</p>
                                </div>
                                <div className="text-left pt-[15px] pr-0 pb-0 pl-0">
                                  <strong className="font-bold text-left"></strong>
                                  <span className="text-left"></span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="flex flex-wrap absolute w-full left-[-92.68%] ml-[-15px] mr-[-15px] max-w-[1320px] opacity-[0] after:table after:content-['']">
                        <div className="basis-full max-w-full relative w-full pt-0 pr-[15px] pb-[30px] pl-[15px]">
                          <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
                            <div className="flex flex-wrap text-left w-full">
                              <div className="grow text-left basis-0">
                                <div className="mr-auto overflow-hidden relative text-left w-[80.96px] h-4 mt-[8px] mb-[8px] leading-[16px]" style={{ fontFamily: 'fl-icons' }}>
                                  <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-0 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                  <span className="block overflow-hidden absolute text-left w-full h-[10px] left-0 top-0 pt-6 pr-0 pb-0 pl-0">
                                    <span className="block absolute text-left w-20 h-4 left-0 top-0 right-[0.953125px] bottom-2 origin-[40px_8px] text-[rgb(252,_192,_50)] content-['']" style={{ textDecoration: 'rgb(252, 192, 50)' }}></span>
                                    <strong className="font-bold text-left"></strong>
                                  </span>
                                </div>
                                <div className="italic text-left leading-[22.4px]">
                                  <p className="italic text-left mb-[20.8px]">"Công ty đã mang đến những giải pháp tối ưu, góp phần giúp khách hàng Energy Flex Fund tiết kiệm chi phí và bảo vệ môi trường."</p>
                                  <p className="italic text-left">Thanh Mai</p>
                                </div>
                                <div className="text-left pt-[15px] pr-0 pb-0 pl-0">
                                  <strong className="font-bold text-left"></strong>
                                  <span className="text-left"></span>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <button aria-label="Previous" className="font-bold max-w-full absolute right-full text-center uppercase align-middle w-9 top-[40%] bottom-[40%] bg-black/0 text-white text-[15.52px] tracking-[0.4656px] leading-[37.248px] min-h-[38.8px] opacity-[0]" style={{ appearance: 'button' }}>
                    <div className="max-h-full max-w-full overflow-hidden absolute text-center uppercase w-full left-[50%] top-[50%] fill-white p-[7.1875px] translate-x-[-50%] translate-y-[-50%]">
                      <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F8a76b7256af6953d209959d25bae57b585b8df20.svg?generation=1780202330617501&alt=media" className="block size-full" />
                    </div>
                  </button>
                  <button aria-label="Next" className="font-bold left-full max-w-full absolute text-center uppercase align-middle w-9 top-[40%] bottom-[40%] bg-black/0 text-white text-[15.52px] tracking-[0.4656px] leading-[37.248px] min-h-[38.8px] opacity-[0]" style={{ appearance: 'button' }}>
                    <div className="max-h-full max-w-full overflow-hidden absolute text-center uppercase w-full left-[50%] top-[50%] fill-white p-[7.1875px] translate-x-[-50%] translate-y-[-50%]">
                      <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F2b1c5b9b4226b847a9f659dbd33b2e5ca9159e8f.svg?generation=1780202330579487&alt=media" className="block size-full" />
                    </div>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div ref={featuresRef} className="flex flex-wrap ml-auto mr-auto w-full max-w-[1290px] after:table after:content-['']">
          {features.map((f, i) => (
            <div key={i} className="feature-item relative w-full basis-[16.6667%] max-w-[16.6667%]">
              <div className={`bg-center bg-no-repeat bg-cover ${i === 0 ? 'ml-auto' : 'mr-auto'} relative w-full`}>
                <div className="text-center">
                  <div className="ml-auto mr-auto max-w-full relative text-center w-[60px] mb-[16px]">
                    <div className="ml-auto mr-auto text-center">
                      <div className="text-center">
                        <div className="inline size-full overflow-hidden text-center fill-[rgb(241,_241,_241)] pt-[3.2px] pr-0 pb-0 pl-0">
                          <img src={f.img} className="inline size-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="ml-auto mr-auto text-center">
                    <h3 className="font-bold text-center w-full text-white text-[20px] leading-[32px]">{f.title}</h3>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-[90px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
      </div>
    </section>
  );
}
