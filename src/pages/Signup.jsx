
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/contexts/SupabaseAuthContext';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ArrowLeft, UserPlus, Loader2 } from 'lucide-react';
import { toast } from '@/components/ui/use-toast';

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: ''
  });
  const [loading, setLoading] = useState(false);
  const { signUp } = useAuth();
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (formData.password !== formData.confirmPassword) {
      toast({
        variant: "destructive",
        title: "Passwords don't match",
        description: "Please ensure your passwords match.",
      });
      setLoading(false);
      return;
    }

    try {
      // Pass metadata if needed by your Auth provider
      const { error } = await signUp(formData.email, formData.password, {
        data: {
          full_name: formData.name
        }
      });
      
      if (!error) {
        toast({
            title: "Account Created",
            description: "Please check your email to verify your account."
        });
        navigate('/admin/login');
      } else {
        toast({
          variant: "destructive",
          title: "Signup Failed",
          description: error.message
        });
      }
    } catch (err) {
      console.error(err);
      toast({
        variant: "destructive",
        title: "Error",
        description: "An unexpected error occurred."
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 flex flex-col">
      <div className="p-6">
        <Link to="/" className="inline-flex items-center gap-2 text-gray-600 hover:text-red-700 transition-colors font-medium">
          <ArrowLeft size={20} />
          Back to Home
        </Link>
      </div>
      
      <div className="flex-1 flex items-center justify-center p-4">
        <Card className="w-full max-w-md shadow-lg border-gray-200">
          <CardHeader className="space-y-1">
            <div className="w-12 h-12 bg-red-50 rounded-lg flex items-center justify-center mb-2 mx-auto">
                <UserPlus className="h-6 w-6 text-red-700" />
            </div>
            <CardTitle className="text-2xl text-center font-bold text-gray-900">Create an Account</CardTitle>
            <CardDescription className="text-center">
              Join S.A. Tech & Supply to access exclusive features
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  name="name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  name="email"
                  type="email"
                  placeholder="name@example.com"
                  value={formData.email}
                  onChange={handleInputChange}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleInputChange}
                  required
                  minLength={6}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  placeholder="••••••••"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  minLength={6}
                />
              </div>
              <Button type="submit" className="w-full bg-red-700 hover:bg-red-800 font-semibold" disabled={loading}>
                {loading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : 'Sign Up'}
              </Button>
            </form>
          </CardContent>
          <CardFooter className="justify-center border-t pt-6 text-sm text-gray-500">
             Already have an account? 
             <Link to="/admin/login" className="ml-1 text-red-700 font-medium hover:underline">
               Log in
             </Link>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
};

export default Signup;
