
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Settings, Trash2 } from "lucide-react";

const AccountManagement = () => {
  const handleDeleteAccount = () => {
    console.log("Account deletion - This feature is not available in the demo version");
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Settings className="h-4 w-4 opacity-60" />
          <span>Account Management</span>
        </CardTitle>
        <CardDescription>
          Manage your account settings and data
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border border-destructive/50 p-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label className="text-destructive flex items-center space-x-2">
                <Trash2 className="h-4 w-4" />
                <span>Delete Account</span>
              </Label>
              <p className="text-sm text-muted-foreground">
                Permanently delete your account and all associated data
              </p>
            </div>
            <Button 
              variant="destructive" 
              onClick={handleDeleteAccount}
              className="ml-4"
            >
              Delete Account
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AccountManagement;
