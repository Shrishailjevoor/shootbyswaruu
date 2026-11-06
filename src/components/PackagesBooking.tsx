
"use client";

import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
} from "react";

import {
  ArrowUpRight,
  Check,
  MessageCircle,
  X,
} from "lucide-react";

import styles from "./PackagesBooking.module.css";

const WHATSAPP_NUMBER = "918310873925";

const formatINR = (amount: number) => `₹${amount}`;

/* ==========================================
   PACKAGE PRICING
   ========================================== */

const packages = [
  {
    id: "1",
    tag: "STARTER",
    name: "1 Reel",
    originalPrice: 2499,
    price: 1999,
    durationHours: 1,
    hours: "Up to 1 hour shoot",
    revisions: "1 revision within 24 hours",
    features: [
      "1 cinematic reel",
      "Up to 1 hour shoot",
    ],
  },
  {
    id: "2",
    tag: "POPULAR",
    name: "2 Reels",
    originalPrice: 4999,
    price: 3799,
    durationHours: 2,
    hours: "Up to 2 hours shoot",
    revisions: "2 revisions within 24 hours",
    features: [
      "2 cinematic reels",
      "Up to 2 hours shoot",
    ],
  },
  {
    id: "3",
    tag: "CONTENT BATCH",
    name: "3 Reels",
    originalPrice: 7499,
    price: 5499,
    durationHours: 3,
    hours: "Up to 3 hours shoot",
    revisions: "3 revisions within 24 hours",
    features: [
      "3 cinematic reels",
      "Up to 3 hours shoot",
    ],
  },
  {
    id: "5",
    tag: "FULL SESSION",
    name: "5 Reels",
    originalPrice: 12499,
    price: 8899,
    durationHours: 5,
    hours: "Up to 5 hours shoot",
    revisions: "5 revisions within 24 hours",
    features: [
      "5 cinematic reels",
      "Up to 5 hours shoot",
    ],
  },
];

/* ==========================================
   ADDITIONAL SERVICES
   ========================================== */

const addOns = [
  {
    id: "extra-reel",
    name: "Additional reel",
    price: 900,
    priceLabel: "₹900",
    estimateLabel: "₹900",
  },
  {
    id: "extra-hour",
    name: "Extra shooting hour",
    price: 900,
    priceLabel: "₹900 / hr",
    estimateLabel: "₹900 (1 hour)",
  },
  {
    id: "iphone",
    name: "iPhone photography",
    price: 200,
    priceLabel: "₹200 / hr",
    estimateLabel: "₹200 (1 hour)",
  },
];

/* ==========================================
   SHOOT CATEGORIES
   ========================================== */

const shootTypes = [
  "Wedding / Celebration",
  "Haldi / Mehendi",
  "Car Delivery",
  "Bike Delivery",
  "Cafe / Restaurant",
  "Clothing / Fashion Brand",
  "Gym / Fitness",
  "Business / Product",
  "Influencer / Personal Reel",
  "Event Coverage",
  "Other",
];

type BookingFields = {
  name: string;
  phone: string;
  shootType: string;
  date: string;
  hour: string;
  minute: string;
  period: string;
  location: string;
  mapsLink: string;
  brief: string;
};

const initialForm: BookingFields = {
  name: "",
  phone: "",
  shootType: "",
  date: "",
  hour: "04",
  minute: "00",
  period: "PM",
  location: "",
  mapsLink: "",
  brief: "",
};

/* ==========================================
   DATE HELPERS
   ========================================== */

function getLocalDateString() {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}

function displayDate(value: string) {
  if (!value) return "Choose a date";

  return new Date(`${value}T00:00:00`).toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric",
    }
  );
}

/* ==========================================
   MAIN COMPONENT
   ========================================== */

export function PackagesBooking() {
  const [selectedPackageId, setSelectedPackageId] =
    useState("2");

  const [bookingOpen, setBookingOpen] = useState(false);

  const [selectedAddons, setSelectedAddons] =
    useState<string[]>([]);

  const [form, setForm] =
    useState<BookingFields>(initialForm);

  const [error, setError] = useState("");

  const [bookingResult, setBookingResult] =
    useState("");

  const [whatsappFallbackUrl, setWhatsappFallbackUrl] =
    useState("");

  const [isSubmitting, setIsSubmitting] =
    useState(false);

  /* GET SELECTED PACKAGE */

  const selectedPackage =
    packages.find(
      (item) => item.id === selectedPackageId
    ) ?? packages[1];

  /* GET SELECTED ADD-ONS */

  const selectedAddonItems = addOns.filter(
    (item) => selectedAddons.includes(item.id)
  );

  /* CALCULATE ESTIMATE */

  const estimate = useMemo(() => {
    return (
      selectedPackage.price +
      selectedAddonItems.reduce(
        (total, item) => total + item.price,
        0
      )
    );
  }, [selectedPackage, selectedAddonItems]);

  /* LOCK BACKGROUND WHILE MODAL IS OPEN */

  useEffect(() => {
    if (!bookingOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setBookingOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = previousOverflow;

      window.removeEventListener(
        "keydown",
        handleEscape
      );
    };
  }, [bookingOpen]);

  /* UPDATE FORM FIELDS */

  const updateField = <K extends keyof BookingFields>(
    key: K,
    value: BookingFields[K]
  ) => {
    setForm((current) => ({
      ...current,
      [key]: value,
    }));
  };

  /* SELECT OR REMOVE EXTRA SERVICES */

  const toggleAddon = (id: string) => {
    setSelectedAddons((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  /* ==========================================
     OPEN BOOKING MODAL
     THIS WORKS INDEPENDENTLY OF ALL APIS
     ========================================== */

  const openBooking = (packageId: string) => {
    const validPackage = packages.find(
      (item) => item.id === packageId
    );

    if (!validPackage) return;

    setSelectedPackageId(validPackage.id);

    setError("");
    setBookingResult("");
    setWhatsappFallbackUrl("");

    setBookingOpen(true);
  };

  /* ==========================================
     CLOSE BOOKING MODAL
     ========================================== */

  const closeBooking = () => {
    if (isSubmitting) return;

    setBookingOpen(false);
  };

  /* ==========================================
     EMAIL NOTIFICATION — WEB3FORMS
     ========================================== */

  const sendEmailNotification = async (
    payload: {
      reference: string;
      customerName: string;
      customerPhone: string;
      preferredTime: string;
      savings: number;
    }
  ) => {
    const accessKey =
      process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (!accessKey) {
      throw new Error(
        "Web3Forms Access Key is missing. Check your .env.local file."
      );
    }

    const response = await fetch(
      "https://api.web3forms.com/submit",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          access_key: accessKey,

          subject:
            `New Shoot Booking ${payload.reference} — ${payload.customerName}`,

          from_name: "Shoot by Swaruu Website",

          name: payload.customerName,
          phone: payload.customerPhone,

          booking_reference: payload.reference,
          shoot_type: form.shootType,

          package: selectedPackage.name,

          original_price: formatINR(
            selectedPackage.originalPrice
          ),

          discounted_price: formatINR(
            selectedPackage.price
          ),

          customer_savings: formatINR(
            payload.savings
          ),

          preferred_date: displayDate(form.date),
          preferred_time: payload.preferredTime,

          location: form.location,
          google_maps_link:
            form.mapsLink.trim() || "Not provided",

          extra_services: selectedAddonItems
            .map((item) => item.estimateLabel + " — " + item.name)
            .join(", ") || "None",

          estimated_amount: formatINR(estimate),

          botcheck: "",
        }),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.message ||
        "Web3Forms could not send the email."
      );
    }

    return true;
  };

  /* ==========================================
     GOOGLE SHEETS + GOOGLE CALENDAR
     ========================================== */

  const saveGoogleBooking = async (googlePayload: object) => {
    const response = await fetch(
      "/api/bookings",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(googlePayload),
      }
    );

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(
        result.error ||
        "Google Sheets and Calendar could not be updated."
      );
    }

    return result;
  };

  /* ==========================================
     SUBMIT BOOKING
     ========================================== */

  const submitBooking = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isSubmitting) return;

    setError("");
    setBookingResult("");
    setWhatsappFallbackUrl("");

    const customerName = form.name.trim();
    const customerPhone = form.phone.trim();
    const shootLocation = form.location.trim();

    if (
      !customerName ||
      !customerPhone ||
      !form.shootType ||
      !form.date ||
      !shootLocation
    ) {
      setError("Please complete all required fields.");
      return;
    }

    if (form.date < getLocalDateString()) {
      setError("Please select today or a future date.");
      return;
    }

    setIsSubmitting(true);

    const reference =
      `SBS-${Date.now().toString().slice(-6)}`;

    const preferredTime =
      `${form.hour}:${form.minute} ${form.period}`;

    const savings =
      selectedPackage.originalPrice -
      selectedPackage.price;

    const durationHours =
      selectedPackage.durationHours +
      (selectedAddons.includes("extra-hour") ? 1 : 0) +
      (selectedAddons.includes("iphone") ? 1 : 0);

    const addonMessage = selectedAddonItems.length
      ? selectedAddonItems
          .map(
            (item) =>
              `• ${item.name}: ${item.estimateLabel}`
          )
          .join("\n")
      : "None";

    /* WHATSAPP MESSAGE */

    const whatsappMessage = [
      "🎬 *NEW BOOKING REQUEST — SHOOT BY SWARUU*",
      "",
      `*Booking reference:* ${reference}`,
      `*Name / Business:* ${customerName}`,
      `*Phone / WhatsApp:* ${customerPhone}`,
      "",
      "*PACKAGE DETAILS*",
      `*Package:* ${selectedPackage.name}`,
      `*Package price:* ${formatINR(selectedPackage.price)}`,
      `*Shoot duration:* ${
        durationHours === selectedPackage.durationHours
          ? selectedPackage.hours
          : `Up to ${durationHours} hours shoot`
      }`,
      `*Included revisions:* ${selectedPackage.revisions}`,
      "",
      "*SHOOT DETAILS*",
      `*Shoot type:* ${form.shootType}`,
      `*Preferred date:* ${displayDate(form.date)}`,
      `*Preferred time:* ${preferredTime}`,
      `*Location:* ${shootLocation}`,
      `*Google Maps link:* ${form.mapsLink.trim() || "Not provided"}`,
      "",
      "*EXTRA SERVICES*",
      addonMessage,
      "",
      `*Estimated amount:* ${formatINR(estimate)}`,
      "*Travel:* ₹200 for 0–15 km or ₹300 above 15 km. Toll and parking extra if applicable.",
      "",
      `*Creative brief:* ${form.brief.trim() || "Not provided"}`,
      "",
      "*BOOKING TERMS*",
      "50% advance payment is required to confirm the booking.",
      "Remaining payment is due before final delivery.",
      "One free reschedule with 24 hours' notice.",
      "Last-minute cancellation: advance is non-refundable.",
      "",
      "Please confirm availability and share the advance payment details.",
    ].join("\n");

    const whatsappUrl =
      `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(whatsappMessage)}`;

    /* GOOGLE BOOKING DATA */

    const googlePayload = {
      bookingReference: reference,
      name: customerName,
      phone: customerPhone,

      shootType: form.shootType,

      packageId: selectedPackage.id,
      packageName: selectedPackage.name,

      originalPrice: selectedPackage.originalPrice,
      discountedPrice: selectedPackage.price,
      savings,

      durationHours,

      date: form.date,
      time: preferredTime,

      location: shootLocation,
      mapsLink: form.mapsLink.trim(),

      addOns: selectedAddonItems.map(
        (item) =>
          `${item.name} (${item.priceLabel})`
      ),

      creativeBrief: form.brief.trim(),

      estimatedAmount: estimate,
    };

    /* OPEN WHATSAPP TAB DURING USER ACTION */

    const whatsappTab = window.open(
      "about:blank",
      "_blank"
    );

    try {
      /* EMAIL + GOOGLE REQUESTS RUN IN PARALLEL */

      const emailTask = sendEmailNotification({
        reference,
        customerName,
        customerPhone,
        preferredTime,
        savings,
      });

      const googleTask =
        saveGoogleBooking(googlePayload);

      const [emailResult, googleResult] =
        await Promise.allSettled([
          emailTask,
          googleTask,
        ]);

      const completed: string[] = [];
      const failed: string[] = [];

      /* CHECK EMAIL RESULT */

      if (emailResult.status === "fulfilled") {
        completed.push(
          "Email notification sent successfully."
        );
      } else {
        failed.push(
          "Email failed: " +
          (emailResult.reason instanceof Error
            ? emailResult.reason.message
            : "Unknown email error.")
        );
      }

      /* CHECK GOOGLE RESULT */

      if (googleResult.status === "fulfilled") {
        completed.push(
          "Google Sheets updated and Calendar request created."
        );
      } else {
        failed.push(
          "Google booking failed: " +
          (googleResult.reason instanceof Error
            ? googleResult.reason.message
            : "Unknown Google error.")
        );
      }

      /* OPEN WHATSAPP */

      if (whatsappTab) {
        whatsappTab.location.href = whatsappUrl;
        whatsappTab.opener = null;

        completed.push(
          "WhatsApp opened. Please review and tap Send."
        );
      } else {
        setWhatsappFallbackUrl(whatsappUrl);

        failed.push(
          "WhatsApp pop-up was blocked. Use the WhatsApp link below."
        );
      }

      setBookingResult(completed.join(" "));

      if (failed.length > 0) {
        setError(failed.join(" "));
      }

    } catch (submissionError) {
      if (whatsappTab) {
        whatsappTab.location.href = whatsappUrl;
        whatsappTab.opener = null;
      } else {
        setWhatsappFallbackUrl(whatsappUrl);
      }

      setError(
        submissionError instanceof Error
          ? submissionError.message
          : "Unable to complete your booking request."
      );

    } finally {
      setIsSubmitting(false);
    }
  };

  /* ==========================================
     COMPONENT DISPLAY
     ========================================== */

  return (
    <>
      {/* ======================================
          PACKAGES SECTION
          ====================================== */}

      <section
        className={styles.packagesSection}
        id="packages"
      >
        <div className={styles.sectionInner}>

          {/* HEADING */}

          <div className={styles.sectionHeading}>
            <div>
              <p className={styles.eyebrow}>
                04 / PACKAGES
              </p>

              <h2>
                Your idea.
                <br />
                <span>Your package.</span>
              </h2>
            </div>

            <p className={styles.sectionIntro}>
              Choose a starting package. The final quote
              depends on the agreed shoot scope, location
              and delivery requirements.
            </p>
          </div>

          {/* PACKAGE CARDS */}

          <div className={styles.packageGrid}>
            {packages.map((item) => {
              const popular = item.id === "2";

              const savings =
                item.originalPrice - item.price;

              const discountPercentage = (
                (savings / item.originalPrice) * 100
              ).toFixed(1);

              return (
                <article
                  key={item.id}
                  className={`${styles.packageCard} ${
                    popular ? styles.popularCard : ""
                  }`}
                >
                  <span className={styles.packageTag}>
                    {item.tag}
                  </span>

                  <h3>{item.name}</h3>

                  <p className={styles.shootHours}>
                    {item.hours}
                  </p>

                  {/* ORIGINAL + DISCOUNTED PRICE */}

                  <div className={styles.priceBlock}>
                    <span className={styles.originalPrice}>
                      {formatINR(item.originalPrice)}
                    </span>

                    <p className={styles.packagePrice}>
                      {formatINR(item.price)}
                    </p>

                    <span className={styles.discountLabel}>
                      YOU SAVE {formatINR(savings)} ·{" "}
                      {discountPercentage}% OFF
                    </span>
                  </div>

                  {/* PACKAGE DESCRIPTION */}

                  <p className={styles.packageDescription}>
                    {item.name === "1 Reel" &&
                      "One focused concept, professionally finished."}

                    {item.name === "2 Reels" &&
                      "Two cinematic edits for more variety."}

                    {item.name === "3 Reels" &&
                      "A small content library from your shoot."}

                    {item.name === "5 Reels" &&
                      "More content from a coordinated session."}
                  </p>

                  {/* PACKAGE FEATURES */}

                  <ul className={styles.featureList}>
                    {item.features.map((feature) => (
                      <li key={feature}>
                        <Check size={15} />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* REVISIONS */}

                  <div className={styles.revisionInfo}>
                    <span>REVISIONS</span>
                    <strong>{item.revisions}</strong>
                  </div>

                  {/* CHOOSE PACKAGE — DIRECT MODAL ACTION */}

                  <button
                    type="button"
                    className={styles.packageButton}
                    onClick={(event) => {
                      event.preventDefault();
                      event.stopPropagation();
                      openBooking(item.id);
                    }}
                    aria-label={`Choose ${item.name} package`}
                  >
                    Choose package
                    <ArrowUpRight size={16} />
                  </button>
                </article>
              );
            })}
          </div>

          <p className={styles.priceDisclaimer}>
            Prices are based on the Shoot by Swaruu quotation.
            Travel, toll, parking and any work outside the
            selected package are charged separately where
            applicable. Final scope and quote are confirmed
            before booking.
          </p>

          {/* ADDITIONAL SERVICES AND POLICIES */}

          <div className={styles.detailsGrid}>

            <div className={styles.detailsPanel}>
              <p className={styles.panelEyebrow}>
                ADDITIONAL SERVICES
              </p>

              <h3>Make it your own.</h3>

              <div className={styles.serviceRates}>
                {addOns.map((item) => (
                  <div
                    className={styles.serviceRate}
                    key={item.id}
                  >
                    <span>{item.name}</span>
                    <strong>{item.priceLabel}</strong>
                  </div>
                ))}
              </div>
            </div>

            <div className={styles.detailsPanel}>
              <p className={styles.panelEyebrow}>
                TRAVEL CHARGES
              </p>

              <h3>Location-based travel.</h3>

              <div className={styles.travelRate}>
                <span>0–15 KM</span>
                <strong>₹200</strong>
              </div>

              <div className={styles.travelRate}>
                <span>ABOVE 15 KM</span>
                <strong>₹300</strong>
              </div>

              <p className={styles.smallNote}>
                Toll and parking charges are extra if applicable.
              </p>
            </div>

            <div className={styles.detailsPanel}>
              <p className={styles.panelEyebrow}>
                DELIVERY & REVISION
              </p>

              <h3>What’s included.</h3>

              <ul className={styles.policyList}>
                <li>
                  <Check size={15} /> Same-day delivery
                </li>
                <li>
                  <Check size={15} /> Project backup for 2 days
                </li>
                <li>
                  <Check size={15} /> Revision window: 24 hours
                </li>
                <li>
                  <Check size={15} /> Final delivery via Google Drive
                </li>
              </ul>
            </div>

            <div className={styles.detailsPanel}>
              <p className={styles.panelEyebrow}>
                BOOKING POLICY
              </p>

              <h3>Before we confirm.</h3>

              <ul className={styles.policyList}>
                <li>
                  <Check size={15} /> 50% advance to confirm booking
                </li>
                <li>
                  <Check size={15} /> Balance before final delivery
                </li>
                <li>
                  <Check size={15} /> One free reschedule with 24 hours’ notice
                </li>
                <li>
                  <Check size={15} /> Last-minute cancellation: advance is non-refundable
                </li>
              </ul>
            </div>

          </div>
        </div>
      </section>

      {/* ======================================
          BOOKING MODAL
          ====================================== */}

      {bookingOpen && (
        <div
          className={styles.modalOverlay}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBooking();
            }
          }}
        >
          <div
            className={styles.bookingModal}
            role="dialog"
            aria-modal="true"
            aria-labelledby="booking-title"
          >

            {/* MODAL HEADER */}

            <div className={styles.modalHeader}>
              <div>
                <p className={styles.modalEyebrow}>
                  <span />
                  LET&apos;S CREATE SOMETHING
                </p>

                <h2 id="booking-title">
                  Plan your <span>shoot.</span>
                </h2>

                <p className={styles.modalDescription}>
                  Fill in your details and continue to
                  WhatsApp to send your booking request.
                </p>
              </div>

              <button
                type="button"
                className={styles.closeButton}
                aria-label="Close booking form"
                onClick={closeBooking}
                disabled={isSubmitting}
              >
                <X size={21} />
              </button>
            </div>

            {/* BOOKING FORM */}

            <form
              className={styles.bookingForm}
              onSubmit={submitBooking}
            >

              <div className={styles.formGrid}>

                <label className={styles.field}>
                  <span>Name / business *</span>

                  <input
                    type="text"
                    placeholder="Your name or brand"
                    value={form.name}
                    onChange={(event) =>
                      updateField("name", event.target.value)
                    }
                    required
                    autoFocus
                  />
                </label>

                <label className={styles.field}>
                  <span>Your phone / WhatsApp *</span>

                  <input
                    type="tel"
                    placeholder="Your contact number"
                    value={form.phone}
                    onChange={(event) =>
                      updateField("phone", event.target.value)
                    }
                    pattern="[0-9+() -]{8,18}"
                    title="Enter a valid phone number."
                    required
                  />
                </label>

                <label className={styles.field}>
                  <span>Package *</span>

                  <select
                    value={selectedPackageId}
                    onChange={(event) =>
                      setSelectedPackageId(event.target.value)
                    }
                    required
                  >
                    {packages.map((item) => (
                      <option
                        value={item.id}
                        key={item.id}
                      >
                        {item.name} — {formatINR(item.price)}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Shoot type *</span>

                  <select
                    value={form.shootType}
                    onChange={(event) =>
                      updateField("shootType", event.target.value)
                    }
                    required
                  >
                    <option value="">
                      Choose a shoot type
                    </option>

                    {shootTypes.map((item) => (
                      <option value={item} key={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </label>

                <label className={styles.field}>
                  <span>Preferred date *</span>

                  <input
                    type="date"
                    value={form.date}
                    min={getLocalDateString()}
                    onChange={(event) =>
                      updateField("date", event.target.value)
                    }
                    required
                  />
                </label>

                <div className={styles.field}>
                  <span>Preferred time *</span>

                  <div className={styles.timeFields}>
                    <select
                      aria-label="Hour"
                      value={form.hour}
                      onChange={(event) =>
                        updateField("hour", event.target.value)
                      }
                    >
                      {Array.from(
                        { length: 12 },
                        (_, index) =>
                          String(index + 1).padStart(2, "0")
                      ).map((hour) => (
                        <option key={hour} value={hour}>
                          {hour}
                        </option>
                      ))}
                    </select>

                    <span className={styles.timeColon}>
                      :
                    </span>

                    <select
                      aria-label="Minute"
                      value={form.minute}
                      onChange={(event) =>
                        updateField("minute", event.target.value)
                      }
                    >
                      {["00", "15", "30", "45"].map(
                        (minute) => (
                          <option
                            key={minute}
                            value={minute}
                          >
                            {minute}
                          </option>
                        )
                      )}
                    </select>

                    <select
                      aria-label="AM or PM"
                      value={form.period}
                      onChange={(event) =>
                        updateField("period", event.target.value)
                      }
                    >
                      <option value="AM">AM</option>
                      <option value="PM">PM</option>
                    </select>
                  </div>
                </div>

                <label className={styles.field}>
                  <span>Shoot location *</span>

                  <input
                    type="text"
                    placeholder="Area, venue or address"
                    value={form.location}
                    onChange={(event) =>
                      updateField("location", event.target.value)
                    }
                    required
                  />
                </label>

                <label className={styles.field}>
                  <span>
                    Google Maps link <em>(optional)</em>
                  </span>

                  <input
                    type="url"
                    placeholder="Paste the map link"
                    value={form.mapsLink}
                    onChange={(event) =>
                      updateField("mapsLink", event.target.value)
                    }
                  />
                </label>

              </div>

              {/* OPTIONAL EXTRA SERVICES */}

              <div className={styles.addonSection}>
                <p className={styles.addonHeading}>
                  Extra services <em>(optional)</em>
                </p>

                <div className={styles.addonList}>
                  {addOns.map((item) => (
                    <label
                      className={styles.addonOption}
                      key={item.id}
                    >
                      <input
                        type="checkbox"
                        checked={selectedAddons.includes(item.id)}
                        onChange={() => toggleAddon(item.id)}
                      />

                      <span className={styles.customCheckbox}>
                        <Check size={13} />
                      </span>

                      <span className={styles.addonName}>
                        {item.name}
                      </span>

                      <strong>{item.priceLabel}</strong>
                    </label>
                  ))}
                </div>
              </div>

              {/* CREATIVE BRIEF */}

              <label
                className={`${styles.field} ${styles.briefField}`}
              >
                <span>
                  Creative brief <em>(optional)</em>
                </span>

                <textarea
                  placeholder="Reference reel, mood, concept or special request"
                  value={form.brief}
                  onChange={(event) =>
                    updateField("brief", event.target.value)
                  }
                  rows={4}
                />
              </label>

              {/* LIVE ESTIMATE */}

              <div className={styles.estimateBox}>
                <div>
                  <span>PACKAGE</span>

                  <strong>
                    {selectedPackage.name} —{" "}
                    {formatINR(selectedPackage.price)}
                  </strong>
                </div>

                <div>
                  <span>PREFERRED DATE</span>

                  <strong>
                    {displayDate(form.date)} ·{" "}
                    {form.hour}:{form.minute} {form.period}
                  </strong>
                </div>

                <div>
                  <span>ESTIMATED TOTAL*</span>

                  <strong className={styles.estimatePrice}>
                    {formatINR(estimate)}
                  </strong>
                </div>
              </div>

              <p className={styles.estimateNote}>
                *Estimate excludes travel, toll and parking.
                Hourly services, additional work and special
                requests are subject to final confirmation.
                A booking is confirmed only after the advance
                payment is received.
              </p>

              {/* ERROR MESSAGE */}

              {error && (
                <p className={styles.errorMessage}>
                  {error}
                </p>
              )}

              {/* SUCCESS MESSAGE */}

              {bookingResult && (
                <p className={styles.successMessage}>
                  {bookingResult}
                </p>
              )}

              {/* WHATSAPP FALLBACK */}

              {whatsappFallbackUrl && (
                <a
                  href={whatsappFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.submitButton}
                  style={{
                    textDecoration: "none",
                    marginTop: "12px",
                  }}
                >
                  Open WhatsApp to Send
                  <ArrowUpRight size={16} />
                </a>
              )}

              {/* FORM ACTIONS */}

              <div className={styles.formActions}>
                <button
                  type="button"
                  className={styles.cancelButton}
                  onClick={closeBooking}
                  disabled={isSubmitting}
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className={styles.submitButton}
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    "Submitting booking..."
                  ) : (
                    <>
                      <MessageCircle size={17} />
                      Continue to WhatsApp
                      <ArrowUpRight size={16} />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        </div>
      )}
    </>
  );
}
