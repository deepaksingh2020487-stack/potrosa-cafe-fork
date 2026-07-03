import { Section } from "@/components/Section";
import { useAuth } from "@/hooks/useAuth";
import {
  CalendarDays,
  CheckCircle,
  Clock,
  Edit3,
  Image,
  LayoutDashboard,
  LogOut,
  MessageSquare,
  Plus,
  Settings,
  Trash2,
  TrendingUp,
  Users,
  Utensils,
  XCircle,
} from "lucide-react";
import { useEffect, useState } from "react";

type AdminTab =
  | "dashboard"
  | "menu"
  | "gallery"
  | "reservations"
  | "inquiries"
  | "settings";

interface ReservationItem {
  id: number;
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  notes: string;
  status: "pending" | "confirmed" | "cancelled";
}

interface InquiryItem {
  id: number;
  name: string;
  email: string;
  phone: string;
  message: string;
  status: "new" | "read" | "replied";
}

const mockReservations: ReservationItem[] = [
  {
    id: 1,
    name: "Rahul Sharma",
    phone: "+91 98765 43210",
    date: "2024-12-25",
    time: "19:00",
    guests: 4,
    notes: "Window seat preferred",
    status: "pending",
  },
  {
    id: 2,
    name: "Priya Patel",
    phone: "+91 87654 32109",
    date: "2024-12-26",
    time: "12:30",
    guests: 2,
    notes: "",
    status: "confirmed",
  },
];

const mockInquiries: InquiryItem[] = [
  {
    id: 1,
    name: "Amit Kumar",
    email: "amit@example.com",
    phone: "+91 76543 21098",
    message: "Do you cater for private events?",
    status: "new",
  },
  {
    id: 2,
    name: "Sneha Gupta",
    email: "sneha@example.com",
    phone: "+91 65432 10987",
    message: "What are your vegan options?",
    status: "read",
  },
];

function LoginForm({ onLogin }: { onLogin: (u: string, p: string) => void }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await onLogin(username, password);
    } catch {
      setError("Invalid username or password");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="w-full max-w-sm rounded-xl bg-card p-8 shadow-elevated">
        <div className="mb-6 text-center">
          <h1 className="font-display text-2xl font-bold text-foreground">
            Admin Login
          </h1>
          <p className="text-sm text-muted-foreground">POTROSA Dashboard</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="admin-username"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Username
            </label>
            <input
              id="admin-username"
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              placeholder="admin"
              data-ocid="admin.login.input.username"
            />
          </div>
          <div>
            <label
              htmlFor="admin-password"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              placeholder="••••••••"
              data-ocid="admin.login.input.password"
            />
          </div>
          {error && (
            <p
              className="text-sm text-destructive"
              data-ocid="admin.login.error_state"
            >
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-primary py-2.5 font-medium text-primary-foreground transition-smooth hover:bg-primary/90 disabled:opacity-50"
            data-ocid="admin.login.submit_button"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>
      </div>
    </div>
  );
}

function DashboardTab() {
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Analytics Overview
      </h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Total Reservations", value: "24", icon: CalendarDays },
          { label: "Total Inquiries", value: "18", icon: MessageSquare },
          { label: "Menu Items", value: "14", icon: Utensils },
          { label: "Gallery Photos", value: "6", icon: Image },
        ].map((stat) => (
          <div key={stat.label} className="rounded-xl bg-card p-5 shadow-warm">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
              <stat.icon className="h-5 w-5 text-primary" />
            </div>
            <p className="text-2xl font-bold text-foreground">{stat.value}</p>
            <p className="text-sm text-muted-foreground">{stat.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function MenuTab() {
  const [items, _setItems] = useState([
    { id: 1, name: "Masala Chai", category: "Tea", price: 40, available: true },
    {
      id: 2,
      name: "Cold Coffee",
      category: "Coffee",
      price: 80,
      available: true,
    },
    {
      id: 3,
      name: "Veg Sandwich",
      category: "Sandwiches",
      price: 70,
      available: true,
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Menu Management
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
          data-ocid="admin.menu.add_button"
        >
          <Plus className="h-4 w-4" />
          Add Item
        </button>
      </div>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Name
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Category
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Price
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Status
              </th>
              <th className="px-4 py-3 text-right font-medium text-muted-foreground">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {items.map((item) => (
              <tr key={item.id} className="bg-card">
                <td className="px-4 py-3 font-medium text-foreground">
                  {item.name}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  {item.category}
                </td>
                <td className="px-4 py-3 text-muted-foreground">
                  ₹{item.price}
                </td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      item.available
                        ? "bg-green-500/10 text-green-600"
                        : "bg-red-500/10 text-red-600"
                    }`}
                  >
                    {item.available ? (
                      <>
                        <CheckCircle className="h-3 w-3" /> Available
                      </>
                    ) : (
                      <>
                        <XCircle className="h-3 w-3" /> Unavailable
                      </>
                    )}
                  </span>
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-muted hover:text-foreground"
                      data-ocid={`admin.menu.edit_button.${item.id}`}
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded-md p-1.5 text-muted-foreground transition-smooth hover:bg-destructive/10 hover:text-destructive"
                      data-ocid={`admin.menu.delete_button.${item.id}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function GalleryTab() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="font-display text-2xl font-bold text-foreground">
          Gallery Management
        </h2>
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
          data-ocid="admin.gallery.upload_button"
        >
          <Plus className="h-4 w-4" />
          Upload Photo
        </button>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((i) => (
          <div
            key={i}
            className="group relative overflow-hidden rounded-xl bg-muted"
            data-ocid={`admin.gallery.item.${i}`}
          >
            <img
              src="/assets/images/hero-cafe.dim_1920x1080.jpg"
              alt={`Gallery ${i}`}
              className="h-48 w-full object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-smooth group-hover:bg-black/40">
              <button
                type="button"
                className="rounded-full bg-white/90 p-2 text-destructive opacity-0 transition-smooth group-hover:opacity-100"
                data-ocid={`admin.gallery.delete_button.${i}`}
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ReservationsTab() {
  const [reservations] = useState<ReservationItem[]>(mockReservations);

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Reservations
      </h2>
      <div className="overflow-x-auto rounded-xl border border-border">
        <table className="w-full text-sm">
          <thead className="bg-muted">
            <tr>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Name
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Phone
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Date & Time
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Guests
              </th>
              <th className="px-4 py-3 text-left font-medium text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {reservations.map((r) => (
              <tr key={r.id} className="bg-card">
                <td className="px-4 py-3 font-medium text-foreground">
                  {r.name}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{r.phone}</td>
                <td className="px-4 py-3 text-muted-foreground">
                  {r.date} at {r.time}
                </td>
                <td className="px-4 py-3 text-muted-foreground">{r.guests}</td>
                <td className="px-4 py-3">
                  <span
                    className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-medium ${
                      r.status === "confirmed"
                        ? "bg-green-500/10 text-green-600"
                        : r.status === "pending"
                          ? "bg-yellow-500/10 text-yellow-600"
                          : "bg-red-500/10 text-red-600"
                    }`}
                  >
                    {r.status === "confirmed" ? (
                      <CheckCircle className="h-3 w-3" />
                    ) : r.status === "pending" ? (
                      <Clock className="h-3 w-3" />
                    ) : (
                      <XCircle className="h-3 w-3" />
                    )}
                    {r.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function InquiriesTab() {
  const [inquiries] = useState<InquiryItem[]>(mockInquiries);

  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Customer Inquiries
      </h2>
      <div className="space-y-3">
        {inquiries.map((inquiry) => (
          <div
            key={inquiry.id}
            className="rounded-xl border border-border bg-card p-5 shadow-subtle"
            data-ocid={`admin.inquiry.item.${inquiry.id}`}
          >
            <div className="mb-2 flex items-center justify-between">
              <div>
                <span className="font-medium text-foreground">
                  {inquiry.name}
                </span>
                <span className="ml-2 text-sm text-muted-foreground">
                  {inquiry.email}
                </span>
              </div>
              <span
                className={`rounded-full px-2 py-0.5 text-xs font-medium ${
                  inquiry.status === "new"
                    ? "bg-blue-500/10 text-blue-600"
                    : inquiry.status === "read"
                      ? "bg-yellow-500/10 text-yellow-600"
                      : "bg-green-500/10 text-green-600"
                }`}
              >
                {inquiry.status}
              </span>
            </div>
            <p className="text-sm text-muted-foreground">{inquiry.message}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

function SettingsTab() {
  return (
    <div className="space-y-6">
      <h2 className="font-display text-2xl font-bold text-foreground">
        Website Settings
      </h2>
      <div className="rounded-xl border border-border bg-card p-6 shadow-subtle">
        <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
          Opening Hours
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-weekday"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Weekday Hours
            </label>
            <input
              id="settings-weekday"
              type="text"
              defaultValue="7:00 AM – 10:00 PM"
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              data-ocid="admin.settings.weekday_hours"
            />
          </div>
          <div>
            <label
              htmlFor="settings-weekend"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Weekend Hours
            </label>
            <input
              id="settings-weekend"
              type="text"
              defaultValue="8:00 AM – 11:00 PM"
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              data-ocid="admin.settings.weekend_hours"
            />
          </div>
        </div>
      </div>
      <div className="rounded-xl border border-border bg-card p-6 shadow-subtle">
        <h3 className="mb-4 font-display text-lg font-semibold text-foreground">
          Contact Information
        </h3>
        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label
              htmlFor="settings-phone"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              Phone Number
            </label>
            <input
              id="settings-phone"
              type="text"
              defaultValue="+91 84328 77788"
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              data-ocid="admin.settings.phone"
            />
          </div>
          <div>
            <label
              htmlFor="settings-whatsapp"
              className="mb-1.5 block text-sm font-medium text-foreground"
            >
              WhatsApp Number
            </label>
            <input
              id="settings-whatsapp"
              type="text"
              defaultValue="+91 84328 77788"
              className="h-10 w-full rounded-lg border border-input bg-background px-3 text-sm text-foreground outline-none ring-ring transition-smooth focus:ring-2"
              data-ocid="admin.settings.whatsapp"
            />
          </div>
        </div>
      </div>
      <button
        type="button"
        className="rounded-lg bg-primary px-6 py-2.5 font-medium text-primary-foreground transition-smooth hover:bg-primary/90"
        data-ocid="admin.settings.save_button"
      >
        Save Changes
      </button>
    </div>
  );
}

export function AdminPage() {
  const { isAuthenticated, login, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>("dashboard");

  useEffect(() => {
    if (!isAuthenticated) {
      setActiveTab("dashboard");
    }
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return <LoginForm onLogin={login} />;
  }

  const tabs: { id: AdminTab; label: string; icon: React.ElementType }[] = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { id: "menu", label: "Menu", icon: Utensils },
    { id: "gallery", label: "Gallery", icon: Image },
    { id: "reservations", label: "Reservations", icon: CalendarDays },
    { id: "inquiries", label: "Inquiries", icon: MessageSquare },
    { id: "settings", label: "Settings", icon: Settings },
  ];

  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col md:flex-row">
      {/* Sidebar */}
      <aside className="w-full border-b border-border bg-card md:w-64 md:border-b-0 md:border-r">
        <div className="flex items-center justify-between p-4 md:block">
          <div className="mb-0 flex items-center gap-2 md:mb-6">
            <TrendingUp className="h-5 w-5 text-primary" />
            <span className="font-display font-bold text-foreground">
              POTROSA Admin
            </span>
          </div>
          <nav className="flex gap-1 overflow-x-auto md:flex-col">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-smooth md:w-full ${
                  activeTab === tab.id
                    ? "bg-primary/10 text-primary"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
                data-ocid={`admin.sidebar.tab.${tab.id}`}
              >
                <tab.icon className="h-4 w-4" />
                <span className="hidden md:inline">{tab.label}</span>
              </button>
            ))}
            <button
              type="button"
              onClick={logout}
              className="flex shrink-0 items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium text-muted-foreground transition-smooth hover:bg-destructive/10 hover:text-destructive md:w-full"
              data-ocid="admin.sidebar.logout_button"
            >
              <LogOut className="h-4 w-4" />
              <span className="hidden md:inline">Logout</span>
            </button>
          </nav>
        </div>
      </aside>

      {/* Content */}
      <main className="flex-1 bg-background p-4 md:p-8">
        {activeTab === "dashboard" && <DashboardTab />}
        {activeTab === "menu" && <MenuTab />}
        {activeTab === "gallery" && <GalleryTab />}
        {activeTab === "reservations" && <ReservationsTab />}
        {activeTab === "inquiries" && <InquiriesTab />}
        {activeTab === "settings" && <SettingsTab />}
      </main>
    </div>
  );
}
