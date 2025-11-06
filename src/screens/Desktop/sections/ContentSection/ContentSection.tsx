
import { Badge } from "../../../../components/ui/badge";

const steps = [
  {
    number: "1",
    description: "Contact us ",
  },
  {
    number: "2",
    description: "Choose your package and company name",
  },
  
  {
    number: "3",
    description: "Make payment (card or bank transfer)",
  },
  {
    number: "4",
    description: "Join our WhatsApp group for onboarding ",
  },
  {
    number: "5",
    description: "Receive documents in 3-4 days",
  },
  {
    number: "6",
    description: "Start processing in 7-10 days",
  },
];

const ContentSection = (): JSX.Element => {
  return (
    <section className="flex container flex-col items-center sm:gap-[53px] gap-[20px] py-0 w-full my-5 lg:my-52 px-4 sm:px-0">
      <header className="flex flex-col items-start gap-[19.31px] w-full">
        <div className="flex flex-col items-center w-full">
          <h2 className="text-5xl font-medium sm:text-[56px] leading-tight sm:leading-[57.9px]  text-center  font-['Inter'] text-transparent bg-clip-text bg-[radial-gradient(50%_50%_at_44%_21%,rgba(146,67,255,1)_0%,rgba(255,255,255,1)_100%)]">
            Start Your Hong Kong Setup
            <br className="hidden sm:block" />
            in 60 Seconds
          </h2>
        </div>

        <div className="flex flex-col items-center w-full">
          <p className="[font-family:'Segoe_UI_Symbol-Regular',Helvetica] font-normal text-zinc-400 text-[18px] sm:text-[24.1px] text-center tracking-[0] leading-[30px] sm:leading-[33.8px]">
            Here's Exactly What Happens Next:
          </p>
        </div>
      </header>

     <div className="relative grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-y-4 gap-x-4 w-full justify-items-center">
  {/* Horizontal line only on desktop */}
        <img
          className="hidden sm:block absolute top-8 left-1/2 -translate-x-1/2 w-[1552px] h-px object-cover"
          alt="Line"
          src="/line.svg"
        />

        {steps.map((step, index) => (
          <div
            key={index}
            className="flex flex-col items-center gap-2 sm:gap-5 z-10 w-full  lg:mt-0 bg-[#18181C] lg:bg-transparent rounded-[20px] sm:rounded-none sm:p-0 p-4"
          >
            <Badge
              variant="outline"
              className="flex w-[70px] h-[70px] justify-center rounded-full border-[6px] border-[#33234d] bg-[linear-gradient(180deg,#6D05FE_0%,#AD73FF_100%)] p-0"
            >
              <span className="[font-family:'Inter',Helvetica] font-bold text-[#ffffff] text-base ">
                {step.number}
              </span>
            </Badge>

            <div className="flex flex-col items-center  text-center leading-tight">
              <p className="  px-0 lg:px-0 text-[#dfdfdf] text-[14px] lg:text-[20px] ">
                {step.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      
    </section>
  );
};
export default ContentSection