
"use client";

import { useRef, useState } from "react";
import styles from "./billing.module.css";

type DocumentType = "invoice" | "quotation";

type Service = {
  id: number;
  name: string;
  quantity: string;
  rate: string;
};

const BUSINESS = {
  name: "SHOOTBYSWARUU",
  tagline: "Instant Cinematic Reel Creators",
  udyam: "UDYAM-KR-07-0079306",
};

const SERVICE_PRESETS = [
  "Instant Cinematic Reel",
  "Wedding Reel Shoot",
  "Pre-Wedding Reel Shoot",
  "Haldi Reel Shoot",
  "Mehendi Reel Shoot",
  "Reception Reel Shoot",
  "Car Delivery Reel",
  "Bike Delivery Reel",
  "Birthday Reel Shoot",
  "Brand Promotional Reel",
  "Event Photography",
  "Video Editing",
  "Additional Shooting Hours",
];

const INVOICE_TERMS = [
  "Payment is due as specified on this invoice.",
  "Additional services are billed separately with client approval.",
  "Revision requests must be submitted within the agreed revision period.",
].join("\n");

const QUOTATION_TERMS = [
  "Booking is confirmed upon acceptance and receipt of the agreed advance.",
  "Deliverables and delivery timelines will be agreed before the shoot.",
  "Additional services require prior approval and may incur extra charges.",
  "Cancellation and rescheduling are subject to mutually agreed booking terms.",
].join("\n");

const PAPER_CSS = `
.sbs-paper {
  box-sizing: border-box;
  background: #ffffff;
  color: #171717;
  padding: 24px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 12px;
  line-height: 1.45;
  text-align: left;
  overflow-wrap: anywhere;
}

.sbs-paper * {
  box-sizing: border-box;
}

.sbs-paper h1,
.sbs-paper h2,
.sbs-paper h3,
.sbs-paper p {
  margin: 0;
}

.sbs-paper .paper-head {
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 12px;
  padding-bottom: 14px;
  border-bottom: 3px solid #dc2027;
}

.sbs-paper .paper-brand {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 0.8px;
}

.sbs-paper .paper-brand span {
  color: #dc2027;
}

.sbs-paper .paper-tagline {
  color: #666;
  font-size: 9px;
  letter-spacing: 0.8px;
  text-transform: uppercase;
  margin-top: 3px;
}

.sbs-paper .paper-title {
  font-size: 24px;
  font-weight: 800;
  letter-spacing: 1px;
  line-height: 1.2;
  text-align: right;
}

.sbs-paper .paper-meta {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
  padding: 15px 0;
}

.sbs-paper .paper-label {
  font-size: 9px;
  font-weight: bold;
  letter-spacing: 1.2px;
  color: #777;
  margin-bottom: 5px;
}

.sbs-paper .paper-client {
  font-size: 16px;
  font-weight: bold;
}

.sbs-paper .paper-event {
  background: #f5f5f5;
  border-left: 3px solid #dc2027;
  padding: 9px 10px;
  margin: 0 0 14px;
}

.sbs-paper .paper-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}

.sbs-paper .paper-table th {
  background: #151515;
  color: white;
  padding: 9px 7px;
  font-size: 10px;
  text-transform: uppercase;
  text-align: left;
}

.sbs-paper .paper-table td {
  color: #222;
  border-bottom: 1px solid #e5e5e5;
  padding: 8px 7px;
  vertical-align: top;
}

.sbs-paper .paper-table .num {
  text-align: right;
  font-variant-numeric: tabular-nums;
}

.sbs-paper .paper-totals {
  width: 62%;
  margin: 12px 0 14px auto;
}

.sbs-paper .paper-total-row {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  padding: 3px 0;
}

.sbs-paper .paper-grand {
  border-top: 1px solid #aaa;
  padding-top: 7px;
  margin-top: 5px;
  font-weight: bold;
}

.sbs-paper .paper-balance {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #151515;
  color: white;
  padding: 10px;
  margin-top: 7px;
  gap: 8px;
}

.sbs-paper .paper-balance strong {
  color: #ffffff;
  font-size: 18px;
}

.sbs-paper .paper-note {
  font-size: 10px;
  color: #666;
  margin: 7px 0;
}

.sbs-paper .paper-section {
  margin-top: 12px;
}

.sbs-paper .paper-section h3 {
  font-size: 11px;
  font-weight: bold;
  margin-bottom: 4px;
  text-transform: uppercase;
  letter-spacing: 0.6px;
}

.sbs-paper .paper-lines {
  white-space: pre-wrap;
  color: #444;
}

.sbs-paper .paper-signature {
  display: flex;
  justify-content: space-between;
  align-items: flex-end;
  gap: 16px;
  margin-top: 28px;
  padding-top: 6px;
}

.sbs-paper .paper-signature div {
  border-top: 1px solid #999;
  padding-top: 7px;
  min-width: 130px;
}

.sbs-paper .paper-footer {
  border-top: 2px solid #dc2027;
  margin-top: 18px;
  padding-top: 9px;
  color: #555;
  font-size: 10px;
  letter-spacing: 0.7px;
  text-align: center;
}

@media print {
  @page {
    size: A4 portrait;
    margin: 10mm;
  }

  html, body {
    margin: 0;
    padding: 0;
    background: #ffffff;
  }

  .sbs-paper {
    padding: 0;
    width: 190mm;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .sbs-paper .paper-table thead {
    display: table-header-group;
  }

  .sbs-paper .paper-table tr,
  .sbs-paper .paper-totals,
  .sbs-paper .paper-signature,
  .sbs-paper .paper-footer {
    break-inside: avoid;
  }

  .sbs-paper h3 {
    break-after: avoid;
  }
}
`;

function today() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Kolkata",
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  }).formatToParts(new Date());

  const get = (type: string) =>
    parts.find((part) => part.type === type)?.value;

  return `${get("year")}-${get("month")}-${get("day")}`;
}

function dateLabel(value: string) {
  if (!value) return "—";

  const [year, month, day] = value.split("-");

  return `${day}/${month}/${year}`;
}

function nonNegative(value: string) {
  const number = Number(value);

  return Number.isFinite(number)
    ? Math.max(0, number)
    : 0;
}

function paise(value: string) {
  return Math.round(nonNegative(value) * 100);
}

function lineTotal(item: Service) {
  return Math.round(
    nonNegative(item.quantity) * paise(item.rate)
  );
}

function money(value: number) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value / 100);
}

export default function BillingStudio() {
  const [type, setType] =
    useState<DocumentType>("invoice");

  const [number, setNumber] = useState("");
  const [issueDate, setIssueDate] = useState(() => today());
  const [dueDate, setDueDate] = useState("");

  const [client, setClient] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");

  const [event, setEvent] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [venue, setVenue] = useState("");

  const [items, setItems] = useState<Service[]>([
    {
      id: 1,
      name: "Instant Cinematic Reel",
      quantity: "1",
      rate: "",
    },
  ]);

  const [travel, setTravel] = useState("0");
  const [discount, setDiscount] = useState("0");
  const [advance, setAdvance] = useState("0");
  const [upi, setUpi] = useState("");
  const [payment, setPayment] = useState("");
  const [notes, setNotes] = useState("");
  const [terms, setTerms] = useState(INVOICE_TERMS);
  const [error, setError] = useState("");

  const previewRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  const isInvoice = type === "invoice";

  const subtotal = items.reduce(
    (sum, item) => sum + lineTotal(item),
    0
  );

  const travelAmount = paise(travel);
  const discountAmount = paise(discount);
  const advanceAmount = paise(advance);

  const total = Math.max(
    0,
    subtotal + travelAmount - discountAmount
  );

  const balance = total - advanceAmount;

  const documentTitle = isInvoice
    ? "INVOICE"
    : "QUOTATION";

  function changeType(value: DocumentType) {
    if (value === type) return;

    setType(value);
    setNumber("");
    setAdvance("0");
    setDueDate("");

    setTerms(
      value === "invoice"
        ? INVOICE_TERMS
        : QUOTATION_TERMS
    );

    setError("");
  }

  function addService(name = "") {
    const id = nextId.current++;

    setItems((previous) => [
      ...previous,
      {
        id,
        name,
        quantity: "1",
        rate: "",
      },
    ]);
  }

  function updateService(
    id: number,
    field: "name" | "quantity" | "rate",
    value: string
  ) {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? { ...item, [field]: value }
          : item
      )
    );
  }

  function removeService(id: number) {
    setItems((previous) =>
      previous.length > 1
        ? previous.filter((item) => item.id !== id)
        : previous
    );
  }

  function resetDocument() {
    if (
      !window.confirm(
        "Clear this document and start a new one?"
      )
    ) {
      return;
    }

    setNumber("");
    setIssueDate(today());
    setDueDate("");
    setClient("");
    setPhone("");
    setEmail("");
    setAddress("");
    setEvent("");
    setEventDate("");
    setVenue("");

    setItems([
      {
        id: nextId.current++,
        name: "Instant Cinematic Reel",
        quantity: "1",
        rate: "",
      },
    ]);

    setTravel("0");
    setDiscount("0");
    setAdvance("0");
    setNotes("");
    setError("");

    setTerms(
      isInvoice ? INVOICE_TERMS : QUOTATION_TERMS
    );
  }

  function validate() {
    if (!number.trim()) {
      return "Enter a unique document number.";
    }

    if (!client.trim()) {
      return "Enter the client name.";
    }

    if (!issueDate) {
      return "Enter the document date.";
    }

    if (dueDate && dueDate < issueDate) {
      return "Due date or validity date cannot precede the issue date.";
    }

    if (
      items.some(
        (item) =>
          !item.name.trim() ||
          !item.quantity.trim() ||
          !item.rate.trim() ||
          !Number.isFinite(Number(item.quantity)) ||
          !Number.isFinite(Number(item.rate)) ||
          Number(item.quantity) <= 0 ||
          Number(item.rate) < 0
      )
    ) {
      return "Complete the description, quantity and rate of every service.";
    }

    if (
      [travel, discount, advance].some(
        (value) =>
          !Number.isFinite(Number(value)) ||
          Number(value) < 0
      )
    ) {
      return "Charges, discounts and advances cannot be negative.";
    }

    if (discountAmount > subtotal + travelAmount) {
      return "Discount cannot exceed the total charges.";
    }

    if (!isInvoice && advanceAmount > total) {
      return "Requested advance cannot exceed the quotation total.";
    }

    return "";
  }

  function exportPDF() {
    const message = validate();

    setError(message);

    if (message || !previewRef.current) {
      return;
    }

    const printWindow = window.open(
      "",
      "_blank",
      "width=1000,height=900"
    );

    if (!printWindow) {
      setError(
        "Allow browser pop-ups to export the PDF."
      );
      return;
    }

    printWindow.opener = null;

    printWindow.document.open();

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <meta name="viewport"
              content="width=device-width, initial-scale=1">
        <style>
          ${PAPER_CSS}

          html, body {
            margin: 0;
            padding: 0;
            background: #ffffff;
          }

          .sbs-paper {
            padding: 0;
            width: 190mm;
          }
        </style>
      </head>
      <body></body>
      </html>
    `);

    printWindow.document.close();

    const filename =
      `${number}-SHOOTBYSWARUU-${client}`
        .replace(/[\\/:*?"<>|]/g, "-");

    printWindow.document.title = filename;

    const copy = printWindow.document.importNode(
      previewRef.current,
      true
    ) as HTMLDivElement;

    printWindow.document.body.appendChild(copy);

    printWindow.focus();

    printWindow.setTimeout(() => {
      if (printWindow.closed) return;

      // A4 dimensions: 210mm x 297mm.
      // Printable area with 10mm margins:
      // 190mm x 277mm.
      // Reserve an additional 3mm for browser rounding.

      const ruler =
        printWindow.document.createElement("div");

      ruler.style.height = "274mm";
      ruler.style.position = "absolute";
      ruler.style.visibility = "hidden";
      ruler.style.pointerEvents = "none";

      printWindow.document.body.appendChild(ruler);

      const availableHeight =
        ruler.getBoundingClientRect().height;

      ruler.remove();

      const actualHeight =
        copy.getBoundingClientRect().height;

      if (actualHeight <= 0) {
        printWindow.close();
        setError("Unable to measure the PDF. Please try again.");
        return;
      }

      const scale = Math.min(
        1,
        availableHeight / actualHeight
      );

      // Do not create an unreadably small document.
      if (scale < 0.75) {
        printWindow.close();

        setError(
          "Too much content for one A4 page. Shorten the notes, terms or service descriptions."
        );

        return;
      }

      copy.style.zoom = String(scale);

      // Keep the document centered after scaling.
      copy.style.marginLeft = "auto";
      copy.style.marginRight = "auto";

      printWindow.addEventListener(
        "afterprint",
        () => printWindow.close(),
        { once: true }
      );

      printWindow.focus();
      printWindow.print();
    }, 300);
  }

  return (
    <>
      <style>{PAPER_CSS}</style>

      <div className={styles.toolbar}>
        <div>
          <h1>Billing Studio</h1>

          <p className={styles.muted}>
            Create professional client documents.
          </p>
        </div>

        <div className={styles.actions}>
          <button
            className={styles.secondary}
            onClick={resetDocument}
          >
            New document
          </button>

          <button
            className={styles.primary}
            onClick={exportPDF}
          >
            Export PDF
          </button>
        </div>
      </div>

      {error && (
        <p className={styles.errorBanner} role="alert">
          {error}
        </p>
      )}

      <div className={styles.modeSwitch}>
        <button
          className={
            isInvoice ? styles.activeMode : ""
          }
          onClick={() => changeType("invoice")}
        >
          Invoice
        </button>

        <button
          className={
            !isInvoice ? styles.activeMode : ""
          }
          onClick={() => changeType("quotation")}
        >
          Quotation
        </button>
      </div>

      <div className={styles.workspace}>
        <div className={styles.editor}>

          {/* DOCUMENT DETAILS */}

          <section className={styles.panel}>
            <h2>01. Document details</h2>

            <label>
              {isInvoice ? "Invoice" : "Quotation"} number

              <input
                value={number}
                placeholder={
                  isInvoice
                    ? "SBS-INV-2026-001"
                    : "SBS-QTN-2026-001"
                }
                onChange={(e) =>
                  setNumber(e.target.value)
                }
              />
            </label>

            <div className={styles.fieldGrid}>
              <label>
                Issue date

                <input
                  type="date"
                  value={issueDate}
                  onChange={(e) =>
                    setIssueDate(e.target.value)
                  }
                />
              </label>

              <label>
                {isInvoice ? "Due date" : "Valid until"}

                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) =>
                    setDueDate(e.target.value)
                  }
                />
              </label>
            </div>
          </section>

          {/* CLIENT DETAILS */}

          <section className={styles.panel}>
            <h2>02. Client details</h2>

            <label>
              Client name

              <input
                value={client}
                placeholder="Full name or company"
                onChange={(e) =>
                  setClient(e.target.value)
                }
              />
            </label>

            <div className={styles.fieldGrid}>
              <label>
                Phone number

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) =>
                    setPhone(e.target.value)
                  }
                />
              </label>

              <label>
                Email address

                <input
                  type="email"
                  value={email}
                  onChange={(e) =>
                    setEmail(e.target.value)
                  }
                />
              </label>
            </div>

            <label>
              Client address

              <textarea
                value={address}
                rows={2}
                onChange={(e) =>
                  setAddress(e.target.value)
                }
              />
            </label>
          </section>

          {/* SHOOT DETAILS */}

          <section className={styles.panel}>
            <h2>03. Shoot details</h2>

            <div className={styles.fieldGrid}>
              <label>
                Event / project

                <input
                  value={event}
                  placeholder="Wedding, car delivery..."
                  onChange={(e) =>
                    setEvent(e.target.value)
                  }
                />
              </label>

              <label>
                Shoot date

                <input
                  type="date"
                  value={eventDate}
                  onChange={(e) =>
                    setEventDate(e.target.value)
                  }
                />
              </label>
            </div>

            <label>
              Venue / location

              <input
                value={venue}
                placeholder="Enter venue"
                onChange={(e) =>
                  setVenue(e.target.value)
                }
              />
            </label>
          </section>

          {/* SERVICES AND PRICING */}

          <section className={styles.panel}>
            <h2>04. Services & pricing</h2>

            <label>
              Quick add service

              <select
                value=""
                onChange={(e) => {
                  if (e.target.value) {
                    addService(e.target.value);
                  }
                }}
              >
                <option value="">
                  Choose a service
                </option>

                {SERVICE_PRESETS.map((service) => (
                  <option
                    key={service}
                    value={service}
                  >
                    {service}
                  </option>
                ))}
              </select>
            </label>

            {items.map((item, index) => (
              <div
                className={styles.serviceRow}
                key={item.id}
              >
                <div className={styles.serviceHeading}>
                  <span>Service {index + 1}</span>

                  <button
                    className={styles.removeButton}
                    disabled={items.length === 1}
                    onClick={() =>
                      removeService(item.id)
                    }
                  >
                    Remove
                  </button>
                </div>

                <label>
                  Description

                  <input
                    value={item.name}
                    onChange={(e) =>
                      updateService(
                        item.id,
                        "name",
                        e.target.value
                      )
                    }
                  />
                </label>

                <div className={styles.fieldGrid}>
                  <label>
                    Quantity

                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      value={item.quantity}
                      onChange={(e) =>
                        updateService(
                          item.id,
                          "quantity",
                          e.target.value
                        )
                      }
                    />
                  </label>

                  <label>
                    Rate (₹)

                    <input
                      type="number"
                      min="0"
                      step="0.01"
                      value={item.rate}
                      onChange={(e) =>
                        updateService(
                          item.id,
                          "rate",
                          e.target.value
                        )
                      }
                    />
                  </label>
                </div>

                <div className={styles.lineTotal}>
                  <span>Amount</span>

                  <strong>
                    {money(lineTotal(item))}
                  </strong>
                </div>
              </div>
            ))}

            <button
              className={styles.addButton}
              onClick={() => addService()}
            >
              + Add custom service
            </button>
          </section>

          {/* PAYMENT SUMMARY */}

          <section className={styles.panel}>
            <h2>05. Payment summary</h2>

            <div className={styles.fieldGrid}>
              <label>
                Travel charges (₹)

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={travel}
                  onChange={(e) =>
                    setTravel(e.target.value)
                  }
                />
              </label>

              <label>
                Discount (₹)

                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={discount}
                  onChange={(e) =>
                    setDiscount(e.target.value)
                  }
                />
              </label>
            </div>

            <label>
              {isInvoice
                ? "Advance received (₹)"
                : "Required booking advance (₹)"}

              <input
                type="number"
                min="0"
                step="0.01"
                value={advance}
                onChange={(e) =>
                  setAdvance(e.target.value)
                }
              />
            </label>

            <div className={styles.summary}>
              <span>Total document amount</span>

              <strong>{money(total)}</strong>

              <span>
                {balance < 0
                  ? "Overpayment"
                  : "Remaining balance"}
              </span>

              <strong>
                {money(Math.abs(balance))}
              </strong>
            </div>

            <label>
              UPI ID (optional)

              <input
                value={upi}
                placeholder="your-upi@bank"
                onChange={(e) =>
                  setUpi(e.target.value)
                }
              />
            </label>

            <label>
              Payment instructions (optional)

              <textarea
                rows={3}
                value={payment}
                placeholder="Payment method or bank transfer details"
                onChange={(e) =>
                  setPayment(e.target.value)
                }
              />
            </label>
          </section>

          {/* TERMS AND NOTES */}

          <section className={styles.panel}>
            <h2>06. Terms & notes</h2>

            <label>
              Terms and conditions

              <textarea
                rows={7}
                value={terms}
                onChange={(e) =>
                  setTerms(e.target.value)
                }
              />
            </label>

            <label>
              Additional notes / deliverables

              <textarea
                rows={3}
                value={notes}
                placeholder="Delivery time, reel duration, revisions..."
                onChange={(e) =>
                  setNotes(e.target.value)
                }
              />
            </label>
          </section>
        </div>

        {/* LIVE DOCUMENT PREVIEW */}

        <div className={styles.previewColumn}>
          <div className={styles.previewLabel}>
            LIVE DOCUMENT PREVIEW

            <span>A4 · INR · SINGLE PAGE</span>
          </div>

          <div className={styles.paperWrapper}>
            <div
              className="sbs-paper"
              ref={previewRef}
            >

              {/* DOCUMENT HEADER */}

              <div className="paper-head">
                <div>
                  <div className="paper-brand">
                    SHOOTBY<span>SWARUU</span>
                  </div>

                  <p className="paper-tagline">
                    {BUSINESS.tagline}
                  </p>
                </div>

                <h1 className="paper-title">
                  {documentTitle}
                </h1>
              </div>

              {/* CLIENT AND DOCUMENT DETAILS */}

              <div className="paper-meta">
                <div>
                  <p className="paper-label">
                    {isInvoice
                      ? "BILL TO"
                      : "PREPARED FOR"}
                  </p>

                  <p className="paper-client">
                    {client || "Client name"}
                  </p>

                  {phone && <p>{phone}</p>}

                  {email && <p>{email}</p>}

                  {address && (
                    <p className="paper-lines">
                      {address}
                    </p>
                  )}
                </div>

                <div>
                  <p className="paper-label">
                    DOCUMENT DETAILS
                  </p>

                  <p>
                    <strong>Number: </strong>
                    {number || "Not assigned"}
                  </p>

                  <p>
                    <strong>Date: </strong>
                    {dateLabel(issueDate)}
                  </p>

                  {dueDate && (
                    <p>
                      <strong>
                        {isInvoice
                          ? "Due date: "
                          : "Valid until: "}
                      </strong>

                      {dateLabel(dueDate)}
                    </p>
                  )}
                </div>
              </div>

              {/* PROJECT INFORMATION */}

              {(event || eventDate || venue) && (
                <div className="paper-event">
                  {event && (
                    <p>
                      <strong>Project: </strong>
                      {event}
                    </p>
                  )}

                  {eventDate && (
                    <p>
                      <strong>Shoot date: </strong>
                      {dateLabel(eventDate)}
                    </p>
                  )}

                  {venue && (
                    <p>
                      <strong>Venue: </strong>
                      {venue}
                    </p>
                  )}
                </div>
              )}

              {/* SERVICES TABLE */}

              <table className="paper-table">
                <colgroup>
                  <col style={{ width: "46%" }} />
                  <col style={{ width: "12%" }} />
                  <col style={{ width: "20%" }} />
                  <col style={{ width: "22%" }} />
                </colgroup>

                <thead>
                  <tr>
                    <th>Description</th>
                    <th className="num">Qty</th>
                    <th className="num">Rate</th>
                    <th className="num">Amount</th>
                  </tr>
                </thead>

                <tbody>
                  {items.map((item) => (
                    <tr key={item.id}>
                      <td>
                        {item.name || "Service"}
                      </td>

                      <td className="num">
                        {item.quantity || "0"}
                      </td>

                      <td className="num">
                        {money(paise(item.rate))}
                      </td>

                      <td className="num">
                        {money(lineTotal(item))}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* AUTOMATIC CALCULATIONS */}

              <div className="paper-totals">
                <div className="paper-total-row">
                  <span>Subtotal</span>
                  <span>{money(subtotal)}</span>
                </div>

                <div className="paper-total-row">
                  <span>Travel charges</span>
                  <span>{money(travelAmount)}</span>
                </div>

                {discountAmount > 0 && (
                  <div className="paper-total-row">
                    <span>Discount</span>

                    <span>
                      −{money(discountAmount)}
                    </span>
                  </div>
                )}

                <div className="paper-total-row paper-grand">
                  <span>Grand total</span>
                  <span>{money(total)}</span>
                </div>

                <div className="paper-total-row">
                  <span>
                    {isInvoice
                      ? "Advance received"
                      : "Required advance"}
                  </span>

                  <span>{money(advanceAmount)}</span>
                </div>

                <div className="paper-balance">
                  <span>
                    {balance < 0
                      ? "OVERPAYMENT"
                      : isInvoice
                        ? "BALANCE DUE"
                        : "BALANCE AFTER ADVANCE"}
                  </span>

                  <strong>
                    {money(Math.abs(balance))}
                  </strong>
                </div>
              </div>

              {/* GST NOTE */}

              <p className="paper-note">
                GST not charged — supplier not
                registered under GST.
              </p>

              {/* PAYMENT INFORMATION */}

              {(upi || payment) && (
                <div className="paper-section">
                  <h3>Payment details</h3>

                  {upi && <p>UPI: {upi}</p>}

                  {payment && (
                    <p className="paper-lines">
                      {payment}
                    </p>
                  )}
                </div>
              )}

              {/* PROJECT NOTES */}

              {notes && (
                <div className="paper-section">
                  <h3>Project notes</h3>

                  <p className="paper-lines">
                    {notes}
                  </p>
                </div>
              )}

              {/* TERMS AND CONDITIONS */}

              {terms && (
                <div className="paper-section">
                  <h3>Terms & Conditions</h3>

                  <p className="paper-lines">
                    {terms}
                  </p>
                </div>
              )}

              {/* SIGNATURE SECTION */}

              <div className="paper-signature">
                {!isInvoice ? (
                  <div>Client acceptance</div>
                ) : (
                  <p>Thank you for choosing us.</p>
                )}

                <div>
                  Authorized signatory
                  <br />
                  <strong>{BUSINESS.name}</strong>
                </div>
              </div>

              {/* MSME REGISTRATION FOOTER */}

              <div className="paper-footer">
                <strong>
                  MSME REG. NO.: {BUSINESS.udyam}
                </strong>
              </div>

            </div>
          </div>

          <button
            className={styles.exportBottom}
            onClick={exportPDF}
          >
            Export {documentTitle} as PDF
          </button>

          <p className={styles.previewHint}>
            Choose Save as PDF in the print dialog.
            Documents are automatically scaled to fit
            one A4 page when possible.
            Exported documents are not saved to the server.
          </p>
        </div>
      </div>
    </>
  );
}
