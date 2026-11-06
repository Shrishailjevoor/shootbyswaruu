


export async function POST(request: Request) {
  try {
    const scriptUrl = process.env.GOOGLE_APPS_SCRIPT_URL;
    const secret = process.env.GOOGLE_BOOKING_SECRET;

    if (!scriptUrl || !secret) {
      return Response.json(
        { success: false, error: "Google booking integration is not configured." },
        { status: 500 }
      );
    }

    const data = await request.json();

    const requiredFields = [
      "bookingReference",
      "name",
      "phone",
      "shootType",
      "packageName",
      "date",
      "time",
      "location"
    ];

    for (const field of requiredFields) {
      if (!String(data[field] ?? "").trim()) {
        return Response.json(
          { success: false, error: `Missing field: ${field}` },
          { status: 400 }
        );
      }
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(String(data.date)) ||
      !/^\d{1,2}:\d{2}\s?(AM|PM)$/i.test(String(data.time))
    ) {
      return Response.json(
        { success: false, error: "Invalid date or time." },
        { status: 400 }
      );
    }

    const response = await fetch(scriptUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...data,
        secret
      }),
      cache: "no-store",
      redirect: "follow"
    });

    const responseText = await response.text();

    let result: {
      success?: boolean;
      message?: string;
      bookingReference?: string;
      eventId?: string;
      duplicate?: boolean;
    };

    try {
      result = JSON.parse(responseText);
    } catch {
      return Response.json(
        {
          success: false,
          error: "Google Apps Script returned an invalid response. Check its deployment access."
        },
        { status: 502 }
      );
    }

    if (!response.ok || !result.success) {
      return Response.json(
        {
          success: false,
          error: result.message || "Google booking could not be saved."
        },
        { status: 502 }
      );
    }

    return Response.json({
      success: true,
      bookingReference: result.bookingReference,
      eventId: result.eventId,
      duplicate: result.duplicate || false
    });

  } catch (error) {
    console.error("Google booking API error:", error);

    return Response.json(
      {
        success: false,
        error: "Unable to connect to Google booking services."
      },
      { status: 500 }
    );
  }
}
