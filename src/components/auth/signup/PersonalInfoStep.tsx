import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { ArrowLeft, ArrowRight, User, Loader2 } from "lucide-react";
import { UseFormReturn } from "react-hook-form";
import { PersonalInfoData } from "../schemas/signupSchemas";
import GoogleButton from "../GoogleButton";
import { useAuth } from "@/context/AuthContext";
import { toast } from "@/hooks/use-toast";
import { authService } from "@/services/authService";

interface PersonalInfoStepProps {
  form: UseFormReturn<PersonalInfoData>;
  onSubmit: (data: PersonalInfoData) => void;
  onBack: () => void;
}

export const PersonalInfoStep = ({
  form,
  onSubmit,
  onBack,
}: PersonalInfoStepProps) => {
  const { loginWithGoogle } = useAuth();
  const [isGoogleLoading, setIsGoogleLoading] = useState(false);
  const [isCheckingEmail, setIsCheckingEmail] = useState(false);

  const handleGoogleSignup = async () => {
    setIsGoogleLoading(true);
    try {
      await loginWithGoogle();
    } catch (error) {
      console.error("Google signup error:", error);
    } finally {
      setIsGoogleLoading(false);
    }
  };

  const handleSubmit = async (data: PersonalInfoData) => {
    setIsCheckingEmail(true);
    try {
      const exists = await authService.checkEmailExists(data.email);
      if (exists) {
        toast({
          variant: "destructive",
          title: "Email already registered",
          description: "This email is already in use. Please sign in instead.",
        });
        return;
      }
      onSubmit(data);
    } finally {
      setIsCheckingEmail(false);
    }
  };

  return (
    <Card className="border-none shadow-lg rounded-xl">
      <CardHeader className="text-center pb-4 md:pb-6">
        <User className="mx-auto h-8 w-8 md:h-10 md:w-10 text-emerald-600 mb-1 md:mb-2" />
        <CardTitle className="text-xl md:text-2xl">Personal Information</CardTitle>
        <CardDescription className="text-sm">Let's start with your basic details</CardDescription>
      </CardHeader>
      <CardContent className="px-4 md:px-6">
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-3 md:space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="first_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>First Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="last_name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Last Name</FormLabel>
                    <FormControl>
                      <Input {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <FormField
              control={form.control}
              name="email"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Email</FormLabel>
                  <FormControl>
                    <Input type="email" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="password"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormDescription className="text-sm">
                    Must be at least 8 characters with a letter and number
                  </FormDescription>
                  <FormMessage />
                </FormItem>
              )}
            />

            <FormField
              control={form.control}
              name="confirmPassword"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Confirm Password</FormLabel>
                  <FormControl>
                    <Input type="password" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            {/* OR Divider */}
            <div className="relative my-4">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-muted-foreground/20" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-card px-2 text-muted-foreground">or</span>
              </div>
            </div>

            {/* Google Sign Up Button */}
            <GoogleButton
              onClick={handleGoogleSignup}
              isLoading={isGoogleLoading}
            />

            <div className="flex justify-between pt-3 md:pt-4">
              <Button type="button" variant="ghost" onClick={onBack}>
                <ArrowLeft className="mr-2 h-4 w-4" /> Back
              </Button>
              <Button 
                type="submit" 
                className="bg-emerald-600 hover:bg-emerald-700"
                disabled={isCheckingEmail}
              >
                {isCheckingEmail ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Checking...
                  </>
                ) : (
                  <>
                    Continue <ArrowRight className="ml-2 h-4 w-4" />
                  </>
                )}
              </Button>
            </div>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
};
