
"use client"

import { 
  ShieldCheck, 
  LayoutDashboard, 
  History, 
  Settings, 
  Database,
  BarChart3,
  HelpCircle,
  Fingerprint
} from "lucide-react"
import { 
  Sidebar as ShadSidebar, 
  SidebarContent, 
  SidebarHeader, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarFooter
} from "@/components/ui/sidebar"

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
}

export function DashboardSidebar({ currentView, onViewChange }: SidebarProps) {
  return (
    <ShadSidebar collapsible="icon" className="border-r border-border">
      <SidebarHeader className="p-6 flex flex-row items-center gap-3">
        <div className="p-2 bg-primary rounded-xl shadow-lg">
          <ShieldCheck className="h-6 w-6 text-white" />
        </div>
        <span className="font-headline font-black text-2xl text-primary tracking-tighter group-data-[collapsible=icon]:hidden">
          FraudGuard <span className="text-accent">AI</span>
        </span>
      </SidebarHeader>
      <SidebarContent className="px-3">
        <SidebarGroup>
          <SidebarGroupLabel className="group-data-[collapsible=icon]:hidden px-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4">Command Center</SidebarGroupLabel>
          <SidebarMenu className="gap-2">
            <SidebarMenuItem>
              <SidebarMenuButton 
                tooltip="Overview" 
                isActive={currentView === 'overview'} 
                onClick={() => onViewChange('overview')}
                className="h-12 rounded-xl"
              >
                <LayoutDashboard className="h-5 w-5" />
                <span className="font-bold group-data-[collapsible=icon]:hidden">Overview</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                tooltip="Performance" 
                isActive={currentView === 'performance'}
                onClick={() => onViewChange('performance')}
                className="h-12 rounded-xl"
              >
                <BarChart3 className="h-5 w-5" />
                <span className="font-bold group-data-[collapsible=icon]:hidden">Performance</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                tooltip="Dataset" 
                isActive={currentView === 'dataset'}
                onClick={() => onViewChange('dataset')}
                className="h-12 rounded-xl"
              >
                <Database className="h-5 w-5" />
                <span className="font-bold group-data-[collapsible=icon]:hidden">Data Registry</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
            <SidebarMenuItem>
              <SidebarMenuButton 
                tooltip="Ledger" 
                isActive={currentView === 'history'}
                onClick={() => onViewChange('history')}
                className="h-12 rounded-xl"
              >
                <History className="h-5 w-5" />
                <span className="font-bold group-data-[collapsible=icon]:hidden">Audit Ledger</span>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter className="p-4">
        <SidebarMenu className="gap-2">
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Settings" className="h-10 rounded-xl">
              <Settings className="h-5 w-5" />
              <span className="font-bold group-data-[collapsible=icon]:hidden">Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton tooltip="Support" className="h-10 rounded-xl">
              <HelpCircle className="h-5 w-5" />
              <span className="font-bold group-data-[collapsible=icon]:hidden">Help Center</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <div className="mt-4 p-4 bg-slate-50 rounded-2xl group-data-[collapsible=icon]:hidden border border-slate-100">
          <div className="flex items-center gap-2 mb-2">
            <Fingerprint className="h-4 w-4 text-accent" />
            <span className="text-[10px] font-black uppercase tracking-widest text-primary">v2.4.0 Live</span>
          </div>
          <p className="text-[10px] text-muted-foreground font-medium">All nodes operational.</p>
        </div>
      </SidebarFooter>
    </ShadSidebar>
  )
}
