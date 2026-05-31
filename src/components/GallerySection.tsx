import { useScrollReveal } from '../hooks/useScrollReveal';

export default function GallerySection() {
  const ref = useScrollReveal<HTMLElement>({ variant: 'scaleIn' });

  return (
    <section ref={ref} className="items-center flex relative w-full pt-[30px] pr-0 pb-[30px] pl-0">
      <div className="size-full overflow-hidden absolute left-0 top-0 right-0 bottom-0"></div>
      <div className="relative w-full z-[1]">
        <div>
          <div className="ml-auto mr-auto relative w-full h-[600px] max-w-[1312.5px] after:table after:content-['']">
            <div className="gallery-item absolute w-full h-[300px] left-0 top-0 max-w-[25%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full ml-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Fa33187949d2b4f069eabc5f2c1f31e0e0d0c3c57.jpg?generation=1780202330734876&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_1060_/_706]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gallery-item absolute w-full h-[300px] left-[328px] top-0 max-w-[50%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full mr-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F93ca9141aae5a074e9619d676dc0cb0a1eb25ec0.jpg?generation=1780202330745467&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_1480_/_482]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gallery-item absolute w-full h-[600px] left-[984px] top-0 max-w-[25%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full mr-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F47c5cb221aaa5ebd98a46b54026fa1df0fb96d55.jpg?generation=1780202330768486&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_960_/_1320]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gallery-item absolute w-full h-[300px] left-0 top-[300px] max-w-[25%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full mr-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff51c246838a0be039f25cd1ac23d03445bb3b6b1.jpg?generation=1780202330748905&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_1060_/_706]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gallery-item absolute w-full h-[300px] left-[328px] top-[300px] max-w-[25%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full mr-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2Ff17ca09266e2489438f08ec94b1f0c32a7a510e5.jpg?generation=1780202330746869&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_1060_/_706]" />
                  </div>
                </div>
              </div>
            </div>
            <div className="gallery-item absolute w-full h-[300px] left-[656px] top-[300px] max-w-[25%] pt-0 pr-[9.8px] pb-[19.6px] pl-[9.8px]">
              <div className="bg-center bg-no-repeat bg-cover size-full mr-auto relative">
                <div className="size-full object-cover absolute top-0 bottom-0">
                  <div className="size-full object-cover overflow-hidden absolute top-0 bottom-0 text-[rgb(241,_241,_241)]">
                    <img src="https://storage.googleapis.com/download/storage/v1/b/prd-storytodesign.appspot.com/o/h2d-ext-asset%2F126c14488e7968e6a20d937fac69b02cf0780b5f.jpg?generation=1780202330747957&alt=media" className="block size-full max-w-full object-cover overflow-clip absolute align-middle top-0 bottom-0 aspect-[auto_1060_/_706]" />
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
