import { DashboardLayout } from "@/components/DashboardLayout";
import { User, Bell, Shield, Palette } from "lucide-react";

const SettingsPage = () => {
  return (
    <DashboardLayout>
      <div className="animate-fade-in max-w-2xl">
        <div className="mb-6">
          <h1 className="text-2xl font-bold text-foreground">Settings</h1>
          <p className="text-sm text-muted-foreground mt-1">Manage your account preferences</p>
        </div>

        <div className="space-y-4">
          {[
            { icon: User, title: "Profile", desc: "Update your name, email and avatar" },
            { icon: Bell, title: "Notifications", desc: "Configure alerts and reminders" },
            { icon: Shield, title: "Security", desc: "Password, 2FA, and login history" },
            { icon: Palette, title: "Appearance", desc: "Theme, language and display preferences" },
          ].map((item) => (
            <div key={item.title} className="stat-card flex items-center gap-4 cursor-pointer">
              <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                <item.icon className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h3 className="text-sm font-semibold text-foreground">{item.title}</h3>
                <p className="text-xs text-muted-foreground">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
};

export default SettingsPage;
