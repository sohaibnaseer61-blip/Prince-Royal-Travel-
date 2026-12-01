import React, { useCallback, useEffect, useState } from 'react';
import {
  Activity,
  ArrowLeft,
  Briefcase,
  CalendarCheck,
  Car,
  CheckCircle2,
  Clock,
  Download,
  Eye,
  EyeOff,
  FileText,
  Globe,
  KeyRound,
  LayoutDashboard,
  LogOut,
  Mail,
  Menu,
  MessageSquare,
  Search,
  Settings,
  ShieldCheck,
  Upload,
  Users,
  X,
  XCircle,
} from 'lucide-react';
import { BrandLogo } from '../../components/BrandLogo';
import { CityButton } from '../../components/ActionButtons';
import { ResilientImage } from '../../components/ResilientImage';
import { SeoHead } from '../../components/SeoHead';
import { useRouter } from '../../context/RouterContext';
import { PAYMENT_METHODS, SUPPORTED_CURRENCIES } from '../../context/CurrencyContext';
import { SiteSettingsMap, useSiteContent } from '../../context/SiteContentContext';
import { apiRequest } from '../../lib/apiClient';
import { AdminAuthScreen, AdminUser } from './AdminAuthScreen';

type AdminTab =
  | 'overview'
  | 'bookings'
  | 'inquiries'
  | 'pages'
  | 'services'
  | 'fleet'
  | 'settings'
  | 'security';

interface BookingRecord {
  id: number;
  reference_code: string;
  customer_name: string;
  customer_contact: string;
  service_type: string;
  vehicle_type: string;
  pickup_location: string;
  destination: string;
  pickup_date: string;
  pickup_time?: string;
  return_date: string;
  passengers: string;
  preferred_currency?: string;
  payment_method?: string;
  quoted_amount?: string;
  payment_status?: string;
  notes: string;
  status: 'Pending' | 'Confirmed' | 'Cancelled';
  internal_notes: string;
  source: string;
  created_at: string;
  updated_at: string;
}

interface InquiryRecord {
  id: number;
  reference_code: string;
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  status: 'New' | 'Reviewed' | 'Resolved';
  internal_notes: string;
  created_at: string;
  updated_at: string;
}

interface FleetRecord {
  id: string;
  name: string;
  tier: string;
  example_models: string;
  daily_rate: string;
  passengers: string;
  luggage: string;
  transmission: string;
  drive_options: string;
  description: string;
  image_url: string;
  image_alt: string;
  is_active: number;
  updated_at: string;
}

interface RegisteredUserRecord {
  id: number;
  full_name: string;
  contact: string;
  email: string;
  phone: string;
  source: string;
  created_at: string;
}

interface AuditLogRecord {
  id: number;
  actor: string;
  action: string;
  target_type: string;
  target_id: string;
  details: string;
  ip_address: string;
  created_at: string;
}

interface OverviewPayload {
  stats: {
    totalBookings: number;
    pendingBookings: number;
    confirmedBookings: number;
    cancelledBookings: number;
    totalInquiries: number;
    newInquiries: number;
    totalRegisteredUsers: number;
    totalVehicles: number;
    awaitingQuotePayments?: number;
    paidBookings?: number;
  };
  recentBookings: BookingRecord[];
  recentInquiries: InquiryRecord[];
  vehicleBreakdown: Array<{ label: string; count: number }>;
  dailySeries: Array<{ date: string; bookings: number; inquiries: number }>;
  recentActivity: AuditLogRecord[];
}

interface CmsPageRecord {
  slug: string;
  name: string;
  hero_title: string;
  hero_subtitle: string;
  hero_image: string;
  seo_title: string;
  meta_description: string;
  updated_at: string;
}

interface CmsServiceRecord {
  slug: string;
  number: string;
  short_name: string;
  h1: string;
  category: 'Car & Mobility' | 'Tours & Transfers' | 'Travel Concierge';
  seo_lead: string;
  cta_label: string;
  image_url: string;
  image_alt: string;
  seo_title: string;
  meta_description: string;
  is_active: number;
  updated_at: string;
}

interface WebsiteInfoPayload {
  adminEmail: string;
  adminUsername: string;
  pageCount: number;
  serviceCount: number;
  fleetCount: number;
  smtpConfigured: boolean;
  resendConfigured: boolean;
  envPasscodeConfigured: boolean;
}

function StatusBadge({ status }: { status: string }) {
  if (status === 'Confirmed' || status === 'Resolved') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-md whitespace-nowrap">
        <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  if (status === 'Cancelled') {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-800 bg-red-50 border border-red-200 px-2.5 py-1 rounded-md whitespace-nowrap">
        <XCircle className="w-3.5 h-3.5" aria-hidden="true" />
        <span>{status}</span>
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-md whitespace-nowrap">
      <Clock className="w-3.5 h-3.5" aria-hidden="true" />
      <span>{status}</span>
    </span>
  );
}

export function AdminDashboardPage() {
  const { navigate } = useRouter();
  const { refreshSiteContent } = useSiteContent();

  // In-memory session token ONLY (never localStorage or sessionStorage)
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [adminUser, setAdminUser] = useState<AdminUser | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [setupRequired, setSetupRequired] = useState(false);
  const [envPasscodeConfigured, setEnvPasscodeConfigured] = useState(false);

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [bannerError, setBannerError] = useState('');
  const [bannerSuccess, setBannerSuccess] = useState('');

  // Overview state
  const [overview, setOverview] = useState<OverviewPayload | null>(null);

  // Bookings state
  const [bookings, setBookings] = useState<BookingRecord[]>([]);
  const [bookingSearch, setBookingSearch] = useState('');
  const [bookingStatusFilter, setBookingStatusFilter] = useState<string>('All');
  const [bookingDateFrom, setBookingDateFrom] = useState('');
  const [bookingDateTo, setBookingDateTo] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<BookingRecord | null>(null);
  const [editBookingStatus, setEditBookingStatus] = useState<'Pending' | 'Confirmed' | 'Cancelled'>('Pending');
  const [editBookingNotes, setEditBookingNotes] = useState('');
  const [editBookingCurrency, setEditBookingCurrency] = useState('USD');
  const [editBookingPayMethod, setEditBookingPayMethod] = useState('Pay on Arrival (Yerevan Desk)');
  const [editBookingQuotedAmount, setEditBookingQuotedAmount] = useState('');
  const [editBookingPayStatus, setEditBookingPayStatus] = useState('Quote Pending');
  const [savingBooking, setSavingBooking] = useState(false);
  const [downloadingWpTheme, setDownloadingWpTheme] = useState(false);

  // Inquiries state
  const [inquiries, setInquiries] = useState<InquiryRecord[]>([]);
  const [inquirySearch, setInquirySearch] = useState('');
  const [inquiryStatusFilter, setInquiryStatusFilter] = useState('All');
  const [selectedInquiry, setSelectedInquiry] = useState<InquiryRecord | null>(null);
  const [editInquiryStatus, setEditInquiryStatus] = useState<'New' | 'Reviewed' | 'Resolved'>('New');
  const [editInquiryNotes, setEditInquiryNotes] = useState('');
  const [savingInquiry, setSavingInquiry] = useState(false);

  // Fleet state
  const [fleetItems, setFleetItems] = useState<FleetRecord[]>([]);
  const [editingFleet, setEditingFleet] = useState<FleetRecord | null>(null);
  const [savingFleet, setSavingFleet] = useState(false);
  const [uploadingImage, setUploadingImage] = useState(false);

  // Pages, Services, Site Settings & Website Info CMS state
  const [cmsPages, setCmsPages] = useState<CmsPageRecord[]>([]);
  const [editingPage, setEditingPage] = useState<CmsPageRecord | null>(null);
  const [savingPage, setSavingPage] = useState(false);

  const [cmsServices, setCmsServices] = useState<CmsServiceRecord[]>([]);
  const [editingService, setEditingService] = useState<CmsServiceRecord | null>(null);
  const [savingService, setSavingService] = useState(false);

  const [cmsSettings, setCmsSettings] = useState<SiteSettingsMap>({
    company_name: '',
    phone_display: '',
    email: '',
    location: '',
    hours: '',
    hero_title: '',
    hero_subtitle: '',
    hero_description: '',
    hero_image: '',
    tiktok_url: '',
    youtube_url: '',
    facebook_url: '',
  });
  const [savingSettings, setSavingSettings] = useState(false);
  const [websiteInfo, setWebsiteInfo] = useState<WebsiteInfoPayload | null>(null);

  // Admin Account Password/Email Change state
  const [credEmail, setCredEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [showCurrentPw, setShowCurrentPw] = useState(false);
  const [showNewPw, setShowNewPw] = useState(false);
  const [savingCreds, setSavingCreds] = useState(false);

  // Users & Audit state
  const [registeredUsers, setRegisteredUsers] = useState<RegisteredUserRecord[]>([]);
  const [auditLogs, setAuditLogs] = useState<AuditLogRecord[]>([]);

  useEffect(() => {
    fetch('/api/admin/auth/status')
      .then((res) => res.json())
      .then((data: { setupRequired?: boolean; envPasscodeConfigured?: boolean }) => {
        setSetupRequired(Boolean(data.setupRequired));
        setEnvPasscodeConfigured(Boolean(data.envPasscodeConfigured));
      })
      .catch(() => {
        setBannerError('Unable to reach server authentication status.');
      })
      .finally(() => setAuthLoading(false));
  }, []);

  const flashSuccess = (msg: string) => {
    setBannerSuccess(msg);
    setTimeout(() => setBannerSuccess(''), 4000);
  };

  const loadOverview = useCallback(async () => {
    if (!authToken) return;
    const data = await apiRequest<OverviewPayload>('/api/admin/overview', { authToken });
    setOverview(data);
  }, [authToken]);

  const loadBookings = useCallback(async () => {
    if (!authToken) return;
    const params = new URLSearchParams();
    if (bookingSearch.trim()) params.set('q', bookingSearch.trim());
    if (bookingStatusFilter !== 'All') params.set('status', bookingStatusFilter);
    if (bookingDateFrom) params.set('from', bookingDateFrom);
    if (bookingDateTo) params.set('to', bookingDateTo);
    const data = await apiRequest<{ bookings: BookingRecord[] }>(
      `/api/admin/bookings?${params.toString()}`,
      { authToken }
    );
    setBookings(data.bookings || []);
  }, [authToken, bookingSearch, bookingStatusFilter, bookingDateFrom, bookingDateTo]);

  const loadInquiries = useCallback(async () => {
    if (!authToken) return;
    const params = new URLSearchParams();
    if (inquirySearch.trim()) params.set('q', inquirySearch.trim());
    if (inquiryStatusFilter !== 'All') params.set('status', inquiryStatusFilter);
    const data = await apiRequest<{ inquiries: InquiryRecord[] }>(
      `/api/admin/inquiries?${params.toString()}`,
      { authToken }
    );
    setInquiries(data.inquiries || []);
  }, [authToken, inquirySearch, inquiryStatusFilter]);

  const loadFleet = useCallback(async () => {
    if (!authToken) return;
    const data = await apiRequest<{ fleet: FleetRecord[] }>('/api/admin/fleet', { authToken });
    setFleetItems(data.fleet || []);
  }, [authToken]);

  const loadUsersAndAudit = useCallback(async () => {
    if (!authToken) return;
    const data = await apiRequest<{
      users: RegisteredUserRecord[];
      auditLogs: AuditLogRecord[];
    }>('/api/admin/users', { authToken });
    setRegisteredUsers(data.users || []);
    setAuditLogs(data.auditLogs || []);
  }, [authToken]);

  const loadSiteCms = useCallback(async () => {
    if (!authToken) return;
    const data = await apiRequest<{
      settings: SiteSettingsMap;
      pages: CmsPageRecord[];
      services: CmsServiceRecord[];
      websiteInfo: WebsiteInfoPayload;
    }>('/api/admin/site-content', { authToken });
    setCmsSettings(data.settings);
    setCmsPages(data.pages || []);
    setCmsServices(data.services || []);
    setWebsiteInfo(data.websiteInfo || null);
    if (data.websiteInfo?.adminEmail) {
      setCredEmail(data.websiteInfo.adminEmail);
    }
  }, [authToken]);

  useEffect(() => {
    if (!authToken) return;
    setBannerError('');
    if (activeTab === 'overview') loadOverview().catch((e) => setBannerError(e.message));
    if (activeTab === 'bookings') loadBookings().catch((e) => setBannerError(e.message));
    if (activeTab === 'inquiries') loadInquiries().catch((e) => setBannerError(e.message));
    if (activeTab === 'fleet') loadFleet().catch((e) => setBannerError(e.message));
    if (activeTab === 'pages' || activeTab === 'services' || activeTab === 'settings') {
      loadSiteCms().catch((e) => setBannerError(e.message));
    }
    if (activeTab === 'security') loadUsersAndAudit().catch((e) => setBannerError(e.message));
  }, [
    authToken,
    activeTab,
    loadOverview,
    loadBookings,
    loadInquiries,
    loadFleet,
    loadSiteCms,
    loadUsersAndAudit,
  ]);

  const handleSignOut = async () => {
    try {
      if (authToken) {
        await apiRequest('/api/admin/auth/logout', { method: 'POST', authToken });
      }
    } catch {
      // Ignore logout network error and clear local memory state
    } finally {
      setAuthToken(null);
      setAdminUser(null);
      setSetupRequired(false);
    }
  };

  const openBookingDetail = (b: BookingRecord) => {
    setSelectedBooking(b);
    setEditBookingStatus(b.status);
    setEditBookingNotes(b.internal_notes || '');
    setEditBookingCurrency(b.preferred_currency || 'USD');
    setEditBookingPayMethod(b.payment_method || 'Pay on Arrival (Yerevan Desk)');
    setEditBookingQuotedAmount(b.quoted_amount || '');
    setEditBookingPayStatus(b.payment_status || 'Quote Pending');
  };

  const handleSaveBooking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedBooking || !authToken) return;
    setSavingBooking(true);
    setBannerError('');
    try {
      const resp = await apiRequest<{ booking: BookingRecord }>(
        `/api/admin/bookings/${selectedBooking.id}`,
        {
          method: 'PATCH',
          authToken,
          body: {
            status: editBookingStatus,
            internalNotes: editBookingNotes,
            preferredCurrency: editBookingCurrency,
            paymentMethod: editBookingPayMethod,
            quotedAmount: editBookingQuotedAmount,
            paymentStatus: editBookingPayStatus,
          },
        }
      );
      setSelectedBooking(resp.booking);
      await loadBookings();
      await loadOverview();
      flashSuccess(`Booking ${resp.booking.reference_code} updated (${resp.booking.status} · ${resp.booking.payment_status || 'Quote Pending'}).`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to update booking.');
    } finally {
      setSavingBooking(false);
    }
  };

  const handleQuickBookingStatus = async (
    id: number,
    status: 'Pending' | 'Confirmed' | 'Cancelled'
  ) => {
    if (!authToken) return;
    try {
      const resp = await apiRequest<{ booking: BookingRecord }>(
        `/api/admin/bookings/${id}`,
        {
          method: 'PATCH',
          authToken,
          body: { status },
        }
      );
      await loadBookings();
      await loadOverview();
      flashSuccess(`Booking ${resp.booking.reference_code} marked ${status}.`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Status update failed.');
    }
  };

  const handleExportCsv = async () => {
    if (!authToken) return;
    try {
      const params = new URLSearchParams();
      if (bookingStatusFilter !== 'All') params.set('status', bookingStatusFilter);
      const res = await fetch(`/api/admin/bookings/export?${params.toString()}`, {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) throw new Error('Export failed.');
      const csvText = await res.text();
      const blob = new Blob([csvText], { type: 'text/csv;charset=utf-8;' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = `prince-royal-bookings-${new Date().toISOString().slice(0, 10)}.csv`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      flashSuccess('Bookings exported to CSV.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to export CSV.');
    }
  };

  const handleDownloadWpTheme = async () => {
    if (!authToken) return;
    setDownloadingWpTheme(true);
    setBannerError('');
    try {
      const res = await fetch('/api/admin/wordpress-theme/download', {
        headers: { Authorization: `Bearer ${authToken}` },
      });
      if (!res.ok) {
        throw new Error('Unable to package WordPress & Elementor theme ZIP.');
      }
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'prince-royal-travel-elementor-theme.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      flashSuccess('Downloaded prince-royal-travel-elementor-theme.zip with modular Elementor widgets & 5 page templates.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'WordPress theme download failed.');
    } finally {
      setDownloadingWpTheme(false);
    }
  };

  const openInquiryDetail = (inq: InquiryRecord) => {
    setSelectedInquiry(inq);
    setEditInquiryStatus(inq.status);
    setEditInquiryNotes(inq.internal_notes || '');
  };

  const handleSaveInquiry = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedInquiry || !authToken) return;
    setSavingInquiry(true);
    try {
      const resp = await apiRequest<{ inquiry: InquiryRecord }>(
        `/api/admin/inquiries/${selectedInquiry.id}`,
        {
          method: 'PATCH',
          authToken,
          body: {
            status: editInquiryStatus,
            internalNotes: editInquiryNotes,
          },
        }
      );
      setSelectedInquiry(resp.inquiry);
      await loadInquiries();
      await loadOverview();
      flashSuccess(`Inquiry ${resp.inquiry.reference_code} updated.`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to update inquiry.');
    } finally {
      setSavingInquiry(false);
    }
  };

  const handleImageFileSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingFleet || !authToken) return;

    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      setBannerError('Please select a JPEG, PNG, or WebP image file.');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      setBannerError('Image file size must be 2 MB or less.');
      return;
    }

    setUploadingImage(true);
    setBannerError('');
    try {
      const dataBase64 = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => reject(new Error('Failed to read image file.'));
        reader.readAsDataURL(file);
      });

      const uploaded = await apiRequest<{ publicUrl: string }>('/api/admin/upload', {
        method: 'POST',
        authToken,
        body: { dataBase64 },
      });

      setEditingFleet({ ...editingFleet, image_url: uploaded.publicUrl });
      flashSuccess('Image verified and uploaded securely. Click Save Listing to publish.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveFleet = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingFleet || !authToken) return;
    setSavingFleet(true);
    setBannerError('');
    try {
      await apiRequest(`/api/admin/fleet/${editingFleet.id}`, {
        method: 'PATCH',
        authToken,
        body: {
          name: editingFleet.name,
          example_models: editingFleet.example_models,
          daily_rate: editingFleet.daily_rate,
          passengers: editingFleet.passengers,
          luggage: editingFleet.luggage,
          description: editingFleet.description,
          image_url: editingFleet.image_url,
          is_active: Boolean(editingFleet.is_active),
        },
      });
      setEditingFleet(null);
      await loadFleet();
      await loadOverview();
      flashSuccess('Fleet listing updated and synced to public pages.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to save fleet listing.');
    } finally {
      setSavingFleet(false);
    }
  };

  const uploadImageToServer = async (file: File): Promise<string> => {
    if (!authToken) throw new Error('Not authenticated.');
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
      throw new Error('Please select a JPEG, PNG, or WebP image file.');
    }
    if (file.size > 2 * 1024 * 1024) {
      throw new Error('Image file size must be 2 MB or less.');
    }
    const dataBase64 = await new Promise<string>((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(String(reader.result || ''));
      reader.onerror = () => reject(new Error('Failed to read image file.'));
      reader.readAsDataURL(file);
    });
    const uploaded = await apiRequest<{ publicUrl: string }>('/api/admin/upload', {
      method: 'POST',
      authToken,
      body: { dataBase64 },
    });
    return uploaded.publicUrl;
  };

  const handlePageImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingPage) return;
    setUploadingImage(true);
    setBannerError('');
    try {
      const url = await uploadImageToServer(file);
      setEditingPage({ ...editingPage, hero_image: url });
      flashSuccess('Page banner image uploaded. Click Save Page Changes to publish.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSavePage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingPage || !authToken) return;
    setSavingPage(true);
    setBannerError('');
    try {
      await apiRequest('/api/admin/pages', {
        method: 'PATCH',
        authToken,
        body: {
          slug: editingPage.slug,
          hero_title: editingPage.hero_title,
          hero_subtitle: editingPage.hero_subtitle,
          hero_image: editingPage.hero_image,
          seo_title: editingPage.seo_title,
          meta_description: editingPage.meta_description,
        },
      });
      setEditingPage(null);
      await loadSiteCms();
      await refreshSiteContent();
      flashSuccess(`Page "${editingPage.name}" content & SEO metadata saved.`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to save page.');
    } finally {
      setSavingPage(false);
    }
  };

  const handleServiceImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || !editingService) return;
    setUploadingImage(true);
    setBannerError('');
    try {
      const url = await uploadImageToServer(file);
      setEditingService({ ...editingService, image_url: url });
      flashSuccess('Service photo uploaded. Click Save Service to publish.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingService || !authToken) return;
    setSavingService(true);
    setBannerError('');
    try {
      await apiRequest(`/api/admin/services/${editingService.slug}`, {
        method: 'PATCH',
        authToken,
        body: {
          short_name: editingService.short_name,
          h1: editingService.h1,
          category: editingService.category,
          seo_lead: editingService.seo_lead,
          cta_label: editingService.cta_label,
          image_url: editingService.image_url,
          seo_title: editingService.seo_title,
          meta_description: editingService.meta_description,
          is_active: Boolean(editingService.is_active),
        },
      });
      setEditingService(null);
      await loadSiteCms();
      await refreshSiteContent();
      flashSuccess(`Service "${editingService.short_name}" updated on website.`);
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to save service.');
    } finally {
      setSavingService(false);
    }
  };

  const handleHeroImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadingImage(true);
    setBannerError('');
    try {
      const url = await uploadImageToServer(file);
      setCmsSettings((prev) => ({ ...prev, hero_image: url }));
      flashSuccess('Homepage hero photo uploaded. Click Save Site & Contact Settings to publish.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Image upload failed.');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSaveSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setSavingSettings(true);
    setBannerError('');
    try {
      const resp = await apiRequest<{ settings: SiteSettingsMap }>('/api/admin/settings', {
        method: 'PATCH',
        authToken,
        body: cmsSettings,
      });
      setCmsSettings(resp.settings);
      await refreshSiteContent();
      flashSuccess('Contact information, homepage hero content, and social links updated across the website.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to save settings.');
    } finally {
      setSavingSettings(false);
    }
  };

  const handleUpdateCredentials = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authToken) return;
    setSavingCreds(true);
    setBannerError('');
    try {
      const resp = await apiRequest<{ success: boolean; email: string }>(
        '/api/admin/auth/change-password',
        {
          method: 'POST',
          authToken,
          body: {
            email: credEmail.trim(),
            currentPassword,
            newPassword: newPassword || undefined,
          },
        }
      );
      setCurrentPassword('');
      setNewPassword('');
      if (adminUser) {
        setAdminUser({ ...adminUser, email: resp.email });
      }
      await loadSiteCms();
      flashSuccess('Administrator email & security credentials updated.');
    } catch (err) {
      setBannerError(err instanceof Error ? err.message : 'Unable to update credentials.');
    } finally {
      setSavingCreds(false);
    }
  };

  if (authLoading) {
    return (
      <div className="min-h-screen bg-[#0A0D12] text-white flex items-center justify-center">
        <p className="text-sm text-white/75">Checking secure session status...</p>
      </div>
    );
  }

  if (!authToken || !adminUser) {
    return (
      <>
        <SeoHead
          title="Admin Login | Prince Royal Travel"
          description="Protected administrator portal for Prince Royal Travel."
          canonicalPath="/admin"
        />
        <AdminAuthScreen
          setupRequired={setupRequired}
          envPasscodeConfigured={envPasscodeConfigured}
          onAuthenticated={(token, admin) => {
            setAuthToken(token);
            setAdminUser(admin);
          }}
        />
      </>
    );
  }

  const navItems: Array<{ id: AdminTab; label: string; icon: typeof LayoutDashboard }> = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'bookings', label: 'Bookings', icon: CalendarCheck },
    { id: 'inquiries', label: 'Inquiries', icon: MessageSquare },
    { id: 'pages', label: 'Pages & SEO', icon: FileText },
    { id: 'services', label: 'Services', icon: Briefcase },
    { id: 'fleet', label: 'Fleet & Listings', icon: Car },
    { id: 'settings', label: 'Site & Contact', icon: Settings },
    { id: 'security', label: 'Users & Audit', icon: ShieldCheck },
  ];

  const tabTitles: Record<AdminTab, string> = {
    overview: 'Dashboard Overview',
    bookings: 'Booking Management',
    inquiries: 'Customer Inquiries',
    pages: 'Website Pages & SEO',
    services: 'Manage Services',
    fleet: 'Fleet & Rental Listings',
    settings: 'Contact Info & Website Settings',
    security: 'Customers & Security Audit',
  };

  const maxDailyCount = Math.max(
    1,
    ...(overview?.dailySeries || []).map((d) => Math.max(d.bookings, d.inquiries))
  );

  return (
    <>
      <SeoHead
        title={`${tabTitles[activeTab]} | Prince Royal Travel Admin`}
        description="Prince Royal Travel administration dashboard."
        canonicalPath="/admin"
      />

      <div className="min-h-screen bg-[#F8F9FA] text-[#0A0D12] flex">
        {/* Sidebar (Desktop Fixed + Mobile Drawer) */}
        <aside
          className={`fixed inset-y-0 left-0 z-40 w-[260px] bg-[#0B172A] text-white border-r border-white/10 flex flex-col justify-between transition-transform duration-200 lg:static lg:translate-x-0 ${
            sidebarOpen ? 'translate-x-0' : '-translate-x-full'
          }`}
        >
          <div>
            <div className="p-5 border-b border-white/10 flex items-center justify-between gap-3">
              <BrandLogo variant="header" />
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Close sidebar"
                className="lg:hidden p-1.5 rounded-lg text-white/75 hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Admin Navigation" className="p-4 space-y-1.5">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(item.id);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'bg-gradient-to-r from-[#C59B43] to-[#DFBA69] text-[#0A0D12] font-semibold shadow-sm'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <Icon className="w-4 h-4 shrink-0" aria-hidden="true" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-4 border-t border-white/10 space-y-2">
            <div className="px-3 py-2 rounded-xl bg-white/[0.05] border border-white/10">
              <p className="text-xs text-[#DFBA69] font-medium">Signed In</p>
              <p className="text-sm font-semibold text-white truncate">
                {adminUser.email || adminUser.username}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('/')}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-white/75 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              <span>View Public Website</span>
            </button>
            <button
              type="button"
              onClick={handleSignOut}
              className="w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs font-medium text-red-300 hover:bg-red-950/50 transition-colors cursor-pointer"
            >
              <LogOut className="w-4 h-4" aria-hidden="true" />
              <span>Sign Out</span>
            </button>
          </div>
        </aside>

        {/* Main Workspace */}
        <div className="flex-1 min-w-0 flex flex-col">
          {/* Top Bar */}
          <header className="h-16 bg-white border-b border-slate-200 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4 sticky top-0 z-30">
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setSidebarOpen(true)}
                aria-label="Open admin menu"
                className="lg:hidden p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer"
              >
                <Menu className="w-5 h-5" />
              </button>
              <div className="text-sm truncate">
                <span className="text-slate-500">Admin</span>
                <span className="mx-2 text-slate-400">/</span>
                <span className="font-semibold text-[#0B172A]">{tabTitles[activeTab]}</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 shrink-0">
              {activeTab === 'bookings' && (
                <CityButton variant="navy" onClick={handleExportCsv}>
                  <span className="inline-flex items-center gap-1.5">
                    <Download className="w-4 h-4" aria-hidden="true" />
                    <span className="hidden sm:inline">Export CSV</span>
                  </span>
                </CityButton>
              )}
              <CityButton variant="gold" onClick={() => navigate('/')}>
                Public Site
              </CityButton>
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 px-3 min-h-[44px] rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-red-50 hover:text-red-700 hover:border-red-200 transition-colors cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          </header>

          {/* Content Area */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 space-y-6 max-w-[1400px] w-full mx-auto">
            {bannerError && (
              <div
                role="alert"
                className="px-4 py-3 rounded-xl bg-red-50 border border-red-200 text-sm text-red-800 flex items-center justify-between gap-3"
              >
                <span>{bannerError}</span>
                <button
                  type="button"
                  onClick={() => setBannerError('')}
                  className="text-xs font-semibold underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {bannerSuccess && (
              <div
                role="status"
                className="px-4 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-sm text-emerald-900 flex items-center justify-between gap-3"
              >
                <span>{bannerSuccess}</span>
                <button
                  type="button"
                  onClick={() => setBannerSuccess('')}
                  className="text-xs font-semibold underline cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* TAB 1: OVERVIEW */}
            {activeTab === 'overview' && (
              <div className="space-y-6">
                {/* 4 KPI Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                  <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Total Website Bookings</span>
                      <CalendarCheck className="w-4 h-4 text-[#C59B43]" aria-hidden="true" />
                    </div>
                    <p className="font-mono-num text-3xl font-semibold text-[#0A0D12]">
                      {overview?.stats.totalBookings ?? 0}
                    </p>
                    <p className="text-xs text-slate-600 font-mono-num">
                      {overview?.stats.pendingBookings ?? 0} Pending ·{' '}
                      {overview?.stats.confirmedBookings ?? 0} Confirmed ·{' '}
                      {overview?.stats.paidBookings ?? 0} Settled
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Customer Inquiries</span>
                      <Mail className="w-4 h-4 text-[#0B172A]" aria-hidden="true" />
                    </div>
                    <p className="font-mono-num text-3xl font-semibold text-[#0A0D12]">
                      {overview?.stats.totalInquiries ?? 0}
                    </p>
                    <p className="text-xs text-slate-600 font-mono-num">
                      {overview?.stats.newInquiries ?? 0} awaiting review
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Registered Customers</span>
                      <Users className="w-4 h-4 text-[#C59B43]" aria-hidden="true" />
                    </div>
                    <p className="font-mono-num text-3xl font-semibold text-[#0A0D12]">
                      {overview?.stats.totalRegisteredUsers ?? 0}
                    </p>
                    <p className="text-xs text-slate-600">
                      Unique guest contacts recorded
                    </p>
                  </div>

                  <div className="p-5 rounded-xl bg-white border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-500">
                      <span>Active Fleet Listings</span>
                      <Car className="w-4 h-4 text-[#0B172A]" aria-hidden="true" />
                    </div>
                    <p className="font-mono-num text-3xl font-semibold text-[#0A0D12]">
                      {overview?.stats.totalVehicles ?? 0}
                    </p>
                    <p className="text-xs text-slate-600">
                      Live categories synced to public site
                    </p>
                  </div>
                </div>

                {/* Charts Row */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  <div className="lg:col-span-7 p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="font-display text-lg font-semibold text-[#0A0D12]">
                          7-Day Booking &amp; Inquiry Activity
                        </h2>
                        <p className="text-xs text-slate-500">
                          Daily submissions recorded over the last 7 days
                        </p>
                      </div>
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#0B172A]" />
                          Bookings
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-sm bg-[#C59B43]" />
                          Inquiries
                        </span>
                      </div>
                    </div>

                    <div className="grid grid-cols-7 gap-3 items-end h-44 pt-4 border-t border-slate-100">
                      {(overview?.dailySeries || []).map((day) => {
                        const bHeight = Math.round((day.bookings / maxDailyCount) * 100);
                        const iHeight = Math.round((day.inquiries / maxDailyCount) * 100);
                        return (
                          <div key={day.date} className="flex flex-col items-center gap-2 h-full justify-end">
                            <div className="w-full flex items-end justify-center gap-1.5 flex-1">
                              <div
                                title={`${day.bookings} booking(s)`}
                                style={{ height: `${Math.max(6, bHeight)}%` }}
                                className="w-3.5 sm:w-4 rounded-t bg-[#0B172A] transition-all"
                              />
                              <div
                                title={`${day.inquiries} inquiry(s)`}
                                style={{ height: `${Math.max(6, iHeight)}%` }}
                                className="w-3.5 sm:w-4 rounded-t bg-[#C59B43] transition-all"
                              />
                            </div>
                            <span className="font-mono-num text-[11px] text-slate-500">
                              {day.date.slice(5)}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  <div className="lg:col-span-5 p-6 rounded-xl bg-white border border-slate-200 space-y-4">
                    <div>
                      <h2 className="font-display text-lg font-semibold text-[#0A0D12]">
                        Booking Status &amp; Vehicle Mix
                      </h2>
                      <p className="text-xs text-slate-500">
                        Distribution across active booking statuses
                      </p>
                    </div>

                    <div className="space-y-3 pt-2 border-t border-slate-100">
                      {[
                        {
                          label: 'Pending',
                          count: overview?.stats.pendingBookings ?? 0,
                          barClass: 'bg-amber-500',
                        },
                        {
                          label: 'Confirmed',
                          count: overview?.stats.confirmedBookings ?? 0,
                          barClass: 'bg-emerald-600',
                        },
                        {
                          label: 'Cancelled',
                          count: overview?.stats.cancelledBookings ?? 0,
                          barClass: 'bg-red-500',
                        },
                      ].map((row) => {
                        const total = Math.max(1, overview?.stats.totalBookings ?? 0);
                        const pct = Math.round((row.count / total) * 100);
                        return (
                          <div key={row.label} className="space-y-1">
                            <div className="flex justify-between text-xs font-medium">
                              <span>{row.label}</span>
                              <span className="font-mono-num text-slate-600">
                                {row.count} ({pct}%)
                              </span>
                            </div>
                            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                              <div
                                style={{ width: `${pct}%` }}
                                className={`h-full ${row.barClass}`}
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {(overview?.vehicleBreakdown || []).length > 0 && (
                      <div className="pt-3 border-t border-slate-100 space-y-2">
                        <p className="text-xs font-semibold text-slate-700">
                          Most Requested Categories
                        </p>
                        {overview?.vehicleBreakdown.map((v) => (
                          <div
                            key={v.label}
                            className="flex items-center justify-between text-xs text-slate-600"
                          >
                            <span className="truncate pr-2">{v.label}</span>
                            <span className="font-mono-num font-semibold text-[#0B172A]">
                              {v.count}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>

                {/* Recent Bookings & Recent Inquiries */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                      <h2 className="font-display text-lg font-semibold">Recent Bookings</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('bookings')}
                        className="text-xs font-semibold text-[#9F7828] hover:underline cursor-pointer"
                      >
                        Manage All →
                      </button>
                    </div>
                    {(overview?.recentBookings || []).length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">
                        No website bookings yet. Submissions from the public booking forms will appear here automatically.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {overview?.recentBookings.map((b) => (
                          <div
                            key={b.id}
                            className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0A0D12] truncate">
                                {b.customer_name}{' '}
                                <span className="font-mono-num text-xs font-normal text-slate-500">
                                  · {b.reference_code}
                                </span>
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {b.service_type} · {b.pickup_date}
                              </p>
                            </div>
                            <StatusBadge status={b.status} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
                      <h2 className="font-display text-lg font-semibold">Recent Inquiries</h2>
                      <button
                        type="button"
                        onClick={() => setActiveTab('inquiries')}
                        className="text-xs font-semibold text-[#9F7828] hover:underline cursor-pointer"
                      >
                        View All →
                      </button>
                    </div>
                    {(overview?.recentInquiries || []).length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">
                        No customer inquiries yet. Contact Us form messages will appear here.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100">
                        {overview?.recentInquiries.map((inq) => (
                          <div
                            key={inq.id}
                            className="px-5 py-3 flex items-center justify-between gap-3 hover:bg-slate-50"
                          >
                            <div className="min-w-0">
                              <p className="text-sm font-semibold text-[#0A0D12] truncate">
                                {inq.name}
                              </p>
                              <p className="text-xs text-slate-500 truncate">
                                {inq.subject} · {inq.email}
                              </p>
                            </div>
                            <StatusBadge status={inq.status} />
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* TAB 2: BOOKING MANAGEMENT */}
            {activeTab === 'bookings' && (
              <div className="space-y-5">
                {/* Search & Filters */}
                <div className="p-4 sm:p-5 rounded-xl bg-white border border-slate-200 grid grid-cols-1 md:grid-cols-12 gap-3 items-end">
                  <div className="md:col-span-4">
                    <label htmlFor="bk-search" className="block text-xs font-semibold text-slate-700 mb-1">
                      Search Bookings
                    </label>
                    <div className="relative">
                      <Search
                        className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                        aria-hidden="true"
                      />
                      <input
                        id="bk-search"
                        type="text"
                        value={bookingSearch}
                        onChange={(e) => setBookingSearch(e.target.value)}
                        placeholder="Ref, name, phone, destination..."
                        className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                      />
                    </div>
                  </div>

                  <div className="md:col-span-3">
                    <span className="block text-xs font-semibold text-slate-700 mb-1">
                      Status Filter
                    </span>
                    <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg">
                      {['All', 'Pending', 'Confirmed', 'Cancelled'].map((st) => (
                        <button
                          key={st}
                          type="button"
                          onClick={() => setBookingStatusFilter(st)}
                          className={`flex-1 py-1.5 text-xs font-semibold rounded-md transition-colors cursor-pointer ${
                            bookingStatusFilter === st
                              ? 'bg-[#0B172A] text-white'
                              : 'text-slate-600 hover:text-[#0A0D12]'
                          }`}
                        >
                          {st}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="bk-from" className="block text-xs font-semibold text-slate-700 mb-1">
                      Pickup From
                    </label>
                    <input
                      id="bk-from"
                      type="date"
                      value={bookingDateFrom}
                      onChange={(e) => setBookingDateFrom(e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg border border-slate-300 font-mono-num text-xs focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label htmlFor="bk-to" className="block text-xs font-semibold text-slate-700 mb-1">
                      Pickup To
                    </label>
                    <input
                      id="bk-to"
                      type="date"
                      value={bookingDateTo}
                      onChange={(e) => setBookingDateTo(e.target.value)}
                      className="w-full h-10 px-2.5 rounded-lg border border-slate-300 font-mono-num text-xs focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>

                  <div className="md:col-span-1">
                    <button
                      type="button"
                      onClick={() => {
                        setBookingSearch('');
                        setBookingStatusFilter('All');
                        setBookingDateFrom('');
                        setBookingDateTo('');
                      }}
                      className="w-full h-10 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
                    >
                      Reset
                    </button>
                  </div>
                </div>

                {/* Bookings Table */}
                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Reference</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Service &amp; Vehicle</th>
                          <th className="py-3 px-4">Pickup / Return</th>
                          <th className="py-3 px-4">Currency &amp; Settlement</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {bookings.length === 0 ? (
                          <tr>
                            <td colSpan={7} className="py-10 text-center text-slate-500">
                              No booking records match your current filter.
                            </td>
                          </tr>
                        ) : (
                          bookings.map((b) => (
                            <tr key={b.id} className="hover:bg-slate-50/80">
                              <td className="py-3 px-4 font-mono-num text-xs font-semibold text-[#0B172A] whitespace-nowrap">
                                {b.reference_code}
                              </td>
                              <td className="py-3 px-4">
                                <p className="font-semibold text-[#0A0D12]">{b.customer_name}</p>
                                <p className="text-xs text-slate-500">{b.customer_contact}</p>
                              </td>
                              <td className="py-3 px-4">
                                <p className="font-medium text-[#0A0D12]">{b.service_type}</p>
                                <p className="text-xs text-slate-500">
                                  {b.vehicle_type} · {b.passengers} pax
                                </p>
                              </td>
                              <td className="py-3 px-4 font-mono-num text-xs text-slate-700 whitespace-nowrap">
                                {b.pickup_date}{b.pickup_time ? ` (${b.pickup_time})` : ''} → {b.return_date}
                              </td>
                              <td className="py-3 px-4">
                                <p className="font-mono-num text-xs font-semibold text-[#0B172A]">
                                  {b.preferred_currency || 'USD'}
                                  {b.quoted_amount ? ` · ${b.quoted_amount}` : ''}
                                </p>
                                <p className="text-[11px] text-slate-500">
                                  {b.payment_status || 'Quote Pending'}
                                </p>
                              </td>
                              <td className="py-3 px-4">
                                <StatusBadge status={b.status} />
                              </td>
                              <td className="py-3 px-4 text-right whitespace-nowrap space-x-2">
                                {b.status === 'Pending' && (
                                  <button
                                    type="button"
                                    onClick={() => handleQuickBookingStatus(b.id, 'Confirmed')}
                                    className="px-2.5 py-1 rounded-md bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 cursor-pointer"
                                  >
                                    Confirm
                                  </button>
                                )}
                                <button
                                  type="button"
                                  onClick={() => openBookingDetail(b)}
                                  className="px-2.5 py-1 rounded-md bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                                >
                                  Manage
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 3: INQUIRIES */}
            {activeTab === 'inquiries' && (
              <div className="space-y-5">
                <div className="p-4 rounded-xl bg-white border border-slate-200 flex flex-col sm:flex-row gap-3 justify-between">
                  <div className="relative flex-1 max-w-md">
                    <Search
                      className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    />
                    <input
                      type="text"
                      value={inquirySearch}
                      onChange={(e) => setInquirySearch(e.target.value)}
                      placeholder="Search inquiries by name, email, subject..."
                      className="w-full h-10 pl-9 pr-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                    />
                  </div>
                  <div className="flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start">
                    {['All', 'New', 'Reviewed', 'Resolved'].map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => setInquiryStatusFilter(st)}
                        className={`px-3 py-1.5 text-xs font-semibold rounded-md cursor-pointer ${
                          inquiryStatusFilter === st
                            ? 'bg-[#0B172A] text-white'
                            : 'text-slate-600 hover:text-[#0A0D12]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-600">
                          <th className="py-3 px-4">Ref</th>
                          <th className="py-3 px-4">Customer</th>
                          <th className="py-3 px-4">Subject &amp; Message</th>
                          <th className="py-3 px-4">Status</th>
                          <th className="py-3 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 text-sm">
                        {inquiries.length === 0 ? (
                          <tr>
                            <td colSpan={5} className="py-10 text-center text-slate-500">
                              No inquiries found.
                            </td>
                          </tr>
                        ) : (
                          inquiries.map((inq) => (
                            <tr key={inq.id} className="hover:bg-slate-50">
                              <td className="py-3 px-4 font-mono-num text-xs font-semibold text-[#0B172A] whitespace-nowrap">
                                {inq.reference_code}
                              </td>
                              <td className="py-3 px-4">
                                <p className="font-semibold">{inq.name}</p>
                                <p className="text-xs text-slate-500">{inq.email}</p>
                              </td>
                              <td className="py-3 px-4 max-w-md">
                                <p className="font-medium text-[#0A0D12]">{inq.subject}</p>
                                <p className="text-xs text-slate-500 truncate">{inq.message}</p>
                              </td>
                              <td className="py-3 px-4">
                                <StatusBadge status={inq.status} />
                              </td>
                              <td className="py-3 px-4 text-right">
                                <button
                                  type="button"
                                  onClick={() => openInquiryDetail(inq)}
                                  className="px-3 py-1 rounded-md bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                                >
                                  Inspect
                                </button>
                              </td>
                            </tr>
                          ))
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 4A: WEBSITE PAGES & SEO */}
            {activeTab === 'pages' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cmsPages.map((pg) => (
                  <article
                    key={pg.slug}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/9] bg-[#0B172A] overflow-hidden relative">
                        <ResilientImage
                          src={pg.hero_image}
                          alt={pg.name}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0B172A]/90 text-[#DFBA69] font-mono-num text-[11px] font-semibold">
                          {pg.slug}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                          {pg.name}
                        </h3>
                        <p className="text-xs font-semibold text-[#0B172A] line-clamp-1">
                          Hero: {pg.hero_title}
                        </p>
                        <p className="text-xs text-slate-600 line-clamp-2">{pg.hero_subtitle}</p>
                        <div className="pt-2 border-t border-slate-100 space-y-1">
                          <p className="text-[11px] font-semibold text-slate-700 truncate">
                            SEO Title: <span className="font-normal text-slate-500">{pg.seo_title}</span>
                          </p>
                          <p className="text-[11px] text-slate-500 line-clamp-2">
                            Meta: {pg.meta_description}
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-end">
                      <CityButton variant="navy" onClick={() => setEditingPage({ ...pg })}>
                        Edit Content, Photo &amp; SEO
                      </CityButton>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* TAB 4B: MANAGE SERVICES */}
            {activeTab === 'services' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {cmsServices.map((svc) => (
                  <article
                    key={svc.slug}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#0B172A] overflow-hidden relative">
                        <ResilientImage
                          src={svc.image_url}
                          alt={svc.image_alt}
                          className="w-full h-full object-cover"
                        />
                        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#0B172A]/90 text-[#DFBA69] font-mono-num text-[11px] font-semibold">
                          #{svc.number} · {svc.category}
                        </span>
                      </div>
                      <div className="p-5 space-y-2">
                        <h3 className="font-display text-xl font-semibold text-[#0A0D12]">
                          {svc.short_name}
                        </h3>
                        <p className="text-xs text-slate-600 line-clamp-2">{svc.seo_lead}</p>
                        <p className="text-[11px] text-slate-500 truncate">
                          SEO: {svc.seo_title}
                        </p>
                      </div>
                    </div>
                    <div className="p-5 pt-3 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span
                        className={`text-xs font-semibold ${
                          svc.is_active ? 'text-emerald-700' : 'text-amber-700'
                        }`}
                      >
                        {svc.is_active ? 'Active on Site' : 'Hidden'}
                      </span>
                      <CityButton variant="navy" onClick={() => setEditingService({ ...svc })}>
                        Edit Service &amp; Photo
                      </CityButton>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* TAB 4: FLEET & LISTINGS */}
            {activeTab === 'fleet' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fleetItems.map((item) => (
                  <article
                    key={item.id}
                    className="bg-white rounded-xl border border-slate-200 overflow-hidden flex flex-col justify-between"
                  >
                    <div>
                      <div className="aspect-[16/10] bg-[#0B172A] overflow-hidden">
                        <ResilientImage
                          src={item.image_url}
                          alt={item.image_alt}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="p-5 space-y-2">
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span>{item.tier}</span>
                          <span className="font-mono-num font-semibold text-[#9F7828]">
                            {item.daily_rate}
                          </span>
                        </div>
                        <h3 className="font-display text-xl font-semibold">{item.name}</h3>
                        <p className="text-xs text-slate-500">{item.example_models}</p>
                        <p className="text-xs text-slate-600 line-clamp-2">{item.description}</p>
                      </div>
                    </div>
                    <div className="p-5 pt-2 border-t border-slate-100 flex items-center justify-between gap-3">
                      <span className="text-xs font-medium text-slate-600">
                        {item.is_active ? 'Visible on Website' : 'Hidden'}
                      </span>
                      <CityButton variant="navy" onClick={() => setEditingFleet({ ...item })}>
                        Edit Listing &amp; Photo
                      </CityButton>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* TAB 4C: SITE, CONTACT, WEBSITE INFO & ADMIN CREDENTIALS */}
            {activeTab === 'settings' && (
              <div className="space-y-6">
                {/* Website Information Card */}
                <div className="p-6 rounded-xl bg-[#0B172A] text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10">
                    <p className="text-xs text-[#DFBA69] font-semibold inline-flex items-center gap-1.5">
                      <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Website Domain / Pages</span>
                    </p>
                    <p className="font-mono-num text-lg font-semibold mt-1">
                      {websiteInfo?.pageCount ?? cmsPages.length} Active Pages
                    </p>
                    <p className="text-xs text-white/70 mt-0.5 truncate">
                      {typeof window !== 'undefined' ? window.location.origin : ''}
                    </p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10">
                    <p className="text-xs text-[#DFBA69] font-semibold">Services &amp; Fleet</p>
                    <p className="font-mono-num text-lg font-semibold mt-1">
                      {websiteInfo?.serviceCount ?? cmsServices.length} Services ·{' '}
                      {websiteInfo?.fleetCount ?? 6} Fleet Classes
                    </p>
                    <p className="text-xs text-white/70 mt-0.5">Live synced with public website</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10">
                    <p className="text-xs text-[#DFBA69] font-semibold">Admin Account</p>
                    <p className="text-sm font-semibold mt-1 truncate">
                      {websiteInfo?.adminEmail || adminUser.email || adminUser.username}
                    </p>
                    <p className="text-xs text-white/70 mt-0.5">scrypt-hashed + Bearer session</p>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.05] border border-white/10">
                    <p className="text-xs text-[#DFBA69] font-semibold">Email Delivery Status</p>
                    <p className="text-sm font-semibold mt-1">
                      {websiteInfo?.smtpConfigured || websiteInfo?.resendConfigured
                        ? 'SMTP / Resend Ready'
                        : 'Pending SMTP/Resend Key'}
                    </p>
                    <p className="text-xs text-white/70 mt-0.5">
                      For reset codes &amp; booking alerts
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                  {/* Contact Information, Hero & Social URLs Form */}
                  <form
                    onSubmit={handleSaveSettings}
                    className="lg:col-span-7 bg-white rounded-xl border border-slate-200 p-6 space-y-5"
                  >
                    <div>
                      <h2 className="font-display text-xl font-semibold text-[#0B172A]">
                        Contact Information, Homepage Content &amp; Social Links
                      </h2>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Updates appear immediately on your Homepage, Header Strip, Footer, Contact Us page, and WhatsApp buttons.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="st-name" className="block text-xs font-semibold text-slate-700 mb-1">
                          Company Name
                        </label>
                        <input
                          id="st-name"
                          type="text"
                          required
                          value={cmsSettings.company_name}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, company_name: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div>
                        <label htmlFor="st-phone" className="block text-xs font-semibold text-slate-700 mb-1">
                          Phone &amp; WhatsApp Number
                        </label>
                        <input
                          id="st-phone"
                          type="text"
                          required
                          value={cmsSettings.phone_display}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, phone_display: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div>
                        <label htmlFor="st-email" className="block text-xs font-semibold text-slate-700 mb-1">
                          Official Contact Email
                        </label>
                        <input
                          id="st-email"
                          type="email"
                          required
                          value={cmsSettings.email}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, email: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div>
                        <label htmlFor="st-loc" className="block text-xs font-semibold text-slate-700 mb-1">
                          Business Location
                        </label>
                        <input
                          id="st-loc"
                          type="text"
                          required
                          value={cmsSettings.location}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, location: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label htmlFor="st-hours" className="block text-xs font-semibold text-slate-700 mb-1">
                          Office Hours Label
                        </label>
                        <input
                          id="st-hours"
                          type="text"
                          required
                          value={cmsSettings.hours}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, hours: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 space-y-4">
                      <h3 className="text-sm font-semibold text-[#0B172A]">
                        Homepage Hero Content &amp; Banner Image
                      </h3>

                      <div className="flex items-center gap-4">
                        <div className="w-28 h-18 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0">
                          <ResilientImage
                            src={cmsSettings.hero_image}
                            alt="Homepage Hero Banner"
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="space-y-1">
                          <label
                            htmlFor="hero-image-upload"
                            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                            <span>{uploadingImage ? 'Uploading...' : 'Upload Homepage Hero Photo'}</span>
                          </label>
                          <input
                            id="hero-image-upload"
                            type="file"
                            accept="image/jpeg,image/png,image/webp"
                            onChange={handleHeroImageUpload}
                            className="hidden"
                          />
                          <p className="text-[11px] text-slate-500">JPEG, PNG, or WebP (max 2 MB)</p>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="st-htitle" className="block text-xs font-semibold text-slate-700 mb-1">
                          Homepage Headline
                        </label>
                        <input
                          id="st-htitle"
                          type="text"
                          required
                          value={cmsSettings.hero_title}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, hero_title: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div>
                        <label htmlFor="st-hsub" className="block text-xs font-semibold text-slate-700 mb-1">
                          Homepage Tagline
                        </label>
                        <input
                          id="st-hsub"
                          type="text"
                          required
                          value={cmsSettings.hero_subtitle}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, hero_subtitle: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>

                      <div>
                        <label htmlFor="st-hdesc" className="block text-xs font-semibold text-slate-700 mb-1">
                          Homepage Intro Paragraph
                        </label>
                        <textarea
                          id="st-hdesc"
                          rows={3}
                          value={cmsSettings.hero_description}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, hero_description: e.target.value })
                          }
                          className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>
                    </div>

                    <div className="pt-3 border-t border-slate-200 grid grid-cols-1 gap-3">
                      <h3 className="text-sm font-semibold text-[#0B172A]">Social Media URLs</h3>
                      <div>
                        <label htmlFor="st-tt" className="block text-xs font-semibold text-slate-700 mb-1">
                          TikTok URL
                        </label>
                        <input
                          id="st-tt"
                          type="url"
                          value={cmsSettings.tiktok_url}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, tiktok_url: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>
                      <div>
                        <label htmlFor="st-yt" className="block text-xs font-semibold text-slate-700 mb-1">
                          YouTube URL
                        </label>
                        <input
                          id="st-yt"
                          type="url"
                          value={cmsSettings.youtube_url}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, youtube_url: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>
                      <div>
                        <label htmlFor="st-fb" className="block text-xs font-semibold text-slate-700 mb-1">
                          Facebook URL
                        </label>
                        <input
                          id="st-fb"
                          type="url"
                          value={cmsSettings.facebook_url}
                          onChange={(e) =>
                            setCmsSettings({ ...cmsSettings, facebook_url: e.target.value })
                          }
                          className="w-full h-10 px-3 rounded-lg border border-slate-300 text-xs font-mono-num focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                        />
                      </div>
                    </div>

                    <div className="pt-2 flex justify-end">
                      <CityButton type="submit" variant="gold">
                        {savingSettings ? 'Saving Settings...' : 'Save Site & Contact Settings'}
                      </CityButton>
                    </div>
                  </form>

                  {/* Update Admin Email & Password Card */}
                  <form
                    onSubmit={handleUpdateCredentials}
                    className="lg:col-span-5 bg-white rounded-xl border border-slate-200 p-6 space-y-4 self-start"
                  >
                    <div className="flex items-center gap-2.5">
                      <KeyRound className="w-5 h-5 text-[#C59B43]" aria-hidden="true" />
                      <div>
                        <h2 className="font-display text-xl font-semibold text-[#0B172A]">
                          Admin Account &amp; Password
                        </h2>
                        <p className="text-xs text-slate-500">
                          Update your login Gmail address or set a new password.
                        </p>
                      </div>
                    </div>

                    {websiteInfo?.envPasscodeConfigured ? (
                      <div className="p-4 rounded-lg bg-amber-50 border border-amber-200 text-xs text-amber-900">
                        Admin password is currently controlled by the server{' '}
                        <span className="font-mono-num font-semibold">ADMIN_PASSCODE</span>{' '}
                        environment variable. Clear it to manage credentials here.
                      </div>
                    ) : (
                      <>
                        <div>
                          <label htmlFor="cred-email" className="block text-xs font-semibold text-slate-700 mb-1">
                            Administrator Gmail / Email
                          </label>
                          <input
                            id="cred-email"
                            type="email"
                            required
                            value={credEmail}
                            onChange={(e) => setCredEmail(e.target.value)}
                            className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                          />
                        </div>

                        <div>
                          <label htmlFor="cred-cur" className="block text-xs font-semibold text-slate-700 mb-1">
                            Current Password (Required)
                          </label>
                          <div className="relative">
                            <input
                              id="cred-cur"
                              type={showCurrentPw ? 'text' : 'password'}
                              required
                              value={currentPassword}
                              onChange={(e) => setCurrentPassword(e.target.value)}
                              className="w-full h-10 pl-3 pr-10 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowCurrentPw((p) => !p)}
                              aria-label={showCurrentPw ? 'Hide current password' : 'Show current password'}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                              {showCurrentPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <div>
                          <label htmlFor="cred-new" className="block text-xs font-semibold text-slate-700 mb-1">
                            New Password (Optional)
                          </label>
                          <div className="relative">
                            <input
                              id="cred-new"
                              type={showNewPw ? 'text' : 'password'}
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="Min 8 chars (upper, lower, number)"
                              className="w-full h-10 pl-3 pr-10 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPw((p) => !p)}
                              aria-label={showNewPw ? 'Hide new password' : 'Show new password'}
                              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-800 cursor-pointer"
                            >
                              {showNewPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                            </button>
                          </div>
                        </div>

                        <CityButton type="submit" variant="navy" className="w-full">
                          {savingCreds ? 'Updating Account...' : 'Update Email / Password'}
                        </CityButton>
                      </>
                    )}
                  </form>
                </div>

                {/* WordPress & Elementor Conversion Export Card */}
                <div className="bg-white rounded-xl border border-slate-200 p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                  <div className="space-y-2 max-w-3xl">
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9F7828] uppercase tracking-wider">
                      WordPress + Elementor Conversion Package
                    </span>
                    <h2 className="font-display text-xl font-semibold text-[#071B3A]">
                      Export Modular Prince Royal WordPress Theme (.ZIP)
                    </h2>
                    <p className="text-sm text-slate-600 leading-relaxed">
                      Download the complete custom WordPress &amp; Elementor theme featuring Royal Navy Blue (<span className="font-mono-num">#071B3A</span>) and Luxury Gold (<span className="font-mono-num">#C9A24A</span>) global styling, WordPress Customizer controls, 8 modular PHP Elementor widgets (Hero, Fleet, Destinations, Packages, Halal &amp; Business, Booking + USD/AMD/EUR/GBP Currency Switcher, Yerevan Map), and 5 importable JSON templates matching the 5 main website pages.
                    </p>
                  </div>
                  <div className="shrink-0">
                    <CityButton variant="navy" onClick={handleDownloadWpTheme} disabled={downloadingWpTheme}>
                      <Download className="w-4 h-4" aria-hidden="true" />
                      <span>{downloadingWpTheme ? 'Packaging ZIP...' : 'Download WordPress Theme (.ZIP)'}</span>
                    </CityButton>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: CUSTOMERS & SECURITY AUDIT */}
            {activeTab === 'security' && (
              <div className="space-y-6">
                <div className="p-6 rounded-xl bg-[#0B172A] text-white grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {[
                    { label: 'SQL Injection Protection', detail: 'Parameterized SQLite statements' },
                    { label: 'CSRF & Origin Checks', detail: 'HMAC-signed X-CSRF-Token active' },
                    { label: 'Auth & Brute-Force Guard', detail: 'scrypt hashes + 5-attempt lockout' },
                    { label: 'Upload & Header Hardening', detail: 'Magic-byte check + CSP + nosniff' },
                  ].map((s) => (
                    <div key={s.label} className="p-4 rounded-xl bg-white/[0.05] border border-white/10">
                      <p className="text-xs font-semibold text-[#DFBA69]">{s.label}</p>
                      <p className="text-xs text-white/80 mt-1">{s.detail}</p>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
                      <Users className="w-4 h-4 text-[#C59B43]" aria-hidden="true" />
                      <h2 className="font-display text-lg font-semibold">
                        Registered Customers ({registeredUsers.length})
                      </h2>
                    </div>
                    {registeredUsers.length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">
                        Customer contacts are automatically recorded when bookings or inquiries are submitted.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                        {registeredUsers.map((u) => (
                          <div key={u.id} className="px-5 py-3 flex items-center justify-between gap-3">
                            <div>
                              <p className="text-sm font-semibold">{u.full_name}</p>
                              <p className="text-xs text-slate-500">{u.contact}</p>
                            </div>
                            <span className="text-xs text-slate-500 font-mono-num">
                              {u.source} · {u.created_at.slice(0, 10)}
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="bg-white rounded-xl border border-slate-200 overflow-hidden">
                    <div className="px-5 py-4 border-b border-slate-200 flex items-center gap-2">
                      <Activity className="w-4 h-4 text-[#0B172A]" aria-hidden="true" />
                      <h2 className="font-display text-lg font-semibold">Security &amp; Activity Log</h2>
                    </div>
                    {auditLogs.length === 0 ? (
                      <div className="p-6 text-center text-sm text-slate-500">
                        No audit events recorded yet.
                      </div>
                    ) : (
                      <div className="divide-y divide-slate-100 max-h-96 overflow-y-auto">
                        {auditLogs.map((log) => (
                          <div key={log.id} className="px-5 py-3 space-y-0.5">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-mono-num font-semibold text-[#0B172A]">
                                {log.action}
                              </span>
                              <span className="font-mono-num text-slate-400">
                                {log.created_at.slice(0, 19).replace('T', ' ')}
                              </span>
                            </div>
                            <p className="text-xs text-slate-600">
                              {log.actor} · {log.details}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>

      {/* BOOKING DETAIL MODAL */}
      {selectedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0D12]/75 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#0B172A] text-white flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold">
                  Manage Booking {selectedBooking.reference_code}
                </h2>
                <p className="text-xs text-white/70">
                  Created {selectedBooking.created_at.slice(0, 10)}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedBooking(null)}
                aria-label="Close booking inspector"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveBooking} className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-1.5">
                <p>
                  <span className="font-semibold">Customer:</span> {selectedBooking.customer_name} (
                  {selectedBooking.customer_contact})
                </p>
                <p>
                  <span className="font-semibold">Service:</span> {selectedBooking.service_type}
                </p>
                <p>
                  <span className="font-semibold">Vehicle &amp; Passengers:</span>{' '}
                  {selectedBooking.vehicle_type} · {selectedBooking.passengers} pax
                </p>
                <p>
                  <span className="font-semibold">Route:</span> {selectedBooking.pickup_location} →{' '}
                  {selectedBooking.destination}
                </p>
                <p>
                  <span className="font-semibold">Dates &amp; Time:</span>{' '}
                  <span className="font-mono-num">
                    {selectedBooking.pickup_date} ({selectedBooking.pickup_time || '10:00'}) to{' '}
                    {selectedBooking.return_date}
                  </span>
                </p>
                {selectedBooking.notes && (
                  <p>
                    <span className="font-semibold">Customer Notes:</span> {selectedBooking.notes}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="eb-status" className="block text-xs font-semibold text-slate-700 mb-1">
                    Booking Status
                  </label>
                  <select
                    id="eb-status"
                    value={editBookingStatus}
                    onChange={(e) =>
                      setEditBookingStatus(e.target.value as 'Pending' | 'Confirmed' | 'Cancelled')
                    }
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  >
                    <option value="Pending">Pending</option>
                    <option value="Confirmed">Confirmed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="eb-paystatus" className="block text-xs font-semibold text-slate-700 mb-1">
                    Payment &amp; Quote Status
                  </label>
                  <select
                    id="eb-paystatus"
                    value={editBookingPayStatus}
                    onChange={(e) => setEditBookingPayStatus(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  >
                    <option value="Quote Pending">Quote Pending</option>
                    <option value="Quote Sent">Quote Sent</option>
                    <option value="Payment Link Sent">Payment Link Sent</option>
                    <option value="Deposit Received">Deposit Received</option>
                    <option value="Paid in Full">Paid in Full</option>
                    <option value="Pay on Arrival Confirmed">Pay on Arrival Confirmed</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="eb-currency" className="block text-xs font-semibold text-slate-700 mb-1">
                    Preferred Currency
                  </label>
                  <select
                    id="eb-currency"
                    value={editBookingCurrency}
                    onChange={(e) => setEditBookingCurrency(e.target.value)}
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  >
                    {SUPPORTED_CURRENCIES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} ({c.label})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="eb-quote" className="block text-xs font-semibold text-slate-700 mb-1">
                    Quoted Amount (Optional)
                  </label>
                  <input
                    id="eb-quote"
                    type="text"
                    maxLength={40}
                    value={editBookingQuotedAmount}
                    onChange={(e) => setEditBookingQuotedAmount(e.target.value)}
                    placeholder="e.g. $240 USD or 95,000 AMD"
                    className="w-full h-11 px-3 rounded-lg border border-slate-300 font-mono-num text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="eb-paymethod" className="block text-xs font-semibold text-slate-700 mb-1">
                  Settlement / Payment Preference
                </label>
                <select
                  id="eb-paymethod"
                  value={editBookingPayMethod}
                  onChange={(e) => setEditBookingPayMethod(e.target.value)}
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                >
                  {PAYMENT_METHODS.map((pm) => (
                    <option key={pm.id} value={pm.id}>
                      {pm.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="eb-notes" className="block text-xs font-semibold text-slate-700 mb-1">
                  Internal Admin Notes (Private)
                </label>
                <textarea
                  id="eb-notes"
                  rows={3}
                  maxLength={1000}
                  value={editBookingNotes}
                  onChange={(e) => setEditBookingNotes(e.target.value)}
                  placeholder="Assign driver name, flight confirmation note, deposit status..."
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div className="flex flex-wrap justify-end gap-3 pt-2">
                <CityButton variant="animated" onClick={() => setSelectedBooking(null)}>
                  Close
                </CityButton>
                <CityButton type="submit" variant="gold">
                  {savingBooking ? 'Saving...' : 'Save Booking Changes'}
                </CityButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* INQUIRY DETAIL MODAL */}
      {selectedInquiry && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0D12]/75 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden">
            <div className="px-6 py-4 bg-[#0B172A] text-white flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                Inquiry {selectedInquiry.reference_code}
              </h2>
              <button
                type="button"
                onClick={() => setSelectedInquiry(null)}
                aria-label="Close inquiry inspector"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveInquiry} className="p-6 space-y-4">
              <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs sm:text-sm space-y-1.5">
                <p>
                  <span className="font-semibold">Name:</span> {selectedInquiry.name}
                </p>
                <p>
                  <span className="font-semibold">Email / Phone:</span> {selectedInquiry.email}{' '}
                  {selectedInquiry.phone ? `· ${selectedInquiry.phone}` : ''}
                </p>
                <p>
                  <span className="font-semibold">Subject:</span> {selectedInquiry.subject}
                </p>
                <p className="pt-1 text-slate-700">{selectedInquiry.message}</p>
              </div>

              <div>
                <label htmlFor="ei-status" className="block text-xs font-semibold text-slate-700 mb-1">
                  Inquiry Status
                </label>
                <select
                  id="ei-status"
                  value={editInquiryStatus}
                  onChange={(e) =>
                    setEditInquiryStatus(e.target.value as 'New' | 'Reviewed' | 'Resolved')
                  }
                  className="w-full h-11 px-3 rounded-lg border border-slate-300 bg-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                >
                  <option value="New">New</option>
                  <option value="Reviewed">Reviewed</option>
                  <option value="Resolved">Resolved</option>
                </select>
              </div>

              <div>
                <label htmlFor="ei-notes" className="block text-xs font-semibold text-slate-700 mb-1">
                  Internal Follow-Up Notes
                </label>
                <textarea
                  id="ei-notes"
                  rows={3}
                  maxLength={1000}
                  value={editInquiryNotes}
                  onChange={(e) => setEditInquiryNotes(e.target.value)}
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <CityButton variant="animated" onClick={() => setSelectedInquiry(null)}>
                  Close
                </CityButton>
                <CityButton type="submit" variant="gold">
                  {savingInquiry ? 'Saving...' : 'Save Inquiry'}
                </CityButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FLEET EDIT & SECURE IMAGE UPLOAD MODAL */}
      {editingFleet && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0D12]/75 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="px-6 py-4 bg-[#0B172A] text-white flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                Edit Listing: {editingFleet.name}
              </h2>
              <button
                type="button"
                onClick={() => setEditingFleet(null)}
                aria-label="Close fleet editor"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveFleet} className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-28 h-20 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                  <ResilientImage
                    src={editingFleet.image_url}
                    alt={editingFleet.image_alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="fleet-image-upload"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{uploadingImage ? 'Uploading...' : 'Upload Vehicle Photo'}</span>
                  </label>
                  <input
                    id="fleet-image-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleImageFileSelect}
                    className="hidden"
                  />
                  <p className="text-[11px] text-slate-500">
                    JPEG, PNG, or WebP up to 2 MB (verified via server magic-byte check)
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="fl-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Category Title
                  </label>
                  <input
                    id="fl-name"
                    type="text"
                    required
                    value={editingFleet.name}
                    onChange={(e) => setEditingFleet({ ...editingFleet, name: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label htmlFor="fl-rate" className="block text-xs font-semibold text-slate-700 mb-1">
                    Daily Rate Label
                  </label>
                  <input
                    id="fl-rate"
                    type="text"
                    required
                    value={editingFleet.daily_rate}
                    onChange={(e) => setEditingFleet({ ...editingFleet, daily_rate: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label htmlFor="fl-models" className="block text-xs font-semibold text-slate-700 mb-1">
                    Vehicle Models
                  </label>
                  <input
                    id="fl-models"
                    type="text"
                    value={editingFleet.example_models}
                    onChange={(e) =>
                      setEditingFleet({ ...editingFleet, example_models: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label htmlFor="fl-pass" className="block text-xs font-semibold text-slate-700 mb-1">
                    Passenger Capacity
                  </label>
                  <input
                    id="fl-pass"
                    type="text"
                    value={editingFleet.passengers}
                    onChange={(e) =>
                      setEditingFleet({ ...editingFleet, passengers: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fl-desc" className="block text-xs font-semibold text-slate-700 mb-1">
                  Description
                </label>
                <textarea
                  id="fl-desc"
                  rows={3}
                  value={editingFleet.description}
                  onChange={(e) =>
                    setEditingFleet({ ...editingFleet, description: e.target.value })
                  }
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingFleet.is_active)}
                  onChange={(e) =>
                    setEditingFleet({ ...editingFleet, is_active: e.target.checked ? 1 : 0 })
                  }
                  className="w-4 h-4 accent-[#0B172A]"
                />
                <span>Show this listing on the public website</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <CityButton variant="animated" onClick={() => setEditingFleet(null)}>
                  Cancel
                </CityButton>
                <CityButton type="submit" variant="gold">
                  {savingFleet ? 'Saving...' : 'Save Listing'}
                </CityButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* PAGE CONTENT & SEO MODAL */}
      {editingPage && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0D12]/75 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="px-6 py-4 bg-[#0B172A] text-white flex items-center justify-between">
              <div>
                <h2 className="font-display text-xl font-semibold">
                  Edit Page: {editingPage.name}
                </h2>
                <p className="text-xs text-[#DFBA69] font-mono-num">{editingPage.slug}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditingPage(null)}
                aria-label="Close page editor"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePage} className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-28 h-20 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                  <ResilientImage
                    src={editingPage.hero_image}
                    alt={editingPage.name}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="page-image-upload"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{uploadingImage ? 'Uploading...' : 'Update Page Photo'}</span>
                  </label>
                  <input
                    id="page-image-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePageImageUpload}
                    className="hidden"
                  />
                  <p className="text-[11px] text-slate-500">JPEG, PNG, or WebP up to 2 MB</p>
                </div>
              </div>

              <div>
                <label htmlFor="pg-htitle" className="block text-xs font-semibold text-slate-700 mb-1">
                  Page Hero Title
                </label>
                <input
                  id="pg-htitle"
                  type="text"
                  required
                  value={editingPage.hero_title}
                  onChange={(e) => setEditingPage({ ...editingPage, hero_title: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label htmlFor="pg-hsub" className="block text-xs font-semibold text-slate-700 mb-1">
                  Page Subtitle / Intro Text
                </label>
                <textarea
                  id="pg-hsub"
                  rows={3}
                  required
                  value={editingPage.hero_subtitle}
                  onChange={(e) =>
                    setEditingPage({ ...editingPage, hero_subtitle: e.target.value })
                  }
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label htmlFor="pg-seo-t" className="block text-xs font-semibold text-slate-700 mb-1">
                  SEO Title (&lt;title&gt;)
                </label>
                <input
                  id="pg-seo-t"
                  type="text"
                  required
                  value={editingPage.seo_title}
                  onChange={(e) => setEditingPage({ ...editingPage, seo_title: e.target.value })}
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label htmlFor="pg-seo-d" className="block text-xs font-semibold text-slate-700 mb-1">
                  SEO Meta Description
                </label>
                <textarea
                  id="pg-seo-d"
                  rows={3}
                  required
                  value={editingPage.meta_description}
                  onChange={(e) =>
                    setEditingPage({ ...editingPage, meta_description: e.target.value })
                  }
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div className="flex justify-end gap-3 pt-2">
                <CityButton variant="animated" onClick={() => setEditingPage(null)}>
                  Cancel
                </CityButton>
                <CityButton type="submit" variant="gold">
                  {savingPage ? 'Saving...' : 'Save Page Changes'}
                </CityButton>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* SERVICE EDIT MODAL */}
      {editingService && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 bg-[#0A0D12]/75 flex items-center justify-center p-4 overflow-y-auto"
        >
          <div className="w-full max-w-xl bg-white rounded-2xl border border-slate-200 shadow-2xl overflow-hidden my-8">
            <div className="px-6 py-4 bg-[#0B172A] text-white flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold">
                Edit Service: {editingService.short_name}
              </h2>
              <button
                type="button"
                onClick={() => setEditingService(null)}
                aria-label="Close service editor"
                className="p-1.5 rounded-lg hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveService} className="p-6 space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-28 h-20 rounded-lg overflow-hidden border border-slate-200 shrink-0 bg-slate-100">
                  <ResilientImage
                    src={editingService.image_url}
                    alt={editingService.image_alt}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="space-y-1.5">
                  <label
                    htmlFor="service-image-upload"
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#0B172A] text-white text-xs font-semibold hover:bg-[#132544] cursor-pointer"
                  >
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{uploadingImage ? 'Uploading...' : 'Update Service Photo'}</span>
                  </label>
                  <input
                    id="service-image-upload"
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handleServiceImageUpload}
                    className="hidden"
                  />
                  <p className="text-[11px] text-slate-500">JPEG, PNG, or WebP up to 2 MB</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sv-name" className="block text-xs font-semibold text-slate-700 mb-1">
                    Short Name
                  </label>
                  <input
                    id="sv-name"
                    type="text"
                    required
                    value={editingService.short_name}
                    onChange={(e) =>
                      setEditingService({ ...editingService, short_name: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label htmlFor="sv-cat" className="block text-xs font-semibold text-slate-700 mb-1">
                    Category
                  </label>
                  <select
                    id="sv-cat"
                    value={editingService.category}
                    onChange={(e) =>
                      setEditingService({
                        ...editingService,
                        category: e.target.value as CmsServiceRecord['category'],
                      })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  >
                    <option value="Car & Mobility">Car &amp; Mobility</option>
                    <option value="Tours & Transfers">Tours &amp; Transfers</option>
                    <option value="Travel Concierge">Travel Concierge</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="sv-h1" className="block text-xs font-semibold text-slate-700 mb-1">
                    Page Headline (H1)
                  </label>
                  <input
                    id="sv-h1"
                    type="text"
                    required
                    value={editingService.h1}
                    onChange={(e) => setEditingService({ ...editingService, h1: e.target.value })}
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
                <div>
                  <label htmlFor="sv-cta" className="block text-xs font-semibold text-slate-700 mb-1">
                    CTA Button Label
                  </label>
                  <input
                    id="sv-cta"
                    type="text"
                    required
                    value={editingService.cta_label}
                    onChange={(e) =>
                      setEditingService({ ...editingService, cta_label: e.target.value })
                    }
                    className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="sv-lead" className="block text-xs font-semibold text-slate-700 mb-1">
                  Service Description
                </label>
                <textarea
                  id="sv-lead"
                  rows={2}
                  required
                  value={editingService.seo_lead}
                  onChange={(e) =>
                    setEditingService({ ...editingService, seo_lead: e.target.value })
                  }
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label htmlFor="sv-seo-t" className="block text-xs font-semibold text-slate-700 mb-1">
                  SEO Title
                </label>
                <input
                  id="sv-seo-t"
                  type="text"
                  required
                  value={editingService.seo_title}
                  onChange={(e) =>
                    setEditingService({ ...editingService, seo_title: e.target.value })
                  }
                  className="w-full h-10 px-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <div>
                <label htmlFor="sv-seo-d" className="block text-xs font-semibold text-slate-700 mb-1">
                  SEO Meta Description
                </label>
                <textarea
                  id="sv-seo-d"
                  rows={2}
                  required
                  value={editingService.meta_description}
                  onChange={(e) =>
                    setEditingService({ ...editingService, meta_description: e.target.value })
                  }
                  className="w-full p-3 rounded-lg border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-[#C59B43]"
                />
              </div>

              <label className="inline-flex items-center gap-2 text-sm text-slate-700 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(editingService.is_active)}
                  onChange={(e) =>
                    setEditingService({ ...editingService, is_active: e.target.checked ? 1 : 0 })
                  }
                  className="w-4 h-4 accent-[#0B172A]"
                />
                <span>Display this service on the public website</span>
              </label>

              <div className="flex justify-end gap-3 pt-2">
                <CityButton variant="animated" onClick={() => setEditingService(null)}>
                  Cancel
                </CityButton>
                <CityButton type="submit" variant="gold">
                  {savingService ? 'Saving...' : 'Save Service'}
                </CityButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
