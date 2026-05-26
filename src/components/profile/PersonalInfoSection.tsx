
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface PersonalInfoSectionProps {
  profileData: {
    first_name: string;
    last_name: string;
  };
  onProfileDataChange: (data: any) => void;
  onUpdate: () => void;
  isUpdating: boolean;
}

const PersonalInfoSection = ({
  profileData,
  onProfileDataChange,
  onUpdate,
  isUpdating
}: PersonalInfoSectionProps) => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>
          Update your personal details and preferences
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <Label htmlFor="first_name">First Name</Label>
            <Input
              id="first_name"
              value={profileData.first_name}
              onChange={(e) => onProfileDataChange(prev => ({ ...prev, first_name: e.target.value }))}
            />
          </div>
          <div>
            <Label htmlFor="last_name">Last Name</Label>
            <Input
              id="last_name"
              value={profileData.last_name}
              onChange={(e) => onProfileDataChange(prev => ({ ...prev, last_name: e.target.value }))}
            />
          </div>
        </div>

        <Button onClick={onUpdate} disabled={isUpdating}>
          {isUpdating ? "Updating..." : "Update Profile"}
        </Button>
      </CardContent>
    </Card>
  );
};

export default PersonalInfoSection;
