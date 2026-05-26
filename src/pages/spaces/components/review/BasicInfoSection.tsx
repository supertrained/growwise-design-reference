
interface BasicInfoSectionProps {
  formData: any;
  changes: any;
}

const BasicInfoSection = ({ formData, changes }: BasicInfoSectionProps) => {
  return (
    <div className="space-y-4 py-4 px-4 rounded-lg bg-gray-50">
      <h3 className="font-semibold text-emerald-700 border-b border-emerald-200 pb-2">Basic Information</h3>
      <div className="grid grid-cols-2 gap-4 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-500">Name:</span>
          <span className={`font-medium ${changes.name ? 'text-emerald-700' : ''}`}>{formData.name}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-500">Type:</span>
          <span className={`font-medium ${changes.is_indoor ? 'text-emerald-700' : ''}`}>{formData.is_indoor ? "Indoor" : "Outdoor"}</span>
        </div>
      </div>
    </div>
  );
};

export default BasicInfoSection;
