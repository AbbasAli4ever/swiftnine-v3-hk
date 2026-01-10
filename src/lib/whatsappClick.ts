export function handleWhatsAppClick(label = "Claim HK Company") {
  if (typeof window === "undefined") return;

  // ✅ Google Analytics
  if ((window as any).gtag) {
    (window as any).gtag("event", "contact_button_click", {
      event_category: "engagement",
      event_label: label,
    });
  }

  // ✅ Meta Pixel
  if ((window as any).fbq) {
    (window as any).fbq("track", "Contact");
  }

  // ✅ Detect UTM source
  const params = new URLSearchParams(window.location.search);
  const utmSource = params.get("utm_source");

  // ✅ WhatsApp message logic
  const whatsappUrl =
    utmSource === "google"
      ? "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team%2C%20I%20found%20you%20on%20Google!%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions"
      : "https://api.whatsapp.com/send?phone=447848102776&text=Hello%20SwiftNine%20team.%20I%20would%20like%20to%20inquire%20more%20about%20your%20HK%20Payment%20Solutions";

  window.open(whatsappUrl, "_blank");
}
