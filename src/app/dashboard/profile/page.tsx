
"use client";

import { useUser } from "@/firebase";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Skeleton } from "@/components/ui/skeleton";
import { User as UserIcon } from "lucide-react";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();

  if (isUserLoading) {
    return (
      <div className="grid gap-8">
        <h1 className="text-3xl font-bold">My Profile</h1>
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <Skeleton className="h-16 w-16 rounded-full" />
              <div className="space-y-2">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-4 w-64" />
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-full" />
            </div>
             <div className="space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-full" />
            </div>
             <div className="space-y-1">
                <Skeleton className="h-4 w-32" />
                <Skeleton className="h-5 w-full" />
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  if (!user) {
    return null; // Or a message indicating no user is logged in
  }
  
  const getInitials = (email: string | null) => {
    if (!email) return "?";
    return email.charAt(0).toUpperCase();
  }

  return (
    <div className="grid gap-8">
      <h1 className="text-3xl font-bold">My Profile</h1>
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
