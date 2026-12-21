import { X } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogClose,
  DialogFooter,
  DialogTitle,
  DialogDescription,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import DicraLogoNew from '@/assets/image/common/dicra-logo-new.png';

const USE_NEW_LOGO = true;

interface StartupModalProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  coverImg: string;
  logoImg: string;
  useNewLogo?: boolean;
}

const StartupModal: React.FC<StartupModalProps> = ({
  isOpen,
  onOpenChange,
  coverImg,
  logoImg,
  useNewLogo = USE_NEW_LOGO,
}) => {
  const currentLogo = useNewLogo ? DicraLogoNew : logoImg;

  return (
    <>
      {/* Desktop Dialog */}
      <Dialog open={isOpen} onOpenChange={onOpenChange}>
        <DialogContent className="z-[9999] w-[90vw]! sm:w-[75vw]! max-w-none! h-auto max-sm:max-h-[90vh]! rounded-xl p-0 flex flex-col overflow-hidden [&>button]:hidden border-0">
          <div className="relative w-full h-44 sm:h-50 shrink-0">
            <img
              src={coverImg}
              alt="cover image"
              className="w-full h-full object-cover rounded-t-xl"
            />

            <div className="absolute inset-0 bg-[#c47c555a] rounded-t-xl"></div>

            <div className="absolute top-3 left-5 flex flex-row gap-2">
              <img
                src={currentLogo}
                className={`${useNewLogo ? 'h-10 sm:h-12' : 'h-9 sm:h-11'} w-auto self-center object-contain`}
                alt="Logo"
              />
            </div>

            <DialogClose asChild>
              <button
                className="absolute top-4 right-4 p-2 rounded-full bg-white/80 hover:bg-white shadow"
                aria-label="Close dialog"
              >
                <X size={24} className="text-gray-800" />
              </button>
            </DialogClose>

            <DialogTitle className="absolute bottom-4 left-5 right-5 flex items-center text-white text-2xl sm:text-[38px] font-semibold leading-tight">
              <span>Livestock Dashboard</span>
            </DialogTitle>
          </div>

          <DialogDescription className="sr-only">
            Welcome to the DiCRA Livestock Dashboard portal providing predictive
            insights and trend analyses for cattle heat index across India.
          </DialogDescription>

          <div className="flex-1 overflow-y-auto px-6 py-4 text-justify leading-relaxed">
            <span className="font-normal text-[16px] sm:text-[14px] md:text-[16px] lg:text-[18px] leading-6.5 mb-4 text-justify">
              <p className="mb-6">
                {/* DiCRA, in collaboration with NABARD and PMFBY, has developed the
                Livestock Dashboard Portal - a platform that provides predictive
                insights and trend analyses for a variety of cattle heat index
                across multiple states and regions in India. */}
                DiCRA, has developed a Livestock Portal - a platform that
                provides Cattle Heat Load index insights, trends & 7-day
                forecasts. Alongside providing Livestock population stats at a
                pan-India scale.
              </p>
              <p>
                At present, the portal hosts a Cattle Lead Heat Load index model
                for major livestock cattle, with plans to expand in the future.
              </p>
            </span>
          </div>

          <DialogFooter className="border-t px-6 py-4">
            <div className="flex flex-col sm:flex-row justify-center items-center w-full gap-4">
              <DialogClose asChild>
                <Button
                  variant="outline"
                  className="w-full sm:w-auto bg-custom-green 
                      hover:bg-[#F2E4D9] hover:text-black text-white h-12.5 px-6 bg-[#C47B55] hc:bg-[#AB613B]"
                  onClick={() => onOpenChange(false)}
                >
                  Explore
                </Button>
              </DialogClose>
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Mobile-only warning */}
      {/* <div className="block lg:hidden">
        <div className="fixed inset-0 z-9999 flex flex-col">
          <div className="relative w-full h-[25vh]">
            <img
              src={coverImg}
              alt="cover image"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-[#c47c555a]"></div>

            <img
              src={logoImg}
              className="absolute top-4 left-4 h-8 w-auto"
              alt="Logo"
            />

            <h1 className="absolute top-[80%] left-5 flex items-center text-white text-[22px] font-semibold">
              <span>Livestock Dashboard</span>
              <span
                style={{
                  backgroundColor: '#C47B55',
                  color: 'white',
                  fontSize: '10px',
                  fontWeight: 700,
                  padding: '4px 8px',
                  borderRadius: '3px',
                  lineHeight: 1,
                  marginLeft: '12px',
                }}
              >
                BETA
              </span>
            </h1>
          </div>

          <div className="flex-1 flex items-center justify-center px-6 text-center bg-white">
            <p className="text-gray-800 text-[18px] leading-relaxed font-medium">
              This application isn't fully supported on mobile devices. <br />
              Please access it from a desktop for the best experience.
            </p>
          </div>
        </div>
      </div> */}
    </>
  );
};

export default StartupModal;
