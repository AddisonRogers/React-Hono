import { createRootRoute, Outlet } from '@tanstack/react-router';

import '../index.css';
import { StrictMode } from 'react';
import { AppSidebar } from '@/components/app-sidebar.tsx';
import { ThemeProvider } from '@/components/theme-provider.tsx';
import {SidebarInset, SidebarProvider} from '@/components/ui/sidebar.tsx';

function RootComponent() {
  return (
    <StrictMode>
      <ThemeProvider>
        <SidebarProvider>
          <AppSidebar variant="inset" />
          <SidebarInset>
            <Outlet />
          </SidebarInset>
        </SidebarProvider>
      </ThemeProvider>
    </StrictMode>
  );
}

export const Route = createRootRoute({
  component: RootComponent,
});
