import { useScrollReveal } from '../hooks/useScrollReveal';

const faqs = [
  { id: 'nang-luong-mat-troi-la-gi', question: 'Năng lượng mặt trời là gì và tại sao nên sử dụng?', answer: 'Năng lượng mặt trời là nguồn năng lượng tái tạo được thu thập từ ánh sáng mặt trời và chuyển thành điện năng bằng các tấm pin năng lượng mặt trời. Sử dụng năng lượng mặt trời giúp giảm chi phí điện, bảo vệ môi trường và giảm sự phụ thuộc vào các nguồn năng lượng hóa thạch.' },
  { id: 'loi-ich-cua-he-thong-nang-luong-mat-troi', question: 'Lợi ích của hệ thống năng lượng mặt trời là gì?', answer: 'Hệ thống năng lượng mặt trời giúp tiết kiệm chi phí điện năng lâu dài, bảo vệ môi trường bằng cách giảm phát thải CO2, và giảm thiểu sự phụ thuộc vào các nguồn điện truyền thống. Nó cũng giúp tăng giá trị tài sản của bạn và cung cấp nguồn điện ổn định.' },
  { id: 'he-thong-nang-luong-mat-troi-phu-hop-voi-mai-nha', question: 'Hệ thống năng lượng mặt trời có phù hợp với mọi loại mái nhà không?', answer: 'Hệ thống năng lượng mặt trời có thể lắp đặt trên nhiều loại mái nhà, nhưng sẽ phù hợp nhất với mái có độ nghiêng vừa phải và không bị che khuất bởi cây cối hoặc tòa nhà khác. Chúng tôi sẽ đánh giá mái nhà của bạn và tư vấn giải pháp tối ưu.' },
  { id: 'he-thong-nang-luong-mat-troi-hoat-dong-trong-ngay-may', question: 'Hệ thống năng lượng mặt trời có thể hoạt động trong những ngày trời mây không?', answer: 'Có! Mặc dù hệ thống năng lượng mặt trời hoạt động hiệu quả nhất khi có ánh sáng mặt trời trực tiếp, nhưng chúng vẫn có thể tạo ra điện trong những ngày trời mây hoặc có ánh sáng yếu, mặc dù công suất sẽ thấp hơn so với khi trời nắng.' },
  { id: 'chi-phi-lap-dat-he-thong-nang-luong-mat-troi', question: 'Chi phí lắp đặt hệ thống năng lượng mặt trời là bao nhiêu?', answer: 'Chi phí lắp đặt hệ thống năng lượng mặt trời phụ thuộc vào nhiều yếu tố, bao gồm diện tích mái nhà, số lượng và công suất của tấm pin mặt trời. Tuy nhiên, chi phí này sẽ được bù đắp nhanh chóng qua việc tiết kiệm điện năng và giảm hóa đơn điện.' },
  { id: 'bao-tri-he-thong-nang-luong-mat-troi', question: 'Có cần bảo trì hệ thống năng lượng mặt trời không?', answer: 'Hệ thống năng lượng mặt trời cần được bảo trì định kỳ để đảm bảo hoạt động hiệu quả. Việc vệ sinh tấm pin và kiểm tra các bộ phận của hệ thống sẽ giúp kéo dài tuổi thọ và tối ưu hóa hiệu suất của hệ thống.' },
  { id: 'thoi-gian-hoan-von', question: 'Thời gian hoàn vốn khi lắp đặt năng lượng mặt trời là bao lâu?', answer: 'Thời gian hoàn vốn của hệ thống năng lượng mặt trời thường dao động từ 5 đến 7 năm, tùy thuộc vào mức độ tiết kiệm điện và chi phí lắp đặt. Sau thời gian này, bạn sẽ bắt đầu tiết kiệm được chi phí điện hàng tháng.' },
];

export default function FAQSection() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'fadeUp' });
  const itemsRef = useScrollReveal<HTMLDivElement>({ variant: 'staggerFade', stagger: 0.1 });

  return (
    <section ref={ref} className="items-center flex relative w-full pt-[60px] pr-0 pb-[60px] pl-0">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0"></div>
      <div className="relative w-full z-[1]">
        <div className="flex flex-wrap justify-center ml-auto mr-auto w-full max-w-[1320px] after:table after:content-['']">
          <div className="relative w-full basis-[75%] max-w-[75%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover ml-auto relative w-full">
              <div className="text-center text-[20.8px] leading-[33.28px]">
                <h2 className="font-bold text-center w-full mb-[16.64px] text-[rgb(34,_34,_34)] text-[33.28px] leading-[43.264px]">Câu hỏi thường gặp</h2>
              </div>
            </div>
          </div>
          <div ref={itemsRef} className="relative w-full basis-[75%] max-w-[75%] pt-0 pr-[15px] pb-[30px] pl-[15px]">
            <div className="bg-center bg-no-repeat bg-cover mr-auto relative w-full">
              <div>
                {faqs.map((faq, i) => (
                  <div key={faq.id} className="faq-item border border-[rgb(221,_221,_221)]">
                    <a href={`https://8470.matbao.website/#accordion-item-${faq.id}?`} className={`block relative text-[17.6px] leading-[28.16px] pt-[22.88px] pr-[22.88px] pb-[10.56px] pl-[22.88px] ${i === 0 ? 'font-bold text-[rgb(68,_81,_155)]' : ''}`}>
                      <button aria-label="Chuyển đổi" className={`border max-w-full absolute text-center uppercase align-middle w-[39.2656px] h-[25.608px] top-[5.1216px] right-0 mr-[5px] origin-[50%_47%] bg-black/0 border-black/0 text-[17.072px] tracking-[0.51216px] leading-[17.072px] min-h-[42.68px] ${i === 0 ? 'font-black -rotate-180' : 'font-bold opacity-[0.6]'} rounded-[62.4375rem]`} style={{ appearance: 'button' }}>
                        <i className="inline-block font-normal relative text-center align-middle top-[-1.5px] text-[30.7296px] leading-[36.8755px]" style={{ fontFamily: 'fl-icons', textDecoration: 'none' }}>
                          <span className="text-center origin-[0px_0px] content-['']" style={{ textDecoration: i === 0 ? 'rgb(68, 81, 155)' : 'rgb(96, 96, 96)' }}></span>
                        </i>
                      </button>
                      <span>{faq.question}</span>
                    </a>
                    {faq.answer && (
                      <div className="pt-[9.6px] pr-[20.8px] pb-[9.6px] pl-[20.8px]">
                        <p className="mb-[20.8px]">{faq.answer}</p>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
