import jsPDF from "jspdf";

/**
 * Generates and downloads a beautiful A4 landscape certificate PDF.
 * @param {Object} cert  - { etudiant_nom, formation_titre, universite, formateur_nom, code_unique, date_emission, categorie, Duree_Formation }
 */
export function generateCertificatePDF(cert) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const W = 297;
  const H = 210;

  // ── Background ─────────────────────────────────────────────
  doc.setFillColor(255, 255, 255);
  doc.rect(0, 0, W, H, "F");

  // ── Outer decorative border ────────────────────────────────
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(1.2);
  doc.rect(6, 6, W - 12, H - 12);
  doc.setDrawColor(193, 232, 255);
  doc.setLineWidth(0.4);
  doc.rect(9, 9, W - 18, H - 18);

  // ── Header bar (dark blue) ─────────────────────────────────
  doc.setFillColor(2, 16, 36);
  doc.rect(0, 0, W, 44, "F");

  // ── Gold accent line ───────────────────────────────────────
  doc.setFillColor(245, 158, 11);
  doc.rect(0, 44, W, 2.5, "F");

  // ── SeneLearn logo area ────────────────────────────────────
  // Icon circle
  doc.setFillColor(37, 99, 235);
  doc.circle(22, 22, 10, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(10);
  doc.setFont("helvetica", "bold");
  doc.text("SL", 22, 25.5, { align: "center" });

  // Brand name
  doc.setFontSize(20);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text("SeneLearn", 36, 19);
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(193, 232, 255);
  doc.text("Plateforme d'Excellence Académique", 36, 27);

  // University name (top right)
  doc.setFontSize(9);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(255, 255, 255);
  doc.text(cert.universite || "", W - 12, 18, { align: "right" });
  if (cert.categorie) {
    doc.setFont("helvetica", "normal");
    doc.setFontSize(8);
    doc.setTextColor(193, 232, 255);
    doc.text(cert.categorie, W - 12, 25, { align: "right" });
  }
  if (cert.Duree_Formation) {
    doc.text(`Durée : ${cert.Duree_Formation}`, W - 12, 32, { align: "right" });
  }

  // ── "CERTIFICAT D'EXCELLENCE" ──────────────────────────────
  doc.setFontSize(26);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(2, 16, 36);
  doc.text("CERTIFICAT D'EXCELLENCE", W / 2, 68, { align: "center" });

  // Blue underline
  doc.setDrawColor(37, 99, 235);
  doc.setLineWidth(0.8);
  doc.line(W / 2 - 60, 72, W / 2 + 60, 72);

  // ── "Ce certificat atteste que" ────────────────────────────
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 116, 139);
  doc.text("Ce certificat atteste que", W / 2, 83, { align: "center" });

  // ── Student name ───────────────────────────────────────────
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(2, 16, 36);
  const nom = cert.etudiant_nom || "Étudiant";
  doc.text(nom, W / 2, 98, { align: "center" });

  // Gold underline under name
  const nomW = doc.getTextWidth(nom);
  doc.setDrawColor(245, 158, 11);
  doc.setLineWidth(0.7);
  doc.line(W / 2 - nomW / 2, 102, W / 2 + nomW / 2, 102);

  // ── "a brillamment complété" ───────────────────────────────
  doc.setFontSize(11);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(100, 116, 139);
  doc.text("a brillamment complété la formation", W / 2, 112, { align: "center" });

  // ── Formation title ────────────────────────────────────────
  doc.setFontSize(15);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(37, 99, 235);
  const lines = doc.splitTextToSize(cert.formation_titre || "", 190);
  doc.text(lines, W / 2, 123, { align: "center" });

  // ── Formateur ──────────────────────────────────────────────
  const yForm = 123 + lines.length * 8;
  doc.setFontSize(9);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(148, 163, 184);
  doc.text(`Dispensée par ${cert.formateur_nom || ""}`, W / 2, yForm, { align: "center" });

  // ── Bottom section ─────────────────────────────────────────
  const yBottom = H - 12;

  // Date (left)
  const dateStr = cert.date_emission
    ? new Date(cert.date_emission).toLocaleDateString("fr-FR", { year: "numeric", month: "long", day: "numeric" })
    : "";
  doc.setFontSize(8);
  doc.setFont("helvetica", "normal");
  doc.setTextColor(148, 163, 184);
  doc.text(`Délivré le : ${dateStr}`, 18, yBottom - 8);
  doc.setFontSize(7.5);
  doc.text(`Code de vérification : ${cert.code_unique || ""}`, 18, yBottom - 3);

  // Seal circle (center bottom)
  doc.setFillColor(37, 99, 235);
  doc.circle(W / 2, yBottom - 5, 9, "F");
  doc.setFillColor(255, 255, 255);
  doc.circle(W / 2, yBottom - 5, 7, "F");
  doc.setFillColor(37, 99, 235);
  doc.circle(W / 2, yBottom - 5, 5, "F");
  doc.setTextColor(255, 255, 255);
  doc.setFontSize(5);
  doc.setFont("helvetica", "bold");
  doc.text("SL", W / 2, yBottom - 3.5, { align: "center" });

  // Signature line (right)
  doc.setDrawColor(203, 213, 225);
  doc.setLineWidth(0.3);
  doc.line(W - 75, yBottom - 10, W - 18, yBottom - 10);
  doc.setFontSize(8);
  doc.setFont("helvetica", "bold");
  doc.setTextColor(71, 85, 105);
  doc.text("Directeur Académique", W - 46, yBottom - 7, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(7.5);
  doc.setTextColor(148, 163, 184);
  doc.text("SeneLearn Elite", W - 46, yBottom - 3, { align: "center" });

  // ── Save ───────────────────────────────────────────────────
  doc.save(`certificat-${cert.code_unique || "senelearn"}.pdf`);
}
