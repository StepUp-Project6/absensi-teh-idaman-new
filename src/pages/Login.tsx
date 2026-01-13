import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import teaLeavesHeader from "@/assets/tea-leaves-header.png";

export default function Login() {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    // Simple validation
    if (!formData.username || !formData.password) {
      toast({
        title: "Error",
        description: "Mohon isi semua field",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Berhasil!",
      description: "Login berhasil",
    });
    navigate("/outlets");
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Side - Green Header */}
      <div className="lg:w-1/2 gradient-header relative overflow-hidden flex items-center justify-center min-h-[300px] lg:min-h-screen">
        {/* Background Pattern */}
        <div
          className="absolute inset-0 opacity-30 bg-cover bg-center"
          style={{ backgroundImage: `url(${teaLeavesHeader})` }}
        />

        {/* Content */}
        <div className="relative z-10 text-center px-8 py-12">
          {/* Logo */}
          <div className="mb-8">
            <h1 className="text-5xl lg:text-6xl font-bold text-primary-foreground tracking-tight">
              Téh
            </h1>
            <h1 className="text-5xl lg:text-6xl font-bold text-primary-foreground tracking-tight -mt-2">
              Idaman
            </h1>
          </div>

          {/* Title */}
          <h2 className="text-2xl lg:text-3xl font-semibold text-primary-foreground mb-3">
            Masuk ke akun Anda
          </h2>
          <p className="text-primary-foreground/80 text-sm lg:text-base max-w-xs mx-auto">
            Masukkan username dan kata sandi Anda untuk masuk
          </p>
        </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="flex-1 lg:w-1/2 flex items-start lg:items-center justify-center p-8 pt-10 lg:p-16 bg-card">
        <div className="w-full max-w-md">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Username Field */}
            <div className="space-y-2">
              <Label htmlFor="username" className="text-base font-medium text-foreground">
                Username
              </Label>
              <Input
                id="username"
                type="text"
                placeholder="admintehidaman"
                value={formData.username}
                onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                className="h-12 bg-secondary border-0 text-base"
              />
            </div>

            {/* Password Field */}
            <div className="space-y-2">
              <Label htmlFor="password" className="text-base font-medium text-foreground">
                Password
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="h-12 bg-secondary border-0 pr-12 text-base"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="icon"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </Button>
              </div>
            </div>

            {/* Submit Button */}
            <Button type="submit" className="w-full h-12 text-base mt-8">
              Masuk
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
