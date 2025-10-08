"use client"

import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuShortcut,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/contexts/auth-context";

const userAvatar = PlaceHolderImages.find(
  (img) => img.id === "main-user-avatar"
);

export function UserNav() {
  const { user, logout } = useAuth();

  const handleLogout = async () => {
    try {
      await logout();
      // Optional: You can add a toast notification here if needed
      console.log("Logged out successfully");
    } catch (error) {
      console.error("Logout failed:", error);
      // Optional: Show error toast
    }
  };

  // Get user initials for fallback avatar
  const getUserInitials = () => {
    if (!user?.name) return "AD";

    const names = user.name.split(" ");
    if (names.length === 1) return names[0].charAt(0).toUpperCase();

    return (
      names[0].charAt(0) + names[names.length - 1].charAt(0)
    ).toUpperCase();
  };

  // Get user display name
  const getDisplayName = () => {
    return user?.name || "Admin";
  };

  // Get user email
  const getDisplayEmail = () => {
    return user?.email || "admin@oasis.com";
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-9 w-9">
            {user?.avatar ? (
              <AvatarImage src={user.avatar} alt="User avatar" />
            ) : userAvatar ? (
              <Image
                src={userAvatar.imageUrl}
                alt="User avatar"
                width={40}
                height={40}
                className="rounded-full"
                data-ai-hint={userAvatar.imageHint}
              />
            ) : null}
            <AvatarFallback>{getUserInitials()}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">
              {getDisplayName()}
            </p>
            <p className="text-xs leading-none text-muted-foreground">
              {getDisplayEmail()}
            </p>
            {user?.role && (
              <p className="text-xs leading-none text-muted-foreground capitalize">
                {user.role}
              </p>
            )}
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          <DropdownMenuItem
            onClick={() => {
              /* Add profile navigation */
            }}
          >
            Profile
            <DropdownMenuShortcut>⇧⌘P</DropdownMenuShortcut>
          </DropdownMenuItem>
          <DropdownMenuItem
            onClick={() => {
              /* Add settings navigation */
            }}
          >
            Settings
            <DropdownMenuShortcut>⌘S</DropdownMenuShortcut>
          </DropdownMenuItem>
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem
          onClick={handleLogout}
          className="text-red-600 focus:text-red-600"
        >
          Log out
          <DropdownMenuShortcut>⇧⌘Q</DropdownMenuShortcut>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
