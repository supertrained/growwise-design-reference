import React, { useState } from 'react';
import { logger } from '../../utils/logger';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { useAuth } from "@/context/AuthContext";
import { Leaf, Loader2, AlertCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import SignupForm from "./SignupForm";
import GoogleButton from "./GoogleButton";
import { toast } from "@/hooks/use-toast";

const AuthForm = () => {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [activeTab, setActiveTab] = useState<string>("login");
  const {
    login,
    loginWithGoogle,
    isLoading,
    authError
  } = useAuth();
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [loginError, setLoginError] = useState<string>("");
  
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Login form submitted for:", email);
    if (!email || !password) {
      console.error("Missing information - Please enter both email and password");
      return;
    }
    setLoginError(""); // Clear previous errors
    setIsSubmitting(true);
    try {
      console.log("Attempting login...");
      await login(email, password);
      console.log("Login successful, navigating to dashboard");
      navigate('/');
    } catch (error: any) {
      logger.error('Login failed', { error });
      
      // Check for email not confirmed error
      const isEmailNotConfirmed = 
        error?.code === "email_not_confirmed" || 
        error?.message?.toLowerCase?.().includes("email not confirmed");
      
      const isInvalidCreds = 
        error?.code === "invalid_credentials" || 
        error?.message?.toLowerCase?.().includes("invalid login credentials");
      
      if (isEmailNotConfirmed) {
        toast({
          variant: "destructive",
          title: "Email not confirmed",
          description: "Please check your inbox and confirm your email address before signing in.",
        });
        setLoginError("");
      } else if (isInvalidCreds) {
        toast({
          variant: "destructive",
          title: "Invalid email or password",
          description: "If you just signed up, please confirm your email and try again.",
        });
        setLoginError("");
      } else {
        let errorMessage = "Please check your credentials and try again.";
        if (error?.message) {
          errorMessage = error.message;
        }
        setLoginError(errorMessage);
      }
    } finally {
      setIsSubmitting(false);
    }
  };
  
  const handleGoogleLogin = async () => {
    setIsSubmitting(true);
    try {
      console.log("Attempting Google login...");
      await loginWithGoogle();
      console.log("Google login initiated");
      // Note: Google OAuth will redirect, so we don't navigate here
    } catch (error: any) {
      logger.error('Google login failed', { error });
      console.error("Google login failed - Please try again or use email/password login");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Show auth error from context
  React.useEffect(() => {
    if (authError) {
      console.error("Authentication Error:", authError);
    }
  }, [authError]);

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-b from-emerald-50 to-emerald-100 p-4 overflow-hidden">
      <div 
        className="max-w-md w-full max-h-full overflow-y-auto"
        style={{ paddingBottom: 'calc(24px + var(--safe-area-inset-bottom, 0px))' }}
      >
        <Card className="bg-white shadow-lg rounded-xl p-4 md:p-6 mb-4 md:mb-6">
          {/* GrowWise Logo at top */}
          <div className="flex justify-center mb-4 md:mb-6">
            <div className="flex items-center space-x-2">
              <div className="p-1.5 md:p-2 bg-emerald-700 rounded-full">
                <Leaf className="h-5 w-5 md:h-6 md:w-6 text-white" />
              </div>
              <span className="text-xl md:text-2xl font-bold text-emerald-700">Lilly</span>
            </div>
          </div>

          {/* Sage AI Companion - Main Focal Point */}
          <div className="flex flex-col items-center">
            <div className="mb-5 md:mb-6">
              <img src="/lovable-uploads/3659acd6-5b3e-47f8-87da-42e526de3eaa.png" alt="Lilly - Your Garden Companion" className="h-20 w-20 md:h-32 md:w-32 object-contain" />
            </div>
            <div className="text-center px-1">
              
              <p className="text-base md:text-lg text-emerald-600 font-semibold mb-2 md:mb-2">Meet Lilly, Your Garden Companion</p>
              <p className="text-sm md:text-base text-gray-600 max-w-sm px-2">
                Ready to help you grow the perfect garden! Sign in to get started and let Lilly guide your gardening journey.
              </p>
            </div>
          </div>
        </Card>
        
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-5 md:mb-6">
            <TabsTrigger value="login">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>
          
          <TabsContent value="login">
            <Card className="border-none shadow-lg rounded-xl">
              <CardHeader className="pb-4">
              </CardHeader>
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4">
                  {loginError && (
                    <Alert variant="destructive" className="mb-4">
                      <AlertCircle className="h-4 w-4" />
                      <AlertDescription>{loginError}</AlertDescription>
                    </Alert>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input id="email" type="email" value={email} onChange={e => setEmail(e.target.value)} required disabled={isSubmitting || isLoading} className="focus:border-emerald-500" autoComplete="email" />
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="password">Password</Label>
                      <a href="#" className="text-base text-emerald-600 hover:text-emerald-700 story-link">
                        Forgot password?
                      </a>
                    </div>
                    <Input id="password" type="password" value={password} onChange={e => setPassword(e.target.value)} required disabled={isSubmitting || isLoading} className="focus:border-emerald-500" autoComplete="current-password" />
                  </div>
                </CardContent>
                <CardFooter className="flex flex-col space-y-3">
                  <Button type="submit" disabled={isSubmitting || isLoading} className="w-full bg-emerald-600 hover:bg-emerald-700">
                    {isSubmitting || isLoading ? (
                      <>
                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                        Signing In...
                      </>
                    ) : "Sign In"}
                  </Button>
                  
                  <div className="relative">
                    <div className="absolute inset-0 flex items-center">
                      <span className="w-full border-t" />
                    </div>
                    <div className="relative flex justify-center text-sm uppercase">
                      <span className="bg-white px-2 text-muted-foreground">OR</span>
                    </div>
                  </div>
                  
                  <GoogleButton 
                    onClick={handleGoogleLogin}
                    disabled={isSubmitting || isLoading}
                    isLoading={isSubmitting || isLoading}
                  />
                </CardFooter>
              </form>
            </Card>
          </TabsContent>
          
          <TabsContent value="signup">
            <SignupForm onBack={() => setActiveTab("login")} />
          </TabsContent>
        </Tabs>
        
        {/* Built by card */}
        <Card className="mt-4 md:mt-4 bg-white/80 border-emerald-200 shadow-sm">
          <CardContent className="py-2 md:py-3 px-3 md:px-4">
            <div className="flex flex-col items-center justify-center space-y-2">
              <span className="text-sm text-gray-600">For gardening lovers, built by:</span>
              <img src="/lovable-uploads/9437687b-c7cf-4c37-b7cb-e84bc8c8903f.png" alt="Supertrained.ai" className="h-6 object-contain" loading="eager" />
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AuthForm;
