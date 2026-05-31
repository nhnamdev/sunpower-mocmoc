import { useScrollReveal } from '../hooks/useScrollReveal';

const benefits = [
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fda9081971f5efebdf5ea657335bc185ca433f81e.svg?generation=1780202330756591&alt=media',
    title: 'Tái tạo và Bền vững',
    desc: 'Năng lượng mặt trời là một nguồn tài nguyên tái tạo, có nghĩa là nó sẽ không bao giờ cạn kiệt miễn là mặt trời tiếp tục chiếu sáng, làm cho nó trở thành một nguồn năng lượng bền vững và vô tận.',
  },
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fc3f4830b91c8705875ddab8c7d305a5a61aa9e17.svg?generation=1780202330787088&alt=media',
    title: 'Độc lập năng lượng',
    desc: 'Việc sử dụng năng lượng mặt trời có thể giảm sự phụ thuộc vào nhiên liệu hóa thạch và năng lượng nhập khẩu, cung cấp an ninh năng lượng và sự độc lập lớn hơn cho các quốc gia và cá nhân.',
  },
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F449011797ef3113e243a22633ff06c2cb9b9ba18.svg?generation=1780202330895066&alt=media',
    title: 'Độ tin cậy năng lượng',
    desc: 'Mặt trời là một nguồn năng lượng ổn định và có thể dự đoán được, khiến năng lượng mặt trời đáng tin cậy hơn một số nguồn năng lượng tái tạo khác như năng lượng gió hoặc thủy điện.',
  },
];

export default function MissionSection() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'fadeUp' });
  const benefitsRef = useScrollReveal<HTMLDivElement>({ variant: 'staggerFade', stagger: 0.2 });

  return (
    <section ref={ref} className="items-center flex relative w-full pt-[60px] pr-0 pb-[60px] pl-0">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0"></div>
      <div className="relative w-full z-[1]">
        <div className="flex flex-wrap justify-center ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
          <div className="relative w-full basis-[91.6667%] max-w-[91.6667%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
              <div className="text-center text-black text-[23.2px] leading-[37.12px]">
                <p className="text-center mb-[30.16px]">Sứ mệnh của chúng tôi là thúc đẩy sử dụng năng lượng tái tạo, giảm thiểu tác động môi trường, đồng thời giúp khách hàng giảm chi phí điện năng lâu dài. Hãy cùng chúng tôi xây dựng một tương lai bền vững với những giải pháp năng lượng sạch, hiệu quả và đáng tin cậy.</p>
              </div>
            </div>
          </div>
          <div className="basis-full max-w-full relative w-full pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
              <div className="relative w-full">
                <div className="overflow-hidden relative text-[rgb(241,_241,_241)]">
                  <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F5c11725b5af570ff62c504d3e36a376c99b9d0b6.png?generation=1780202330804339&alt=media" className="inline-block max-w-full overflow-clip align-middle w-full aspect-[auto_1920_/_579]" style={{ textDecoration: 'none' }} />
                </div>
              </div>
            </div>
          </div>
        </div>
        <div ref={benefitsRef} className="flex flex-wrap ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
          {benefits.map((b, i) => (
            <div key={i} className="benefit-item relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
              <div className={`bg-center bg-no-repeat bg-cover ${i === 0 ? 'ml-auto' : 'mr-auto'} relative w-full`}>
                <div className="flex flex-wrap text-left w-full">
                  <div className="relative text-left w-[60px] max-w-[200px] shrink-[0]">
                    <div className="text-left">
                      <div className="text-left text-[rgb(68,_81,_155)]">
                        <div className="inline size-full overflow-hidden text-left fill-[rgb(68,_81,_155)] pt-[3.2px] pr-0 pb-0 pl-0">
                          <img src={b.img} className="inline size-full" />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="grow text-left basis-0 pt-0 pr-0 pb-0 pl-4">
                    <h3 className="font-bold text-left w-full mb-[10px] text-[rgb(34,_34,_34)] text-[20px] leading-[32px]">{b.title}</h3>
                    <p className="text-left">{b.desc}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
