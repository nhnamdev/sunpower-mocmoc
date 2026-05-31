import { useScrollReveal } from '../hooks/useScrollReveal';

const services = [
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F55c0dc8f375089078215650b3a8f233dfbc21824.jpg?generation=1780202331021662&alt=media',
    title: 'Lắp đặt pin năng lượng mặt trời',
    desc: 'Chúng tôi cung cấp dịch vụ lắp đặt pin năng lượng mặt trời chất lượng cao, giúp tiết kiệm chi phí điện năng, giảm thiểu tác động đến môi trường và mang lại giải pháp năng lượng bền vững cho gia đình, doanh nghiệp. Đội ngũ kỹ thuật viên chuyên nghiệp của chúng tôi cam kết lắp đặt nhanh chóng, hiệu quả và bảo trì hệ thống định kỳ, đảm bảo bạn luôn sử dụng nguồn năng lượng sạch ổn định và tiết kiệm. \u00a0',
  },
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fcf71a11ebb50ebbcbadaaf9cbfc6bc5e10c601b5.jpg?generation=1780202330907522&alt=media',
    title: 'Thiết kế hệ thống năng lượng mặt trời',
    desc: 'Chúng tôi cung cấp dịch vụ thiết kế hệ thống năng lượng mặt trời chuyên nghiệp, giúp tối ưu hóa hiệu quả sử dụng năng lượng, giảm chi phí điện và bảo vệ môi trường. Đội ngũ kỹ sư giàu kinh nghiệm sẽ phân tích nhu cầu sử dụng và điều kiện lắp đặt để thiết kế hệ thống phù hợp nhất, đảm bảo hiệu suất tối đa và tuổi thọ lâu dài. Với giải pháp năng lượng bền vững, bạn sẽ tiết kiệm được chi phí lâu dài và góp phần vào việc bảo vệ hành tinh. \u00a0',
  },
  {
    img: 'https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff53ac6ab8986eed9b62224f2be954f64abc48b21.jpg?generation=1780202330919499&alt=media',
    title: 'Bảo trì pin mặt trời',
    desc: 'Chúng tôi cung cấp dịch vụ bảo trì pin năng lượng mặt trời chuyên nghiệp, giúp duy trì hiệu suất tối ưu và kéo dài tuổi thọ của hệ thống. Đội ngũ kỹ thuật viên giàu kinh nghiệm sẽ thực hiện kiểm tra, vệ sinh, bảo dưỡng và sửa chữa định kỳ, đảm bảo hệ thống hoạt động ổn định, tiết kiệm năng lượng và giảm thiểu sự cố. Với dịch vụ bảo trì định kỳ, bạn sẽ luôn yên tâm về hiệu quả lâu dài của hệ thống, đồng thời bảo vệ môi trường và tiết kiệm. \u00a0',
  },
];

export default function ServicesSection() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'fadeUp' });
  const cardsRef = useScrollReveal<HTMLDivElement>({ variant: 'staggerFade', stagger: 0.2 });
  const ctaRef = useScrollReveal<HTMLDivElement>({ variant: 'scaleIn' });

  return (
    <section ref={ref} className="items-center flex relative w-full pt-[60px] pr-0 pb-0 pl-0">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0">
        <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fb2f0ca6574199d9612b43fd42c9401aa62e4db65.jpg?generation=1780202330891024&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle left-0 top-0 aspect-[auto_1920_/_1080]" />
      </div>
      <div className="relative w-full z-[1]">
        <div className="flex flex-wrap ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
          <div className="basis-full max-w-full relative w-full pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
              <div className="text-center text-white text-[20.8px] leading-[33.28px]">
                <h2 className="font-bold text-center w-full mb-[16.64px] text-[33.28px] leading-[43.264px]">Dịch vụ của chúng tôi</h2>
              </div>
            </div>
          </div>
        </div>
        <div ref={cardsRef} className="flex flex-wrap ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
          {services.map((s, i) => (
            <div key={i} className="service-card flex relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
              <div className={`bg-center bg-no-repeat bg-cover grow ${i === 0 ? 'ml-auto' : 'mr-auto'} relative w-full bg-white shrink-[0]`}>
                <div className="ml-auto mr-auto relative w-full">
                  <div className="ml-auto mr-auto overflow-hidden relative">
                    <div>
                      <img src={s.img} className="inline-block ml-auto mr-auto max-w-full overflow-clip align-middle w-full aspect-[auto_800_/_533]" style={{ textDecoration: 'none' }} />
                    </div>
                  </div>
                  <div className="relative text-center w-full text-[14.4px] leading-[23.04px] p-10">
                    <div className="ml-auto mr-auto text-center">
                      <div className="ml-auto mr-auto text-left text-[19.2px] leading-[30.72px]">
                        <h3 className="font-bold text-left w-full mt-[2.4px] mb-[2.4px] text-[rgb(34,_34,_34)] text-[24px] leading-[31.2px]">{s.title}</h3>
                      </div>
                      <div className="ml-auto mr-auto text-center pt-[15px] pr-0 pb-0 pl-0 after:table after:text-center after:content-['']"></div>
                      <div className="ml-auto mr-auto text-left">
                        <p className="text-justify mt-[1.44px] mb-[1.44px]">{s.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="pt-[60px] pr-0 pb-0 pl-0 after:table after:content-['']"></div>
        <div ref={ctaRef} className="items-center self-center flex flex-wrap justify-center ml-auto mr-auto align-middle w-full max-w-[1290px] after:table after:content-['']">
          <div className="basis-full max-w-full relative w-full">
            <div className="bg-center bg-no-repeat bg-cover relative w-full mb-[-80px] bg-[rgb(107,_180,_54)] text-[rgb(241,_241,_241)] p-10">
              <div className="items-center self-center flex flex-wrap align-middle ml-[-15px] mr-[-15px] max-w-[1320px] after:table after:content-['']">
                <div className="relative w-full basis-[66.6667%] max-w-[66.6667%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
                  <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
                    <div className="text-white text-[19.2px] leading-[30.72px]">
                      <h3 className="font-bold w-full mb-[12px] text-[24px] leading-[38.4px]">Cần bất kỳ trợ giúp dịch vụ năng lượng mặt trời? Hãy liên hệ với chúng tôi ngay bây giờ.</h3>
                    </div>
                  </div>
                </div>
                <div className="relative w-full basis-[33.3333%] max-w-[33.3333%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
                  <div className="bg-center bg-no-repeat bg-cover relative text-right w-full mb-[-30px]">
                    <a className="cta-btn border inline-block font-bold max-w-full relative text-center align-middle mb-[15.52px] bg-[rgb(68,_81,_155)] border-black/5 text-white text-[15.52px] tracking-[0.4656px] leading-[37.248px] min-h-[38.8px] pt-0 pr-[18.624px] pb-0 pl-[18.624px] rounded-[0.3125rem]" style={{ textDecoration: 'none' }}>
                      <span className="inline-block text-center leading-[24.832px]" style={{ textDecoration: 'none' }}>Liên hệ ngay</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
