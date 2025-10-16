
"use client";

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { User as UserIcon } from "lucide-react";
import { useAuth } from "@/context/auth-context";
import { ShieldCheck } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function ProfilePage() {
  const { user, logout } = useAuth();

  if (!user) {
     return (
      <div className="flex h-screen items-center justify-center">
        <ShieldCheck className="h-12 w-12 animate-pulse text-primary" />
      </div>
    );
  }

  const getInitials = (email: string | null) => {
    if (!email) return "?";
    return email.charAt(0).toUpperCase();
  }

  return (
    <div className="grid gap-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <Button onClick={logout} variant="outline">Logout</Button>
      </div>
      <Card className="box-glow-primary">
        <CardHeader>
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={user.photoURL || ''} alt={user.email || 'User'}/>
              <AvatarFallback>
                <UserIcon className="h-8 w-8" />
              </AvatarFallback>
            </Avatar>
            <div>
              <CardTitle className="text-2xl">{user.displayName || "User"}</CardTitle>
              <CardDescription>{user.email}</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4 pt-4">
            <div>
                <h3 className="text-sm font-medium text-muted-foreground">Selected Role</h3>
                <p className="text-lg font-mono bg-muted p-2 rounded-md break-all capitalize">{user.role}</p>
            </div>
            <div>
                <h3 className="text-sm font-medium text-muted-foreground">User ID</h3>
                <p className="text-lg font-mono bg-muted p-2 rounded-md break-all">{user.uid}</p>
            </div>
             <div>
                <h3 className="text-sm font-medium text-muted-foreground">Account Created</h3>
                <p className="text-lg">{user.metadata.creationTime ? new Date(user.metadata.creationTime).toLocaleString() : 'N/A'}</p>
            </div>
             <div>
                <h3 className="text-sm font-medium text-muted-foreground">Last Signed In</h3>
                <p className="text-lg">{user.metadata.lastSignInTime ? new Date(user.metadata.lastSignInTime).toLocaleString() : 'N/A'}</p>
            </div>
        </CardContent>
      </Card>
    </div>
  );
}
