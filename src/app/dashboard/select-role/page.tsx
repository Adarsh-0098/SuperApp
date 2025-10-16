
'use client';

import { useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/auth-context';
import { LayoutDashboard, Truck, Store } from 'lucide-react';

const roles = [
  {
    name: 'manufacturer',
    title: 'Manufacturer',
    description: 'Register products and manage your brand.',
    icon: <LayoutDashboard className="w-8 h-8 mb-4 text-primary" />,
  },
  {
    name: 'distributor',
    title: 'Distributor',
    description: 'Track product movement through the supply chain.',
    icon: <Truck className="w-8 h-8 mb-4 text-primary" />,
    disabled: true,
  },
  {
    name: 'retailer',
    title: 'Retailer',
    description: 'Verify products and manage inventory.',
    icon: <Store className="w-8 h-8 mb-4 text-primary" />,
    disabled: true,
  },
];

export default function SelectRolePage() {
  const router = useRouter();
  const { user, setUserRole, loading } = useAuth();

  const handleRoleSelect = (role: string) => {
    if (user) {
      setUserRole(role);
      router.push(`/dashboard/${role}`);
    }
  };

  if (loading) {
      return <div>Loading...</div>
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4">
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-glow-primary">Welcome, {user?.email}!</h1>
        <p className="text-muted-foreground mt-2 text-lg">
          Please select your role to continue to the dashboard.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl w-full">
        {roles.map((role) => (
          <Card
            key={role.name}
            className={`flex flex-col items-center text-center p-8 transition-all duration-300 box-glow-primary hover:border-primary ${role.disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            onClick={() => !role.disabled && handleRoleSelect(role.name)}
          >
            {role.icon}
            <CardHeader className="p-0">
              <CardTitle className="text-2xl">{role.title}</CardTitle>
            </CardHeader>
            <CardContent className="p-0 mt-2">
              <CardDescription>{role.description}</CardDescription>
              {role.disabled && <p className="text-xs text-amber-500 mt-2">(Coming Soon)</p>}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
