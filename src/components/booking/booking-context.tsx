"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { Barber, Service } from "@/lib/data";

export type BookingStep =
  | "session"
  | "artist"
  | "project"
  | "datetime"
  | "deposit"
  | "confirm";

export type SessionType = "consultation" | "tattoo";

export type Placement =
  | "Arm"
  | "Back"
  | "Chest"
  | "Leg"
  | "Ribs"
  | "Neck / Hand"
  | "Other";

export type ClientDetails = {
  name: string;
  phone: string;
  email: string;
  notes: string;
};

export type ProjectDetails = {
  idea: string;
  placement: Placement | "";
  referenceFiles: { name: string; size: number; previewUrl?: string }[];
};

type BookingContextValue = {
  open: boolean;
  step: BookingStep;
  sessionType: SessionType | null;
  selectedServices: Service[];
  selectedAddons: Service[];
  selectedBarber: Barber | "any" | null;
  project: ProjectDetails;
  date: string;
  time: string;
  details: ClientDetails;
  policyAccepted: boolean;
  depositPaid: boolean;
  openBooking: (opts?: { service?: Service; barber?: Barber }) => void;
  closeBooking: () => void;
  setStep: (step: BookingStep) => void;
  setSessionType: (type: SessionType) => void;
  toggleService: (service: Service) => void;
  toggleAddon: (addon: Service) => void;
  setSelectedBarber: (barber: Barber | "any") => void;
  setProject: (project: ProjectDetails) => void;
  setDate: (date: string) => void;
  setTime: (time: string) => void;
  setDetails: (details: ClientDetails) => void;
  setPolicyAccepted: (v: boolean) => void;
  setDepositPaid: (v: boolean) => void;
  reset: () => void;
  totalPrice: number;
  totalDuration: number;
  requiresDeposit: boolean;
};

const BookingContext = createContext<BookingContextValue | null>(null);

const emptyDetails: ClientDetails = {
  name: "",
  phone: "",
  email: "",
  notes: "",
};

const emptyProject: ProjectDetails = {
  idea: "",
  placement: "",
  referenceFiles: [],
};

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState<BookingStep>("session");
  const [sessionType, setSessionTypeState] = useState<SessionType | null>(null);
  const [selectedServices, setSelectedServices] = useState<Service[]>([]);
  const [selectedAddons, setSelectedAddons] = useState<Service[]>([]);
  const [selectedBarber, setSelectedBarber] = useState<Barber | "any" | null>(
    null
  );
  const [project, setProject] = useState<ProjectDetails>(emptyProject);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [details, setDetails] = useState<ClientDetails>(emptyDetails);
  const [policyAccepted, setPolicyAccepted] = useState(false);
  const [depositPaid, setDepositPaid] = useState(false);

  const reset = useCallback(() => {
    setStep("session");
    setSessionTypeState(null);
    setSelectedServices([]);
    setSelectedAddons([]);
    setSelectedBarber(null);
    setProject(emptyProject);
    setDate("");
    setTime("");
    setDetails(emptyDetails);
    setPolicyAccepted(false);
    setDepositPaid(false);
  }, []);

  const setSessionType = useCallback((type: SessionType) => {
    setSessionTypeState(type);
    if (type === "consultation") {
      setSelectedServices([
        {
          id: "consult",
          title: "Free Consultation",
          description: "15-minute design chat.",
          duration: 15,
          price: 0,
          category: "Consultations",
        },
      ]);
    } else {
      setSelectedServices([
        {
          id: "custom-session",
          title: "Custom Tattoo Session",
          description: "Dedicated chair time for custom work.",
          duration: 120,
          price: 150,
          category: "Custom Work",
        },
      ]);
    }
  }, []);

  const openBooking = useCallback(
    (opts?: { service?: Service; barber?: Barber }) => {
      reset();
      if (opts?.barber) {
        setSelectedBarber(opts.barber);
      }
      if (opts?.service) {
        const isConsult =
          opts.service.id === "consult" ||
          opts.service.category === "Consultations";
        const isPiercing = opts.service.category === "Piercings";
        // Piercings skip the $100 tattoo deposit; treat like a consult checkout.
        setSessionTypeState(
          isConsult || isPiercing ? "consultation" : "tattoo"
        );
        setSelectedServices([opts.service]);
        setStep(opts.barber ? "project" : "artist");
      } else if (opts?.barber) {
        setStep("session");
      }
      setOpen(true);
    },
    [reset]
  );

  const closeBooking = useCallback(() => {
    setOpen(false);
  }, []);

  const toggleService = useCallback((service: Service) => {
    setSelectedServices((prev) => {
      const exists = prev.some((s) => s.id === service.id);
      if (exists) return prev.filter((s) => s.id !== service.id);
      return [...prev, service];
    });
  }, []);

  const toggleAddon = useCallback((addon: Service) => {
    setSelectedAddons((prev) => {
      const exists = prev.some((s) => s.id === addon.id);
      if (exists) return prev.filter((s) => s.id !== addon.id);
      return [...prev, addon];
    });
  }, []);

  const requiresDeposit = sessionType === "tattoo";

  const totalPrice = useMemo(
    () =>
      [...selectedServices, ...selectedAddons].reduce(
        (sum, s) => sum + s.price,
        0
      ),
    [selectedServices, selectedAddons]
  );
  const totalDuration = useMemo(
    () =>
      [...selectedServices, ...selectedAddons].reduce(
        (sum, s) => sum + s.duration,
        0
      ),
    [selectedServices, selectedAddons]
  );

  const value = useMemo(
    () => ({
      open,
      step,
      sessionType,
      selectedServices,
      selectedAddons,
      selectedBarber,
      project,
      date,
      time,
      details,
      policyAccepted,
      depositPaid,
      openBooking,
      closeBooking,
      setStep,
      setSessionType,
      toggleService,
      toggleAddon,
      setSelectedBarber,
      setProject,
      setDate,
      setTime,
      setDetails,
      setPolicyAccepted,
      setDepositPaid,
      reset,
      totalPrice,
      totalDuration,
      requiresDeposit,
    }),
    [
      open,
      step,
      sessionType,
      selectedServices,
      selectedAddons,
      selectedBarber,
      project,
      date,
      time,
      details,
      policyAccepted,
      depositPaid,
      openBooking,
      closeBooking,
      setSessionType,
      toggleService,
      toggleAddon,
      reset,
      totalPrice,
      totalDuration,
      requiresDeposit,
    ]
  );

  return (
    <BookingContext.Provider value={value}>{children}</BookingContext.Provider>
  );
}

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used within BookingProvider");
  return ctx;
}
