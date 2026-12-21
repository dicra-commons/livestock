/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useState } from 'react';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Palette } from 'lucide-react';

import ColorScale from './ColorIndexScale';
import ColorscalePaletteSelector from './PaletteSelector/ColorScalePaletteSelector';
import { BUILTINS } from './constants';
import { useDispatch, useSelector } from 'react-redux';
import { selectLayerDetails } from '@/redux/slices/rasterSlice';
import {
  selectColorRamp,
  selectOnlyDppdColorRamp,
  selectOtherDppdColorRamp,
  setColorRamp,
  setOnlyDppdColorRamp,
  setOtherDppdColorRamp,
} from '@/redux/slices/unsavedSlices';

const ColorPicker: any = () => {
  const dispatch = useDispatch();
  const currentLayerDetails: any = useSelector(selectLayerDetails);

  const defaultRamp = useSelector(selectColorRamp);
  const onlyDppdRamp = useSelector(selectOnlyDppdColorRamp);
  const otherDppdRamp = useSelector(selectOtherDppdColorRamp);

  const Lname = currentLayerDetails?.layer_name;

  const [selectedScale, setSelectedScale] = useState<any>([]);

  useEffect(() => {
    if (!Lname) return;

    const palette = [
      'NDWI_DPPD',
      'LAI_DPPD',
      'NDVI_DPPD',
      'LST_DPPD',
      'NO2_DPPD',
      'PM25_DPPD',
      'SOIL_M_DEV',
    ].includes(Lname)
      ? otherDppdRamp
      : Lname === 'DPPD'
      ? onlyDppdRamp
      : defaultRamp;

    setSelectedScale(palette);
  }, [Lname, defaultRamp, onlyDppdRamp, otherDppdRamp]);

  const [open, setOpen] = useState<any>(false);

  /**
   * HANDLE SCALE CLICK
   * */
  const handleScaleClick = (scale: any) => {
    setSelectedScale(scale);

    // console.log('Selected Scale:', scale);

    dispatch(setColorRamp(scale));
    dispatch(setOnlyDppdColorRamp(scale));
    dispatch(setOtherDppdColorRamp(scale));
  };

  /**
   * Determine color type (Sequential/Divergent)
   * */
  const getColorscaleType = () => {
    const name: any = currentLayerDetails?.colorBarName ?? '';

    if ((BUILTINS.Sequential as any)[name]) return 'Sequential';

    if ((BUILTINS.Divergent as any)[name]) return 'Divergent';

    return 'Sequential'; // fallback
  };

  const colorscaleType: any = getColorscaleType();

  return (
    <div className="w-full flex flex-col gap-4">
      {/* CURRENT LAYER */}

      <div className="flex items-center justify-between gap-2">
        <ColorScale colorscale={selectedScale} onClick={handleScaleClick} />

        {/* PALETTE POPOVER BUTTON */}
        <Popover open={open} onOpenChange={setOpen}>
          <PopoverTrigger asChild>
            <Button variant="ghost" className="rounded-sm hover:cursor-pointer">
              <Palette className="w-2 h-2 " />
            </Button>
          </PopoverTrigger>

          <PopoverContent
            side="right"
            className={`
  w-80
  p-3
  rounded-md
  bg-white/35
  backdrop-blur-2xl
  border border-white/30
  shadow-[0_10px_30px_rgba(0,0,0,0.18)]
  space-y-3
  sm:max-w-[280px]
  mb-[7%]
  ml-[10%]
`}
          >
            <ScrollArea className="h-80 pr-2 thin-scrollbar">
              <ColorscalePaletteSelector
                colorscaleType={colorscaleType}
                onClick={(scale: any) => {
                  handleScaleClick(scale);
                  setOpen(false);
                }}
                previousColorscale={selectedScale}
                customBreakpoints={[0, 20, 40, 60, 80, 100]}
                nSwatches={9}
                cubehelix={null}
                updateCubehelix={() => {}}
                updateBreakpointArray={() => {}}
                scaleLength={9}
              />
            </ScrollArea>
          </PopoverContent>
        </Popover>
      </div>
    </div>
  );
};

export default ColorPicker;
