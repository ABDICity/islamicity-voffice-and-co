export interface SopStep {
  stepNumber: number;
  title: string;
  responsibleRole: string; // e.g. "Front Desk / Resepsionis", "Manager Operasional", "Tim Legal Syariah"
  duration: string; // e.g. "5 - 15 Menit"
  description: string;
  actionItems: string[];
  documentsRequired?: string[];
  outputArtifact: string;
  criticalPoints: string[];
}

export interface SopModule {
  id: string;
  code: string;
  title: string;
  category: string;
  iconName: string;
  summary: string;
  shariaReference: string;
  indonesianLawReference: string;
  targetAudience: string;
  keyObjectives: string[];
  slaStandard: string;
  steps: SopStep[];
  formsIncluded: string[];
  kpis: string[];
}

export interface Tenant {
  id: string;
  companyName: string;
  businessType: "PT" | "CV" | "Koperasi Syariah" | "Yayasan" | "UMKM Komunitas Masjid" | "Perorangan / Freelancer";
  businessSector: string;
  representativeName: string;
  email: string;
  phone: string;
  registeredAddress: string;
  packageType: "Paket Berdaya Basic" | "Paket Pro Sharia Office" | "Paket Executive Suite" | "Paket Komunitas Masjid Hub";
  monthlyRate: number;
  startDate: string;
  endDate: string;
  status: "active" | "expiring_soon" | "renewal_pending" | "onboarding";
  kycVerified: boolean;
  shariaComplianceVerified: boolean;
  meetingQuotaHours: number;
  meetingQuotaUsed: number;
  coworkingDeskQuotaDays: number;
  coworkingDeskQuotaUsed: number;
  uncollectedMailsCount: number;
  wakafEndowmentContributed: number;
}

export interface MailItem {
  id: string;
  tenantId: string;
  tenantName: string;
  sender: string;
  senderType: "KPP Pajak / DJP" | "Instansi Pemerintah / OSS" | "Perbankan Syariah" | "Notaris & Legal" | "Ekspedisi / Kurir" | "Klien / Partner Bisnis";
  subject: string;
  receivedDate: string;
  receivedTime: string;
  receptionistName: string;
  trackingNumber?: string;
  lockerNumber: string;
  packageType: "Surat Resmi Tercatat" | "Dokumen Berharga" | "Paket / Box Barang" | "Faktur Pajak" | "Kartu / Brosur";
  urgency: "Sangat Mendesak" | "Penting" | "Normal";
  status: "stored_in_locker" | "notified_wa" | "scanned_uploaded" | "picked_up" | "forwarded_by_courier";
  pickupCodePin: string;
  pickedUpBy?: string;
  pickedUpDate?: string;
  digitalSignatureReceived?: boolean;
  summaryNotes?: string;
}

export interface FacilityBooking {
  id: string;
  roomName: "Ruang Al-Fatih (Meeting 10 Pax)" | "Ruang Cordoba (Executive 6 Pax)" | "Ruang Al-Quds (Boardroom 16 Pax)" | "Studio Podcast Sharia Creative" | "Hot Desk Coworking Area" | "Aula Serbaguna Masjid";
  tenantId: string;
  tenantName: string;
  date: string;
  startTime: string;
  endTime: string;
  attendeesCount: number;
  purpose: string;
  amenities: string[];
  status: "confirmed" | "in_session" | "completed" | "cancelled";
  prayerBreakFriendly: boolean;
  costPerHour: number;
  totalCost: number;
  paidWithQuota: boolean;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  tenantId: string;
  tenantName: string;
  issueDate: string;
  dueDate: string;
  periodDescription: string;
  baseAmount: number;
  taxAmount: number;
  wakafEndowmentAmount: number;
  totalAmount: number;
  status: "paid" | "unpaid" | "overdue";
  paymentMethod?: "Bank Syariah Indonesia (BSI) VA" | "Bank Muamalat VA" | "QRIS Syariah" | "Transfer Bank";
  paidDate?: string;
}

export interface TelephoneLog {
  id: string;
  timestamp: string;
  callerName: string;
  callerCompany: string;
  targetTenantId: string;
  targetTenantName: string;
  callPurpose: string;
  urgency: "Tinggi" | "Normal" | "Rendah";
  receptionistName: string;
  waNotificationSent: boolean;
}

export interface SurveyRatings {
  overall: number; // 1 to 5
  mailHandling: number; // 1 to 5 (Layanan Surat & Notifikasi WA)
  facilityCleanliness: number; // 1 to 5 (Kenyamanan Ruang & Ibadah Tepat Waktu)
  receptionistService: number; // 1 to 5 (Resepsionis & Adab Syariah)
  shariaAtmosphere: number; // 1 to 5 (Suasana Ekosistem Bisnis Halal & Barokah)
  valueAndTransparency: number; // 1 to 5 (Transparansi Wakaf & Kelayakan Tarif)
}

export interface TenantSatisfactionSurvey {
  id: string;
  tenantId: string;
  tenantName: string;
  period: string; // e.g. "Q3 2026", "Agustus 2026", "Evaluasi Triwulan II 2026"
  surveyDate: string;
  loggedByManager: string;
  respondentName: string;
  respondentRole: string;
  ratings: SurveyRatings;
  satisfactionLevel: "Sangat Puas" | "Puas" | "Cukup" | "Perlu Perhatian";
  npsRecommendationScore: number; // 1 to 10
  feedbackNotes: string;
  actionItems: string;
  status: "resolved" | "in_progress" | "scheduled_followup";
}

export interface EcosystemProposal {
  id: string;
  tenantId?: string;
  tenantName?: string;
  businessIdea: string;
  targetSector?: string;
  coreValueProposition: string;
  platformIntegrationMap: {
    islamicity: string; // Knowledge, Education, & Global Exposure
    upic: string; // Community Network, Program Incubator, & Citizen Engagement
    logisticsHub: string; // Supply Chain, Circular Economy, & Distribution
  };
  fastTrackAction: string[]; // 3 Langkah konkret dalam 30 hari pertama
  monetizationAndSustainability: string[]; // 2 Skema pendanaan/pendapatan halal & berdaya
  synergyScore?: number; // e.g. 96%
  multiplierBerkahIndex?: string; // e.g. "Sangat Tinggi (1:4.8 Social ROI)"
  tags?: string[];
  createdAt: string;
  status: "Draft" | "Review Sinergi" | "MoU Terjalin" | "Eksekusi Pilot";
}

export interface RecurringWakafSubscription {
  id: string;
  tenantId: string;
  tenantName: string;
  status: "active" | "paused" | "cancelled";
  billingFrequency: "monthly" | "quarterly" | "annually";
  amountType: "percentage_of_rent" | "fixed_nominal" | "percentage_of_revenue";
  percentageValue?: number; // e.g. 5%
  fixedNominalAmount: number; // e.g. Rp 500.000
  effectiveMonthlyAmount: number;
  autoAppendToInvoice: boolean;
  paymentMethodPreference: "Bank Syariah Indonesia (BSI) VA" | "Bank Muamalat VA" | "QRIS Syariah" | "Transfer Bank";
  projectAllocations: { [projectId: string]: number }; // e.g. { 'proj-umkm': 35, ... }
  reinvestmentStrategy: "direct_impact" | "hybrid_endowment";
  startDate: string;
  nextBillingDate: string;
  totalPeriodsCompleted: number;
  totalWakafDisbursed: number;
  akadSignedDate: string;
  waNotificationActive: boolean;
  notes?: string;
}

export type DeliveryZoneId =
  | "jakpus"
  | "jaksel"
  | "jakbar"
  | "jaktim"
  | "jakut"
  | "tangerang"
  | "bekasi"
  | "depok"
  | "bogor";

export interface LogisticsShipment {
  id: string;
  trackingCode: string;
  tenantId: string;
  tenantName: string;
  recipientName: string;
  recipientPhone: string;
  destinationAddress: string;
  destinationZone: DeliveryZoneId;
  zoneLabel: string;
  lat: number;
  lng: number;
  packageCategory: "Halal F&B / Frozen" | "Herbal & Skincare" | "Dokumen & Arsip Legal" | "Modest Fashion / Apparel" | "Paket Wakaf / Sembako" | "Elektronik & Gadget";
  weightKg: number;
  volumeM3: number;
  itemDescription: string;
  declaredValue: number;
  priority: "same_day" | "next_day" | "eco_standard";
  requiresColdChain: boolean;
  isFragile: boolean;
  isHalalCertifiedPackage: boolean;
  status: "pending_pool" | "scheduled" | "in_transit" | "delivered";
  individualEstimatedCost: number; // cost if sent alone via on-demand courier
  pooledEstimatedCost: number; // cost in collaborative shared run
  registeredAt: string;
}

export interface VehicleFleetOption {
  id: string;
  name: string;
  vehicleType: "EV Van (Zero Emission)" | "Blind Van Euro-4" | "Electric Cargo Trike" | "Eco-Hybrid Light Truck";
  capacityKg: number;
  capacityM3: number;
  emissionFactorGPerKm: number; // g CO2e / km
  costPerKm: number;
  costPerStop: number;
  isElectric: boolean;
  efficiencyRating: string;
  recommendedZone: string;
}

export interface RouteWaypoint {
  stopIndex: number;
  type: "hub_origin" | "delivery_stop" | "prayer_break_station" | "hub_return";
  locationName: string;
  address: string;
  lat: number;
  lng: number;
  shipmentId?: string;
  tenantName?: string;
  recipientName?: string;
  phone?: string;
  category?: string;
  weightKg?: number;
  etaTime: string;
  distanceFromPrevKm: number;
  durationFromPrevMin: number;
  co2EmittedG: number;
  specialInstructions?: string;
  isCompleted?: boolean;
}

export interface OptimizedDispatchRun {
  id: string;
  batchCode: string;
  dispatchDate: string;
  departureTime: string;
  vehicle: VehicleFleetOption;
  waypoints: RouteWaypoint[];
  shipments: LogisticsShipment[];
  totalDistanceKm: number;
  totalDurationMin: number;
  totalWeightKg: number;
  totalVolumeM3: number;
  capacityWeightUtilizedPercent: number;
  capacityVolumeUtilizedPercent: number;
  
  // Collaborative Optimization Metrics
  baselineIndividualTotalKm: number;
  distanceSavedKm: number;
  distanceSavedPercent: number;
  
  baselineIndividualTotalCost: number;
  pooledTotalCost: number;
  costSavedTotal: number;
  costSavedPercent: number;
  
  baselineIndividualCo2Kg: number;
  pooledCo2Kg: number;
  co2AvoidedKg: number;
  co2ReductionPercent: number;
  equivalentTreesPlanted: number;
  
  ecoScoreGrade: "A+ Zero Emission" | "A Eco-Optimized" | "B Consolidated Low-Carbon";
  prayerStopsIncluded: string[];
  aiBriefingNotes: string;
  driverName: string;
  driverPhone: string;
  qrManifestHash: string;
  status: "draft_optimized" | "manifest_locked" | "dispatched" | "completed";
}


