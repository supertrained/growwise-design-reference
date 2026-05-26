
import { UseFormReturn } from "react-hook-form";
import * as z from "zod";
import { outdoorEnvironmentSchema } from "../schemas/addSpaceSchemas";
import { useLightDistributionLogic } from "./light-distribution/hooks/useLightDistributionLogic";
import { lightTypes } from "./light-distribution/constants";
import LightTypeSlider from "./light-distribution/components/LightTypeSlider";
import { Season } from "./light-distribution/types";

interface LightDistributionSlidersProps {
  form: UseFormReturn<z.infer<typeof outdoorEnvironmentSchema>>;
  season: Season;
  seasonLabel: string;
}

const LightDistributionSliders = ({ form, season, seasonLabel }: LightDistributionSlidersProps) => {
  const {
    currentDistribution,
    updateHours
  } = useLightDistributionLogic(form, season);

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <h4 className="text-md font-medium text-orange-600">{seasonLabel} Light Distribution</h4>
      </div>

      <div className="space-y-4">
        {lightTypes.map((lightType) => (
          <LightTypeSlider
            key={lightType.key}
            form={form}
            season={season}
            lightType={lightType}
            currentValue={currentDistribution?.[lightType.key] || 0}
            onValueChange={(value) => updateHours(lightType.key, value)}
          />
        ))}
      </div>
    </div>
  );
};

export default LightDistributionSliders;
